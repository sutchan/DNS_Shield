// src/utils/idb.ts v3.22.0
// 轻量 IndexedDB 封装：Promise 化读写，供自动保存与远程规则源缓存使用。
// 设计要点：
//   - 非浏览器环境（SSR）、隐私模式或配额禁用时统一降级为 null，由调用方回退 localStorage；
//   - 单例连接 + 惰性升级，避免重复 open 触发 onblocked；
//   - 所有 API 返回 Promise 且永不 reject，存储故障不阻断主流程。

export const DB_NAME = 'dns-shield';
export const DB_VERSION = 1;
/** 通用键值存储：自动保存草稿与时间戳 */
export const STORE_KV = 'kv';
/** 远程规则源缓存：正文 + ETag + 抓取时间 */
export const STORE_HTTP = 'httpCache';

let dbPromise: Promise<IDBDatabase | null> | null = null;

const isIndexedDbAvailable = (): boolean =>
  typeof window !== 'undefined' && typeof indexedDB !== 'undefined';

const openDb = (): Promise<IDBDatabase | null> => {
  if (!isIndexedDbAvailable()) return Promise.resolve(null);
  if (dbPromise) return dbPromise;
  // 同步失败（indexedDB.open 直接抛出）时，settle 会先把 dbPromise 清空；
  // 这里用 failedSync 阻止函数末尾再用同一个已失败 attempt 覆盖回去。
  let failedSync = false;
  const attempt = new Promise<IDBDatabase | null>((resolve) => {
    let settled = false;
    // T-AUD-M08：失败时必须重置单例，否则 dbPromise 永久 resolve(null)，
    // 后续每次读写都直接走降级路径，即使 IndexedDB 已恢复也永远不会重试。
    // v3.23.0：不能写成 `dbPromise === attempt` —— `indexedDB.open` 同步抛出时
    // catch 会先于 `const attempt = ...` 完成初始化执行，读 attempt 触发 TDZ
    // ReferenceError，异常会逃出「永不 reject」的契约。进入本函数时
    // dbPromise 必为 null（否则上面已 return），因此直接清空即可。
    const settle = (db: IDBDatabase | null, retryable = false) => {
      if (settled) return;
      settled = true;
      if (retryable) {
        dbPromise = null;
        failedSync = true;
      }
      resolve(db);
    };
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_KV)) db.createObjectStore(STORE_KV);
        if (!db.objectStoreNames.contains(STORE_HTTP)) db.createObjectStore(STORE_HTTP);
      };
      req.onsuccess = () => settle(req.result);
      // onerror：打开失败（配额/安全策略）；onblocked：旧连接占用导致升级阻塞。
      // 两者都属可重试失败，均需清空单例；语义通过 reason 注释区分。
      req.onerror = () => settle(null, true);
      req.onblocked = () => settle(null, true);
    } catch {
      settle(null, true);
    }
  });
  // 同步失败时 settle 已把 dbPromise 清空，这里不能再把失败的 attempt 写回单例。
  if (!failedSync) dbPromise = attempt;
  return attempt;
};

/** 读取键值；记录不存在或 IndexedDB 不可用时返回 null */
export const idbGet = async <T>(storeName: string, key: string): Promise<T | null> => {
  const db = await openDb();
  if (!db) return null;
  return new Promise<T | null>((resolve) => {
    try {
      const req = db.transaction(storeName, 'readonly').objectStore(storeName).get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
};

/** 写入键值；成功返回 true，配额超限等失败返回 false（调用方据此降级） */
export const idbSet = async (storeName: string, key: string, value: unknown): Promise<boolean> => {
  const db = await openDb();
  if (!db) return false;
  return new Promise<boolean>((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(value, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
      tx.onabort = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
};

/** 删除键值；成功返回 true */
export const idbDelete = async (storeName: string, key: string): Promise<boolean> => {
  const db = await openDb();
  if (!db) return false;
  return new Promise<boolean>((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
      tx.onabort = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
};

/** 仅供测试：重置连接单例，避免用例间共享连接 */
export const __resetIdbForTest = (): void => {
  dbPromise = null;
};
