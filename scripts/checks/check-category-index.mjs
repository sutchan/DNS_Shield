#!/usr/bin/env node
// scripts/checks/check-category-index.mjs v3.23.3
// 分类索引覆盖门禁：断言 public/category-index.txt 覆盖 domains.txt 的全部黑名单域名。
//
// 存在理由：索引由 gen-format-files.mjs 生成。若生成逻辑退化（例如只输出上游命中、
// 丢掉 curated 兜底），原有 CI 的「文件非空」断言仍会通过，线上分类筛选却会静默漏域名。
// 因此这里按集合比对，而不是只看文件大小。
//
// 判定规则：
//   - 索引域名集合（去重）必须与黑名单域名集合完全相等：无遗漏、无多余；
//   - 同一域名命中多个上游源会产生多行（`adguard <domain>` / `easylist <domain>`），
//     属正常情况，不视为重复违规；
//   - 每行必须是 `<source> <domain>` 两段，格式非法直接失败。
//
// 用法：node scripts/checks/check-category-index.mjs
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDomainSource } from '../lib/domainSource.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const DATA_FILE = join(root, 'public', 'domains.txt');
const INDEX_FILE = join(root, 'public', 'category-index.txt');

if (!existsSync(INDEX_FILE)) {
  console.error('✗ 分类索引缺失：public/category-index.txt 不存在');
  console.error('  修复：执行 npm run build:formats 重新生成后提交产物');
  process.exit(1);
}

const { blockedDomains } = parseDomainSource(readFileSync(DATA_FILE, 'utf8'));
const expected = new Set(blockedDomains.map((domain) => domain.toLowerCase()));

const indexed = new Set();
for (const raw of readFileSync(INDEX_FILE, 'utf8').split('\n')) {
  const line = raw.trim();
  if (!line || line.startsWith('#') || line.startsWith('!')) continue;
  const separator = line.search(/\s/);
  if (separator <= 0) {
    console.error(`✗ 索引行格式非法（应为 "<source> <domain>"）：${line.slice(0, 100)}`);
    process.exit(1);
  }
  const domain = line.slice(separator + 1).trim().toLowerCase();
  if (!domain) {
    console.error(`✗ 索引行缺少域名：${line.slice(0, 100)}`);
    process.exit(1);
  }
  indexed.add(domain);
}

const missing = [...expected].filter((domain) => !indexed.has(domain));
const extra = [...indexed].filter((domain) => !expected.has(domain));

if (missing.length || extra.length) {
  console.error('✗ 分类索引与 domains.txt 黑名单不一致：');
  if (missing.length) {
    console.error(`  - 缺失 ${missing.length} 个黑名单域名（前 10）：${missing.slice(0, 10).join(', ')}`);
  }
  if (extra.length) {
    console.error(`  - 多余 ${extra.length} 个非黑名单域名（前 10）：${extra.slice(0, 10).join(', ')}`);
  }
  console.error('  修复：执行 npm run build:formats 重新生成索引；若仍失败，检查 gen-format-files.mjs 的生成逻辑');
  process.exit(1);
}

console.log(
  `✓ 分类索引覆盖校验通过：黑名单 ${expected.size} 个域名全部有分类行（索引去重后 ${indexed.size} 个域名）`
);
process.exit(0);
