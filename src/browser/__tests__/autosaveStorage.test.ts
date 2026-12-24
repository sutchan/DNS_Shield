// src/browser/__tests__/autosaveStorage.test.ts v3.23.3
// @vitest-environment jsdom
// 自动保存存储层契约：合法草稿校验（含 T-AUD-L05 纯空白草稿拒绝）、
// IndexedDB 优先与 localStorage 降级/迁移、写入失败必须显式返回（T-AUD-H04）。
// v3.23.0：补齐读写删四条主路径——此前只测了 isValidAutosave，分支覆盖率仅 21%。
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const mocks = vi.hoisted(() => ({
  idbGet: vi.fn(),
  idbSet: vi.fn(),
  idbDelete: vi.fn(),
}));

vi.mock('.././idb', () => ({
  idbGet: mocks.idbGet,
  idbSet: mocks.idbSet,
  idbDelete: mocks.idbDelete,
  STORE_KV: 'kv',
}));

const {
  isValidAutosave,
  AUTOSAVE_MAX_LENGTH,
  LEGACY_MAX_LENGTH,
  AUTOSAVE_KEY,
  AUTOSAVE_TIME_KEY,
  readAutosave,
  readAutosaveTime,
  writeAutosave,
  clearAutosave,
} = await import('.././autosaveStorage');

const { idbGet, idbSet, idbDelete } = mocks;

describe('isValidAutosave', () => {
  it('接受非空且长度在上限内的字符串', () => {
    expect(isValidAutosave('a.example.com')).toBe(true);
    expect(isValidAutosave('a'.repeat(AUTOSAVE_MAX_LENGTH))).toBe(true);
  });

  it('拒绝非字符串、空串与超长内容', () => {
    expect(isValidAutosave(null)).toBe(false);
    expect(isValidAutosave(123)).toBe(false);
    expect(isValidAutosave('')).toBe(false);
    expect(isValidAutosave('a'.repeat(AUTOSAVE_MAX_LENGTH + 1))).toBe(false);
  });

  // T-AUD-L05：纯空白草稿无恢复价值，且会在异步恢复时覆盖用户输入
  it('拒绝纯空白草稿（T-AUD-L05）', () => {
    expect(isValidAutosave('   ')).toBe(false);
    expect(isValidAutosave('\n\t  \n')).toBe(false);
  });
});

describe('readAutosave · IndexedDB 优先与旧草稿迁移', () => {
  beforeEach(() => {
    idbGet.mockReset();
    idbSet.mockReset().mockResolvedValue(true);
    localStorage.clear();
  });

  it('IndexedDB 命中合法正文时直接返回，不再看 localStorage', async () => {
    idbGet.mockResolvedValueOnce('idb.example.com');
    localStorage.setItem(AUTOSAVE_KEY, 'legacy.example.com');
    await expect(readAutosave()).resolves.toBe('idb.example.com');
    expect(idbGet).toHaveBeenCalledTimes(1);
  });

  it('两处都没有时返回 null', async () => {
    idbGet.mockResolvedValueOnce(null);
    await expect(readAutosave()).resolves.toBeNull();
  });

  it('IndexedDB 存的是空白脏数据时回退 localStorage', async () => {
    idbGet.mockResolvedValueOnce('   ').mockResolvedValueOnce(null);
    localStorage.setItem(AUTOSAVE_KEY, 'legacy.example.com');
    await expect(readAutosave()).resolves.toBe('legacy.example.com');
  });

  it('首次发现旧草稿时迁移进 IndexedDB 并打迁移标记', async () => {
    idbGet.mockResolvedValueOnce(null).mockResolvedValueOnce(undefined);
    localStorage.setItem(AUTOSAVE_KEY, 'legacy.example.com');

    await expect(readAutosave()).resolves.toBe('legacy.example.com');
    expect(idbSet).toHaveBeenCalledTimes(2);
    expect(idbSet).toHaveBeenNthCalledWith(1, 'kv', AUTOSAVE_KEY, 'legacy.example.com');
    expect(idbSet).toHaveBeenNthCalledWith(2, 'kv', 'dnsShield_autosave_migrated', true);
  });

  it('已迁移过（标记存在）时不重复搬运', async () => {
    idbGet.mockResolvedValueOnce(null).mockResolvedValueOnce(true);
    localStorage.setItem(AUTOSAVE_KEY, 'legacy.example.com');

    await expect(readAutosave()).resolves.toBe('legacy.example.com');
    expect(idbSet).not.toHaveBeenCalled();
  });

  it('localStorage 旧值超过 5MB 上限时不迁移', async () => {
    idbGet.mockResolvedValueOnce(null);
    // jsdom 的 localStorage 自身有 5MB 配额，直接写入会抛错，故用 spy 模拟读到超长旧值
    const oversize = 'a'.repeat(LEGACY_MAX_LENGTH + 1);
    vi.spyOn(Storage.prototype, 'getItem').mockReturnValue(oversize);
    await expect(readAutosave()).resolves.toBeNull();
    expect(idbSet).not.toHaveBeenCalled();
    vi.restoreAllMocks();
  });
});

describe('readAutosaveTime · 时间戳回填', () => {
  beforeEach(() => {
    idbGet.mockReset();
    idbSet.mockReset().mockResolvedValue(true);
    localStorage.clear();
  });

  it('IndexedDB 中的时间戳合法时直接返回', async () => {
    idbGet.mockResolvedValueOnce('1700000000000');
    await expect(readAutosaveTime()).resolves.toBe(1700000000000);
    expect(idbSet).not.toHaveBeenCalled();
  });

  it('IndexedDB 非法而 localStorage 合法时回填并返回', async () => {
    idbGet.mockResolvedValueOnce('not-a-number');
    localStorage.setItem(AUTOSAVE_TIME_KEY, '1700000000001');

    await expect(readAutosaveTime()).resolves.toBe(1700000000001);
    expect(idbSet).toHaveBeenCalledWith('kv', AUTOSAVE_TIME_KEY, '1700000000001');
  });

  it('两处都没有合法时间戳时返回 null', async () => {
    idbGet.mockResolvedValueOnce(null);
    localStorage.setItem(AUTOSAVE_TIME_KEY, 'abc');
    await expect(readAutosaveTime()).resolves.toBeNull();
    expect(idbSet).not.toHaveBeenCalled();
  });
});

describe('writeAutosave · 失败必须显式返回（T-AUD-H04）', () => {
  beforeEach(() => {
    idbSet.mockReset();
    localStorage.clear();
  });

  it('正文与时间戳都写进 IndexedDB 时返回 ok', async () => {
    idbSet.mockResolvedValueOnce(true).mockResolvedValueOnce(true);
    await expect(writeAutosave('a.example.com')).resolves.toEqual({ ok: true });
    expect(localStorage.getItem(AUTOSAVE_KEY)).toBeNull();
  });

  it('时间戳写入失败时用 localStorage 兜底，避免旧时间残留', async () => {
    idbSet.mockResolvedValueOnce(true).mockResolvedValueOnce(false);
    await expect(writeAutosave('a.example.com')).resolves.toEqual({ ok: true });
    // 读侧优先 IndexedDB；旧值仍在时会被这行覆盖兜底
    expect(Number(localStorage.getItem(AUTOSAVE_TIME_KEY))).toBeGreaterThan(0);
  });

  it('IndexedDB 失败且内容超过 5MB 时返回 oversize', async () => {
    idbSet.mockResolvedValueOnce(false);
    await expect(writeAutosave('a'.repeat(LEGACY_MAX_LENGTH + 1)))
      .resolves.toEqual({ ok: false, reason: 'oversize' });
  });

  it('IndexedDB 失败时降级写 localStorage', async () => {
    idbSet.mockResolvedValueOnce(false);
    await expect(writeAutosave('fallback.example.com')).resolves.toEqual({ ok: true });
    expect(localStorage.getItem(AUTOSAVE_KEY)).toBe('fallback.example.com');
    expect(Number(localStorage.getItem(AUTOSAVE_TIME_KEY))).toBeGreaterThan(0);
  });
});

describe('writeAutosave · localStorage 也失败', () => {
  beforeEach(() => {
    idbSet.mockReset().mockResolvedValue(false);
    localStorage.clear();
  });

  afterEach(() => { vi.restoreAllMocks(); });

  it('两处存储都不可用时返回 unavailable', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    await expect(writeAutosave('x.example.com')).resolves.toEqual({ ok: false, reason: 'unavailable' });
  });
});

describe('clearAutosave · 两处同时清理', () => {
  it('IndexedDB 与 localStorage 的正文、时间戳都被删除', async () => {
    idbDelete.mockReset().mockResolvedValue(true);
    localStorage.setItem(AUTOSAVE_KEY, 'a.example.com');
    localStorage.setItem(AUTOSAVE_TIME_KEY, '1700000000000');

    await clearAutosave();

    expect(idbDelete).toHaveBeenCalledWith('kv', AUTOSAVE_KEY);
    expect(idbDelete).toHaveBeenCalledWith('kv', AUTOSAVE_TIME_KEY);
    expect(localStorage.getItem(AUTOSAVE_KEY)).toBeNull();
    expect(localStorage.getItem(AUTOSAVE_TIME_KEY)).toBeNull();
  });
});
