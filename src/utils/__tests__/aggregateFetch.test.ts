// src/utils/__tests__/aggregateFetch.test.ts v3.23.33
// 聚合上游域名提取回归：元素隐藏/脚本等扩展规则不得被误提取为黑名单域名。
import { describe, it, expect } from 'vitest';
import { extractDomain } from '../../../scripts/lib/aggregateFetch.mjs';

describe('aggregateFetch.extractDomain（聚合上游域名提取）', () => {
  it('提取 adblock / hosts / 纯域名规则', () => {
    expect(extractDomain('||ads.example.com^')).toBe('ads.example.com');
    expect(extractDomain('||ads.example.com^$third-party')).toBe('ads.example.com');
    expect(extractDomain('0.0.0.0 tracker.example.com')).toBe('tracker.example.com');
    expect(extractDomain('cdn.example.com')).toBe('cdn.example.com');
  });

  it('跳过注释、白名单(@@)与空行', () => {
    expect(extractDomain('# comment')).toBeNull();
    expect(extractDomain('! comment')).toBeNull();
    expect(extractDomain('@@||allow.example.com^')).toBeNull();
    expect(extractDomain('   ')).toBeNull();
  });

  it('拒绝元素隐藏 / 脚本等扩展规则，不把宿主域误当黑名单（v3.23.33）', () => {
    for (const line of [
      'example.com##.ad-banner',
      'example.com#@#.ad-banner',
      'example.com#?#.ad:has(.banner)',
      'example.com#$#hide()',
      'example.com#%#window.x=1',
      '||example.com^##.ad',
    ]) {
      expect(extractDomain(line), line).toBeNull();
    }
  });

  it('hosts 行尾带 # 注释仍正常提取；注释里的 ## 不影响规则本体', () => {
    expect(extractDomain('0.0.0.0 ads.example.com # 说明')).toBe('ads.example.com');
    expect(extractDomain('0.0.0.0 ads.example.com # ## 备注')).toBe('ads.example.com');
  });
});
