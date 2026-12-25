// src/hooks/__tests__/useModalExitMount.test.ts v3.23.28
// @vitest-environment jsdom
// 弹窗退出动画延迟卸载契约：打开立即挂载、关闭延迟卸载、重开取消卸载。
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useModalExitMount } from '../useModalExitMount';

function setup(initialOpen: boolean, delay?: number) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  let current = initialOpen;
  let mounted = false;

  function Probe() {
    mounted = useModalExitMount(current, delay);
    return null;
  }

  const render = () => act(() => { root.render(createElement(Probe)); });
  render();

  return {
    get mounted() { return mounted; },
    setOpen(next: boolean) { current = next; render(); },
    unmount() {
      act(() => { root.unmount(); });
      container.remove();
    },
  };
}

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = '';
});

describe('useModalExitMount', () => {
  it('open 为 true 时立即挂载', () => {
    const h = setup(true);
    expect(h.mounted).toBe(true);
    h.unmount();
  });

  it('open 为 false 时保持卸载', () => {
    const h = setup(false);
    expect(h.mounted).toBe(false);
    h.unmount();
  });

  it('open 由 false→true 的首帧即挂载，确保 useModalA11y 能聚焦关闭按钮', () => {
    const h = setup(false);
    h.setOpen(true);
    expect(h.mounted).toBe(true);
    h.unmount();
  });

  it('关闭后延迟 200ms 卸载，期间保持挂载以播放退出动画', () => {
    const h = setup(true);
    h.setOpen(false);
    expect(h.mounted).toBe(true);
    act(() => { vi.advanceTimersByTime(199); });
    expect(h.mounted).toBe(true);
    act(() => { vi.advanceTimersByTime(1); });
    expect(h.mounted).toBe(false);
    h.unmount();
  });

  it('延迟期间重新打开会取消卸载定时器', () => {
    const h = setup(true);
    h.setOpen(false);
    act(() => { vi.advanceTimersByTime(100); });
    h.setOpen(true);
    act(() => { vi.advanceTimersByTime(300); });
    expect(h.mounted).toBe(true);
    h.unmount();
  });

  it('支持自定义延迟', () => {
    const h = setup(true, 50);
    h.setOpen(false);
    act(() => { vi.advanceTimersByTime(50); });
    expect(h.mounted).toBe(false);
    h.unmount();
  });
});
