// src/utils/ruleLines.ts v3.23.33
// 框架无关的规则行单一实现（T-AUD-M15）：运行时惰性生成器与构建期产物生成器共用。
// 仅覆盖「黑名单 / 自定义 DNS」这两类两侧语义完全一致的行；白名单因发布产物
// 兼容历史格式（pihole/bind 等带注释）仍由各侧保留适配层，避免改变既有产物字节。
// v3.23.30：AdGuard 下自定义 DNS 无法表达「指向指定 IP」，改为注释说明而非 ||domain^ 阻断。
// v3.23.33：ipv4 / ipv6 / 自定义 DNS IP 先经 sanitizeRuleToken 净化，防换行或空白拆出额外规则列。
import type { FormatType } from '../types';
import { sanitizeRuleToken } from './sanitizeText';

export interface RuleLineSettings {
  ipv4: string;
  ipv6: string;
  blockIPv6: boolean;
}

/** 黑名单域名在指定格式下的规则行（含可选 IPv6；每行以 \n 结尾） */
export function blockedRuleLines(
  format: FormatType,
  domain: string,
  settings: RuleLineSettings
): string {
  const ipv4 = sanitizeRuleToken(settings.ipv4);
  const ipv6 = sanitizeRuleToken(settings.ipv6);
  switch (format) {
    case 'dnsmasq':
      return `address=/${domain}/${ipv4}\n`
        + (settings.blockIPv6 ? `address=/${domain}/${ipv6}\n` : '');
    case 'hosts':
      return `${ipv4} ${domain}\n`
        + (settings.blockIPv6 ? `${ipv6} ${domain}\n` : '');
    case 'adguard':
      return `||${domain}^\n`;
    case 'unbound':
      // refuse 同时拒绝 A 与 AAAA，无需单独 IPv6 行
      return `local-zone: "${domain}" refuse\n`;
    case 'pihole':
      return `0.0.0.0 ${domain}\n`;
    case 'domains':
      return `${domain}\n`;
    case 'bind':
      // 关闭「去除通配符」时输入可能已是 *.example.com：此前无条件拼 *.${domain}
      // 会生成 *.*.example.com CNAME .（非法 RPZ 记录，区域文件加载报错）。
      // 已有通配前缀时只输出一条，由该行自身表达子域语义。
      return domain.startsWith('*.')
        ? `${domain} CNAME .\n`
        : `${domain} CNAME .\n*.${domain} CNAME .\n`;
    case 'smartdns':
      return `address /${domain}/#\n`;
    case 'mosdns':
      return `domain:${domain}\n`;
    case 'clash':
      return `DOMAIN-SUFFIX,${domain},reject\n`;
    case 'coredns':
      return `0.0.0.0 ${domain}\n`
        + (settings.blockIPv6 ? `${ipv6} ${domain}\n` : '');
    case 'whitelist':
      return '';
  }
}

/** 自定义 DNS 在指定格式下的规则行（无对应语法的格式返回空串；noteLabel 用于 AdGuard 注释） */
export function customDnsRuleLine(format: FormatType, domain: string, ip: string, noteLabel = ''): string {
  const safeIp = sanitizeRuleToken(ip);
  switch (format) {
    case 'dnsmasq':
      return `address=/${domain}/${safeIp}\n`;
    case 'hosts':
      return `${safeIp} ${domain}\n`;
    case 'adguard':
      // AdGuard 不支持指定解析 IP：输出注释而非阻断规则，避免与白名单 @@||domain^ 冲突
      return noteLabel ? `! ${noteLabel} ${domain} -> ${safeIp}\n` : '';
    case 'pihole':
      return `${safeIp} ${domain}\n`;
    case 'smartdns':
      return `server /${domain}/${safeIp}\n`;
    case 'coredns':
      return `${safeIp} ${domain}\n`;
    default:
      return '';
  }
}
