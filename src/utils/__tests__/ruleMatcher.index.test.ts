// src/utils/__tests__/ruleMatcher.index.test.ts v3.23.29
// v3.23.29 索引缓存回归：验证预编译后缀索引结果与朴素逐条判定完全一致、
// 不同 ParsedData 快照互不串味，以及 10 万级规则下查询保持 O(标签数)。
import { describe, it, expect } from 'vitest';
import { matchDomainRule, normalizeQueryDomain } from '../ruleMatcher';
import { isSameOrSubdomainOf, normalizeRuleDomain } from '../domainMatch';
import { ParsedData } from '../../types';

/** 朴素参考实现：逐条比较，用于验证索引优化未改变任何判定语义 */
const naiveMatch = (query: string, data: ParsedData) => {
  const domain = normalizeQueryDomain(query);
  if (!domain) return { action: 'passed', matchedRule: undefined, targetIp: undefined };
  const hit = <T>(items: readonly T[], getDomain: (x: T) => string): T | undefined =>
    items.find((item) => isSameOrSubdomainOf(domain, normalizeRuleDomain(getDomain(item))));
  const white = hit(data.whitelist, (x) => x);
  if (white !== undefined) return { action: 'whitelisted', matchedRule: white, targetIp: undefined };
  const custom = hit(data.customDns, (x) => x.domain);
  if (custom !== undefined) return { action: 'customDns', matchedRule: custom.domain, targetIp: custom.ip };
  const black = hit(data.domains, (x) => x);
  if (black !== undefined) return { action: 'blocked', matchedRule: black, targetIp: undefined };
  return { action: 'passed', matchedRule: undefined, targetIp: undefined };
};

describe('ruleMatcher 索引缓存', () => {
  it('索引判定与朴素逐条匹配完全等价（含通配、大小写与多级子域）', () => {
    const data: ParsedData = {
      domains: ['*.tracker.example.com', 'ads.example.org', 'EXAMPLE.NET', '.lead.foo.bar'],
      whitelist: ['*.safe.tracker.example.com', 'Allowed.ORG'],
      customDns: [{ domain: 'router.example.com', ip: '192.168.1.1' }],
    };
    const queries = [
      'tracker.example.com', 'a.tracker.example.com', 'safe.tracker.example.com',
      'b.safe.tracker.example.com', 'ads.example.org', 'x.ads.example.org',
      'example.net', 'sub.example.net', 'allowed.org', 'sub.allowed.org',
      'router.example.com', 'lan.router.example.com', 'lead.foo.bar',
      'a.lead.foo.bar', 'notexample.net', 'example.org', 'https://FREE.example.com/path',
    ];
    for (const q of queries) {
      const actual = matchDomainRule(q, data);
      const expected = naiveMatch(q, data);
      expect(actual.action, q).toBe(expected.action);
      expect(actual.matchedRule, q).toBe(expected.matchedRule);
      expect(actual.targetIp, q).toBe(expected.targetIp);
    }
  });

  it('内容相同但对象不同的 ParsedData 快照各自命中，缓存不串味', () => {
    const first: ParsedData = { domains: ['a.example.com'], whitelist: [], customDns: [] };
    const second: ParsedData = { domains: [], whitelist: ['a.example.com'], customDns: [] };
    expect(matchDomainRule('a.example.com', first).action).toBe('blocked');
    expect(matchDomainRule('a.example.com', second).action).toBe('whitelisted');
    expect(matchDomainRule('a.example.com', first).action).toBe('blocked');
  });

  it('10 万级规则下连续 200 次查询保持毫秒级响应', () => {
    const domains = Array.from({ length: 100_000 }, (_, i) => `host-${i}.ad-example.net`);
    const data: ParsedData = {
      domains,
      whitelist: ['safe.ad-example.net'],
      customDns: [{ domain: 'router.ad-example.net', ip: '10.0.0.1' }],
    };
    const start = performance.now();
    expect(matchDomainRule('host-99999.ad-example.net', data).action).toBe('blocked');
    for (let i = 0; i < 200; i++) {
      expect(matchDomainRule(`sub-${i}.host-${i}.ad-example.net`, data).action).toBe('blocked');
    }
    expect(matchDomainRule('deep.safe.ad-example.net', data).action).toBe('whitelisted');
    const elapsed = performance.now() - start;
    // 旧实现每次查询都归一化全量 10 万条规则，200 次需数十秒；索引实现应在数秒内完成
    expect(elapsed).toBeLessThan(5000);
  });
});
