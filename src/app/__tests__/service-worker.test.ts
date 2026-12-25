// src/app/__tests__/service-worker.test.ts v3.23.28
// Service Worker 缓存策略契约测试（vm 沙箱执行 public/service-worker.js）：
// 数据文件（.txt/.conf/.yaml/.db）与页面导航必须 network-first（修复旧缓存返回旧版本/旧分类计数），
// 离线时回退缓存；静态资源保持 cache-first；缓存名升级后激活阶段清理旧缓存。
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { describe, it, expect, vi } from 'vitest';

const SW_PATH = path.resolve(__dirname, '../../../public/service-worker.js');
const ORIGIN = 'https://dns.example';

type RequestLike = { url: string; method: string; mode?: string };

const makeBasicResponse = (body: string, status = 200): Response => {
  const res = new Response(body, { status });
  // Node 内置 Response 的 type 固定为 'default'，这里模拟浏览器同源响应的 'basic'
  Object.defineProperty(res, 'type', { value: 'basic' });
  return res;
};

const toUrl = (req: RequestLike | string): string =>
  typeof req === 'string' ? new URL(req, ORIGIN).href : req.url;

const createHarness = (fetchImpl?: (req: RequestLike) => Promise<Response>) => {
  const store = new Map<string, Map<string, Response>>();
  const ensureBucket = (name: string) => {
    if (!store.has(name)) store.set(name, new Map());
    return store.get(name)!;
  };

  const cacheApi = {
    async open(name: string) {
      const bucket = ensureBucket(name);
      return {
        async match(req: RequestLike | string) {
          const hit = bucket.get(toUrl(req));
          return hit ? hit.clone() : undefined;
        },
        async put(req: RequestLike | string, res: Response) {
          bucket.set(toUrl(req), res);
        },
        async addAll(urls: string[]) {
          for (const url of urls) {
            bucket.set(new URL(url, ORIGIN).href, makeBasicResponse(`precache:${url}`));
          }
        },
      };
    },
    async match(req: RequestLike | string) {
      const target = toUrl(req);
      for (const bucket of store.values()) {
        const hit = bucket.get(target);
        if (hit) return hit.clone();
      }
      return undefined;
    },
    async keys() {
      return [...store.keys()];
    },
    async delete(name: string) {
      return store.delete(name);
    },
  };

  const listeners = new Map<string, (event: Record<string, unknown>) => void>();
  const self = {
    location: { origin: ORIGIN },
    addEventListener(type: string, fn: (event: Record<string, unknown>) => void) {
      listeners.set(type, fn);
    },
    skipWaiting: () => undefined,
    clients: { claim: () => Promise.resolve() },
  };
  const fetchMock = vi.fn(fetchImpl ?? (async () => makeBasicResponse('fresh')));

  vm.runInNewContext(fs.readFileSync(SW_PATH, 'utf8'), {
    self,
    caches: cacheApi,
    fetch: fetchMock,
    URL,
    Response,
    console,
  });

  const runLifecycle = async (type: 'install' | 'activate') => {
    const waits: Promise<unknown>[] = [];
    listeners.get(type)!({ waitUntil: (p: Promise<unknown>) => waits.push(p) });
    await Promise.all(waits);
  };

  const dispatchFetch = async (request: RequestLike): Promise<Response | null> => {
    let responded: Promise<Response> | undefined;
    listeners.get('fetch')!({
      request,
      respondWith: (p: Promise<Response>) => {
        responded = p;
      },
    });
    if (!responded) return null;
    return responded;
  };

  const seed = (cacheName: string, req: string, response: Response) => {
    ensureBucket(cacheName).set(new URL(req, ORIGIN).href, response);
  };

  const readCache = (cacheName: string, req: string) => store.get(cacheName)?.get(new URL(req, ORIGIN).href);

  return { dispatchFetch, fetchMock, readCache, runLifecycle, seed, store };
};

describe('Service Worker 缓存策略', () => {
  it('安装使用新缓存名，激活时删除旧版本缓存（v3 陈旧缓存被清理）', async () => {
    const sw = createHarness();
    sw.seed('dns-shield-cache-v3', '/category-index.txt', makeBasicResponse('stale-644'));
    await sw.runLifecycle('install');
    await sw.runLifecycle('activate');
    const names = [...sw.store.keys()];
    expect(names).toContain('dns-shield-cache-v4');
    expect(names).not.toContain('dns-shield-cache-v3');
  });

  it('数据文件走 network-first：在线返回最新内容并回填缓存', async () => {
    const sw = createHarness(async () => makeBasicResponse('fresh-index-495'));
    sw.seed('dns-shield-cache-v4', '/category-index.txt', makeBasicResponse('stale-index-644'));
    const res = await sw.dispatchFetch({ url: `${ORIGIN}/category-index.txt`, method: 'GET', mode: 'cors' });
    expect(await res!.text()).toBe('fresh-index-495');
    expect(await sw.readCache('dns-shield-cache-v4', '/category-index.txt')!.text()).toBe('fresh-index-495');
  });

  it('数据文件离线时回退缓存（保留离线可用能力）', async () => {
    const sw = createHarness(async () => {
      throw new Error('offline');
    });
    sw.seed('dns-shield-cache-v4', '/domains.txt', makeBasicResponse('cached-domains'));
    const res = await sw.dispatchFetch({ url: `${ORIGIN}/domains.txt`, method: 'GET', mode: 'cors' });
    expect(res!.status).toBe(200);
    expect(await res!.text()).toBe('cached-domains');
  });

  it('数据文件上游返回 5xx 时回退缓存而非直接展示错误响应', async () => {
    const sw = createHarness(async () => makeBasicResponse('gateway error', 503));
    sw.seed('dns-shield-cache-v4', '/domains.txt', makeBasicResponse('cached-domains'));
    const res = await sw.dispatchFetch({ url: `${ORIGIN}/domains.txt`, method: 'GET', mode: 'cors' });
    expect(res!.status).toBe(200);
    expect(await res!.text()).toBe('cached-domains');
  });

  it('页面导航走 network-first：在线返回新版本页面而非缓存旧页面', async () => {
    const sw = createHarness(async () => makeBasicResponse('fresh-page-v3.23.19'));
    sw.seed('dns-shield-cache-v4', '/', makeBasicResponse('stale-page-v3.23.11'));
    const res = await sw.dispatchFetch({ url: `${ORIGIN}/`, method: 'GET', mode: 'navigate' });
    expect(await res!.text()).toBe('fresh-page-v3.23.19');
  });

  it('离线导航且无页面缓存时回退到已缓存的入口页面', async () => {
    const sw = createHarness(async () => {
      throw new Error('offline');
    });
    sw.seed('dns-shield-cache-v4', '/', makeBasicResponse('cached-shell'));
    const res = await sw.dispatchFetch({ url: `${ORIGIN}/about`, method: 'GET', mode: 'navigate' });
    expect(await res!.text()).toBe('cached-shell');
  });

  it('静态资源保持 cache-first：命中缓存不发起网络请求', async () => {
    const sw = createHarness(async () => makeBasicResponse('fresh-js'));
    sw.seed('dns-shield-cache-v4', '/assets/app.js', makeBasicResponse('cached-js'));
    const res = await sw.dispatchFetch({ url: `${ORIGIN}/assets/app.js`, method: 'GET', mode: 'cors' });
    expect(await res!.text()).toBe('cached-js');
    expect(sw.fetchMock).not.toHaveBeenCalled();
  });

  it('跨域请求与 POST 不拦截', async () => {
    const sw = createHarness();
    expect(await sw.dispatchFetch({ url: 'https://other.example/domains.txt', method: 'GET' })).toBeNull();
    expect(await sw.dispatchFetch({ url: `${ORIGIN}/domains.txt`, method: 'POST' })).toBeNull();
  });
});
