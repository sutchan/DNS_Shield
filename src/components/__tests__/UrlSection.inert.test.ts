// @vitest-environment jsdom
// v3.23.0 回归（React 19）：inert 已成为正式布尔属性，运行时不再对布尔值告警。
// 历史：v3.20.2 在 React 18 下必须传空字符串，否则触发
// "Received `true` for a non-boolean attribute" 警告；本次升级后该约束消失，
// 用例改为锁定「布尔写法直接生效且无告警」这一新基线。
import { describe, it, expect, vi, afterEach } from 'vitest';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import React from 'react';

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;

const renderDiv = (inert: boolean | undefined) => {
  const host = document.createElement('div');
  document.body.appendChild(host);
  const root = createRoot(host);
  act(() => {
    root.render(React.createElement('div', { id: 'target', inert }, 'x'));
  });
  return { host, unmount: () => { act(() => root.unmount()); host.remove(); } };
};

describe('React 19 inert 布尔属性', () => {
  afterEach(() => { vi.restoreAllMocks(); document.body.innerHTML = ''; });

  it('布尔 true 直接渲染 inert 且不产生非布尔属性告警', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { host, unmount } = renderDiv(true);
    expect(host.querySelector('#target')!.hasAttribute('inert')).toBe(true);
    expect(spy.mock.calls.flat().join(' ')).not.toMatch(/non-boolean attribute/);
    unmount();
  });

  it('布尔 false 不渲染 inert 属性且不告警', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { host, unmount } = renderDiv(false);
    expect(host.querySelector('#target')!.hasAttribute('inert')).toBe(false);
    expect(spy).not.toHaveBeenCalled();
    unmount();
  });

  it('传 undefined 不渲染 inert 属性且不告警', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { host, unmount } = renderDiv(undefined);
    expect(host.querySelector('#target')!.hasAttribute('inert')).toBe(false);
    expect(spy).not.toHaveBeenCalled();
    unmount();
  });
});
