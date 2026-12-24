// scripts/generators/gen-format-files.mjs v3.23.3
// 预生成全部过滤规则的静态产出文件，生成逻辑与 src/utils/formatGenerators.ts 保持 1:1 对齐。
// 单一数据源：public/domains.txt（纯域名=黑名单，`+domain`=白名单，`@domain=ip`=自定义 DNS）。
// 产出（不含 domains.txt 数据源本身）：
//   dnsmasq.conf / hosts.txt / adguard.txt / whitelist.txt / unbound.conf / pihole.txt /
//   rpz.db / smartdns.conf / mosdns_domain_set.txt / clash_dns.yaml / coredns_hosts.txt /
//   category-index.txt（分类索引：上游命中原样保留，未命中上游的黑名单标为 curated）
// 用法：
//   node scripts/generators/gen-format-files.mjs              # 重新生成全部产物
//   node scripts/generators/gen-format-files.mjs --list-files # 仅输出产物清单（供 CI / Release 消费，不写文件）
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDomainSource } from '../lib/domainSource.mjs';
import { buildHeader } from '../lib/formatHeaders.mjs';
import { generateRules } from '../lib/formatRules.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

// 版本号单一来源：package.json
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const VERSION = pkg.version;

const now = new Date();
const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;

// 默认设置：读取 src/config/defaults.json（与前端 useSettings 共用的唯一来源）。
// 历史问题：本文件曾内联一份 settings 且 ipv4 写成 0.0.0.0，与前端的 127.0.0.1 冲突。
const defaults = JSON.parse(readFileSync(join(root, 'src', 'config', 'defaults.json'), 'utf8'));
const settings = { ...defaults };

// 解析单一数据源
const data = parseDomainSource(readFileSync(join(root, 'public', 'domains.txt'), 'utf8'));
const meta = {
  version: VERSION,
  dateStr,
  domainCount: data.blockedDomains.length,
  whitelistCount: data.whitelist.length,
};

// 格式键 → 产出文件名
const OUTPUT_FILES = {
  dnsmasq: settings.dnsmasqFilename,
  hosts: settings.hostsFilename,
  adguard: settings.adguardFilename,
  whitelist: settings.whitelistFilename,
  unbound: settings.unboundFilename,
  pihole: settings.piholeFilename,
  bind: settings.bindFilename,
  smartdns: settings.smartdnsFilename,
  mosdns: settings.mosdnsFilename,
  clash: settings.clashFilename,
  coredns: settings.corednsFilename,
};

// 产物清单 = 数据源 domains.txt + 全部格式文件 + 分类索引。
// Release / CI 一律消费本清单，避免"新增格式却漏改 workflow 资产列表"的历史问题。
const ARTIFACT_FILES = ['domains.txt', ...Object.values(OUTPUT_FILES), 'category-index.txt'];

// 分类索引（T-REL-01）：每行 "<source> <domain>"，供前端按分类筛选。
// 与上游聚合的分工：aggregate-upstream.mjs 负责写入真实上游命中关系；本脚本保证
// 索引始终覆盖全部黑名单域名——未命中任何上游的黑名单记为 `curated`（本地精选），
// 避免数据回退到精选集后索引缺失、CI 与线上 /category-index.txt 一并 404。
// 产物不含日期行，内容仅由 domains.txt 与既有上游命中决定，便于 CI 做漂移比对。
const CATEGORY_INDEX_FILE = 'category-index.txt';
const UPSTREAM_KEYS = ['adguard', 'easylist', 'neohosts', 'stevenblack', 'youslist'];

/** 读取既有索引中真实的上游命中关系（curated 与非法来源一律丢弃后重算） */
function readExistingUpstreamHits() {
  const file = join(root, 'public', CATEGORY_INDEX_FILE);
  const hits = new Map();
  if (!existsSync(file)) return hits;
  for (const raw of readFileSync(file, 'utf8').split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith('!')) continue;
    const sep = line.search(/\s/);
    if (sep <= 0) continue;
    const source = line.slice(0, sep);
    if (!UPSTREAM_KEYS.includes(source)) continue;
    const domain = line.slice(sep + 1).trim().toLowerCase();
    if (!domain) continue;
    const bucket = hits.get(domain);
    if (bucket) bucket.add(source);
    else hits.set(domain, new Set([source]));
  }
  return hits;
}

function buildCategoryIndex() {
  const upstreamHits = readExistingUpstreamHits();
  const lines = [];
  // 按域名升序，同一域名内按上游固定顺序 + curated 兜底，保证产物稳定可 diff
  for (const domain of [...new Set(data.blockedDomains)].sort()) {
    const hits = upstreamHits.get(domain);
    const keys = hits ? UPSTREAM_KEYS.filter((key) => hits.has(key)) : [];
    if (keys.length === 0) lines.push(`curated ${domain}`);
    else for (const key of keys) lines.push(`${key} ${domain}`);
  }
  return lines;
}

// --list-files：只打印清单（每行一个 public/ 相对路径），不生成、不修改任何文件
if (process.argv.includes('--list-files')) {
  for (const file of ARTIFACT_FILES) console.log(`public/${file}`);
  process.exit(0);
}

/** 组装单个格式的完整文件内容（头部 + 规则正文） */
function buildFile(format) {
  // 白名单为独立导出文件：复用 AdGuard 头部，内容为纯 @@||domain^ 规则
  if (format === 'whitelist') {
    const head = settings.addHeader
      ? buildHeader('adguard', meta).replace('AdGuard 广告过滤规则', 'AdGuard 白名单')
      : '';
    const body = data.whitelist.length > 0
      ? data.whitelist.map((d) => `@@||${d}^`).join('\n') + '\n'
      : '';
    return head + body;
  }

  const head = settings.addHeader ? buildHeader(format, meta) : '';
  const body = generateRules(format, data, settings).join('\n') + '\n';
  return head + body;
}

for (const [format, filename] of Object.entries(OUTPUT_FILES)) {
  const content = buildFile(format);
  writeFileSync(join(root, 'public', filename), content, 'utf8');
  console.log(`生成 ${filename} (${content.split('\n').length} 行)`);
}

const categoryLines = buildCategoryIndex();
writeFileSync(join(root, 'public', CATEGORY_INDEX_FILE), categoryLines.join('\n') + '\n', 'utf8');
console.log(`生成 ${CATEGORY_INDEX_FILE}（${categoryLines.length} 行，${meta.domainCount} 个黑名单域名全覆盖）`);

console.log(
  `完成：基于 domains.txt 生成 ${Object.keys(OUTPUT_FILES).length} 个格式文件 + 分类索引，` +
  `${meta.domainCount} 个唯一域名，版本 ${VERSION}`
);
