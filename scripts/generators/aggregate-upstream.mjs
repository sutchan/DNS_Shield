// scripts/generators/aggregate-upstream.mjs v3.23.28
// 定时聚合上游广告/追踪拦截规则源，提取域名并与 public/domains.txt 合并去重。
// 设计原则：
//   - 多源容错：任一源失败不影响整体（跳过并继续）。
//   - 仅提取黑名单域名（跳过 @@ 白名单、注释、IP 直连行）。
//   - 合并后保持小写、去重、按字母升序排序，写回 public/domains.txt。
//   - 仅在确有新增/变化时写文件，并返回新增数量供 CI 判断。
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
// 抓取与提取逻辑已拆至 lib/aggregateFetch.mjs（T-REFACTOR-01）；
// 该文件仍复用 src/utils/fetchGuards.ts 的同一份护栏判定，不维护第二套实现。
import { extractDomain, fetchDomains } from '../lib/aggregateFetch.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..', '..');
const DOMAINS_FILE = resolve(ROOT, 'public/domains.txt');

// 上游黑名单源（公开、稳定、含广告/追踪域名）。可按需增删。
// key 为分类标识，必须与前端 src/utils/domainCategory.ts 的 CategoryKey 一致。
const SOURCES = [
  { key: 'adguard', url: 'https://raw.githubusercontent.com/AdguardTeam/AdguardFilters/master/BaseFilter/sections/adblock.txt' },
  { key: 'easylist', url: 'https://easylist.to/easylist/easylist.txt' },
  { key: 'neohosts', url: 'https://raw.githubusercontent.com/neoFelhz/neohosts/master/dist/neohosts-full.txt' },
  { key: 'stevenblack', url: 'https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts' },
  { key: 'youslist', url: 'https://raw.githubusercontent.com/yous/YousList/master/youslist.txt' },
];
// 分类索引产物：每行 "<source> <domain>"，记录域名真实命中的上游源，供前端按类筛选。
const CATEGORY_INDEX_FILE = resolve(ROOT, 'public/category-index.txt');
// 索引中源的固定输出顺序（保证产物稳定，便于 diff 审查）。
const SOURCE_ORDER = SOURCES.map((s) => s.key);

const FETCH_TIMEOUT_MS = 30_000;

// 允许出站 host：仅 SOURCES 白名单，防止被聚合源重定向到任意 host（T-AUD-M02）
const ALLOWED_HOSTS = new Set(SOURCES.map((s) => new URL(s.url).host.toLowerCase()));

async function main() {
  console.log('开始聚合上游拦截规则源…');
  const merged = new Set();
  // 保留现有白名单(+)/自定义 DNS(@) 等非黑名单行；extractDomain 只提取黑名单域名，
  // 若直接重写 sorted 会静默删光 domains.txt 中全部 232 条白名单。
  const preservedLines = [];

  // 保留现有域名（优先，避免误删人工精选条目）
  if (existsSync(DOMAINS_FILE)) {
    for (const line of readFileSync(DOMAINS_FILE, 'utf8').split('\n')) {
      const d = extractDomain(line);
      if (d) merged.add(d);
      else if (/^[+@]\S/.test(line)) preservedLines.push(line);
    }
  }
  const before = merged.size;

  // 分类索引：记录每个域名真实命中的上游源（一个域名可命中多个源）
  const categoryIndex = new Map();
  const recordCategory = (key, domains) => {
    for (const d of domains) {
      const bucket = categoryIndex.get(d);
      if (bucket) {
        bucket.add(key);
      } else {
        categoryIndex.set(d, new Set([key]));
      }
    }
  };

  let successSources = 0;
  for (const source of SOURCES) {
    const set = await fetchDomains(source.url, ALLOWED_HOSTS, FETCH_TIMEOUT_MS);
    if (set.size > 0) successSources++;
    recordCategory(source.key, set);
    for (const d of set) merged.add(d);
  }
  // 全部上游失败时不得写出空分类索引，否则会把所有黑名单降级为 curated
  if (successSources === 0) {
    console.error('✗ 全部上游源抓取失败，拒绝写入 domains.txt / category-index.txt');
    process.exit(1);
  }

  const sorted = [...merged].sort();
  const after = sorted.length;
  const added = after - before;

  if (added > 0) {
    writeFileSync(DOMAINS_FILE, [...preservedLines, ...sorted].join('\n') + '\n', 'utf8');
    console.log(`合并完成：原 ${before} → 现 ${after}（新增 ${added}，保留 ${preservedLines.length} 条白名单/改道行）`);
    process.stdout.write(`ADDED=${added}\n`);
  } else {
    console.log(`无需更新：已是最新（${after} 个域名，保留 ${preservedLines.length} 条白名单/改道行）`);
    process.stdout.write('ADDED=0\n');
  }

  // 分类索引每次运行都重写：即使域名总量无变化，上游命中关系也可能变化，
  // 从而保证前端按类筛选始终基于最新真实数据。
  const indexLines = [];
  for (const domain of sorted) {
    const hits = categoryIndex.get(domain);
    if (!hits) continue;
    for (const key of SOURCE_ORDER) {
      if (hits.has(key)) indexLines.push(`${key} ${domain}`);
    }
  }
  writeFileSync(CATEGORY_INDEX_FILE, indexLines.join('\n') + '\n', 'utf8');
  console.log(`分类索引已更新：${indexLines.length} 条 → ${CATEGORY_INDEX_FILE}`);
}

main().catch((err) => {
  console.error('聚合失败：', err);
  process.exit(1);
});
