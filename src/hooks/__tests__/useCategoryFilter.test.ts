// src/hooks/__tests__/useCategoryFilter.test.ts v3.23.28
// @vitest-environment jsdom
// 分类筛选不得清空白名单与自定义 DNS（category-index 仅覆盖黑名单）。
import { describe, it, expect, afterEach, vi } from 'vitest';
import { act } from 'react';
import { renderHook } from '../../test-utils/renderHook';
import { useCategoryFilter } from '../useCategoryFilter';

const parsedData = {
  domains: ['ads.example.com', 'tracker.example.com'],
  whitelist: ['safe.example.com'],
  customDns: [{ domain: 'cdn.example.com', ip: '10.0.0.1' }],
  regexRules: [],
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useCategoryFilter', () => {
  it('选择分类后只过滤黑名单，白名单与自定义 DNS 原样保留', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({
      ok: true,
      text: async () => 'adguard ads.example.com\nadguard tracker.example.com',
    })));

    const { result, unmount } = renderHook(() => useCategoryFilter(parsedData));
    // 等待 useCategoryIndex 异步加载完成
    await act(async () => { await new Promise((r) => setTimeout(r, 10)); });
    expect(result.current.available).toBe(true);

    act(() => { result.current.toggle('adguard'); });
    expect(result.current.filteredData.domains).toEqual(['ads.example.com', 'tracker.example.com']);
    expect(result.current.filteredData.whitelist).toEqual(['safe.example.com']);
    expect(result.current.filteredData.customDns).toEqual(parsedData.customDns);
    unmount();
  });
});
