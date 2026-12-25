// src/browser/__tests__/fetchCancel.test.ts v3.23.31
// v3.23.31：外部 AbortSignal 取消在途抓取——与超时区分（错误文案「请求已取消」），
// 批量抓取取消后不再发起后续批次。
import { describe, it, expect, vi, afterEach } from 'vitest';
import { fetchFromUrl, fetchFromUrls } from '../fileUtils';

const abortableFetch = () => vi.fn().mockImplementation((_url: string, init: RequestInit) =>
  new Promise<Response>((_resolve, reject) => {
    init.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
  })
);

describe('fetchFromUrl · 外部取消信号', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('已取消的信号直接拒绝且不发起请求', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const controller = new AbortController();
    controller.abort();

    await expect(fetchFromUrl('https://example.com/a.txt', 10000, controller.signal))
      .rejects.toThrow('请求已取消');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('请求进行中被外部取消时抛出「请求已取消」而非超时', async () => {
    vi.stubGlobal('fetch', abortableFetch());
    const controller = new AbortController();
    const pending = fetchFromUrl('https://example.com/a.txt', 10000, controller.signal);
    controller.abort();

    await expect(pending).rejects.toThrow('请求已取消');
  });
});

describe('fetchFromUrls · 外部取消信号', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('已取消的信号不发起任何请求，剩余 URL 全部记为取消', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const controller = new AbortController();
    controller.abort();
    const urls = ['https://example.com/a.txt', 'https://example.com/b.txt'];

    const result = await fetchFromUrls(urls, 10000, controller.signal);

    expect(fetchMock).not.toHaveBeenCalled();
    expect(result.content).toBe('');
    expect(result.failedUrls).toEqual([
      { url: urls[0], error: '请求已取消' },
      { url: urls[1], error: '请求已取消' },
    ]);
  });
});
