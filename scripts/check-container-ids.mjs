#!/usr/bin/env node
// scripts/check-container-ids.mjs — 容器元素语义化 id 门禁
//
// 约定：docs/SPEC.md §4.4「语义化 DOM id」与全局用户规则第 3 条：
//   代码中所有容器类元素（div / section / main / header / footer / nav / aside /
//   article / dialog / form）必须带语义化 kebab-case id，便于调试定位；
//   禁止无意义编号或空 id。
//
// 用法：node scripts/check-container-ids.mjs
// 退出码：0 全部容器均带 id；1 存在缺 id 的容器（打印明细）
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(import.meta.url), '..', '..');
const SRC = path.join(ROOT, 'src');

const CONTAINER_TAGS = new Set([
  'div', 'section', 'main', 'header', 'footer',
  'nav', 'aside', 'article', 'dialog', 'form',
]);

const SKIP_RE = /\.(test|spec)\.tsx$|node_modules/;

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (p.endsWith('.tsx') && !SKIP_RE.test(p)) out.push(p);
  }
  return out;
}

/** 扫描源码中缺 id 的容器开标签，返回 [{ tag, line }] */
function scanFile(file) {
  const code = fs.readFileSync(file, 'utf8');
  const hits = [];
  for (let i = 0; i < code.length; i++) {
    if (code[i] !== '<') continue;
    // 读取标签名（仅字母数字），跳过闭合标签 / 片段
    let j = i + 1;
    let name = '';
    while (j < code.length && /[a-zA-Z0-9]/.test(code[j])) { name += code[j]; j++; }
    if (!name) continue;
    // 首字母大写为 React 组件（<Header>/<Footer> 等），非原生 DOM 容器，跳过
    if (/^[A-Z]/.test(name)) continue;
    const tag = name.toLowerCase();
    if (!CONTAINER_TAGS.has(tag)) continue;
    const next = code[j];
    if (next && !/[\s>/]/.test(next)) continue;
    // 扫描到当前开标签的结束 '>'（跳过引号与 {} 表达式，避免被箭头函数 / 字符串中的 > 截断）
    let k = j;
    let brace = 0;
    let quote = null;
    let end = -1;
    for (; k < code.length; k++) {
      const ch = code[k];
      if (quote) {
        if (ch === '\\') { k++; continue; }
        if (ch === quote) quote = null;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
      if (ch === '{') { brace++; continue; }
      if (ch === '}') { if (brace > 0) brace--; continue; }
      if (ch === '>' && brace === 0) { end = k; break; }
    }
    if (end === -1) continue;
    const attrs = code.slice(j, end);
    if (!/(?:^|\s)id\s*=/.test(attrs)) {
      const line = code.slice(0, i).split('\n').length;
      hits.push({ tag, line });
    }
    i = end;
  }
  return hits;
}

const files = walk(SRC);
const violations = [];
for (const file of files) {
  const hits = scanFile(file);
  if (hits.length) violations.push({ file: path.relative(ROOT, file).split(path.sep).join('/'), hits });
}

if (violations.length) {
  const total = violations.reduce((n, v) => n + v.hits.length, 0);
  console.error(`✗ 容器语义化 id 门禁失败：${violations.length} 个文件、共 ${total} 个容器元素缺少 id`);
  for (const v of violations) {
    console.error(`  ${v.file}`);
    for (const h of v.hits) console.error(`    L${h.line} <${h.tag}> 缺少语义化 id`);
  }
  console.error('\n请为上述容器元素补充语义化 kebab-case id（见 docs/SPEC.md §4.4）。');
  process.exit(1);
}

console.log(`✓ 容器语义化 id 门禁通过：${files.length} 个 tsx 文件的容器元素均带语义化 id`);
process.exit(0);
