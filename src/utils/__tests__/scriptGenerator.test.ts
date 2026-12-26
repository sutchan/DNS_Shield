// src/utils/__tests__/scriptGenerator.test.ts v3.23.33
import { describe, it, expect } from 'vitest';
import { defaultRuleUrlForTarget, generateRouterScript } from '../scriptGenerator';
import { SITE_URL } from '../../config/site';

describe('scriptGenerator', () => {
  const testUrl = 'https://example.com/dnsmasq.conf';

  it('generates OpenWrt script correctly', () => {
    const script = generateRouterScript({ ruleUrl: testUrl, target: 'openwrt' });
    expect(script).toContain('#!/bin/sh');
    expect(script).toContain('/etc/dnsmasq.d');
    expect(script).toContain(testUrl);
    expect(script).toContain('/etc/init.d/dnsmasq restart');
  });

  it('generates AsusWRT-Merlin script correctly', () => {
    const script = generateRouterScript({ ruleUrl: testUrl, target: 'merlin' });
    expect(script).toContain('/jffs/configs/dnsmasq.conf.add');
    expect(script).toContain('service restart_dnsmasq');
  });

  it('generates Padavan script correctly', () => {
    const script = generateRouterScript({ ruleUrl: testUrl, target: 'padavan' });
    expect(script).toContain('mtd_storage.sh save');
  });

  it('generates SmartDNS script correctly', () => {
    const script = generateRouterScript({ ruleUrl: testUrl, target: 'smartdns' });
    expect(script).toContain('/etc/smartdns/conf.d');
    expect(script).toContain('smartdns restart');
  });

  it('generates Pi-hole script correctly', () => {
    const script = generateRouterScript({ ruleUrl: testUrl, target: 'pihole' });
    expect(script).toContain('/etc/pihole/custom.list');
    expect(script).toContain('pihole restartdns reload');
    // v3.23.26：下载失败必须由 curl 以非零码中止并给出错误，不再静默继续
    expect(script).toContain('curl -fsS');
  });

  // T-AUD-H03：脚本以 root 覆盖 dnsmasq 配置，任何 TLS 校验降级都属高危回归
  it('默认按目标选择对应格式产物，且 URL 参数以 -- 分隔防选项注入', () => {
    expect(defaultRuleUrlForTarget('smartdns')).toMatch(/\/smartdns\.conf$/);
    expect(defaultRuleUrlForTarget('pihole')).toMatch(/\/pihole\.txt$/);
    expect(generateRouterScript({ ruleUrl: '', target: 'pihole' })).toContain('/pihole.txt');
    for (const target of ['openwrt', 'merlin', 'padavan', 'smartdns', 'pihole'] as const) {
      const script = generateRouterScript({ ruleUrl: testUrl, target });
      expect(script, target).toContain('-- "$URL"');
      expect(script, target).toContain('trap ');
    }
  });

  it('默认规则源改由站点同源 SITE_URL 派生（v3.23.33）', () => {
    expect(defaultRuleUrlForTarget('openwrt')).toBe(`${SITE_URL}/dnsmasq.conf`);
    expect(defaultRuleUrlForTarget('merlin')).toBe(`${SITE_URL}/dnsmasq.conf`);
    expect(defaultRuleUrlForTarget('padavan')).toBe(`${SITE_URL}/dnsmasq.conf`);
    expect(defaultRuleUrlForTarget('smartdns')).toBe(`${SITE_URL}/smartdns.conf`);
    expect(defaultRuleUrlForTarget('pihole')).toBe(`${SITE_URL}/pihole.txt`);
  });

  it('拒绝非 https 或畸形规则源 URL', () => {
    expect(() => generateRouterScript({ ruleUrl: '--config=/etc/passwd', target: 'openwrt' })).toThrow();
    expect(() => generateRouterScript({ ruleUrl: 'http://example.com/a', target: 'openwrt' })).toThrow(/https/);
  });

  it('never disables TLS certificate verification (T-AUD-H03)', () => {
    const targets = ['openwrt', 'merlin', 'padavan', 'smartdns', 'pihole'] as const;
    for (const target of targets) {
      const script = generateRouterScript({ ruleUrl: testUrl, target });
      expect(script, target).not.toContain('-k ');
      expect(script, target).not.toContain('--no-check-certificate');
    }
  });
});
