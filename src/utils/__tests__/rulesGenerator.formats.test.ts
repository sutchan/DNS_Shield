// src/utils/__tests__/rulesGenerator.formats.test.ts v3.23.0
// 后增格式（Mosdns / Clash Meta / CoreDNS / Unbound / Pi-hole / 纯域名 /
// Bind RPZ / SmartDNS）的生成契约与 header 注释符/用法文案。
// 基础格式与白名单语义见 rulesGenerator.test.ts；共享装置在 test-utils。
import { describe, it, expect } from 'vitest';
import { generateRules, generateHeader } from '.././rulesGenerator';
import { baseSettings, t } from '../../test-utils/rulesGeneratorTestKit';
import type { CustomDnsEntry } from '../../types';

describe('generateRules（后增格式）', () => {
  it('新增 Mosdns / Clash Meta / CoreDNS 格式生成正确拦截规则', () => {
    const out = generateRules(['ad.example.com', 'ads.example.com'], [], [], baseSettings, t);
    // Mosdns domain-set：domain: 匹配域名及其子域
    expect(out.mosdns).toContain('domain:ad.example.com');
    expect(out.mosdns).toContain('domain:ads.example.com');
    // Clash Meta DNS 规则：DOMAIN-SUFFIX 命中后 reject
    expect(out.clash).toContain('DOMAIN-SUFFIX,ad.example.com,reject');
    expect(out.clash).toContain('DOMAIN-SUFFIX,ads.example.com,reject');
    // CoreDNS hosts 插件格式：0.0.0.0 domain
    expect(out.coredns).toContain('0.0.0.0 ad.example.com');
    expect(out.coredns).toContain('0.0.0.0 ads.example.com');
  });

  it('Clash Meta 白名单生成 DIRECT 绕过规则', () => {
    const out = generateRules([], ['api.example.com'], [], baseSettings, t);
    expect(out.clash).toContain('DOMAIN-SUFFIX,api.example.com,DIRECT');
  });

  it('CoreDNS 自定义 DNS 生成 hosts 格式 ip domain', () => {
    const customDns: CustomDnsEntry[] = [{ domain: 'cdn.example.com', ip: '10.0.0.1' }];
    const out = generateRules([], [], customDns, baseSettings, t);
    expect(out.coredns).toContain('10.0.0.1 cdn.example.com');
  });

  it('生成 5 种新增格式（unbound/pihole/domains/bind/smartdns）规则', () => {
    const out = generateRules(['ad.example.com'], [], [], baseSettings, t);
    // Unbound: local-zone refuse
    expect(out.unbound).toContain('local-zone: "ad.example.com" refuse');
    // Pi-hole: 0.0.0.0 domain
    expect(out.pihole).toContain('0.0.0.0 ad.example.com');
    // 纯域名列表：仅域名本身
    expect(out.domains).toContain('ad.example.com');
    expect(out.domains).not.toContain('0.0.0.0');
    // Bind RPZ: CNAME . 含通配子域
    expect(out.bind).toContain('ad.example.com CNAME .');
    expect(out.bind).toContain('*.ad.example.com CNAME .');
    // SmartDNS: address /domain/#
    expect(out.smartdns).toContain('address /ad.example.com/#');
  });

  it('白名单在 unbound 生成 transparent、在 domains/smartdns 仅注释', () => {
    const out = generateRules(['ad.example.com', 'api.example.com'], ['api.example.com'], [], baseSettings, t);
    expect(out.unbound).toContain('local-zone: "api.example.com" transparent');
    expect(out.domains).toContain(`# ${t.whitelist.label} api.example.com`);
    expect(out.domains).not.toContain('\napi.example.com\n');
    expect(out.smartdns).toContain(`# ${t.whitelist.label} api.example.com`);
    // 白名单域名不出现在纯域名黑名单中
    const blocked = out.domains.split('\n').filter(l => l === 'api.example.com');
    expect(blocked.length).toBe(0);
  });

  it('自定义 DNS 生成 pihole 与 smartdns 规则', () => {
    const customDns: CustomDnsEntry[] = [{ domain: 'cdn.example.com', ip: '10.0.0.1' }];
    const out = generateRules([], [], customDns, baseSettings, t);
    expect(out.pihole).toContain('10.0.0.1 cdn.example.com');
    expect(out.smartdns).toContain('server /cdn.example.com/10.0.0.1');
  });
});

describe('generateHeader', () => {
  it('新增格式头部使用对应注释符（bind 用 ;）', () => {
    const header = generateHeader('bind', 5, 0, '2026.07.21', baseSettings, t);
    expect(header.startsWith(';')).toBe(true);
    expect(header).toContain('Bind');
  });

  it('header 用法说明必须解析为真实文本，而非字面量路径', () => {
    for (const f of ['hosts', 'unbound', 'pihole', 'domains', 'bind', 'smartdns'] as const) {
      const header = generateHeader(f, 3, 0, '2026.07.21', baseSettings, t);
      // 不得出现形如 "header.xxxUsage" 的未解析路径
      expect(header).not.toMatch(/header\.\w+Usage/);
      // 必须包含实际的用法文案（中文 locale 下含"使用方法"）
      expect(header).toContain('使用方法');
    }
    // adguard 无聚合用法（usage 为空），但同样不得出现未解析路径
    const adguardHeader = generateHeader('adguard', 3, 0, '2026.07.21', baseSettings, t);
    expect(adguardHeader).not.toMatch(/header\.\w+Usage/);
  });
});
