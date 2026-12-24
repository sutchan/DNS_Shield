// src/utils/__tests__/domainMatch.test.ts v3.23.0
// 覆盖「全等 + 子域继承」匹配语义：该实现同时服务规则测试器与规则生成的白名单剔除，
// 两处一旦漂移就会出现「测试器说已豁免、导出产物仍拦截子域」（本轮统一的口径）。
import { describe, it, expect } from 'vitest';
import {
  normalizeRuleDomain,
  isSameOrSubdomainOf,
  buildDomainSet,
  isCoveredByWhitelist,
} from '.././domainMatch';

describe('domainMatch · normalizeRuleDomain', () => {
  it('去掉通配前缀、首尾点号并转小写', () => {
    expect(normalizeRuleDomain(' *.Example.COM. ')).toBe('example.com');
    expect(normalizeRuleDomain('*.*.a.com')).toBe('*.a.com');
  });

  it('空值与纯点号归为空串', () => {
    expect(normalizeRuleDomain('')).toBe('');
    expect(normalizeRuleDomain(' ... ')).toBe('');
    expect(normalizeRuleDomain(undefined as unknown as string)).toBe('');
  });
});

describe('domainMatch · isSameOrSubdomainOf', () => {
  it('全等匹配', () => {
    expect(isSameOrSubdomainOf('example.com', 'example.com')).toBe(true);
  });

  it('子域匹配（含多级）', () => {
    expect(isSameOrSubdomainOf('api.example.com', 'example.com')).toBe(true);
    expect(isSameOrSubdomainOf('a.b.example.com', 'example.com')).toBe(true);
  });

  it('后缀相同但不是子域时不匹配', () => {
    expect(isSameOrSubdomainOf('notexample.com', 'example.com')).toBe(false);
    expect(isSameOrSubdomainOf('example.com.evil.com', 'example.com')).toBe(false);
  });

  it('父域不匹配子域规则（方向不可逆）', () => {
    expect(isSameOrSubdomainOf('example.com', 'api.example.com')).toBe(false);
  });

  it('空串一律不匹配', () => {
    expect(isSameOrSubdomainOf('', 'example.com')).toBe(false);
    expect(isSameOrSubdomainOf('example.com', '')).toBe(false);
  });
});

describe('domainMatch · buildDomainSet / isCoveredByWhitelist', () => {
  const set = buildDomainSet(['example.com', ' *.Foo.org ', '']);

  it('编译时归一化并丢弃空项', () => {
    expect([...set].sort()).toEqual(['example.com', 'foo.org']);
  });

  it('自身命中', () => {
    expect(isCoveredByWhitelist('example.com', set)).toBe(true);
  });

  it('子域继承豁免', () => {
    expect(isCoveredByWhitelist('api.example.com', set)).toBe(true);
    expect(isCoveredByWhitelist('a.b.foo.org', set)).toBe(true);
  });

  it('带通配前缀的黑名单项同样按子域判定', () => {
    expect(isCoveredByWhitelist('*.example.com', set)).toBe(true);
  });

  it('非白名单域名不豁免', () => {
    expect(isCoveredByWhitelist('evilexample.com', set)).toBe(false);
    expect(isCoveredByWhitelist('other.net', set)).toBe(false);
  });

  it('空集合与空域名快速返回 false', () => {
    expect(isCoveredByWhitelist('example.com', new Set())).toBe(false);
    expect(isCoveredByWhitelist('', set)).toBe(false);
  });
});
