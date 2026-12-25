// src/browser/__tests__/fileUtilsSizeGuard.test.ts v3.23.26
// 无流式响应体分支的体积护栏回归：content-length 缺失/非法/伪造时，
// 仍须按实际 UTF-8 字节数拦截超过 10MB 的响应（与 domainFetch 同口径）。
import { describe, it, expect, vi, afterEach } from 'vitest';
import { fetchFromUrl } from '../fileUtils';

const makeNoBodyResponse = (text: string, headers: HeadersInit = {}): Response =>
  ({
    ok: true,
    body: null,
    headers: new Headers(headers),
    text: async () => text,
  }) as unknown as Response;

describe('fetchFromUrl · 无流式响应体的体积护栏', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('缺失 content-length 时按实际字节数拦截超限响应', async () => {
    const huge = 'a'.repeat(10 * 1024 * 1024 + 1);
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(makeNoBodyResponse(huge)));
    await expect(fetchFromUrl('https://example.com/plain.txt')).rejects.toThrow(/响应体积超过上限/);
  });

  it('伪造的偏小 content-length 不能绕过实际字节数校验', async () => {
    const huge = 'b'.repeat(10 * 1024 * 1024 + 1);
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(makeNoBodyResponse(huge, { 'content-length': '10' })));
    await expect(fetchFromUrl('https://example.com/plain.txt')).rejects.toThrow(/响应体积超过上限/);
  });

  it('非法 content-length 不导致误判，小响应正常返回', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(makeNoBodyResponse('ok', { 'content-length': 'not-a-number' })));
    await expect(fetchFromUrl('https://example.com/plain.txt')).resolves.toBe('ok');
  });
});
