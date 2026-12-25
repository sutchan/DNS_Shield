// src/hooks/__tests__/useDomainData.userEdit.test.ts v3.23.28
// @vitest-environment jsdom
// 用户编辑/清空与行号槽位回归：加载期间真实编辑优先于远端；清空与去重同步刷新行号。
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act } from 'react';
import { renderHook } from '../../test-utils/renderHook';
import { useDomainData } from '../useDomainData';
import {
  fetchWithCacheMock, resetDomainDataMocks, advance, deferred, mutableRef,
} from '../../test-utils/domainDataTestKit';

vi.mock('../../utils/cachedFetch', () => ({ fetchWithCache: vi.fn() }));
vi.mock('../../browser/autosaveStorage', () => ({
  isValidAutosave: vi.fn(),
  writeAutosave: vi.fn(),
  clearAutosave: vi.fn(),
  readAutosave: vi.fn(),
  readAutosaveTime: vi.fn(),
}));
vi.mock('../../utils/parser', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../utils/parser')>();
  return { ...actual, parseSource: vi.fn(actual.parseSource) };
});

beforeEach(() => {
  vi.useFakeTimers();
  resetDomainDataMocks();
});
afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = '';
});

describe('useDomainData · 用户编辑保护与行号同步', () => {
  it('加载期间用户真实编辑不被远端结果覆盖', async () => {
    const remote = deferred<string | null>();
    fetchWithCacheMock.mockReturnValue(remote.promise);
    const { result, unmount } = renderHook(() => useDomainData(vi.fn()));
    await advance(0);

    act(() => {
      result.current.handleSourceInput({
        target: { value: 'my.example.com' }
      } as React.ChangeEvent<HTMLTextAreaElement>);
    });
    await act(async () => {
      remote.resolve('remote.example.com');
      await remote.promise;
      await Promise.resolve();
    });
    expect(result.current.sourceInput).toBe('my.example.com');
    unmount();
  });

  it('清空后行号槽位复位为 1 行', async () => {
    fetchWithCacheMock.mockResolvedValue(null);
    const { result, unmount } = renderHook(() => useDomainData(vi.fn()));
    await advance(0);

    const lineNumbers = document.createElement('div');
    document.body.appendChild(lineNumbers);
    mutableRef(result.current.lineNumbersRef).current = lineNumbers;

    act(() => {
      result.current.handleSourceInput({
        target: { value: 'a.example.com\nb.example.com' }
      } as React.ChangeEvent<HTMLTextAreaElement>);
    });
    expect(lineNumbers.textContent).toBe('1\n2');

    act(() => { result.current.clearAll(); });
    expect(result.current.sourceInput).toBe('');
    expect(lineNumbers.textContent).toBe('1');
    unmount();
  });
});
