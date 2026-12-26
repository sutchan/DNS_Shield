// src/browser/__tests__/autosaveLegacyDraft.test.ts v3.23.34
// @vitest-environment jsdom
// 旧版无编辑标记草稿清理契约（v3.23.34）：旧版草稿可能夹带上游预设清单并覆盖内置数据，
// 读取时不再恢复并自动清理；新草稿只写用户编辑专用键。
import { describe, it, expect, vi, beforeEach } from 'vitest';

const mocks = vi.hoisted(() => ({
  idbGet: vi.fn(),
  idbSet: vi.fn(),
  idbDelete: vi.fn(),
}));

vi.mock('../idb', () => ({
  idbGet: mocks.idbGet,
  idbSet: mocks.idbSet,
  idbDelete: mocks.idbDelete,
  STORE_KV: 'kv',
}));

const {
  readAutosave,
  writeAutosave,
  clearAutosave,
  AUTOSAVE_KEY,
  LEGACY_AUTOSAVE_KEY,
  AUTOSAVE_TIME_KEY,
} = await import('../autosaveStorage');

const { idbGet, idbSet, idbDelete } = mocks;

beforeEach(() => {
  idbGet.mockReset();
  idbSet.mockReset().mockResolvedValue(true);
  idbDelete.mockReset().mockResolvedValue(true);
  localStorage.clear();
});

describe('旧版无标记草稿清理（v3.23.34）', () => {
  it('IndexedDB 旧键草稿不恢复，并清理旧键与旧时间戳', async () => {
    idbGet.mockImplementation(async (_store: string, key: string) =>
      key === LEGACY_AUTOSAVE_KEY ? 'old-adguard-preset.example.com' : null
    );
    localStorage.setItem(LEGACY_AUTOSAVE_KEY, 'old-adguard-preset.example.com');
    localStorage.setItem(AUTOSAVE_TIME_KEY, '1700000000000');

    await expect(readAutosave()).resolves.toBeNull();
    expect(idbDelete).toHaveBeenCalledWith('kv', LEGACY_AUTOSAVE_KEY);
    expect(idbDelete).toHaveBeenCalledWith('kv', AUTOSAVE_TIME_KEY);
    expect(localStorage.getItem(LEGACY_AUTOSAVE_KEY)).toBeNull();
    expect(localStorage.getItem(AUTOSAVE_TIME_KEY)).toBeNull();
  });

  it('localStorage 旧键草稿不恢复也不迁移，并自动删除', async () => {
    idbGet.mockResolvedValue(null);
    localStorage.setItem(LEGACY_AUTOSAVE_KEY, 'old-preset.example.com');

    await expect(readAutosave()).resolves.toBeNull();
    expect(idbSet).not.toHaveBeenCalled();
    expect(localStorage.getItem(LEGACY_AUTOSAVE_KEY)).toBeNull();
  });

  it('完全没有草稿时不做任何清理写入', async () => {
    idbGet.mockResolvedValue(null);
    await expect(readAutosave()).resolves.toBeNull();
    expect(idbDelete).not.toHaveBeenCalled();
  });

  it('新键草稿可正常读回，且写入新键时清理旧键', async () => {
    const store = new Map<string, unknown>();
    idbGet.mockImplementation(async (_s: string, key: string) => store.get(key) ?? null);
    idbSet.mockImplementation(async (_s: string, key: string, value: unknown) => {
      store.set(key, value);
      return true;
    });
    store.set(LEGACY_AUTOSAVE_KEY, 'old-preset.example.com');
    localStorage.setItem(LEGACY_AUTOSAVE_KEY, 'old-preset.example.com');

    await expect(writeAutosave('user-edit.example.com')).resolves.toEqual({ ok: true });
    expect(store.get(AUTOSAVE_KEY)).toBe('user-edit.example.com');
    expect(idbDelete).toHaveBeenCalledWith('kv', LEGACY_AUTOSAVE_KEY);
    expect(localStorage.getItem(LEGACY_AUTOSAVE_KEY)).toBeNull();
    await expect(readAutosave()).resolves.toBe('user-edit.example.com');
  });

  it('降级 localStorage 写入新键并清理旧键', async () => {
    idbSet.mockResolvedValue(false);
    localStorage.setItem(LEGACY_AUTOSAVE_KEY, 'old-preset.example.com');

    await expect(writeAutosave('fallback.example.com')).resolves.toEqual({ ok: true });
    expect(localStorage.getItem(AUTOSAVE_KEY)).toBe('fallback.example.com');
    expect(localStorage.getItem(LEGACY_AUTOSAVE_KEY)).toBeNull();
  });

  it('clearAutosave 同时删除新旧键与时间戳', async () => {
    localStorage.setItem(AUTOSAVE_KEY, 'a.example.com');
    localStorage.setItem(LEGACY_AUTOSAVE_KEY, 'old.example.com');
    localStorage.setItem(AUTOSAVE_TIME_KEY, '1700000000000');

    await clearAutosave();

    expect(idbDelete).toHaveBeenCalledWith('kv', AUTOSAVE_KEY);
    expect(idbDelete).toHaveBeenCalledWith('kv', LEGACY_AUTOSAVE_KEY);
    expect(idbDelete).toHaveBeenCalledWith('kv', AUTOSAVE_TIME_KEY);
    expect(localStorage.getItem(AUTOSAVE_KEY)).toBeNull();
    expect(localStorage.getItem(LEGACY_AUTOSAVE_KEY)).toBeNull();
    expect(localStorage.getItem(AUTOSAVE_TIME_KEY)).toBeNull();
  });
});
