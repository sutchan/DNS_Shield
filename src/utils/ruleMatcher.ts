// src/utils/ruleMatcher.ts v3.23.29
// 域名规则匹配分析器：根据当前黑名单、白名单与自定义 DNS 配置，
// 实时测试给定目标域名是否被拦截、豁免或重定向，并返回匹配的具体规则与判定逻辑。
// v3.23.0：匹配语义抽到 domainMatch（单一实现），与规则生成侧的白名单剔除共用，
// 保证「测试器判定」与「导出产物」不会互相矛盾。
// v3.23.29：按 ParsedData 缓存归一化规则索引，逐级后缀查询，单次匹配 O(标签数)
// 而非 O(规则总数)，10 万级规则下连续输入不再逐条重复 normalizeRuleDomain。
import { ParsedData } from '../types';
import { isSameOrSubdomainOf, normalizeRuleDomain } from './domainMatch';

export interface RuleMatchResult {
  query: string;
  normalizedDomain: string;
  action: 'whitelisted' | 'blocked' | 'customDns' | 'passed';
  matchedRule?: string;
  targetIp?: string;
  reasonKey: string;
}

interface RuleIndex {
  whitelist: Map<string, string>;
  customDns: Map<string, { domain: string; ip: string }>;
  domains: Map<string, string>;
}

/** 归一化规则索引缓存：ParsedData 为不可变快照，按对象弱引用复用 */
const indexCache = new WeakMap<ParsedData, RuleIndex>();

const buildIndex = (data: ParsedData): RuleIndex => {
  const whitelist = new Map<string, string>();
  const customDns = new Map<string, { domain: string; ip: string }>();
  const domains = new Map<string, string>();
  for (const white of data.whitelist) {
    const key = normalizeRuleDomain(white);
    if (key && !whitelist.has(key)) whitelist.set(key, white);
  }
  for (const custom of data.customDns) {
    const key = normalizeRuleDomain(custom.domain);
    if (key && !customDns.has(key)) customDns.set(key, { domain: custom.domain, ip: custom.ip });
  }
  for (const black of data.domains) {
    const key = normalizeRuleDomain(black);
    if (key && !domains.has(key)) domains.set(key, black);
  }
  return { whitelist, customDns, domains };
};

const getIndex = (data: ParsedData): RuleIndex => {
  let index = indexCache.get(data);
  if (!index) {
    index = buildIndex(data);
    indexCache.set(data, index);
  }
  return index;
};

/** 逐级剥离左侧标签查询最近命中；复杂度 O(域名标签数) */
const findSuffixHit = <T>(map: Map<string, T>, domain: string): T | undefined => {
  let suffix = domain;
  for (;;) {
    const hit = map.get(suffix);
    if (hit !== undefined) return hit;
    const dot = suffix.indexOf('.');
    if (dot === -1) return undefined;
    suffix = suffix.slice(dot + 1);
  }
};

/**
 * 规范化用户输入的测试域名或 URL
 * @param input 用户输入的测试字符串（可包含协议、端口或路径）
 * @returns 规范化的纯域名（小写，无空格）
 */
export function normalizeQueryDomain(input: string): string {
  if (!input) return '';
  let str = input.trim().toLowerCase();
  // 移除常见协议头
  str = str.replace(/^[a-zA-Z]+:\/\//, '');
  // 移除路径与查询参数
  str = str.split('/')[0];
  str = str.split('?')[0];
  str = str.split('#')[0];
  // 移除端口号
  str = str.split(':')[0];
  // 移除首尾点号与通配前缀
  str = str.replace(/^\*\./, '').replace(/^\.+|\.+$/g, '');
  return str;
}

/**
 * 判断目标域名是否匹配规则域名（支持全等匹配及子域名层级匹配）
 * @param queryDomain 待测试域名（如 sub.ad.example.com）
 * @param ruleDomain 规则中定义的域名（如 example.com 或 ad.example.com）
 */
export function isDomainMatch(queryDomain: string, ruleDomain: string): boolean {
  if (!queryDomain || !ruleDomain) return false;
  const cleanRule = normalizeRuleDomain(ruleDomain);
  if (!cleanRule) return false;
  return isSameOrSubdomainOf(normalizeRuleDomain(queryDomain), cleanRule);
}

/**
 * 匹配测试核心函数：按 白名单 -> 自定义DNS -> 黑名单 优先级匹配
 * @param query 待测域名或URL
 * @param parsedData 当前规则数据（包含黑名单、白名单、自定义DNS）
 */
export function matchDomainRule(query: string, parsedData: ParsedData): RuleMatchResult {
  const normalizedDomain = normalizeQueryDomain(query);

  if (!normalizedDomain) {
    return {
      query,
      normalizedDomain: '',
      action: 'passed',
      reasonKey: 'ruleTesterInvalidInput',
    };
  }

  const index = getIndex(parsedData);

  // 1. 最高优先级：白名单豁免检查（跨所有层级优先于自定义 DNS 与黑名单）
  const white = findSuffixHit(index.whitelist, normalizedDomain);
  if (white !== undefined) {
    return {
      query,
      normalizedDomain,
      action: 'whitelisted',
      matchedRule: white,
      reasonKey: 'ruleTesterMatchWhitelist',
    };
  }

  // 2. 次高优先级：自定义 DNS 检查
  const custom = findSuffixHit(index.customDns, normalizedDomain);
  if (custom !== undefined) {
    return {
      query,
      normalizedDomain,
      action: 'customDns',
      matchedRule: custom.domain,
      targetIp: custom.ip,
      reasonKey: 'ruleTesterMatchCustomDns',
    };
  }

  // 3. 黑名单拦截检查
  const black = findSuffixHit(index.domains, normalizedDomain);
  if (black !== undefined) {
    return {
      query,
      normalizedDomain,
      action: 'blocked',
      matchedRule: black,
      reasonKey: 'ruleTesterMatchBlacklist',
    };
  }

  // 4. 未命中任何规则，正常放行
  return {
    query,
    normalizedDomain,
    action: 'passed',
    reasonKey: 'ruleTesterMatchPassed',
  };
}
