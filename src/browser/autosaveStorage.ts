// src/browser/autosaveStorage.ts v3.23.34
// 自动保存存储层：以 IndexedDB 为主（突破 LocalStorage 5MB 上限，支撑超长规则列表），
// 不可用时（SSR / 隐私模式 / 配额超限）自动降级 localStorage，保证功能不中断。
// 读取时若 IndexedDB 尚无数据而 localStorage 存有同一新键草稿，会一次性迁移到 IndexedDB。
// v3.23.31：迁移标记仅在正文写入成功后打上（失败可重试）；写入前校验 50M 上限避免无谓搬运。
// v3.23.34：草稿改存用户编辑专用键 AUTOSAVE_KEY；旧版键 LEGACY_AUTOSAVE_KEY 无编辑标记，
//            可能夹带上游预设清单，读取时不再恢复并自动清理，避免打开页面覆盖内置数据。

import { idbGet, idbSet, idbDelete, STORE_KV } from './idb';

/** IndexedDB 通道的字符上限（远大于 localStorage 5MB） */
export const AUTOSAVE_MAX_LENGTH = 50_000_000;
/** 旧版 localStorage 通道上限，用于降级写入与旧数据迁移校验 */
export const LEGACY_MAX_LENGTH = 5_000_000;

/** 用户编辑草稿键：仅经 useAutosave 真实编辑或 saveDomains 写入 */
export const AUTOSAVE_KEY = 'dnsShield_autosave_user';
/** 旧版草稿键（v3.23.33 及之前，预设/URL 清单也会落盘）：仅用于读取时识别与清理 */
export const LEGACY_AUTOSAVE_KEY = 'dnsShield_autosave';
export const AUTOSAVE_TIME_KEY = 'dnsShield_autosave_time';
/** 迁移标记：确保旧 localStorage 草稿只迁移一次，避免每次挂载重复搬运 */
const MIGRATED_KEY = 'dnsShield_autosave_migrated';

// 校验自动保存内容是否为合法字符串且长度合理，拒绝脏数据。
// T-AUD-L05：纯空白草稿（"  \n"）无恢复价值，且会在网络往返期间覆盖用户输入，故一并拒绝。
export const isValidAutosave = (value: unknown): value is string => {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= AUTOSAVE_MAX_LENGTH;
};

// localStorage 安全读写（降级路径与迁移来源，隐私模式下静默失败）
const lsGet = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

/** 返回是否真正写入成功，供调用方向用户告警（T-AUD-H04） */
const lsSet = (key: string, value: string): boolean => {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
};

const lsDel = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch {
    /* 忽略 */
  }
};

const isLegacyValid = (value: unknown): value is string => {
  return typeof value === 'string' && value.length > 0 && value.length <= LEGACY_MAX_LENGTH;
};

// 解析时间戳：仅接受纯数字字符串，非法值返回 null
const parseTime = (raw: string | null): number | null => {
  if (raw && /^\d+$/.test(raw)) {
    return parseInt(raw, 10);
  }
  return null;
};

/** 清理旧版无编辑标记草稿：可能为上游预设大清单，禁止恢复覆盖内置数据 */
const clearLegacyDraft = async (): Promise<void> => {
  const legacyIdb = await idbGet<string>(STORE_KV, LEGACY_AUTOSAVE_KEY);
  const legacyLs = lsGet(LEGACY_AUTOSAVE_KEY);
  if (!legacyIdb && !legacyLs) return;
  await idbDelete(STORE_KV, LEGACY_AUTOSAVE_KEY);
  await idbDelete(STORE_KV, AUTOSAVE_TIME_KEY);
  lsDel(LEGACY_AUTOSAVE_KEY);
  lsDel(AUTOSAVE_TIME_KEY);
};

/**
 * 读取用户编辑草稿：IndexedDB 优先；miss 时回退 localStorage 的新键草稿，
 * 并在首次遇到时迁移进 IndexedDB。旧版无标记草稿不恢复并自动清理。
 */
export const readAutosave = async (): Promise<string | null> => {
  const fromIdb = await idbGet<string>(STORE_KV, AUTOSAVE_KEY);
  if (isValidAutosave(fromIdb)) {
    return fromIdb;
  }

  const legacy = lsGet(AUTOSAVE_KEY);
  if (isLegacyValid(legacy)) {
    const migrated = await idbGet<boolean>(STORE_KV, MIGRATED_KEY);
    if (!migrated) {
      // 仅正文写入成功才打迁移标记；失败时下次挂载仍会重试，避免草稿长期滞留在 localStorage
      const stored = await idbSet(STORE_KV, AUTOSAVE_KEY, legacy);
      if (stored) await idbSet(STORE_KV, MIGRATED_KEY, true);
    }
    return legacy;
  }

  await clearLegacyDraft();
  return null;
};

/** 读取并校验自动保存时间戳（IndexedDB 优先，旧值顺带回填） */
export const readAutosaveTime = async (): Promise<number | null> => {
  const idbTime = parseTime(await idbGet<string>(STORE_KV, AUTOSAVE_TIME_KEY));
  if (idbTime !== null) {
    return idbTime;
  }
  const legacyTime = parseTime(lsGet(AUTOSAVE_TIME_KEY));
  if (legacyTime !== null) {
    await idbSet(STORE_KV, AUTOSAVE_TIME_KEY, String(legacyTime));
  }
  return legacyTime;
};

/** 写入结果：失败必须显式返回，禁止静默丢数据（T-AUD-H04） */
export interface AutosaveWriteResult {
  ok: boolean;
  /** oversize：内容超出 localStorage 降级通道上限；unavailable：两处存储均写入失败 */
  reason?: 'oversize' | 'unavailable';
}

/**
 * 写入自动保存正文与时间戳：IndexedDB 失败时降级 localStorage。
 * 任一路径失败都返回结果而非 void，由调用方弹出用户可见告警。
 */
export const writeAutosave = async (text: string): Promise<AutosaveWriteResult> => {
  // 超过 IndexedDB 通道上限直接拒绝：既不会在主路径成功，也无法降级到 5MB 通道
  if (text.length > AUTOSAVE_MAX_LENGTH) return { ok: false, reason: 'oversize' };
  const now = Date.now().toString();
  const stored = await idbSet(STORE_KV, AUTOSAVE_KEY, text);
  if (stored) {
    // 新键草稿落盘后清理旧版无标记草稿，释放配额并防止后续误读
    await idbDelete(STORE_KV, LEGACY_AUTOSAVE_KEY);
    lsDel(LEGACY_AUTOSAVE_KEY);
    // 时间戳写入失败不应否定正文已保存，但也不能让旧时间戳留在原处：
    // 读取侧优先取 IndexedDB，若旧值仍在会显示错误的时间。失败时用 localStorage 覆盖兜底。
    const timeStored = await idbSet(STORE_KV, AUTOSAVE_TIME_KEY, now);
    if (!timeStored) lsSet(AUTOSAVE_TIME_KEY, now);
    return { ok: true };
  }
  // 降级路径仅能承载 5MB：超长内容明确返回 oversize，不再静默丢弃
  if (!isLegacyValid(text)) return { ok: false, reason: 'oversize' };
  const written = lsSet(AUTOSAVE_KEY, text);
  if (!written) return { ok: false, reason: 'unavailable' };
  lsDel(LEGACY_AUTOSAVE_KEY);
  lsSet(AUTOSAVE_TIME_KEY, now);
  return { ok: true };
};

/** 清除自动保存正文与时间戳（两处存储同时清理，含旧版键，避免旧内容复现） */
export const clearAutosave = async (): Promise<void> => {
  await idbDelete(STORE_KV, AUTOSAVE_KEY);
  await idbDelete(STORE_KV, LEGACY_AUTOSAVE_KEY);
  await idbDelete(STORE_KV, AUTOSAVE_TIME_KEY);
  lsDel(AUTOSAVE_KEY);
  lsDel(LEGACY_AUTOSAVE_KEY);
  lsDel(AUTOSAVE_TIME_KEY);
};
