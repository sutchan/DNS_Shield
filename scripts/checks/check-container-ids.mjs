#!/usr/bin/env node
// scripts/checks/check-container-ids.mjs v3.23.29 — 语义化 DOM id 门禁（容器 + 交互元素 + 命名/重复）
//
// 约定：docs/SPEC.md §4.4「语义化 DOM id」与全局用户规则第 3 条：
//   1) 容器类元素（div / section / main / header / footer / nav / aside /
//      article / dialog / form）必须带语义化 kebab-case id，便于调试定位；
//   2) 交互元素（原生 button / input / select / textarea，以及 Button / Input /
//      Select / Textarea 组件调用）同样必须带 id，供自动化断言与调试定位；
//   3) 基础组件层 src/components/ui/* 例外——其 id 由调用方透传，自身不硬编码；
//   4) 禁止无意义编号或空 id。
//
// 用法：node scripts/checks/check-container-ids.mjs
// 退出码：0 全部达标；1 存在缺 id 的元素（打印明细）
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(import.meta.url), '..', '..', '..');
const SRC = path.join(ROOT, 'src');

const CONTAINER_TAGS = new Set([
  'div', 'section', 'main', 'header', 'footer',
  'nav', 'aside', 'article', 'dialog', 'form',
]);
const INTERACTIVE_TAGS = new Set(['button', 'input', 'select', 'textarea']);
const INTERACTIVE_COMPONENTS = new Set(['Button', 'Input', 'Textarea', 'SelectTrigger']);
// 注：Radix Select 的根组件 <Select> 不渲染 DOM，可定位的 id 落在 <SelectTrigger> 上，
// 因此这里检查 SelectTrigger 而不是 Select，避免对复合组件的结构误判。

const SKIP_RE = /\.(test|spec)\.tsx$|node_modules/;
/** 基础组件层：id 由调用方透传，自身实现不硬编码 */
const BASE_UI_RE = /[\\/]components[\\/]ui[\\/]/;

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (p.endsWith('.tsx') && !SKIP_RE.test(p)) out.push(p);
  }
  return out;
}

/** 扫描源码中缺 id 的元素开标签，返回 [{ tag, line, kind }] */
const KEBAB_RE = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;

function scanFile(file) {
  // 剥单行/块注释，避免注释或文档字符串中的 id="..." 触发误判
  const code = fs.readFileSync(file, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, (s) => s.replace(/[^\n]/g, ' '))
    .replace(/^\s*\/\/.*$/gm, '');
  const skipBaseUi = BASE_UI_RE.test(file);
  const hits = [];
  for (let i = 0; i < code.length; i++) {
    if (code[i] !== '<') continue;
    // 读取标签名（仅字母数字），跳过闭合标签 / 片段
    let j = i + 1;
    let name = '';
    while (j < code.length && /[a-zA-Z0-9]/.test(code[j])) { name += code[j]; j++; }
    if (!name) continue;

    let kind;
    if (/^[A-Z]/.test(name)) {
      // React 组件：仅检查交互类组件调用（<Button>/<Input>/<Select>/<Textarea>）
      if (!INTERACTIVE_COMPONENTS.has(name)) continue;
      kind = 'interactive-component';
    } else {
      const tag = name.toLowerCase();
      if (CONTAINER_TAGS.has(tag)) kind = 'container';
      else if (INTERACTIVE_TAGS.has(tag)) kind = 'interactive';
      else continue;
      // 基础组件层的原生元素由调用方透传 id，豁免
      if (skipBaseUi) continue;
    }
    if (skipBaseUi && kind === 'interactive-component') continue;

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
    const line = code.slice(0, i).split('\n').length;
    if (!/(?:^|\s)id\s*=/.test(attrs)) {
      hits.push({ tag: name, line, kind });
    } else {
      // 校验静态 id 字面量：必须为语义化 kebab-case、非空且同文件不重复
      const idRe = /\bid\s*=\s*(?:"([^"]*)"|'([^']*)'|\{([^}]*)\})/g;
      let idMatch;
      while ((idMatch = idRe.exec(attrs))) {
        const literal = idMatch[1] ?? idMatch[2];
        if (literal === undefined) {
          if (!idMatch[3].trim()) hits.push({ tag: name, line, kind: 'empty-id' });
          continue;
        }
        if (!literal.trim()) hits.push({ tag: name, line, kind: 'empty-id' });
        else if (!KEBAB_RE.test(literal)) hits.push({ tag: name, line, kind: 'bad-id', id: literal });
        else if (seenIds.has(literal)) hits.push({ tag: name, line, kind: 'duplicate-id', id: literal });
        else seenIds.add(literal);
      }
    }
    i = end;
  }
  return hits;
}

const files = walk(SRC);
const seenIds = new Set();
const violations = [];
let containerTotal = 0;
let interactiveTotal = 0;
for (const file of files) {
  seenIds.clear(); // 重复 id 仅在同一文件/同一 DOM 内构成冲突
  const hits = scanFile(file);
  if (hits.length) violations.push({ file: path.relative(ROOT, file).split(path.sep).join('/'), hits });
  for (const h of hits) {
    if (h.kind === 'container') containerTotal++;
    else interactiveTotal++;
  }
}

if (violations.length) {
  const total = containerTotal + interactiveTotal;
  console.error(`✗ 语义化 id 门禁失败：${violations.length} 个文件、共 ${total} 处 id 违规`
    + `（容器 ${containerTotal}、交互 ${interactiveTotal}）`);
  for (const v of violations) {
    console.error(`  ${v.file}`);
    for (const h of v.hits) {
      if (h.kind === 'bad-id') {
        console.error(`    L${h.line} <${h.tag}> 非 kebab-case id "${h.id}"`);
      } else if (h.kind === 'duplicate-id') {
        console.error(`    L${h.line} <${h.tag}> 同一文件内重复 id "${h.id}"`);
      } else if (h.kind === 'empty-id') {
        console.error(`    L${h.line} <${h.tag}> id 为空`);
      } else {
        const label = h.kind === 'container' ? '容器' : '交互元素';
        console.error(`    L${h.line} <${h.tag}> ${label}缺少语义化 id`);
      }
    }
  }
  console.error('\n请为上述元素补充语义化 kebab-case id（见 docs/SPEC.md §4.4）。');
  process.exit(1);
}

console.log(
  `✓ 语义化 id 门禁通过：${files.length} 个 tsx 文件的容器与交互元素均带语义化 id`
);
process.exit(0);
