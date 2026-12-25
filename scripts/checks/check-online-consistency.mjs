#!/usr/bin/env node
// scripts/checks/check-online-consistency.mjs v3.23.19
// 线上数据一致性巡检（可选门禁，需联网）：比对 https://dns.appti.cn 线上产物与仓库当前状态。
//
// 检查项：
//   1. 首页可访问且页脚版本号与 package.json 一致（暴露部署滞后 / 旧版本页面）
//   2. 线上 /domains.txt 与仓库 public/domains.txt 内容一致（暴露数据漂移）
//   3. 线上 /category-index.txt 覆盖线上全部生效黑名单域名（无遗漏、无多余）
//   4. 线上 /adguard.txt 拦截条目数与线上生效黑名单 / 白名单数一致
//   5. 线上 /domains.txt 与 /category-index.txt、/adguard.txt 相互自洽（结构性错误一律失败）
//
// 用法：
//   node scripts/checks/check-online-consistency.mjs [--url=https://dns.appti.cn] [--allow-lag]
//   --allow-lag：把「线上滞后于仓库」的差异降级为警告（仍对线上自洽性错误返回非零）
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDomainSource } from '../lib/domainSource.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const argUrl = args.find((a) => a.startsWith('--url='));
const allowLag = args.includes('--allow-lag');
const baseUrl = (argUrl ? argUrl.slice('--url='.length) : process.env.SITE_URL || 'https://dns.appti.cn').replace(/\/$/, '');

const errors = [];
const warnings = [];

const fail = (msg) => errors.push(msg);
const warn = (msg) => (allowLag ? warnings.push(msg) : errors.push(msg));

const fetchText = async (pathname) => {
  const url = `${baseUrl}${pathname}`;
  let res;
  try {
    res = await fetch(url, { signal: AbortSignal.timeout(15000), headers: { 'cache-control': 'no-cache' } });
  } catch (error) {
    fail(`无法访问 ${url}：${error instanceof Error ? error.message : String(error)}`);
    return null;
  }
  if (res.status !== 200) {
    fail(`${url} 返回 HTTP ${res.status}（期望 200）`);
    return null;
  }
  return res.text();
};

const normalizeText = (text) => text.replace(/\r\n/g, '\n').replace(/\s+$/, '');

// 与生成器一致：统计并集内黑名单剔除白名单后的生效域名
const summarizeDomains = (raw) => {
  const { blockedDomains, whitelist } = parseDomainSource(raw);
  const blocked = new Set(blockedDomains.map((d) => d.toLowerCase()));
  const white = new Set(whitelist.map((d) => d.toLowerCase()));
  return { blocked, white, blockedCount: blocked.size, whiteCount: white.size };
};

const parseCategoryDomains = (raw) => {
  const domains = new Set();
  for (const line of raw.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('!')) continue;
    const sep = trimmed.search(/\s/);
    if (sep > 0) domains.add(trimmed.slice(sep + 1).trim().toLowerCase());
  }
  return domains;
};

const main = async () => {
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  const localDomains = readFileSync(join(root, 'public', 'domains.txt'), 'utf8');
  const localIndex = readFileSync(join(root, 'public', 'category-index.txt'), 'utf8');

  const [html, onlineDomains, onlineIndex, onlineAdguard] = await Promise.all([
    fetchText('/'),
    fetchText('/domains.txt'),
    fetchText('/category-index.txt'),
    fetchText('/adguard.txt'),
  ]);

  // 1. 线上页面版本
  let onlineVersion = null;
  if (html) {
    const plain = html.replace(/<!--[\s\S]*?-->/g, '');
    const match = plain.match(/V(\d+\.\d+\.\d+)· build (\d{10})/);
    if (!match) {
      fail('线上首页未找到页脚版本标识（期望 `V<semver>· build <10 位>`）');
    } else {
      onlineVersion = match[1];
      if (onlineVersion !== pkg.version) {
        warn(`线上版本 v${onlineVersion} 与仓库 package.json v${pkg.version} 不一致（线上滞后或未部署）`);
      }
    }
  }

  // 2. 域名源内容比对与自洽性
  let onlineSummary = null;
  if (onlineDomains) {
    onlineSummary = summarizeDomains(onlineDomains);
    if (normalizeText(onlineDomains) !== normalizeText(localDomains)) {
      warn('线上 /domains.txt 与仓库 public/domains.txt 内容不一致');
    }
  }

  // 3. 线上分类索引覆盖线上黑名单
  if (onlineIndex && onlineSummary) {
    const indexed = parseCategoryDomains(onlineIndex);
    const missing = [...onlineSummary.blocked].filter((d) => !indexed.has(d));
    const extra = [...indexed].filter((d) => !onlineSummary.blocked.has(d));
    if (missing.length || extra.length) {
      fail(
        `线上 /category-index.txt 与线上黑名单不一致：缺失 ${missing.length} 个${
          missing.length ? `（如 ${missing.slice(0, 5).join(', ')}）` : ''
        }，多余 ${extra.length} 个${extra.length ? `（如 ${extra.slice(0, 5).join(', ')}）` : ''}`
      );
    } else {
      console.log(`✓ 线上分类索引覆盖线上黑名单 ${indexed.size} 个域名`);
    }
    if (normalizeText(onlineIndex) !== normalizeText(localIndex)) {
      warn('线上 /category-index.txt 与仓库 public/category-index.txt 内容不一致');
    }
  }

  // 4. 线上 AdGuard 条目与线上黑/白名单计数一致
  if (onlineAdguard && onlineSummary) {
    let blockLines = 0;
    let allowLines = 0;
    for (const raw of onlineAdguard.split('\n')) {
      const line = raw.trim();
      if (line.startsWith('||')) blockLines += 1;
      else if (line.startsWith('@@')) allowLines += 1;
    }
    if (blockLines !== onlineSummary.blockedCount) {
      fail(`线上 /adguard.txt 拦截条目 ${blockLines} 与线上生效黑名单 ${onlineSummary.blockedCount} 不一致`);
    }
    if (allowLines !== onlineSummary.whiteCount) {
      fail(`线上 /adguard.txt 白名单条目 ${allowLines} 与线上白名单 ${onlineSummary.whiteCount} 不一致`);
    }
  }

  console.log(
    `巡检目标：${baseUrl}｜线上版本：${onlineVersion ? `v${onlineVersion}` : '未知'}｜仓库版本：v${pkg.version}${
      onlineSummary ? `｜线上黑名单 ${onlineSummary.blockedCount} / 白名单 ${onlineSummary.whiteCount}` : ''
    }`
  );
  for (const w of warnings) console.warn(`⚠ ${w}`);
  if (errors.length) {
    console.error('✗ 线上一致性巡检失败：');
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log('✓ 线上一致性巡检通过');
  process.exit(0);
};

main().catch((error) => {
  console.error('✗ 线上一致性巡检异常：', error);
  process.exit(1);
});
