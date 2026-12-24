// src/components/__tests__/InputPanel.loading.test.ts v3.23.14
// 首屏加载态契约：加载中统计区以占位符「—」替代 0，并展示加载提示，编辑器显示加载遮罩；
// 加载完成后恢复真实统计、移除加载提示与遮罩。防止「先显示 0 再跳变为真实值」的闪变回归。
// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import React from 'react';
import InputPanel from '../InputPanel';
import type { InputPanelProps } from '../InputPanel.types';
import { AppProvider } from '../../context/AppContext';
import { getTranslation } from '../../utils/i18n';

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;

const makeProps = (overrides: Partial<InputPanelProps> = {}): InputPanelProps => ({
  sourceInput: '',
  urls: [],
  isUrlSectionCollapsed: false,
  stats: {
    domainCount: 0,
    validCount: 0,
    commentCount: 20,
    blacklistCount: 495,
    whitelistCount: 232,
    customDnsCount: 0,
    totalLines: 912,
    invalidCount: 0
  },
  activePreset: '',
  lineNumbersRef: { current: null },
  sourceTextareaRef: { current: null },
  urlInput: '',
  setUrlInput: vi.fn(),
  toggleSection: vi.fn(),
  handleSourceInput: vi.fn(),
  syncScroll: vi.fn(),
  clearAll: vi.fn(),
  sortDomains: vi.fn(),
  generateRules: vi.fn(),
  dedupeDomains: vi.fn(),
  loadPreset: vi.fn(),
  fetchFromUrl: vi.fn(),
  addUrl: vi.fn(),
  sortUrls: vi.fn(),
  fetchAllUrls: vi.fn(),
  setUrls: vi.fn(),
  isLoading: true,
  progress: null,
  isProcessing: false,
  categoryAvailable: false,
  categoryIndex: new Map(),
  selectedCategories: new Set(),
  onToggleCategory: vi.fn(),
  onClearCategories: vi.fn(),
  ...overrides
});

const renderPanel = (props: InputPanelProps) => {
  const host = document.createElement('div');
  document.body.appendChild(host);
  const root = createRoot(host);
  // AppProvider 的 children 在类型上是必填 prop；测试里按 React 规范作为 createElement 第三参数传入
  const Provider = AppProvider as unknown as React.FC<{
    value: { t: ReturnType<typeof getTranslation> };
    children?: React.ReactNode;
  }>;
  act(() => {
    root.render(
      React.createElement(Provider, { value: { t: getTranslation('zh-cn') } },
        React.createElement(InputPanel, props)
      )
    );
  });
  return {
    host,
    unmount: () => {
      act(() => root.unmount());
      host.remove();
    }
  };
};

describe('InputPanel · 首屏加载态', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.clearAllMocks();
  });

  it('加载中：统计值显示占位符并出现加载提示与编辑器遮罩', () => {
    const { host, unmount } = renderPanel(makeProps({ isLoading: true }));
    expect(host.querySelector('#stats-bar')?.getAttribute('aria-busy')).toBe('true');
    expect(host.querySelector('#blacklistCount')?.textContent).toBe('—');
    expect(host.querySelector('#stats-loading')).not.toBeNull();
    expect(host.querySelector('#editor-loading')).not.toBeNull();
    expect(host.querySelector('#source-editor')?.getAttribute('aria-busy')).toBe('true');
    unmount();
  });

  it('加载完成：显示真实统计并移除加载提示与遮罩', () => {
    const { host, unmount } = renderPanel(makeProps({ isLoading: false }));
    expect(host.querySelector('#stats-bar')?.getAttribute('aria-busy')).toBe('false');
    expect(host.querySelector('#blacklistCount')?.textContent).toBe('495');
    expect(host.querySelector('#whitelistCount')?.textContent).toBe('232');
    expect(host.querySelector('#stats-loading')).toBeNull();
    expect(host.querySelector('#editor-loading')).toBeNull();
    expect(host.querySelector('#source-editor')?.getAttribute('aria-busy')).toBe('false');
    unmount();
  });
});
