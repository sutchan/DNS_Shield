// src/utils/ruleLines.ts v3.23.33
// 框架无关的规则行单一实现（T-AUD-M15）：运行时惰性生成器与构建期产物生成器共用。
// 仅覆盖「黑名单 / 自定义 DNS」这两类两侧语义完全一致的行；白名单因发布产物
// 兼容历史格式（pihole/bind 等带注释）仍由各侧保留适配层，避免改变既有产物字节。
// v3.23.30：AdGuard 下自定义 DNS 无法表达「指向指定 IP」，改为注释说明而非 ||domain^ 阻断。
// v3.23.33：设置项单行净化（stripControlChars / sanitizeRuleToken）内聚于此以保证
//   Node 构建脚本可直接加载本模块（脚本侧以 .ts 路径加载，模块内不得再引其它 TS 模块）。
import type { FormatType } from '../types';

/** 去除 CR/LF 与控制字符（头部注释字段用，允许保留普通空格） */
export const stripControlChars = (value: string): string =>
  value.replace(/[\r\n\u0000-\u001f\u007f]+/g, '');

/** 净化规则中的单 token 字段（IP 等）：去控制字符并压缩空白，避免拆出额外规则列 */
export const sanitizeRuleToken = (value: string): string =>
  stripControlChars(value).replace(/\s+/g, '');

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
