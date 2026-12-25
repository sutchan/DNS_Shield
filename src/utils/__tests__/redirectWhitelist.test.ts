// src/utils/__tests__/redirectWhitelist.test.ts v3.23.30
// v3.23.30 口径统一回归：白名单最高优先于自定义 DNS，AdGuard 改道输出注释而非阻断规则，
// 入站 dnsmasq/SmartDNS 带非黑洞 IP 的规则识别为自定义 DNS，且运行时与预生成生成器一致。
import { describe, it, expect } from 'vitest';
import { parseDomainLine } from '../parseLine';
import { parseSource } from '../parser';
import { generateRules, computeEffectiveStats, prepareRuleData } from '../rulesGenerator';
import { generateSingleFormat } from '../formatGenerators.single';
import { customDnsRuleLine } from '../ruleLines';
import { matchDomainRule } from '../ruleMatcher';
import { baseSettings as settings, t } from '../../test-utils/rulesGeneratorTestKit';
import { parseDomainSource } from '../../../scripts/lib/domainSource.mjs';

describe('入站改道规则识别', () => {
  it('dnsmasq address=/domain/IP 识别为自定义 DNS，黑洞 IP 仍为黑名单', () => {
    const redirect = parseDomainLine('address=/router.example.com/192.168.1.1');
    expect(redirect.type).toBe('customDns');
    expect(redirect.domain).toBe('router.example.com');
    expect(redirect.ip).toBe('192.168.1.1');
    expect(redirect.isValid).toBe(true);

    for (const blackhole of ['127.0.0.1', '0.0.0.0', '::1', '::']) {
      const r = parseDomainLine(`address=/ads.example.com/${blackhole}`);
      expect(r.type).toBe('dnsmasq');
      expect(r.domain).toBe('ads.example.com');
    }
  });

  it('SmartDNS server /domain/IP 识别为自定义 DNS，server /domain/# 仍为黑名单', () => {
    const redirect = parseDomainLine('server /router.example.com/10.0.0.8');
    expect(redirect.type).toBe('customDns');
    expect(redirect.ip).toBe('10.0.0.8');

    const black = parseDomainLine('server /ads.example.com/#');
    expect(black.type).toBe('adguard');
    expect(black.domain).toBe('ads.example.com');
  });

  it('非法 IP 不误判为改道', () => {
    const r = parseDomainLine('address=/ads.example.com/not-an-ip');
    expect(r.type).not.toBe('customDns');
  });
});

describe('白名单最高优先于自定义 DNS', () => {
  const input = [
    '+example.com',
    'ads.example.com',
    'tracker.other.net',
    '@example.com=10.0.0.1',
    '@www.example.com=10.0.0.2',
    '@router.other.net=10.0.0.3',
  ].join('\n');

  it('parseSource 剔除被白名单同域/子域覆盖的改道条目', () => {
    const { data, stats } = parseSource(input);
    expect(data.domains).toEqual(['tracker.other.net']);
    expect(data.customDns).toEqual([{ domain: 'router.other.net', ip: '10.0.0.3' }]);
    expect(stats.customDnsCount).toBe(1);
  });

  it('prepareRuleData 与域预生成 parseDomainSource 口径一致', () => {
    const runtime = prepareRuleData(
      ['ads.example.com', 'tracker.other.net'],
      ['example.com'],
      [
        { domain: 'example.com', ip: '10.0.0.1' },
        { domain: 'www.example.com', ip: '10.0.0.2' },
        { domain: 'router.other.net', ip: '10.0.0.3' },
      ],
      settings
    );
    expect(runtime.customDns).toEqual([{ domain: 'router.other.net', ip: '10.0.0.3' }]);
    expect(runtime.blockedDomains).toEqual(['tracker.other.net']);

    const prebuilt = parseDomainSource([
      '+example.com',
      'ads.example.com',
      'tracker.other.net',
      '@example.com=10.0.0.1',
      '@www.example.com=10.0.0.2',
      '@router.other.net=10.0.0.3',
    ].join('\n'));
    expect(prebuilt.customDns).toEqual(runtime.customDns);
    expect(prebuilt.blockedDomains).toEqual(runtime.blockedDomains);
  });

  it('generateRules / generateSingleFormat / computeEffectiveStats / ruleMatcher 判定一致', () => {
    const domains = ['ads.example.com'];
    const whitelist = ['example.com'];
    const customDns = [
      { domain: 'example.com', ip: '10.0.0.1' },
      { domain: 'router.other.net', ip: '10.0.0.3' },
    ];
    const all = generateRules(domains, whitelist, customDns, settings, t);
    expect(all.dnsmasq).toContain('address=/router.other.net/10.0.0.3');
    expect(all.dnsmasq).not.toContain('address=/example.com/10.0.0.1');
    expect(all.adguard).not.toMatch(/(?<!@)\|\|example\.com\^/);
    expect(all.adguard).not.toContain('! 改道 example.com');
    expect(all.adguard).not.toContain('! 改道 www.example.com');
    expect(all.adguard).not.toContain('||router.other.net^');
    expect(all.adguard).toContain('! 改道 router.other.net -> 10.0.0.3');

    for (const format of ['dnsmasq', 'hosts', 'adguard', 'pihole', 'smartdns', 'coredns'] as const) {
      expect(generateSingleFormat(format, domains, whitelist, customDns, settings, t)).toBe(all[format]);
    }
    expect(computeEffectiveStats({ domains, whitelist, customDns, regexRules: [] }, settings).blacklistCount).toBe(1);
    expect(matchDomainRule('sub.example.com', { domains, whitelist, customDns }).action).toBe('whitelisted');
    expect(matchDomainRule('router.other.net', { domains, whitelist, customDns }).action).toBe('customDns');
  });
});

describe('AdGuard 改道输出注释', () => {
  it('customDnsRuleLine 输出 ! 注释且不含阻断语法', () => {
    const line = customDnsRuleLine('adguard', 'router.example.com', '192.168.1.1', t.customDnsCount);
    expect(line).toBe('! 改道 router.example.com -> 192.168.1.1\n');
    expect(line).not.toContain('||router.example.com^');
  });

  it('未提供注释标签时不产生阻断行', () => {
    expect(customDnsRuleLine('adguard', 'router.example.com', '192.168.1.1')).toBe('');
  });
});
