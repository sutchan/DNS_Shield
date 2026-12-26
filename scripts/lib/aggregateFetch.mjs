// scripts/lib/aggregateFetch.mjs v3.23.33
// 从 aggregate-upstream.mjs 拆出的上游抓取与域名提取（T-REFACTOR-01）。
// 纯函数 + IO 编排分离；出站护栏复用 src/utils/fetchGuards.ts，杜绝两份实现漂移。
// v3.23.33：extractDomain 拒绝 AdGuard/uBlock 元素隐藏等扩展规则（## / #@# / #?# / #$# / #%#），
//   避免 `example.com##.ad` 经 split('#') 误提取宿主域；fetchTextGuarded 各失败分支补 clearTimeout、
//   无流回退按实际 UTF-8 字节校验体积上限。
import {
  MAX_FETCH_BYTES, MAX_REDIRECTS, isAllowedFetchUrl, parseContentLength, exceedsSizeLimit, isAllowedRedirect,
} from '../../src/utils/fetchGuards.ts';

/** 从单行规则提取域名（兼容 hosts / adblock / 纯域名 多种格式） */
export function extractDomain(line) {
  const raw = line.trim();
  if (!raw || raw.startsWith('#') || raw.startsWith('!') || raw.startsWith('//')) return null;
  if (raw.startsWith('@@')) return null;
  // 元素隐藏 / 脚本注入等扩展规则（example.com##.ad、example.com#@#.ad、#$#、#?#、#%#）
  // 不是域名规则：须在 split('#') 之前整行拒绝，否则宿主选择器会被误截为黑名单域名
  const ruleToken = raw.split(/\s+/)[0] ?? '';
  if (/#(?:#|@#|\?#|\$#|%#)/.test(ruleToken)) return null;
  let candidate = raw;
  const abMatch = candidate.match(/\|\|([a-z0-9-*_.-]+)\^/i);
  if (abMatch) candidate = abMatch[1];
  const hostsMatch = candidate.match(/^\d{1,3}(\.\d{1,3}){3}\s+([a-z0-9-*_.-]+)/i);
  if (hostsMatch) candidate = hostsMatch[2];
  candidate = candidate.split('#')[0].split('!')[0].trim();
  const domain = candidate.replace(/^\*\./, '').toLowerCase();
  if (/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(domain)) return domain;
  return null;
}

/** 带护栏的文本抓取：逐跳校验 https + host 白名单，流式累计限制体积 */
export async function fetchTextGuarded(url, allowedHosts, timeoutMs) {
  let current = url;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    if (!isAllowedFetchUrl(current, allowedHosts)) throw new Error(`出站 URL 不合法: ${current}`);
    const controller = new AbortController();
    // 超时覆盖到响应体读完：避免上游只发响应头后卡死导致聚合任务永久挂起
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let res;
    try {
      res = await fetch(current, { signal: controller.signal, redirect: 'manual' });
    } catch (err) {
      clearTimeout(timer);
      throw err;
    }
    if (res.status >= 300 && res.status < 400 && res.headers.get('location')) {
      clearTimeout(timer);
      const location = new URL(res.headers.get('location'), current).toString();
      if (!isAllowedRedirect(hop, location, allowedHosts)) throw new Error(`重定向被拒绝: ${location}`);
      current = location;
      continue;
    }
    if (!res.ok) {
      clearTimeout(timer);
      const err = new Error(`HTTP ${res.status}`);
      err.status = res.status;
      throw err;
    }
    const declared = parseContentLength(res.headers.get('content-length'));
    if (exceedsSizeLimit(declared, 0)) {
      clearTimeout(timer);
      throw new Error(`响应体超过 ${MAX_FETCH_BYTES} 字节上限（Content-Length=${declared}）`);
    }
    if (!res.body) {
      const text = await res.text();
      clearTimeout(timer);
      if (exceedsSizeLimit(null, Buffer.byteLength(text, 'utf8'))) {
        throw new Error(`响应体超过 ${MAX_FETCH_BYTES} 字节上限（无流回退实际字节）`);
      }
      return text;
    }
    const reader = res.body.getReader();
    const chunks = [];
    let total = 0;
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (exceedsSizeLimit(null, total)) {
          reader.cancel().catch(() => {});
          throw new Error(`响应体超过 ${MAX_FETCH_BYTES} 字节上限（已读 ${total}）`);
        }
        chunks.push(value);
      }
    } finally {
      clearTimeout(timer);
      reader.releaseLock();
    }
    return Buffer.concat(chunks).toString('utf8');
  }
  throw new Error(`重定向次数超过 ${MAX_REDIRECTS}`);
}

export async function fetchDomains(url, allowedHosts, timeoutMs) {
  try {
    const text = await fetchTextGuarded(url, allowedHosts, timeoutMs);
    const set = new Set();
    for (const line of text.split('\n')) {
      const domain = extractDomain(line);
      if (domain) set.add(domain);
    }
    console.log(`  ✓ 提取 ${set.size} 个候选域名: ${url}`);
    return set;
  } catch (err) {
    console.warn(`  ✗ 跳过（${err.message || err.name}）: ${url}`);
    return new Set();
  }
}
