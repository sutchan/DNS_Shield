// src/utils/parseLine.vendor.ts v3.23.30
// 厂商专有格式入站解析（Unbound / SmartDNS / Bind RPZ），从 parseLine.ts 拆出以控制主文件行数。
// 调用顺序：Unbound → SmartDNS → Bind RPZ，与原 parseDomainLine 分支顺序完全一致。
import { isValidDomain, normalizeDomain } from './domainPrimitives';
import type { ParseResult } from '../types/formats';

/** 解析厂商专有格式；不匹配任何已知语法时返回 null，由调用方回退到纯域名分支 */
export const parseVendorLine = (content: string, originalLine: string): ParseResult | null => {
  // Unbound 格式：local-zone: "domain" refuse（黑名单） / transparent（白名单）
  if (content.startsWith('local-zone:')) {
    const m = content.match(
      /^local-zone:\s*"([^"]+)"\s+(refuse|transparent|always_refuse|always_transparent)\s*$/
    );
    if (!m) return { type: 'comment', originalLine };
    const domain = normalizeDomain(m[1]);
    return {
      type: m[2].startsWith('transparent') ? 'whitelist' : 'adguard',
      domain,
      isValid: isValidDomain(domain),
      originalLine,
    };
  }

  // SmartDNS 格式：address /domain/#（黑名单） / server /domain/ip（改道，已由 redirect 分支处理）
  // / nameserver /domain/#（白名单）
  if (
    content.startsWith('address /') ||
    content.startsWith('server /') ||
    content.startsWith('nameserver /')
  ) {
    const m = content.match(/^(?:address|server|nameserver)\s+\/([^/]+)\//);
    if (!m) return { type: 'comment', originalLine };
    const domain = normalizeDomain(m[1]);
    return {
      type: content.startsWith('nameserver') ? 'whitelist' : 'adguard',
      domain,
      isValid: isValidDomain(domain),
      originalLine,
    };
  }

  // Bind RPZ 格式：domain CNAME . 或 *.domain CNAME .（黑名单，保留通配符）
  if (/\s+CNAME\s+\.\s*$/.test(content)) {
    const domain = normalizeDomain(content.split(/\s+/)[0]);
    return {
      type: 'adguard',
      domain,
      isValid: isValidDomain(domain),
      originalLine,
    };
  }

  return null;
};
