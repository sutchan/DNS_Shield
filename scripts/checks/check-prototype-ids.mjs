#!/usr/bin/env node
// scripts/checks/check-prototype-ids.mjs v3.23.28 — 原型语义化 id 只读校验门禁
//
// 约定：docs/SPEC.md §4.4「语义化 DOM id」与全局用户规则第 3 条：
//   1) 原型中的 id 不得重复；
//   2) id 必须为语义化 kebab-case（小写字母开头，仅 a-z / 0-9 / -），禁止 camelCase 与无意义命名；
//   3) 表单 label 的 for、以及 aria-controls / aria-labelledby / aria-describedby 引用的 id 必须存在；
//   4) 原型为核心高保真稿 archive/prototype/dashboard.html（冻结快照 prototype.html / wireframes.html / flows.html 不参与校验）。
//
// 用法：node scripts/checks/check-prototype-ids.mjs [--file <相对项目根路径>]
// 退出码：0 通过；1 存在违规（打印明细）
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(import.meta.url), '..', '..', '..');
const args = process.argv.slice(2);
const fileIdx = args.indexOf('--file');
const target = fileIdx >= 0 && args[fileIdx + 1] ? args[fileIdx + 1] : 'archive/prototype/dashboard.html';
const FILE = path.resolve(ROOT, target);

if (!fs.existsSync(FILE)) {
  console.error(`✗ 原型 id 门禁失败：找不到文件 ${target}`);
  process.exit(1);
}

const raw = fs.readFileSync(FILE, 'utf8');
/** 用等量空格/换行替换注释与脚本/样式块，保持行号与原文一致 */
const blank = (text) => text.replace(/[^\n]/g, ' ');
const html = raw
  .replace(/<!--[\s\S]*?-->/g, blank)
  .replace(/<script\b[\s\S]*?<\/script>/gi, blank)
  .replace(/<style\b[\s\S]*?<\/style>/gi, blank);

const KEBAB_RE = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
const REF_ATTRS = new Set(['for', 'aria-controls', 'aria-labelledby', 'aria-describedby']);

const ids = new Map(); // id -> 首次出现的行号
const duplicates = [];
const badNames = [];
const refs = [];

/** 行号（基于原文，1 起） */
const lineAt = (index) => html.slice(0, index).split('\n').length;

// 标签扫描容忍引号属性值中的 '>'；同时支持带引号与不带引号的 id/for/aria 属性
const tagRe = /<[a-zA-Z](?:[^>"']|"[^"]*"|'[^']*')*>/g;
let tagMatch;
while ((tagMatch = tagRe.exec(html))) {
  const tag = tagMatch[0];
  const line = lineAt(tagMatch.index);
  const attrRe = /\s(id|for|aria-controls|aria-labelledby|aria-describedby)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi;
  let attrMatch;
  while ((attrMatch = attrRe.exec(tag))) {
    const attr = attrMatch[1].toLowerCase();
    const value = (attrMatch[2] ?? attrMatch[3] ?? attrMatch[4] ?? '').trim();
    if (attr === 'id') {
      if (!value) {
        badNames.push({ line, id: '(空 id)' });
        continue;
      }
      if (ids.has(value)) duplicates.push({ id: value, line, first: ids.get(value) });
      else ids.set(value, line);
      if (!KEBAB_RE.test(value)) badNames.push({ line, id: value });
    } else if (REF_ATTRS.has(attr)) {
      for (const token of value.split(/\s+/).filter(Boolean)) {
        refs.push({ attr, value: token, line });
      }
    }
  }
}

const missingRefs = refs.filter((ref) => !ids.has(ref.value));

if (ids.size === 0) {
  badNames.push({ line: 1, id: '(文件中没有任何 id 属性)' });
}

if (duplicates.length || badNames.length || missingRefs.length) {
  const total = duplicates.length + badNames.length + missingRefs.length;
  console.error(`✗ 原型 id 门禁失败：${target} 共 ${total} 处违规`);
  for (const d of duplicates) {
    console.error(`  L${d.line} 重复 id "${d.id}"（首次出现于 L${d.first}）`);
  }
  for (const b of badNames) {
    console.error(`  L${b.line} 非 kebab-case 或非法 id "${b.id}"`);
  }
  for (const r of missingRefs) {
    console.error(`  L${r.line} ${r.attr}="${r.value}" 指向不存在的 id`);
  }
  console.error('\n请修正原型中的语义化 kebab-case id 与属性引用（见 docs/SPEC.md §4.4）。');
  process.exit(1);
}

console.log(
  `✓ 原型 id 门禁通过：${target} 共 ${ids.size} 个 id，无重复 / 均为 kebab-case / ${refs.length} 个 for 与 aria 引用均有效`
);
process.exit(0);
