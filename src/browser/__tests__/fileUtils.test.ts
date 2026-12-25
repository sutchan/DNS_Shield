// src/browser/__tests__/fileUtils.test.ts v3.23.5
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { logger } from '../../utils/logger';
import { isValidHttpUrl, fetchFromUrl, fetchFromUrls, downloadOutput, copyToClipboard } from '../fileUtils';

describe('isValidHttpUrl', () => {
  it('接受 http/https', () => {
    expect(isValidHttpUrl('http://example.com')).toBe(true);
    expect(isValidHttpUrl('https://example.com/list.txt')).toBe(true);
  });

  it('拒绝非 http 协议与畸形输入', () => {
    expect(isValidHttpUrl('ftp://example.com')).toBe(false);
    expect(isValidHttpUrl('javascript:alert(1)')).toBe(false);
    expect(isValidHttpUrl('not a url')).toBe(false);
    expect(isValidHttpUrl('')).toBe(false);
  });

  it('拒绝超长 URL', () => {
    const longUrl = 'https://example.com/' + 'a'.repeat(2100);
    expect(isValidHttpUrl(longUrl)).toBe(false);
  });
});

// 用可控制体积的 ReadableStream 模拟响应体（按 64KB 分块写入，避免逐字节过慢）
const makeStreamResponse = (byteLength: number, ok = true): Response => {
  const encoder = new TextEncoder();
  const chunkSize = 64 * 1024;
  const fullChunk = encoder.encode('a'.repeat(chunkSize));
  let sent = 0;
  const stream = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (sent >= byteLength) {
        controller.close();
        return;
      }
      const remaining = byteLength - sent;
      controller.enqueue(remaining >= chunkSize ? fullChunk : encoder.encode('a'.repeat(remaining)));
      sent += Math.min(chunkSize, remaining);
    },
  });
  return new Response(stream, { status: ok ? 200 : 500 }) as Response;
};

describe('fetchFromUrl 安全与健壮性', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('拒绝非法 URL（非 http/https）', async () => {
    await expect(fetchFromUrl('javascript:alert(1)')).rejects.toThrow(/无效的 URL/);
  });

  it('允许同源相对路径 /domains.txt，拒绝协议相对 //host', async () => {
    const fetchMock = vi.fn().mockResolvedValue(makeStreamResponse(12));
    vi.stubGlobal('fetch', fetchMock);
    await expect(fetchFromUrl('/domains.txt')).resolves.toHaveLength(12);
    expect(fetchMock).toHaveBeenCalledWith('/domains.txt', expect.anything());
    await expect(fetchFromUrl('//evil.example.com/x.txt')).rejects.toThrow(/无效的 URL/);
  });

  it('正常读取小体积响应', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(makeStreamResponse(50)));
    const text = await fetchFromUrl('https://example.com/list.txt');
    expect(text.length).toBe(50);
  });

  it('超过体积上限时抛错（防大响应 DoS）', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(makeStreamResponse(11 * 1024 * 1024)));
    await expect(fetchFromUrl('https://example.com/huge.txt')).rejects.toThrow(/响应体积超过上限/);
  });

  it('HTTP 非 2xx 时抛错', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(makeStreamResponse(10, false)));
    await expect(fetchFromUrl('https://example.com/missing.txt')).rejects.toThrow(/HTTP/);
  });

  // v3.20.0：超时必须覆盖响应体读取阶段，此前 headers 后立即 clearTimeout，
  // 慢速/卡死的流会让 reader.read() 无限挂起、加载态永不结束
  it('响应体卡住时按 timeout 中止并给出超时提示', async () => {
    vi.stubGlobal('fetch', vi.fn().mockImplementation((_url: string, init: RequestInit) => {
      const stream = new ReadableStream<Uint8Array>({
        start(controller) {
          init.signal?.addEventListener('abort', () => {
            controller.error(new DOMException('Aborted', 'AbortError'));
          });
        },
      });
      return Promise.resolve(new Response(stream, { status: 200 }));
    }));
    await expect(fetchFromUrl('https://example.com/slow.txt', 20)).rejects.toThrow(/请求超时/);
  }, 2000);
});

describe('fetchFromUrls 并发与容错', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('并发抓取，失败项进入 failedUrls 而不中断整体', async () => {
    const ok = vi.fn().mockImplementation(() => makeStreamResponse(5));
    const bad = vi.fn().mockImplementation(() => makeStreamResponse(11 * 1024 * 1024));
    vi.stubGlobal('fetch', (url: string) => (url.includes('bad') ? bad(url) : ok(url)));
    const result = await fetchFromUrls([
      'https://example.com/a.txt',
      'https://example.com/bad.txt',
      'https://example.com/c.txt',
    ]);
    expect(result.failedUrls).toHaveLength(1);
    expect(result.failedUrls[0].url).toContain('bad');
    expect(result.content).toContain('aaaaa');
  });

  it('全部 URL 失败时 content 为空，failedUrls 与入参等长（供调用方避免清空用户输入）', async () => {
    const bad = vi.fn().mockImplementation(() => makeStreamResponse(11 * 1024 * 1024));
    vi.stubGlobal('fetch', (url: string) => bad(url));
    const urls = ['https://example.com/a.txt', 'https://example.com/b.txt'];
    const result = await fetchFromUrls(urls);
    expect(result.content).toBe('');
    expect(result.failedUrls).toHaveLength(urls.length);
  });

  it('无流式响应体时回退 text()，并按 content-length 硬拒超限响应', async () => {
    const makeNoBodyResponse = (length: number): Response => ({
      ok: true,
      body: null,
      headers: new Headers({ 'content-length': String(length) }),
      text: async () => 'plain-text',
    }) as unknown as Response;
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(makeNoBodyResponse(20)));
    await expect(fetchFromUrl('https://example.com/plain.txt')).resolves.toBe('plain-text');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(makeNoBodyResponse(11 * 1024 * 1024)));
    await expect(fetchFromUrl('https://example.com/plain.txt')).rejects.toThrow(/响应体积超过上限/);
  });

  it('非 Error 原因归一化为 Unknown error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue('string-reason'));
    const result = await fetchFromUrls(['https://example.com/a.txt']);
    expect(result.failedUrls).toEqual([{ url: 'https://example.com/a.txt', error: 'Unknown error' }]);
  });
});

describe('downloadOutput 与 copyToClipboard', () => {
  const createObjectURL = vi.fn(() => 'blob:mock');
  const revokeObjectURL = vi.fn();
  const appendSpy = vi.fn();
  const removeSpy = vi.fn();
  let anchors: { href: string; download: string; rel: string; click: ReturnType<typeof vi.fn> }[] = [];

  beforeEach(() => {
    vi.useFakeTimers();
    createObjectURL.mockClear();
    revokeObjectURL.mockClear();
    appendSpy.mockClear();
    removeSpy.mockClear();
    anchors = [];
    Object.defineProperty(URL, 'createObjectURL', { configurable: true, writable: true, value: createObjectURL });
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, writable: true, value: revokeObjectURL });
    vi.stubGlobal('document', {
      createElement: () => {
        const anchor = { href: '', download: '', rel: '', click: vi.fn() };
        anchors.push(anchor);
        return anchor;
      },
      body: { appendChild: appendSpy, removeChild: removeSpy },
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('下载文件名清洗非法字符、非 ASCII、空名与超长扩展名，并延时释放 blob URL', () => {
    for (const name of ['', '../../etc/passwd?.txt', '规则清单.txt', 'a'.repeat(300) + '.txt']) {
      downloadOutput('content', name);
      const anchor = anchors.at(-1);
      expect(anchor?.download).toMatch(/^[a-zA-Z0-9._-]+$/);
      expect(anchor?.download.length).toBeLessThanOrEqual(255);
      expect(anchor?.rel).toBe('noopener noreferrer');
      expect(anchor?.click).toHaveBeenCalled();
      expect(removeSpy).toHaveBeenCalledWith(anchor);
    }
    expect(anchors[0].download).toBe('download.txt');
    expect(createObjectURL).toHaveBeenCalledTimes(4);
    expect(revokeObjectURL).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1000);
    expect(revokeObjectURL).toHaveBeenCalledTimes(4);
  });

  it('剪贴板写入成功返回 true，异常时记录日志并返回 false', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    await expect(copyToClipboard('rules')).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith('rules');
    writeText.mockRejectedValueOnce(new Error('denied'));
    const errorSpy = vi.spyOn(logger, 'error').mockImplementation(() => {});
    await expect(copyToClipboard('rules')).resolves.toBe(false);
    expect(errorSpy).toHaveBeenCalled();
  });
});
