// src/utils/domainMatch.ts v3.23.0
// 域名匹配的单一实现（T-AUD-M15）：规则测试器（ruleMatcher）与规则生成（rulesGenerator
// 的 prepareRuleData）共用同一套「全等 + 子域」语义，避免两处判断结果不一致——
// 历史上生成侧按全等剔除白名单、测试器按子域匹配，出现「测试器说已豁免、导出仍拦截子域」。
//
// 语义：白名单 example.com 同时豁免 example.com 与其所有子域（api.example.com）。
// 这与 AdGuard/Clash 等主流客户端的域名规则行为一致，也是 ruleMatcher 既有口径。

/** 去掉通配前缀、首尾点号并转小写；空串或仅剩点号时返回 ''。 */
export const normalizeRuleDomain = (raw: string): string =>
  (raw ?? '')
    .trim()
    .toLowerCase()
    .replace(/^\*\./, '')
    .replace(/^\.+|\.+$/g, '');

/**
 * queryDomain 是否等于 ruleDomain 或为其子域。
 * 两个入参均需已是 normalizeRuleDomain 的结果；空串一律不匹配。
 */
export const isSameOrSubdomainOf = (queryDomain: string, ruleDomain: string): boolean => {
  if (!queryDomain || !ruleDomain) return false;
  if (queryDomain === ruleDomain) return true;
  return queryDomain.endsWith(`.${ruleDomain}`);
};

/** 把白名单域名列表编译为归一化 Set，供 isCoveredByWhitelist 快速判定。 */
export const buildDomainSet = (domains: readonly string[]): Set<string> => {
  const set = new Set<string>();
  for (const raw of domains) {
    const normalized = normalizeRuleDomain(raw);
    if (normalized) set.add(normalized);
  }
  return set;
};

/**
 * 域名是否被白名单覆盖（自身在白名单中，或其任一父域在白名单中）。
 * 逐级剥离左侧标签，复杂度 O(标签数)，不随白名单规模增长。
 */
export const isCoveredByWhitelist = (domain: string, whitelistSet: Set<string>): boolean => {
  const normalized = normalizeRuleDomain(domain);
  if (!normalized || whitelistSet.size === 0) return false;
  if (whitelistSet.has(normalized)) return true;
  let index = normalized.indexOf('.');
  while (index !== -1) {
    if (whitelistSet.has(normalized.slice(index + 1))) return true;
    index = normalized.indexOf('.', index + 1);
  }
  return false;
};
