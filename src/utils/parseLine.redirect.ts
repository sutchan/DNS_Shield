// src/utils/parseLine.redirect.ts v3.23.30
// 入站改道规则识别：从 dnsmasq `address=/domain/IP` 与 SmartDNS `server /domain/IP`
// 提取自定义 DNS 目标 IP。黑洞地址（0.0.0.0 / 127.0.0.1 / :: / ::1）仍按黑名单处理，
// 保证导入本项目自身产出的 dnsmasq.conf 时不会把黑名单误判为改道。
import { isValidIp, isValidDomain, normalizeDomain } from './domainPrimitives';
import type { ParseResult } from '../types/formats';

const BLACKHOLE_IPS = new Set(['0.0.0.0', '127.0.0.1', '::', '::1']);

/** 是否为可作为自定义 DNS 目标的合法非黑洞 IP */
export const isRedirectIp = (raw: string): boolean => {
  const ip = raw.trim().toLowerCase();
  return isValidIp(ip) && !BLACKHOLE_IPS.has(ip);
};

/**
 * 匹配 dnsmasq `address=/domain/IP` 与 SmartDNS `server /domain/IP`。
 * 非改道（无 IP、黑洞 IP、非法 IP）返回 null，交由调用方按黑名单解析。
 */
export const parseRedirectLine = (content: string, originalLine: string): ParseResult | null => {
  const m = content.match(/^(?:address=\/|server\s+\/)([^\/]+)\/(\S+)$/);
  if (!m || !isRedirectIp(m[2])) return null;
  const domain = normalizeDomain(m[1]);
  return {
    type: 'customDns',
    domain,
    ip: m[2].trim(),
    isValid: isValidDomain(domain),
    originalLine,
  };
};
