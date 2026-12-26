// src/hooks/__tests__/useAutosave.test.ts v3.23.34
// @vitest-environment jsdom
// v3.23.31：pagehide / visibilitychange(hidden) 立即落盘（不弹失败提示），卸载后移除监听。
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { act } from 'react';
import { renderHook } from '../../test-utils/renderHook';
import { logger } from '../../utils/logger';

const mocks = vi.hoisted(() => ({
  readAutosave: vi.fn(),
  readAutosaveTime: vi.fn(),
  writeAutosave: vi.fn(),
}));

vi.mock('../../browser/autosaveStorage', () => ({
  readAutosave: mocks.readAutosave,
  readAutosaveTime: mocks.readAutosaveTime,
  writeAutosave: mocks.writeAutosave,
}));

import { useAutosave } from '../useAutosave';

const flush = async () => {
  await Promise.resolve();
  await Promise.resolve();
};

const makeParams = (text = 'a.example.com', userEdited = true) => {
  const showToast = vi.fn();
  return {
    params: {
      sourceInputRef: { current: text },
      setSourceInput: vi.fn(),
      parseSourceData: vi.fn(),
      lineNumbersRef: { current: null },
      showToastRef: { current: showToast },
      restoredRef: { current: false },
      userEditedRef: { current: userEdited },
      sourceReplacedRef: { current: false },
    },
    showToast,
  };
};

describe('useAutosave · 页面隐藏立即落盘', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mocks.readAutosave.mockReset().mockResolvedValue(null);
    mocks.readAutosaveTime.mockReset().mockResolvedValue(null);
    mocks.writeAutosave.mockReset().mockResolvedValue({ ok: true });
    vi.spyOn(logger, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
    Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'visible' });
  });

  it('pagehide 触发立即写入当前输入', () => {
    const { params } = makeParams('hidden.example.com');
    const { unmount } = renderHook(() => useAutosave(params));

    act(() => {
      window.dispatchEvent(new Event('pagehide'));
    });

    expect(mocks.writeAutosave).toHaveBeenCalledWith('hidden.example.com');
    unmount();
  });

  it('visibilitychange 且状态为 hidden 时写入，可见时不写入', () => {
    const { params } = makeParams();
    const { unmount } = renderHook(() => useAutosave(params));

    Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'visible' });
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(mocks.writeAutosave).not.toHaveBeenCalled();

    Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'hidden' });
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(mocks.writeAutosave).toHaveBeenCalledWith('a.example.com');
    unmount();
  });

  it('隐藏期间写入失败不弹 toast，定时保存失败才提示 autosaveFailed', async () => {
    mocks.writeAutosave.mockResolvedValue({ ok: false, reason: 'unavailable' });
    const { params, showToast } = makeParams();
    const { unmount } = renderHook(() => useAutosave(params));

    act(() => {
      window.dispatchEvent(new Event('pagehide'));
    });
    await act(async () => {
      await flush();
    });
    expect(mocks.writeAutosave).toHaveBeenCalledTimes(1);
    expect(showToast).not.toHaveBeenCalled();

    await act(async () => {
      vi.advanceTimersByTime(30000);
      await flush();
    });
    expect(mocks.writeAutosave).toHaveBeenCalledTimes(2);
    expect(showToast).toHaveBeenCalledWith('autosaveFailed');
    unmount();
  });

  it('卸载后移除监听，不再触发写入', () => {
    const { params } = makeParams();
    const { unmount } = renderHook(() => useAutosave(params));
    unmount();

    act(() => {
      window.dispatchEvent(new Event('pagehide'));
      document.dispatchEvent(new Event('visibilitychange'));
    });

    expect(mocks.writeAutosave).not.toHaveBeenCalled();
  });

  it('输入为空时不写入', () => {
    const { params } = makeParams('   ');
    const { unmount } = renderHook(() => useAutosave(params));

    act(() => {
      window.dispatchEvent(new Event('pagehide'));
    });

    expect(mocks.writeAutosave).not.toHaveBeenCalled();
    unmount();
  });

  it('未真实编辑（预设/URL 拉取的清单）时，pagehide 与定时器均不写入草稿', async () => {
    const { params } = makeParams('preset.example.com', false);
    const { unmount } = renderHook(() => useAutosave(params));

    act(() => {
      window.dispatchEvent(new Event('pagehide'));
      Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'hidden' });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await act(async () => {
      vi.advanceTimersByTime(30000);
      await flush();
    });

    expect(mocks.writeAutosave).not.toHaveBeenCalled();
    unmount();
  });

  it('预设/URL 导入已接管编辑器时放弃在途草稿恢复（v3.23.34）', async () => {
    mocks.readAutosave.mockResolvedValue('draft.example.com');
    const { params } = makeParams('preset.example.com', false);
    params.sourceReplacedRef.current = true;
    const { unmount } = renderHook(() => useAutosave(params));
    await act(async () => { await flush(); });
    expect(params.setSourceInput).not.toHaveBeenCalled();
    expect(params.parseSourceData).not.toHaveBeenCalled();
    unmount();
  });
});
