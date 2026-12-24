// @vitest-environment jsdom
// src/browser/__tests__/idb.test.ts v3.23.0
// 覆盖 IndexedDB 封装的三类路径：环境不可用降级、正常读写删、打开/事务失败重置单例。
// jsdom 不提供 indexedDB，这里用最小 fake 实现（Map 支撑的 objectStore + 异步 request），
// 既能验证成功路径，也能验证 T-AUD-M08 要求的「失败后重置单例可重试」。
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  DB_NAME,
  DB_VERSION,
  STORE_KV,
  STORE_HTTP,
  idbGet,
  idbSet,
  idbDelete,
  __resetIdbForTest,
} from '.././idb';

type Handler = (() => void) | null;

class FakeRequest {
  onsuccess: Handler = null;
  onerror: Handler = null;
  onupgradeneeded: Handler = null;
  onblocked: Handler = null;
  result: unknown = undefined;
}

interface FakeStoreState {
  data: Map<string, unknown>;
}

class FakeTransaction {
  oncomplete: Handler = null;
  onerror: Handler = null;
  onabort: Handler = null;
  private readonly stores: Map<string, FakeStoreState>;

  constructor(stores: Map<string, FakeStoreState>) {
    this.stores = stores;
  }

  objectStore(name: string) {
    const state = this.stores.get(name);
    if (!state) throw new Error(`missing store: ${name}`);
    const complete = () => setTimeout(() => this.oncomplete?.(), 0);
    return {
      get: (key: string) => {
        const req = new FakeRequest();
        setTimeout(() => { req.result = state.data.get(key); req.onsuccess?.(); }, 0);
        return req;
      },
      put: (value: unknown, key: string) => {
        state.data.set(key, value);
        complete();
        return new FakeRequest();
      },
      delete: (key: string) => {
        state.data.delete(key);
        complete();
        return new FakeRequest();
      },
    };
  }
}

interface FakeDbOptions {
  /** open 时触发 onerror（模拟配额/安全策略拒绝） */
  failOnOpen?: boolean;
  /** 已存在的 store，默认 kv + httpCache */
  stores?: string[];
}

const makeFakeDb = ({ failOnOpen = false, stores = [STORE_KV, STORE_HTTP] }: FakeDbOptions = {}) => {
  const storeStates = new Map<string, FakeStoreState>(stores.map((name) => [name, { data: new Map() }]));
  const opened: string[] = [];
  const open = vi.fn((name: string, version: number) => {
    opened.push(`${name}@${version}`);
    const req = new FakeRequest();
    setTimeout(() => {
      if (failOnOpen) { req.onerror?.(); return; }
      // 真实 IndexedDB 在 onupgradeneeded 阶段已可通过 req.result 访问连接
      req.result = {
        objectStoreNames: { contains: (store: string) => storeStates.has(store) },
        createObjectStore: (store: string) => { storeStates.set(store, { data: new Map() }); },
        transaction: (store: string) => {
          if (!storeStates.has(store)) throw new Error('NotFoundError');
          return new FakeTransaction(storeStates);
        },
      };
      req.onupgradeneeded?.();
      req.onsuccess?.();
    }, 0);
    return req;
  });
  return { open, opened, storeStates };
};

const g = globalThis as unknown as { indexedDB?: unknown; window?: unknown };

describe('idb · 环境不可用时降级', () => {
  beforeEach(() => { __resetIdbForTest(); delete g.indexedDB; });
  afterEach(() => { delete g.indexedDB; __resetIdbForTest(); });

  it('没有 indexedDB 时读返回 null、写与删返回 false', async () => {
    await expect(idbGet(STORE_KV, 'k')).resolves.toBeNull();
    await expect(idbSet(STORE_KV, 'k', 'v')).resolves.toBe(false);
    await expect(idbDelete(STORE_KV, 'k')).resolves.toBe(false);
  });
});

describe('idb · 正常读写删', () => {
  let fake: ReturnType<typeof makeFakeDb>;

  beforeEach(() => {
    __resetIdbForTest();
    fake = makeFakeDb();
    g.indexedDB = { open: fake.open };
  });
  afterEach(() => { delete g.indexedDB; __resetIdbForTest(); });

  it('单例复用：多次操作只 open 一次，且使用约定的库名与版本', async () => {
    await idbSet(STORE_KV, 'a', 1);
    await idbGet(STORE_KV, 'a');
    await idbDelete(STORE_KV, 'a');
    expect(fake.open).toHaveBeenCalledTimes(1);
    expect(fake.opened[0]).toBe(`${DB_NAME}@${DB_VERSION}`);
  });

  it('写入后可读出，删除后读为 null', async () => {
    await expect(idbSet(STORE_KV, 'draft', 'example.com')).resolves.toBe(true);
    await expect(idbGet(STORE_KV, 'draft')).resolves.toBe('example.com');
    await expect(idbDelete(STORE_KV, 'draft')).resolves.toBe(true);
    await expect(idbGet(STORE_KV, 'draft')).resolves.toBeNull();
  });

  it('不存在的键读出 null', async () => {
    await expect(idbGet(STORE_HTTP, 'missing')).resolves.toBeNull();
  });

  it('事务创建失败时读写删都安全降级', async () => {
    await expect(idbGet('not-exist-store', 'k')).resolves.toBeNull();
    await expect(idbSet('not-exist-store', 'k', 1)).resolves.toBe(false);
    await expect(idbDelete('not-exist-store', 'k')).resolves.toBe(false);
  });
});

describe('idb · 打开失败后的单例重置（T-AUD-M08）', () => {
  afterEach(() => { delete g.indexedDB; __resetIdbForTest(); });

  it('open 触发 onerror 后返回 null，且下次调用会重新尝试打开', async () => {
    __resetIdbForTest();
    const failing = makeFakeDb({ failOnOpen: true });
    g.indexedDB = { open: failing.open };

    await expect(idbGet(STORE_KV, 'k')).resolves.toBeNull();
    expect(failing.open).toHaveBeenCalledTimes(1);

    // 恢复后应能成功——证明失败未把单例永久钉成 null
    const healthy = makeFakeDb();
    g.indexedDB = { open: healthy.open };
    await expect(idbSet(STORE_KV, 'k', 'v')).resolves.toBe(true);
    expect(healthy.open).toHaveBeenCalledTimes(1);
  });

  it('open 同步抛错时降级为 null 并可重试', async () => {
    __resetIdbForTest();
    let attempt = 0;
    g.indexedDB = {
      open: vi.fn(() => {
        attempt += 1;
        if (attempt === 1) throw new Error('SecurityError');
        return makeFakeDb().open(DB_NAME, DB_VERSION);
      }),
    };

    await expect(idbGet(STORE_KV, 'k')).resolves.toBeNull();
    await expect(idbSet(STORE_KV, 'k', 'v')).resolves.toBe(true);
    expect(attempt).toBe(2);
  });
});
