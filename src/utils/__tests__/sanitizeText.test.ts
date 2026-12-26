// src/utils/__tests__/sanitizeText.test.ts v3.23.33
// 设置项换行/控制字符净化回归：头部注释与规则行不得被注入额外行或列。
import { describe, it, expect } from 'vitest';
import { stripControlChars, sanitizeRuleToken, blockedRuleLines, customDnsRuleLine } from '../ruleLines';
import { generateHeader } from '../rulesGenerator';
import { baseSettings, t } from '../../test-utils/rulesTestKit';

describe('sanitizeText：设置项单行净化', () => {
  it('去除 CR/LF 与控制字符，保留普通空格', () => {
    expect(stripControlChars('DNS\r\nShield\u0000')).toBe('DNSShield');
    expect(stripControlChars('DNS Shield')).toBe('DNS Shield');
    expect(sanitizeRuleToken(' 0.0.0.0 ')).toBe('0.0.0.0');
    expect(sanitizeRuleToken('0.0.0.0\n127.0.0.1')).toBe('0.0.0.0127.0.0.1');
  });

  it('hosts / dnsmasq 的 ipv4、ipv6 含换行时不产生额外规则行', () => {
    const evil = { ...baseSettings, blockIPv6: true, ipv4: '0.0.0.0\n127.0.0.1', ipv6: '::1\r\nend' };
    expect(blockedRuleLines('hosts', 'ads.example.com', evil))
      .toBe('0.0.0.0127.0.0.1 ads.example.com\n::1end ads.example.com\n');
    expect(blockedRuleLines('dnsmasq', 'ads.example.com', evil))
      .toBe('address=/ads.example.com/0.0.0.0127.0.0.1\naddress=/ads.example.com/::1end\n');
  });

  it('自定义 DNS IP 含换行时被净化为单 token', () => {
    expect(customDnsRuleLine('hosts', 'a.example.com', '1.2.3.4\nevil.com'))
      .toBe('1.2.3.4evil.com a.example.com\n');
    expect(customDnsRuleLine('adguard', 'a.example.com', '1.2.3.4\nx', 'DNS'))
      .toBe('! DNS a.example.com -> 1.2.3.4x\n');
  });

  it('头部 projectName / version 含换行时不注入非注释行', () => {
    const header = generateHeader(
      'dnsmasq', 1, 0, '2026.12.26',
      { ...baseSettings, projectName: 'Proj\nevil.com', version: '1.0\n127.0.0.1 x.com' },
      t
    );
    expect(header).toContain('# Projevil.com -');
    expect(header).toContain(': 1.0127.0.0.1 x.com');
    for (const line of header.split('\n')) {
      if (line.trim()) expect(line.startsWith('#')).toBe(true);
    }
  });
});
