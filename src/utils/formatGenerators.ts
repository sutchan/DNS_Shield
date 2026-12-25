// src/utils/formatGenerators.ts v3.23.30
// 12 种输出格式的单行规则拼接逻辑，从 rulesGenerator.ts 拆分以保持生成器主文件聚焦编排。
// 每个 helper 返回 OutputContent（12 个格式字段），调用方按阶段累加。
// v3.22.14：黑名单与自定义 DNS 改为复用 ruleLines 的单一实现（T-AUD-M15 约定）——
// 此前本文件内联拼一份、formatGenerators.single 走 ruleLines 又一份，两侧改动不同步
// 时预览与全量导出会出现字节差异（bind 通配修复即因此被一致性测试捕获）。
import type { Settings, CustomDnsEntry, OutputContent, Translation, RegexRule } from '../types';
import { generateHeader } from './rulesGenerator';
import { toAdGuardRegex, toPiHoleRegex } from './regexRules';
import { blockedRuleLines, customDnsRuleLine } from './ruleLines';

type Contents = OutputContent;
/** 需要生成规则的格式（白名单文件不参与黑名单/自定义 DNS 输出） */
type RuleFormat = Exclude<keyof Contents, 'whitelist'>;
const RULE_FORMATS: readonly RuleFormat[] = [
  'dnsmasq', 'hosts', 'adguard', 'unbound', 'pihole',
  'domains', 'bind', 'smartdns', 'mosdns', 'clash', 'coredns',
];

function emptyContents(): Contents {
  return {
    dnsmasq: '', hosts: '', adguard: '', whitelist: '',
    unbound: '', pihole: '', domains: '', bind: '', smartdns: '',
    mosdns: '', clash: '', coredns: '',
  };
}

/** 黑名单域名的 11 格式规则（含可选 IPv6 黑洞），逐格式复用 ruleLines 单一实现 */
export function buildBlockedRules(
  blockedDomains: string[],
  settings: Settings
): Contents {
  const out = emptyContents();
  blockedDomains.forEach((domain) => {
    for (const format of RULE_FORMATS) {
      out[format] += blockedRuleLines(format, domain, settings);
    }
  });
  return out;
}

/** 自定义 DNS 的 11 格式规则（dnsmasq/hosts/adguard/pihole/smartdns/coredns 生效，其余返回空串） */
export function buildCustomDnsRules(
  customDns: CustomDnsEntry[],
  t: Translation
): Contents {
  const out = emptyContents();
  customDns.forEach((item) => {
    for (const format of RULE_FORMATS) {
      out[format] += customDnsRuleLine(format, item.domain, item.ip, t.customDnsCount);
    }
  });
  return out;
}

/** 白名单域名的 9 格式规则；addHeader 为真时附带白名单段标题注释 */
export function buildWhitelistRules(
  filteredWhitelist: string[],
  settings: Settings,
  t: Translation,
  addHeader: boolean
): Contents {
  const out = emptyContents();
  if (filteredWhitelist.length === 0) return out;
  if (addHeader) {
    out.dnsmasq += `\n# ${t.whitelist.title}\n`;
    // hosts 原生不支持白名单语法：注明限制，但逐行列出已排除的域名供参考
    out.hosts += `\n# ${t.whitelist.title}\n`;
    out.hosts += `# ${t.whitelist.hostsNote ?? ''}\n`;
    if (settings.adguardIncludeWhitelist) {
      out.adguard += `\n! ${t.whitelist.title}\n`;
    }
    out.whitelist += `# ${t.whitelist.title}\n`;
    out.unbound += `\n# ${t.whitelist.title}\n`;
    out.domains += `\n# ${t.whitelist.title}\n`;
    out.smartdns += `\n# ${t.whitelist.title}\n`;
    out.mosdns += `\n# ${t.whitelist.title}\n`;
    out.clash += `\n# ${t.whitelist.title}\n`;
    out.coredns += `\n# ${t.whitelist.title}\n`;
  }
  filteredWhitelist.forEach((domain) => {
    out.dnsmasq += `server=/${domain}/\n`;
    out.hosts += `# ${t.whitelist.label} ${domain}\n`;
    // ADGuard 黑名单是否附带白名单豁免规则由开关控制：关闭时仅生成拦截规则，
    // 保留纯黑名单语义（白名单仍可在独立“ADGuard 白名单”清单中单独导出）。
    if (settings.adguardIncludeWhitelist) {
      out.adguard += `@@||${domain}^\n`;
    }
    out.whitelist += `@@||${domain}^\n`;
    // Unbound 白名单：transparent 恢复常规解析
    out.unbound += `local-zone: "${domain}" transparent\n`;
    // 纯域名与 RPZ 列表无白名单语义：仅以注释形式标注已豁免
    out.domains += `# ${t.whitelist.label} ${domain}\n`;
    out.smartdns += `# ${t.whitelist.label} ${domain}\n`;
    // Mosdns domain-set 无内联取反：以注释标注已豁免
    out.mosdns += `# ${t.whitelist.label} ${domain}\n`;
    // Clash Meta：DIRECT 绕过拦截（白名单语义）
    out.clash += `DOMAIN-SUFFIX,${domain},DIRECT\n`;
    // CoreDNS hosts 格式：注释标注已豁免
    out.coredns += `# ${t.whitelist.label} ${domain}\n`;
  });
  return out;
}

/** 各格式头部注释（addHeader 为真时生成） */
export function buildHeaders(
  totalDomains: number,
  whitelistCount: number,
  dateStr: string,
  settings: Settings,
  t: Translation
): Contents {
  const out = emptyContents();
  if (!settings.addHeader) return out;
  out.dnsmasq = generateHeader('dnsmasq', totalDomains, whitelistCount, dateStr, settings, t);
  out.hosts = generateHeader('hosts', totalDomains, whitelistCount, dateStr, settings, t);
  out.adguard = generateHeader('adguard', totalDomains, whitelistCount, dateStr, settings, t);
  out.unbound = generateHeader('unbound', totalDomains, whitelistCount, dateStr, settings, t);
  out.pihole = generateHeader('pihole', totalDomains, whitelistCount, dateStr, settings, t);
  out.domains = generateHeader('domains', totalDomains, whitelistCount, dateStr, settings, t);
  out.bind = generateHeader('bind', totalDomains, whitelistCount, dateStr, settings, t);
  out.smartdns = generateHeader('smartdns', totalDomains, whitelistCount, dateStr, settings, t);
  out.mosdns = generateHeader('mosdns', totalDomains, whitelistCount, dateStr, settings, t);
  out.clash = generateHeader('clash', totalDomains, whitelistCount, dateStr, settings, t);
  out.coredns = generateHeader('coredns', totalDomains, whitelistCount, dateStr, settings, t);
  return out;
}

/**
 * 正则规则按目标格式输出，实现 AdGuard ↔ Pi-hole FTL 双向转换：
 *   - adguard 格式统一输出 /pattern/（例外为 @@/pattern/）；
 *   - pihole 格式统一输出 regex:pattern（例外语义 Pi-hole FTL 不支持，降级为注释）；
 *   - 其余格式（含 dnsmasq）本身不支持正则，不生成规则，避免产出无法生效的配置。
 */
export function buildRegexRules(regexRules: RegexRule[]): Contents {
  const out = emptyContents();
  if (regexRules.length === 0) return out;
  regexRules.forEach((rule) => {
    out.adguard += toAdGuardRegex(rule.pattern, rule.isException) + '\n';
    out.pihole += (rule.isException ? '# ' : '') + toPiHoleRegex(rule.pattern) + '\n';
  });
  return out;
}

/** 合并多个 Contents（字符串拼接） */
export function mergeContents(...parts: Contents[]): Contents {
  const acc = emptyContents();
  for (const p of parts) {
    (Object.keys(acc) as (keyof Contents)[]).forEach((k) => {
      acc[k] += p[k];
    });
  }
  return acc;
}
