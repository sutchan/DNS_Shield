// public/service-worker.js v3.23.28
// PWA 服务 worker 实现 - 安全加固版
// v3.23.19：数据文件（.txt/.conf/.yaml/.db）与页面导航改为 network-first（在线取最新，离线回退缓存），
// 避免旧 SW 缓存把旧版本页面 / 旧分类索引 / 旧黑名单长期返回给回访用户；静态资源仍 cache-first。

const CACHE_NAME = 'dns-shield-cache-v4';
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/assets/icons/icon-72x72.png',
  '/assets/icons/icon-96x96.png',
  '/assets/icons/icon-128x128.png',
  '/assets/icons/icon-144x144.png',
  '/assets/icons/icon-152x152.png',
  '/assets/icons/icon-192x192.png',
  '/assets/icons/icon-384x384.png',
  '/assets/icons/icon-512x512.png',
  '/domains.txt'
];

// 扩展名白名单：仅缓存静态资源；.conf/.yaml/.db 覆盖 dnsmasq/unbound/smartdns/clash 规则文件
const CACHE_SAFE_EXTENSIONS = ['.js', '.css', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico', '.woff', '.woff2', '.ttf', '.json', '.txt', '.conf', '.yaml', '.db'];
// 数据文件扩展名：内容随版本重建，必须 network-first 以免旧缓存误导用户
const DATA_EXTENSIONS = ['.txt', '.conf', '.yaml', '.db'];

const isSafeToCache = (request) => {
  if (request.method !== 'GET') return false;
  try {
    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return false;
    const pathname = url.pathname.toLowerCase();
    return CACHE_SAFE_EXTENSIONS.some(ext => pathname.endsWith(ext)) || pathname === '/' || pathname.endsWith('/');
  } catch {
    return false;
  }
};

const isDataRequest = (url) => {
  const pathname = url.pathname.toLowerCase();
  return DATA_EXTENSIONS.some(ext => pathname.endsWith(ext));
};

const cachePutSafe = async (cache, request, response) => {
  if (!response || response.status !== 200 || response.type !== 'basic') return;
  if (!isSafeToCache(request)) return;
  try {
    await cache.put(request, response.clone());
  } catch {
    // 缓存写入失败（如配额不足）不应影响正常响应
  }
};

// network-first：在线优先取最新内容，成功则写入缓存；失败时回退缓存（离线可用）
const networkFirst = async (request) => {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request);
    // 服务端 5xx 等非 ok 响应也应回退缓存，避免在线但上游故障时展示错误页
    if (!response.ok) {
      const cached = await cache.match(request);
      if (cached) return cached;
    }
    await cachePutSafe(cache, request, response);
    return response;
  } catch {
    const cached = await cache.match(request);
    if (cached) return cached;
    if (request.mode === 'navigate') {
      const shell = await cache.match('/');
      if (shell) return shell;
    }
    return new Response('', { status: 503, statusText: 'Service Unavailable' });
  }
};

// cache-first：静态资源命中缓存直接返回，未命中再请求并回填缓存
const cacheFirst = async (request) => {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response && response.status === 200 && response.type === 'basic') {
      const cache = await caches.open(CACHE_NAME);
      await cachePutSafe(cache, request, response);
    }
    return response;
  } catch {
    return new Response('', { status: 503, statusText: 'Service Unavailable' });
  }
};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  let url;
  try {
    url = new URL(event.request.url);
  } catch {
    return;
  }
  // 跨域请求不拦截，交还浏览器默认处理
  if (url.origin !== self.location.origin) return;

  // 数据文件与页面导航走 network-first，静态资源走 cache-first
  if (isDataRequest(url) || event.request.mode === 'navigate') {
    event.respondWith(networkFirst(event.request));
    return;
  }
  if (!isSafeToCache(event.request)) return;

  event.respondWith(cacheFirst(event.request));
});

self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-domains') {
    event.waitUntil(syncDomains());
  }
});

async function syncDomains() {
  try {
    const response = await fetch('/domains.txt', { credentials: 'same-origin' });
    if (response.ok) {
      const data = await response.text();
      const cache = await caches.open(CACHE_NAME);
      await cache.put('/domains.txt', new Response(data, {
        headers: { 'Content-Type': 'text/plain' }
      }));
    }
  } catch {
    // 静默处理错误
  }
}
