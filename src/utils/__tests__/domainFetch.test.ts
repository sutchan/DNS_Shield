// src/utils/__tests__/domainFetch.test.ts v3.23.6
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchDomainsText } from '../domainFetch';

// 构造一个指定长度的文本 body，用于模拟超长响应
const bigText = 'x'.repeat(11 * 1024 * 1024); // 超过 10MB 上限
// 模块加载期捕获原生实现：beforeEach 会用桩类替换全局 AbortController
const NativeAbortController = globalThis.AbortController;

describe('fetchDomainsText', () => {
  beforeEach(() => {
    vi.stubGlobal('AbortController', class {
      signal = {};
      abort() {}
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('成功返回文本时 ok=true 且携带 text', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
      new Response('example.com', { status: 200 })
    ));
    const res = await fetchDomainsText('https://example.com/list.txt');
    expect(res.ok).toBe(true);
    expect(res.text).toBe('example.com');
    expect(res.error).toBeUndefined();
  });

  it('空响应返回 ok=false 且 error=empty', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
      new Response('', { status: 200 })
    ));
    const res = await fetchDomainsText('https://example.com/empty.txt');
    expect(res.ok).toBe(false);
    expect(res.error).toBe('empty');
  });

  it('超长响应（>10MB）返回 ok=false 且 error=too_large', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
      new Response(bigText, { status: 200 })
    ));
    const res = await fetchDomainsText('https://example.com/big.txt');
    expect(res.ok).toBe(false);
    expect(res.error).toBe('too_large');
  });

  it('网络错误返回 ok=false 且 error=network', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network down')));
    const res = await fetchDomainsText('https://example.com/fail.txt');
    expect(res.ok).toBe(false);
    expect(res.error).toBe('network');
  });

  // v3.20.1：同源内置清单兜底修复回归测试
  it('同源相对路径 /domains.txt 被放行并成功获取', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('example.com', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    const res = await fetchDomainsText('/domains.txt');
    expect(res.ok).toBe(true);
    expect(res.text).toBe('example.com');
    expect(fetchMock).toHaveBeenCalledWith('/domains.txt', expect.anything());
  });

  it('协议相对 URL //evil.com 仍被拒绝', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const res = await fetchDomainsText('//evil.com/list.txt');
    expect(res.ok).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('已取消的外部信号直接返回 aborted 且不发起请求', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const signal = { aborted: true, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as AbortSignal;
    const res = await fetchDomainsText('https://example.com/list.txt', { signal });
    expect(res).toEqual({ ok: false, error: 'aborted' });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('请求进行中被外部取消时返回 aborted（与超时区分）', async () => {
    vi.stubGlobal('AbortController', NativeAbortController);
    const controller = new AbortController();
    vi.stubGlobal('fetch', vi.fn().mockImplementation((_url: string, init: RequestInit) =>
      new Promise((_resolve, reject) => {
        init.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
      })
    ));
    const pending = fetchDomainsText('https://example.com/list.txt', { signal: controller.signal });
    controller.abort();
    await expect(pending).resolves.toEqual({ ok: false, error: 'aborted' });
  });
});
