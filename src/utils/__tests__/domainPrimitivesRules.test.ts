// src/utils/__tests__/domainPrimitivesRules.test.ts v3.23.31
// 域名校验边界补强回归：超长标签/域名、纯数字 TLD、IP 字面量不得被判为合法域名。
import { describe, it, expect } from 'vitest';
import { isValidDomain } from '../domainPrimitives';

describe('isValidDomain · 边界补强（v3.23.31）', () => {
  it('拒绝超过 63 字符的标签与超过 253 字符的域名', () => {
    expect(isValidDomain(`${'a'.repeat(64)}.example.com`)).toBe(false);
    expect(isValidDomain(`${'a'.repeat(63)}.example.com`)).toBe(true);
    const tooLong = Array.from({ length: 5 }, () => 'a'.repeat(50)).join('.');
    expect(tooLong.length).toBe(254);
    expect(isValidDomain(tooLong)).toBe(false);
  });

  it('拒绝纯数字 TLD 与 IP 字面量', () => {
    expect(isValidDomain('example.123')).toBe(false);
    expect(isValidDomain('192.168.1.1')).toBe(false);
    expect(isValidDomain('1.2.3.4')).toBe(false);
    expect(isValidDomain('999.1.1.1')).toBe(false);
  });

  it('通配符前缀不误伤，合法域名保持通过', () => {
    expect(isValidDomain('*.example.com')).toBe(true);
    expect(isValidDomain('xn--fiqs8s.com')).toBe(true);
    expect(isValidDomain('a.b.c.example.com')).toBe(true);
    expect(isValidDomain('')).toBe(false);
  });
});
