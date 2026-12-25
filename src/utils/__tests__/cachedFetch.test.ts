// @vitest-environment jsdom
// src/utils/__tests__/cachedFetch.test.ts v3.23.6
// 覆盖 ETag 增量缓存的四条主路径：304 复用、200 写缓存、空正文回退、网络失败回退。
// 该模块此前从未被单测引用（v5 覆盖率口径变更后以 0% 计入分母），本轮补齐。
import { describe, it, expect, vi, beforeEach } from 'vitest';

const mocks = vi.hoisted(() => ({
  getCachedResponse: vi.fn(),
  putCachedResponse: vi.fn(),
  fetchDomainsText: vi.fn(),
}));

vi.mock('../httpCache', () => ({
  getCachedResponse: mocks.getCachedResponse,
  putCachedResponse: mocks.putCachedResponse,
}));
vi.mock('../domainFetch', () => ({ fetchDomainsText: mocks.fetchDomainsText }));

import { fetchWithCache } from '../cachedFetch';

const { getCachedResponse, putCachedResponse, fetchDomainsText } = mocks;

describe('cachedFetch · fetchWithCache', () => {
  beforeEach(() => {
    getCachedResponse.mockReset().mockResolvedValue(null);
    putCachedResponse.mockReset().mockResolvedValue(true);
    fetchDomainsText.mockReset();
  });

  it('304 命中时直接复用缓存正文，不写缓存', async () => {
    getCachedResponse.mockResolvedValue({ text: 'cached.example.com', etag: '"v1"' });
    fetchDomainsText.mockResolvedValue({ ok: true, notModified: true, text: null, etag: null });

    await expect(fetchWithCache('https://raw.example.com/list.txt')).resolves.toBe('cached.example.com');
    expect(fetchDomainsText).toHaveBeenCalledWith('https://raw.example.com/list.txt', { etag: '"v1"' });
    expect(putCachedResponse).not.toHaveBeenCalled();
  });

  it('304 但没有可用缓存时返回 null，且首次请求 ETag 为 null', async () => {
    fetchDomainsText.mockResolvedValue({ ok: true, notModified: true, text: null, etag: null });
    await expect(fetchWithCache('https://raw.example.com/list.txt')).resolves.toBeNull();
    expect(fetchDomainsText).toHaveBeenCalledWith(expect.any(String), { etag: null });
  });

  it('200 且有正文时写缓存并返回新正文', async () => {
    fetchDomainsText.mockResolvedValue({ ok: true, notModified: false, text: 'a.com\nb.com', etag: '"v2"' });

    await expect(fetchWithCache('https://raw.example.com/list.txt')).resolves.toBe('a.com\nb.com');
    expect(putCachedResponse).toHaveBeenCalledWith('https://raw.example.com/list.txt', 'a.com\nb.com', '"v2"');
  });

  it('200 但正文为空白时回退上一次缓存', async () => {
    getCachedResponse.mockResolvedValue({ text: 'old.com', etag: '"v1"' });
    fetchDomainsText.mockResolvedValue({ ok: true, notModified: false, text: '   \n', etag: null });

    await expect(fetchWithCache('https://raw.example.com/list.txt')).resolves.toBe('old.com');
    expect(putCachedResponse).not.toHaveBeenCalled();
  });

  it('拉取失败时回退缓存（离线可用）', async () => {
    getCachedResponse.mockResolvedValue({ text: 'old.com', etag: null });
    fetchDomainsText.mockResolvedValue({ ok: false, notModified: false, text: null, etag: null });

    await expect(fetchWithCache('https://raw.example.com/list.txt')).resolves.toBe('old.com');
  });

  it('拉取失败且缓存也为空时返回 null', async () => {
    getCachedResponse.mockResolvedValue({ text: '   ', etag: null });
    fetchDomainsText.mockResolvedValue({ ok: false, notModified: false, text: null, etag: null });

    await expect(fetchWithCache('https://raw.example.com/list.txt')).resolves.toBeNull();
  });

  it('调用方取消（error=aborted）时不回退缓存，直接返回 null', async () => {
    getCachedResponse.mockResolvedValue({ text: 'old.com', etag: null });
    fetchDomainsText.mockResolvedValue({ ok: false, error: 'aborted' });

    await expect(fetchWithCache('https://raw.example.com/list.txt')).resolves.toBeNull();
  });

  it('传入取消信号时透传给抓取器', async () => {
    const signal = new AbortController().signal;
    fetchDomainsText.mockResolvedValue({ ok: true, notModified: false, text: 'a.com', etag: null });

    await expect(fetchWithCache('https://raw.example.com/list.txt', { signal })).resolves.toBe('a.com');
    expect(fetchDomainsText).toHaveBeenCalledWith(
      'https://raw.example.com/list.txt',
      expect.objectContaining({ signal })
    );
  });
});
