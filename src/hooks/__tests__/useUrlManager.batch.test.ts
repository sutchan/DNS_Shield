// src/hooks/__tests__/useUrlManager.batch.test.ts v3.23.33
// @vitest-environment jsdom
// 批量抓取契约（无效项过滤、失败保护与提示）
// （原 useUrlManager.test.ts 按关注点拆分，本文件承接其中一个分组）
// v3.22.4：T-AUD-M02 出站 host 白名单生效后，合法样例改用默认白名单 host。
import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest';
import { act } from 'react';
import { setup } from '../../test-utils/urlManagerTestKit';

// 间谍集中挂在 hoisted 对象上（不做模块顶层解构，规避 TDZ）：
// fetchWithCache 由本文件直接控制；fetchFromUrls 替换 fileUtils 的网络副作用，
// isValidHttpUrl 保留真实实现（校验语义正是本文件的断言对象）。
const mocks = vi.hoisted(() => ({
  fetchWithCache: vi.fn<(url: string, options?: { signal?: AbortSignal }) => Promise<string | null>>(),
  fetchFromUrls: vi.fn<
    (urls: string[], timeout?: number, signal?: AbortSignal) => Promise<{ content: string; failedUrls: { url: string; error: string }[] }>
  >()
}));

vi.mock('../../utils/cachedFetch', () => ({
  fetchWithCache: mocks.fetchWithCache
}));

vi.mock('../../browser/fileUtils', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../browser/fileUtils')>();
  return { ...actual, fetchFromUrls: mocks.fetchFromUrls };
});

beforeEach(() => {
  mocks.fetchWithCache.mockReset();
  mocks.fetchFromUrls.mockReset();
  mocks.fetchWithCache.mockResolvedValue(null);
});

afterEach(() => {
  vi.clearAllMocks();
  document.body.innerHTML = '';
});

describe('useUrlManager · 批量抓取', () => {
  it('无任何有效 URL 时提示 invalidUrl 且不发起请求', async () => {
    const { result, showToast, unmount } = setup();
    act(() => {
      result.current.setUrls(['not-a-url', 'ftp://x.example.com']);
    });
    await act(async () => {
      await result.current.fetchAllUrls();
    });

    expect(mocks.fetchFromUrls).not.toHaveBeenCalled();
    expect(showToast).toHaveBeenCalledWith('invalidUrl');
    unmount();
  });

  it('部分 URL 非法时先提示被过滤的数量', async () => {
    mocks.fetchFromUrls.mockResolvedValue({ content: 'a.example.com\n', failedUrls: [] });
    const { result, showToast, unmount } = setup();
    act(() => {
      result.current.setUrls(['https://raw.githubusercontent.com/ok.txt', 'bad-url']);
    });
    await act(async () => {
      await result.current.fetchAllUrls();
    });

    expect(showToast).toHaveBeenCalledWith('invalidUrlsFiltered', { count: 1 });
    // 仅把合法 URL 交给抓取器
    expect(mocks.fetchFromUrls).toHaveBeenCalledWith(['https://raw.githubusercontent.com/ok.txt'], 10000, expect.any(AbortSignal));
    expect(showToast).toHaveBeenCalledWith('loading', undefined);
    unmount();
  });

  it('存在失败 URL 时提示失败数，且仍写入成功部分内容', async () => {
    mocks.fetchFromUrls.mockResolvedValue({
      content: 'a.example.com\n',
      failedUrls: [{ url: 'https://cdn.jsdelivr.net/bad.txt', error: 'HTTP 500' }]
    });
    const { result, setSourceInput, showToast, unmount } = setup();
    act(() => {
      result.current.setUrls(['https://raw.githubusercontent.com/ok.txt', 'https://cdn.jsdelivr.net/bad.txt']);
    });
    await act(async () => {
      await result.current.fetchAllUrls();
    });

    expect(showToast).toHaveBeenCalledWith('invalidUrlsFiltered', { count: 1 });
    expect(setSourceInput).toHaveBeenCalledWith('a.example.com\n');
    expect(showToast).toHaveBeenCalledWith('urlsFetched', undefined);
    unmount();
  });

  it('全部 URL 失败时不覆盖用户已有输入（防数据丢失）', async () => {
    mocks.fetchFromUrls.mockResolvedValue({
      content: '',
      failedUrls: [{ url: 'https://raw.githubusercontent.com/a.txt', error: 'boom' }]
    });
    const { result, setSourceInput, parseSourceData, unmount } = setup();
    act(() => {
      result.current.setUrls(['https://raw.githubusercontent.com/a.txt']);
    });
    await act(async () => {
      await result.current.fetchAllUrls();
    });

    expect(setSourceInput).not.toHaveBeenCalled();
    expect(parseSourceData).not.toHaveBeenCalled();
    unmount();
  });

  it('抓取抛错时提示 fetchFailed', async () => {
    mocks.fetchFromUrls.mockImplementation(() =>
      Promise.reject(new Error('network down'))
    );
    const { result, showToast, unmount } = setup();
    act(() => {
      result.current.setUrls(['https://raw.githubusercontent.com/a.txt']);
    });
    await act(async () => {
      await result.current.fetchAllUrls();
    });

    expect(showToast).toHaveBeenCalledWith('fetchFailed', undefined);
    expect(result.current.isLoading).toBe(false);
    unmount();
  });

  it('成功抓取后同步刷新行号槽位', async () => {
    mocks.fetchFromUrls.mockResolvedValue({
      content: 'a.example.com\nb.example.com\n',
      failedUrls: []
    });
    const { result, lineNumbersRef, unmount } = setup();

    const el = document.createElement('div');
    document.body.appendChild(el);
    lineNumbersRef.current = el;

    act(() => {
      result.current.setUrls(['https://raw.githubusercontent.com/ok.txt']);
    });
    await act(async () => {
      await result.current.fetchAllUrls();
    });

    // 响应正文末尾自带换行，故行号槽位为 3 行（空末行也计一行，与编辑器一致）
    expect(el.textContent).toBe('1\n2\n3');
    unmount();
  });

  it('批量抓取被新请求取消后静默丢弃，不弹失败或过滤提示（v3.23.33）', async () => {
    let resolveFetch!: (v: { content: string; failedUrls: { url: string; error: string }[] }) => void;
    mocks.fetchFromUrls.mockImplementation(() => new Promise((res) => { resolveFetch = res; }));
    const { result, showToast, unmount } = setup();
    act(() => {
      result.current.setUrls(['https://raw.githubusercontent.com/a.txt']);
    });
    let pending!: Promise<void>;
    act(() => {
      pending = result.current.fetchAllUrls();
    });

    // 发起新请求接管并 abort 在途的批量抓取
    mocks.fetchWithCache.mockResolvedValue('preset.example.com');
    await act(async () => {
      await result.current.loadPreset('builtin');
    });
    // 旧请求返回「部分失败」结果：已取消不应再弹 invalidUrlsFiltered / fetchFailed
    await act(async () => {
      resolveFetch({
        content: '',
        failedUrls: [{ url: 'https://raw.githubusercontent.com/a.txt', error: '请求已取消' }]
      });
      await pending;
    });

    expect(showToast).not.toHaveBeenCalledWith('invalidUrlsFiltered', { count: 1 });
    expect(showToast).not.toHaveBeenCalledWith('fetchFailed', undefined);
    expect(result.current.isLoading).toBe(false);
    unmount();
  });
});
