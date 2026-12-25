// src/hooks/__tests__/useLanguage.failure.test.ts v3.23.28
// @vitest-environment jsdom
// 语言包加载失败时不得覆盖用户已保存的语言偏好。
import { describe, it, expect, beforeAll, vi } from 'vitest';
import { act } from 'react';
import { renderHook } from '../../test-utils/renderHook';
import { useLanguage } from '../useLanguage';

const store = new Map<string, string>([['lang', 'en']]);
const fallback = { toaster: {} };

vi.mock('../../utils/i18n', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../utils/i18n')>();
  return {
    ...actual,
    loadTranslation: vi.fn(async () => fallback),
    isLanguageLoaded: vi.fn((lang: string) => lang === 'zh-cn'),
  };
});

beforeAll(() => {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, String(v)),
      removeItem: (k: string) => void store.delete(k),
      clear: () => store.clear(),
    },
  });
});

describe('useLanguage · 加载失败保护', () => {
  it('切换失败时回退简中正文，但不覆盖 localStorage 中的原语言偏好', async () => {
    const { result, unmount } = renderHook(() => useLanguage());
    await act(async () => { await result.current.switchLang('vi'); });
    expect(result.current.currentLang).toBe('zh-cn');
    expect(store.get('lang')).toBe('en');
    unmount();
  });
});
