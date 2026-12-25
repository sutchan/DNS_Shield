// src/utils/parseLine.ts v3.23.28
// 单行域名解析：支持 12 种过滤格式的入站解析（hosts/dnsmasq/AdGuard/Pi-hole/Bind RPZ/
// SmartDNS/Unbound/纯域名/白名单），实现「粘贴任意格式 → 统一结构」。
// 校验原语（isValidDomain/isValidIp/normalizeDomain）复用 domainPrimitives，避免重复定义；
// 类型 ParseResult/ParseStats 定义在 types/formats.ts。

import { type ParseResult } from '../types/formats';
import { isValidDomain, isValidIp, normalizeDomain } from './domainPrimitives';
import { parseRegexRule } from './regexRules';
import { isUnsupportedExtendedRule, findInlineCommentIndex } from './parseLine.comments';

// 解析单行域名
export const parseDomainLine = (line: string): ParseResult => {
  const trimmed = line.trim();

  if (!trimmed) {
    return { type: 'empty', originalLine: line };
  }

  // 正则规则：必须在剥离内联注释之前识别——AdGuard 正则本体可能包含 '#'
  // （如 /\d+#/），先剥离注释会把规则截断成非法正则（T-P2-09）。
  const regexRule = parseRegexRule(trimmed);
  if (regexRule) {
    return {
      type: 'regex',
      pattern: regexRule.pattern,
      regexSource: regexRule.source,
      regexException: regexRule.isException,
      isValid: true,
      originalLine: line
    };
  }

  if (isUnsupportedExtendedRule(trimmed)) {
    return { type: 'comment', originalLine: line };
  }
  if (trimmed.startsWith('#')) {
    return { type: 'comment', originalLine: line };
  }
  const hashIndex = findInlineCommentIndex(trimmed);
  const content = hashIndex >= 0 ? trimmed.substring(0, hashIndex).trim() : trimmed;

  if (!content) {
    return { type: 'comment', originalLine: line };
  }

  if (content.startsWith('!')) {
    return { type: 'comment', originalLine: line };
  }

  // 白名单 (+)
  if (content.startsWith('+')) {
    const domain = normalizeDomain(content.substring(1).trim());
    const isValidResult = isValidDomain(domain);
    return {
      type: 'whitelist',
      domain,
      isValid: isValidResult,
      originalLine: line,
    };
  }

  // AdGuard 白名单 (@@) 或自定义 DNS (@)
  if (content.startsWith('@')) {
    // AdGuard 例外规则 @@domain 与 @@||domain^$options 均等价于白名单，按 whitelist 处理避免被静默丢弃。
    // 注意：@@domain（无 || 前缀）也必须识别，原 && 条件误将其漏掉、被当成自定义 DNS 而丢弃。
    // 兼容带修饰符的规则（如 @@||domain^$important），域名取 || 与首个 ^/$/行尾之间部分。
    if (content.startsWith('@@')) {
      const hasPipe = content.startsWith('@@||');
      const afterMarker = hasPipe ? content.substring(4) : content.substring(2);
      const candidates = [afterMarker.indexOf('^'), afterMarker.indexOf('$'), afterMarker.length];
      const positives = candidates.filter((i) => i > 0);
      const endIdx = positives.length > 0 ? Math.min(...positives) : afterMarker.length;
      const domain = normalizeDomain(afterMarker.substring(0, endIdx));
      return {
        type: 'whitelist',
        domain,
        isValid: isValidDomain(domain),
        originalLine: line,
      };
    }
    const match = content.substring(1).trim().match(/^([^=]+)=(.+)$/);
    if (match) {
      const domain = normalizeDomain(match[1]);
      const ip = match[2].trim();
      return {
        type: 'customDns',
        domain,
        ip,
        isValid: isValidDomain(domain) && isValidIp(ip),
        originalLine: line,
      };
    }
    return { type: 'comment', originalLine: line };
  }

  // Hosts 格式：<IP> <域名>（任意合法 IP，空格或 Tab 分隔；多别名行取首个域名）
  const hostsMatch = content.match(/^(\S+)[ \t]+(\S+)/);
  if (hostsMatch && isValidIp(hostsMatch[1])) {
    const domain = normalizeDomain(hostsMatch[2]);
    return {
      type: 'hosts',
      domain,
      isValid: isValidDomain(domain),
      originalLine: line,
    };
  }

  // Dnsmasq 格式
  if (content.startsWith('address=/')) {
    const match = content.match(/address=\/([^\/]+)\//);
    if (match) {
      const domain = normalizeDomain(match[1]);
      return {
        type: 'dnsmasq',
        domain,
        isValid: isValidDomain(domain),
        originalLine: line,
      };
    }
    return { type: 'comment', originalLine: line };
  }

  // AdGuard 格式：||domain^ 或带修饰符 ||domain^$options
  // 取 || 之后到首个 ^ / $ / 行尾之间的部分作为域名，兼容 $important 等修饰符
  if (content.startsWith('||')) {
    const after = content.substring(2);
    // 边界：内容恰为 "||" 时候选位置全为 -1，Math.min() 会得到 Infinity，
    // 必须回退到行尾，避免得到非法切片（T-P2-07）
    const candidates = [after.indexOf('^'), after.indexOf('$'), after.length].filter((i) => i > 0);
    const endIdx = candidates.length > 0 ? Math.min(...candidates) : after.length;
    const domain = normalizeDomain(after.substring(0, endIdx));
    return {
      type: 'adguard',
      domain,
      isValid: isValidDomain(domain),
      originalLine: line,
    };
  }

  // Unbound 格式：local-zone: "domain" refuse（黑名单） / transparent（白名单）
  if (content.startsWith('local-zone:')) {
    const m = content.match(
      /^local-zone:\s*"([^"]+)"\s+(refuse|transparent|always_refuse|always_transparent)\s*$/
    );
    if (m) {
      const domain = normalizeDomain(m[1]);
      const isWl = m[2].startsWith('transparent');
      return {
        type: isWl ? 'whitelist' : 'adguard',
        domain,
        isValid: isValidDomain(domain),
        originalLine: line,
      };
    }
    return { type: 'comment', originalLine: line };
  }

  // SmartDNS 格式：address /domain/#（黑名单） / server /domain/ip（黑名单） / nameserver /domain/#（白名单）
  if (
    content.startsWith('address /') ||
    content.startsWith('server /') ||
    content.startsWith('nameserver /')
  ) {
    const m = content.match(/^(?:address|server|nameserver)\s+\/([^/]+)\//);
    if (m) {
      const domain = normalizeDomain(m[1]);
      const isWl = content.startsWith('nameserver');
      return {
        type: isWl ? 'whitelist' : 'adguard',
        domain,
        isValid: isValidDomain(domain),
        originalLine: line,
      };
    }
    return { type: 'comment', originalLine: line };
  }

  // Bind RPZ 格式：domain CNAME . 或 *.domain CNAME .（黑名单，保留通配符）
  if (/\s+CNAME\s+\.\s*$/.test(content)) {
    const dom = content.split(/\s+/)[0];
    const domain = normalizeDomain(dom);
    return {
      type: 'adguard',
      domain,
      isValid: isValidDomain(domain),
      originalLine: line,
    };
  }

  // 纯域名
  const domain = normalizeDomain(content);
  return {
    type: 'domain',
    domain,
    isValid: isValidDomain(domain),
    originalLine: line,
  };
};
