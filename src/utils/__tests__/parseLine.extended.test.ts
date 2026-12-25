// src/utils/__tests__/parseLine.extended.test.ts v3.23.28
// 扩展过滤语法回归：AdGuard/EasyList 元素隐藏规则不得截断为整域黑名单。
import { describe, it, expect } from 'vitest';
import { parseDomainLine } from '../parseLine';

describe('parseDomainLine · 扩展过滤语法安全边界', () => {
  it('## / #@# / #?# / #$# 修饰规则按注释跳过，不误判为合法域名', () => {
    for (const line of [
      'example.com##.banner',
      'example.com#@#.banner',
      'example.com#?#.overlay',
      'example.com#$#body { padding: 0 }',
    ]) {
      expect(parseDomainLine(line).type, line).toBe('comment');
    }
  });

  it('仅将空白前的 # 视为行内注释，不截断含 # 的规则本体', () => {
    expect(parseDomainLine('0.0.0.0 ads.example.com # inline comment')).toMatchObject({
      type: 'hosts',
      domain: 'ads.example.com',
      isValid: true,
    });
    expect(parseDomainLine('ads.example.com#fragment').isValid).toBe(false);
  });
});
