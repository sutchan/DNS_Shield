// src/browser/__tests__/autosaveMigration.test.ts v3.23.31
// @vitest-environment jsdom
// v3.23.31：迁移标记仅在正文写入成功后落盘；超长正文写入前直接拒绝（不触达 IndexedDB）。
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

const { readAutosave, writeAutosave, AUTOSAVE_KEY, AUTOSAVE_MAX_LENGTH } = await import('../autosaveStorage');

const { idbGet, idbSet } = mocks;

describe('autosaveStorage · 迁移标记与写入上限（v3.23.31）', () => {
  beforeEach(() => {
    idbGet.mockReset();
    idbSet.mockReset();
    localStorage.clear();
  });

  it('正文迁移写入失败时绝不打迁移标记，下次挂载仍可重试', async () => {
    idbGet.mockResolvedValueOnce(null).mockResolvedValueOnce(undefined);
    idbSet.mockResolvedValueOnce(false);
    localStorage.setItem(AUTOSAVE_KEY, 'legacy.example.com');

    await expect(readAutosave()).resolves.toBe('legacy.example.com');
    expect(idbSet).toHaveBeenCalledTimes(1);
    expect(idbSet).toHaveBeenCalledWith('kv', AUTOSAVE_KEY, 'legacy.example.com');
  });

  it('正文写入成功后才打迁移标记', async () => {
    idbGet.mockResolvedValueOnce(null).mockResolvedValueOnce(undefined);
    idbSet.mockResolvedValueOnce(true).mockResolvedValueOnce(true);
    localStorage.setItem(AUTOSAVE_KEY, 'legacy.example.com');

    await expect(readAutosave()).resolves.toBe('legacy.example.com');
    expect(idbSet).toHaveBeenCalledTimes(2);
    expect(idbSet).toHaveBeenNthCalledWith(2, 'kv', 'dnsShield_autosave_migrated', true);
  });

  it('超过 50M 上限的正文直接返回 oversize，不触达 IndexedDB', async () => {
    const oversize = 'a'.repeat(AUTOSAVE_MAX_LENGTH + 1);
    await expect(writeAutosave(oversize)).resolves.toEqual({ ok: false, reason: 'oversize' });
    expect(idbSet).not.toHaveBeenCalled();
  });
});
