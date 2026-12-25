// src/hooks/__tests__/useRules.stats.test.ts v3.23.28
// @vitest-environment jsdom
// 筛选后无数据时生效统计必须回写全零，避免 UI 残留上一轮计数。
import { describe, it, expect, vi } from 'vitest';
import { renderHook } from '../../test-utils/renderHook';
import { useRules } from '../useRules';
import { t, baseSettings, makeStableToast } from '../../test-utils/rulesTestKit';

const emptyData = { domains: [], whitelist: [], customDns: [], regexRules: [] };

describe('useRules · 生效统计回写', () => {
  it('无渲染数据时仍回写全零统计', () => {
    const onEffectiveStats = vi.fn();
    const { result, unmount } = renderHook(() =>
      useRules(emptyData, baseSettings, t, makeStableToast(), onEffectiveStats)
    );
    expect(result.current.currentOutput).toBe('');
    expect(onEffectiveStats).toHaveBeenCalledWith({
      blacklistCount: 0,
      whitelistCount: 0,
      validCount: 0,
    });
    unmount();
  });
});
