// src/hooks/__tests__/useDomainData.sources.test.ts v3.23.23
// @vitest-environment jsdom
// 数据源加载契约：默认直接加载内置同源 /domains.txt（public/domains.txt），
// 环境变量覆写外部源时保留「外部源优先、同源兜底」与用户可见告警（T-P1-09）。
// （原 useDomainData.test.ts 按关注点拆分，本文件承接「源加载」分组）
import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest';
import { renderHook } from '../../test-utils/renderHook';
import { useDomainData } from '../useDomainData';
import {
  fetchWithCacheMock,
  isValidAutosaveMock,
  resetDomainDataMocks,
  advance,
} from '../../test-utils/domainDataTestKit';

const configMock = vi.hoisted(() => ({ domainsUrl: '/domains.txt' }));

vi.mock('../../config', () => ({
  config: configMock,
  SAME_ORIGIN_DOMAINS_URL: '/domains.txt'
}));

vi.mock('../../utils/cachedFetch', () => ({
  fetchWithCache: vi.fn()
}));

vi.mock('../../browser/autosaveStorage', () => ({
  isValidAutosave: vi.fn(),
  writeAutosave: vi.fn(),
  clearAutosave: vi.fn(),
  readAutosave: vi.fn(),
  readAutosaveTime: vi.fn()
}));

vi.mock('../../utils/parser', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../utils/parser')>();
  return { ...actual, parseSource: vi.fn(actual.parseSource) };
});

beforeEach(() => {
  vi.useFakeTimers();
  configMock.domainsUrl = '/domains.txt';
  resetDomainDataMocks();
});

afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
  vi.clearAllMocks();
  document.body.innerHTML = '';
});

describe('useDomainData · 内置/外部源加载', () => {
  it('默认加载内置同源 /domains.txt（对应 public/domains.txt）并解析', async () => {
    fetchWithCacheMock.mockImplementation(async (url: string) =>
      url === '/domains.txt' ? 'builtin.example.com\nbuiltin2.example.com' : null
    );
    const { result, unmount } = renderHook(() => useDomainData(vi.fn()));
    await advance(0);

    expect(result.current.sourceInput).toBe('builtin.example.com\nbuiltin2.example.com');
    expect(result.current.parsedData.domains).toEqual(['builtin.example.com', 'builtin2.example.com']);
    expect(fetchWithCacheMock).toHaveBeenCalledTimes(1);
    expect(fetchWithCacheMock).toHaveBeenCalledWith('/domains.txt');
    unmount();
  });

  // T-TEST-01：引用抖动曾让 useEffect([loadDomainData]) 每帧重跑，远端被反复拉取、
  // Worker 反复克隆大文本直至内存 5GB。此用例锁定「挂载只加载一次」契约。
  it('挂载后 loadDomainData 仅执行一次，定时器推进也不重复拉取（T-TEST-01）', async () => {
    fetchWithCacheMock.mockImplementation(async (url: string) =>
      url === '/domains.txt' ? 'memory.example.com' : null
    );
    const { unmount } = renderHook(() => useDomainData(vi.fn()));
    await advance(0);
    expect(fetchWithCacheMock).toHaveBeenCalledTimes(1);

    for (let i = 0; i < 5; i++) {
      await advance(30000);
    }
    expect(fetchWithCacheMock).toHaveBeenCalledTimes(1);
    unmount();
  });

  it('环境变量覆写外部源时优先加载外部源，不再回退同源', async () => {
    configMock.domainsUrl = 'https://remote.example.com/domains.txt';
    fetchWithCacheMock.mockImplementation(async (url: string) =>
      url.startsWith('https://') ? 'remote.example.com\nremote2.example.com' : null
    );
    const { result, unmount } = renderHook(() => useDomainData(vi.fn()));
    await advance(0);

    expect(result.current.sourceInput).toBe('remote.example.com\nremote2.example.com');
    expect(result.current.parsedData.domains).toEqual(['remote.example.com', 'remote2.example.com']);
    expect(fetchWithCacheMock).toHaveBeenCalledTimes(1);
    unmount();
  });

  it('外部源为空时回退同源 /domains.txt', async () => {
    configMock.domainsUrl = 'https://remote.example.com/domains.txt';
    fetchWithCacheMock.mockImplementation(async (url: string) =>
      url === '/domains.txt' ? 'local.example.com' : null
    );
    const { result, unmount } = renderHook(() => useDomainData(vi.fn()));
    await advance(0);

    expect(result.current.sourceInput).toBe('local.example.com');
    expect(fetchWithCacheMock).toHaveBeenCalledWith('/domains.txt');
    unmount();
  });

  it('外部源返回空白内容时同样回退同源', async () => {
    configMock.domainsUrl = 'https://remote.example.com/domains.txt';
    fetchWithCacheMock.mockImplementation(async (url: string) =>
      url === '/domains.txt' ? 'local.example.com' : '   \n  '
    );
    const { result, unmount } = renderHook(() => useDomainData(vi.fn()));
    await advance(0);

    expect(result.current.sourceInput).toBe('local.example.com');
    unmount();
  });

  it('默认内置源为空白时不再重复请求同源，并提示 domainsLoadFailed', async () => {
    fetchWithCacheMock.mockResolvedValue('   \n  ');
    isValidAutosaveMock.mockReturnValue(false);
    const showToast = vi.fn();
    const { result, unmount } = renderHook(() => useDomainData(showToast));
    await advance(0);

    expect(fetchWithCacheMock).toHaveBeenCalledTimes(1);
    expect(showToast).toHaveBeenCalledWith('domainsLoadFailed');
    expect(result.current.sourceInput).toBe('');
    unmount();
  });

  it('外部源抛错时吞掉异常并复位 isLoading', async () => {
    fetchWithCacheMock.mockRejectedValue(new Error('network down'));
    const { result, unmount } = renderHook(() => useDomainData(vi.fn()));
    await advance(0);

    expect(result.current.isLoading).toBe(false);
    expect(result.current.sourceInput).toBe('');
    unmount();
  });

  it('外部源与同源兜底均为空时提示 domainsLoadFailed（用户可感知，T-P1-09）', async () => {
    configMock.domainsUrl = 'https://remote.example.com/domains.txt';
    fetchWithCacheMock.mockResolvedValue(null);
    isValidAutosaveMock.mockReturnValue(false);
    const showToast = vi.fn();
    const { unmount } = renderHook(() => useDomainData(showToast));
    await advance(0);

    expect(showToast).toHaveBeenCalledWith('domainsLoadFailed');
    expect(fetchWithCacheMock).toHaveBeenCalledTimes(2);
    unmount();
  });

  it('源抛错时提示 domainsLoadFailed 且保持空状态（T-P1-09）', async () => {
    fetchWithCacheMock.mockRejectedValue(new Error('network down'));
    const showToast = vi.fn();
    const { result, unmount } = renderHook(() => useDomainData(showToast));
    await advance(0);

    expect(showToast).toHaveBeenCalledWith('domainsLoadFailed');
    expect(result.current.isLoading).toBe(false);
    expect(result.current.sourceInput).toBe('');
    unmount();
  });

  it('源内容非法（非字符串/空串）时不写入', async () => {
    fetchWithCacheMock.mockResolvedValue(null);
    isValidAutosaveMock.mockReturnValue(false);
    const { result, unmount } = renderHook(() => useDomainData(vi.fn()));
    await advance(0);

    expect(result.current.sourceInput).toBe('');
    unmount();
  });

  it('首屏挂载初始即为加载态，数据落地后复位（v3.23.14）', async () => {
    fetchWithCacheMock.mockResolvedValue('initial.example.com');
    const { result, unmount } = renderHook(() => useDomainData(vi.fn()));
    // 挂载瞬间（数据尚未返回）已处于加载态：UI 据此展示占位符而非 0
    expect(result.current.isLoading).toBe(true);
    await advance(0);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.sourceInput).toBe('initial.example.com');
    unmount();
  });
});
