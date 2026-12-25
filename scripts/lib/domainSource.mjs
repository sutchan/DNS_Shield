// scripts/lib/domainSource.mjs v3.23.30
// 解析 public/domains.txt 单一数据源为统一中间结构。
// 语法约定：纯域名 = 黑名单；`+domain` = 白名单；`@domain=ip` = 自定义 DNS；`#` 开头 = 注释。
// v3.23.13：黑名单剔白名单改用与前端/测试器共用的 domainMatch「同域 + 子域继承豁免」，
// 修复此前仅精确匹配导致预生成产物仍拦截 +example.com 子域（如 ad.qq.com）的口径漂移。
// v3.23.30：白名单最高优先——自定义 DNS 同样按同域 + 子域继承豁免剔除。
import { buildDomainSet, isCoveredByWhitelist } from '../../src/utils/domainMatch.ts';

/**
 * 解析统一域名数据源文本。
 * @param {string} raw domains.txt 原始文本
 * @returns {{blockedDomains: string[], whitelist: string[], customDns: {domain: string, ip: string}[]}}
 */
export function parseDomainSource(raw) {
  const blacklist = [];
  const whitelist = [];
  const customDns = [];

  for (const line of raw.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    if (trimmed.startsWith('+')) {
      const d = trimmed.slice(1).trim();
      if (d) whitelist.push(d);
    } else if (trimmed.startsWith('@')) {
      const eq = trimmed.indexOf('=');
      if (eq > 1) {
        const domain = trimmed.slice(1, eq).trim();
        const ip = trimmed.slice(eq + 1).trim();
        if (domain && ip) customDns.push({ domain, ip });
      }
    } else if (/^[a-z0-9]/.test(trimmed)) {
      blacklist.push(trimmed);
    }
  }

  // 黑名单与自定义 DNS 均剔除白名单域名，保证「白名单最高优先」语义；
  // 口径与 SPEC 一致（同域 + 子域继承豁免）
  const whitelistSet = buildDomainSet(whitelist);
  const blockedDomains = blacklist.filter((d) => !isCoveredByWhitelist(d, whitelistSet));
  const filteredCustomDns = customDns.filter((c) => !isCoveredByWhitelist(c.domain, whitelistSet));

  return { blockedDomains, whitelist, customDns: filteredCustomDns };
}
