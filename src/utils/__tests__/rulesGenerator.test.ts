// src/utils/__tests__/rulesGenerator.test.ts v3.23.0
// 基础格式（Dnsmasq / Hosts / AdGuard）与白名单语义的生成契约。
// 新增格式（unbound/pihole/domains/bind/smartdns/mosdns/clash/coredns）与
// header 用法文案见 rulesGenerator.formats.test.ts；共享装置在 test-utils。
import { describe, it, expect } from 'vitest';
import { generateRules } from '.././rulesGenerator';
import { parseSource } from '.././parser';
import { baseSettings, settingsWith, t } from '../../test-utils/rulesGeneratorTestKit';
import type { CustomDnsEntry } from '../../types';

describe('generateRules', () => {
  it('生成正确的 Dnsmasq / Hosts / AdGuard 黑名单规则', () => {
    const out = generateRules(['ad.example.com', 'ads.example.com'], [], [], baseSettings, t);
    expect(out.dnsmasq).toContain('address=/ad.example.com/127.0.0.1');
    expect(out.dnsmasq).toContain('address=/ads.example.com/127.0.0.1');
    expect(out.hosts).toContain('127.0.0.1 ad.example.com');
    expect(out.adguard).toContain('||ad.example.com^');
  });

  it('白名单生成 server=/domain/ 与 @@||domain^ 规则', () => {
    const out = generateRules([], ['api.example.com'], [], baseSettings, t);
    expect(out.dnsmasq).toContain('server=/api.example.com/');
    expect(out.hosts).toContain('# 已白名单: api.example.com');
    expect(out.adguard).toContain('@@||api.example.com^');
    expect(out.whitelist).toContain('@@||api.example.com^');
  });

  it('自定义 DNS 生成指定 IP 的解析规则', () => {
    const customDns: CustomDnsEntry[] = [{ domain: 'cdn.example.com', ip: '10.0.0.1' }];
    const out = generateRules([], [], customDns, baseSettings, t);
    expect(out.dnsmasq).toContain('address=/cdn.example.com/10.0.0.1');
    expect(out.hosts).toContain('10.0.0.1 cdn.example.com');
  });

  it('blockIPv6 开启时为黑名单追加 IPv6 规则', () => {
    const out = generateRules(['ad.example.com'], [], [], settingsWith({ blockIPv6: true }), t);
    expect(out.dnsmasq).toContain('address=/ad.example.com/::');
    expect(out.hosts).toContain(':: ad.example.com');
  });

  it('removeWildcard 开启时去除通配符前缀', () => {
    const out = generateRules(['*.ad.example.com'], [], [], baseSettings, t);
    expect(out.dnsmasq).toContain('address=/ad.example.com/127.0.0.1');
    expect(out.dnsmasq).not.toContain('*.');
  });

  it('addHeader 关闭时不生成头部注释', () => {
    const out = generateRules(['ad.example.com'], [], [], settingsWith({ addHeader: false }), t);
    expect(out.hosts).not.toContain('# DNS Shield');
    expect(out.hosts).toContain('127.0.0.1 ad.example.com');
  });

  it('dedupDomains 开启时自动去重', () => {
    const out = generateRules(['ad.example.com', 'ad.example.com'], [], [], baseSettings, t);
    const matches = out.dnsmasq.match(/address=\/ad\.example\.com\//g) || [];
    expect(matches.length).toBe(1);
  });

  it('白名单域名被排除出 dnsmasq/hosts 黑洞规则（真正生效）', () => {
    const out = generateRules(
      ['ad.example.com', 'api.example.com'],
      ['api.example.com'],
      [],
      baseSettings,
      t
    );
    // dnsmasq 不应为白名单域名生成 address= 黑洞
    expect(out.dnsmasq).not.toContain('address=/api.example.com/');
    // hosts 不应为白名单域名生成拦截行
    expect(out.hosts).not.toContain('127.0.0.1 api.example.com');
    // 白名单域名仍保留在白名单区块（含说明注释）
    expect(out.hosts).toContain('# 已白名单: api.example.com');
    expect(out.hosts).toContain(t.whitelist.hostsNote);
    // 非白名单域名照常拦截
    expect(out.dnsmasq).toContain('address=/ad.example.com/127.0.0.1');
  });

  it('v3.23.0：白名单按子域继承豁免，子域不再出现在拦截规则中', () => {
    const out = generateRules(
      ['example.com', 'api.example.com', 'a.b.example.com', 'evilexample.com'],
      ['example.com'],
      [],
      baseSettings,
      t
    );
    // 自身与各级子域均被对应白名单覆盖
    expect(out.dnsmasq).not.toContain('address=/example.com/');
    expect(out.dnsmasq).not.toContain('address=/api.example.com/');
    expect(out.dnsmasq).not.toContain('address=/a.b.example.com/');
    // 仅后缀相同的非子域仍被拦截（避免域名后缀误伤）
    expect(out.dnsmasq).toContain('address=/evilexample.com/127.0.0.1');
  });

  it('完整流水线：源文本含 + 前缀白名单时，生成能正确产出白名单规则', () => {
    // 复现 bug：仅依赖解析后的 parsedData 时，若防抖解析尚未执行，白名单会丢失。
    // 修复后 generateRules 实时解析 sourceInput，保证白名单被正确生成。
    const source = 'ad.example.com\n+api.example.com\n+b.api.example.com';
    const { data } = parseSource(source);
    const out = generateRules(data.domains, data.whitelist, data.customDns, baseSettings, t);
    expect(data.whitelist).toEqual(['api.example.com', 'b.api.example.com']);
    expect(out.dnsmasq).toContain('server=/api.example.com/');
    expect(out.adguard).toContain('@@||api.example.com^');
    expect(out.whitelist).toContain('@@||b.api.example.com^');
    // 白名单域名不应出现在黑名单中
    expect(out.hosts).not.toContain('127.0.0.1 api.example.com');
    expect(out.hosts).toContain('# 已白名单: api.example.com');
  });
});
