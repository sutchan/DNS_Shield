#!/usr/bin/env node
// scripts/checks/check-task-drift.mjs v3.23.7 — 任务型表述与任务清单唯一来源巡检
//
// 规范：docs/SPEC.md §5.3「任务记录规范（强制）」——docs/tasks.md 是未完成任务
// 唯一来源；其他文档/代码不得另建任务清单或残留未登记的 TODO / 待评估 / 修： 等
// 任务型表述（先补登 tasks.md，再改原文）。
//
// 检查项：
//   1. Markdown 未勾选复选框 `- [ ]` 只允许出现在 docs/tasks.md（维护/定期/发布清单）
//      与 docs/CHECKLIST.md（SPEC §5.3 第 7 条发布验收例外）；其余位置视为「第二份任务清单」。
//   2. 源码（src / scripts / e2e）中不得残留 TODO / FIXME 标记（应先登记 tasks.md）。
//   3. 当前态文档中不得出现「待评估 / 待验证 / 未闭环 / 未修复 / 修：」等任务型短语，
//      规范原文与示例文案经下方 ALLOWLIST 显式豁免。
//   4. docs/ 下不得出现与规范路径 docs/tasks.md 仅大小写不同的文件（Windows 大小写
//      不敏感文件系统会把 TASKS.md 当成 tasks.md，导致巡检误报第二份任务清单）。
//
// 排除：已完成归档（tasks-done.md）、冻结快照（AUDIT-REPORT*/STRUCTURE-REVIEW）、
// 任务唯一来源本身（tasks.md）与历史变更日志（CHANGELOG.md）。
//
// 用法：node scripts/checks/check-task-drift.mjs
// 退出码：0 通过；1 存在疑似未登记任务 / 第二份任务清单
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(import.meta.url), '..', '..', '..');
const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');

// 归档 / 冻结 / 历史文档：不参与短语巡检
const PHRASE_SKIP = new Set([
  'docs/tasks-done.md',
  'archive/AUDIT-REPORT-v3.19.0.md',
  'archive/STRUCTURE-REVIEW.md',
  'docs/tasks.md', // 任务唯一来源本身
]);

// 未勾选复选框允许出现的文件（SPEC §5.3：tasks.md 维护清单 + CHECKLIST 发布验收例外）
const CHECKBOX_ALLOWED = new Set(['docs/tasks.md', 'docs/CHECKLIST.md']);

// 任务型短语（SPEC §5.3 第 8 条口径）
const TASK_PHRASE = /TODO|FIXME|待评估|待验证|未闭环|未实现|未修复|未实施|修：/;

// 规范原文 / 示例文案中的合法出现（非任务）：按「文件 + 行内关键片段」精确豁免
const PHRASE_ALLOWLIST = [
  { file: 'docs/SPEC.md', text: '已知未修复问题' },          // §1 表格标签，指向 §11 已知限制
  { file: 'docs/SPEC.md', text: '任务型表述回流（强制）' },   // §5.3 第 8 条规则原文
  { file: 'docs/README.md', text: '任务型表述（「修：」' },   // §5 文档维护规则原文
  { file: 'docs/05-user-guide.md', text: '输入待验证域名' },  // 用户操作示例（示例域名）
];

const CODE_SCAN_DIRS = ['src', 'scripts', 'e2e'];
const CODE_EXT = /\.(ts|tsx|mjs|cjs|js)$/;
const CODE_MARKER = /\b(TODO|FIXME)\b/;

const violations = [];

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === '.next') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// ---- 1. 未勾选复选框（第二份任务清单） ----
const markdowns = [
  ...walk(path.join(ROOT, 'docs')).filter((p) => p.endsWith('.md')),
  path.join(ROOT, 'README.md'),
  path.join(ROOT, 'README.en.md'),
].filter((p) => fs.existsSync(p));
for (const file of markdowns) {
  if (CHECKBOX_ALLOWED.has(rel(file))) continue;
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    if (/^\s*- \[ \]/.test(line)) {
      violations.push(`${rel(file)}:${i + 1} 出现未勾选复选框「${line.trim().slice(0, 50)}」——疑似第二份任务清单，应登记到 docs/tasks.md`);
    }
  });
}

// ---- 2. 源码 TODO / FIXME 残留 ----
const SELF = 'scripts/checks/check-task-drift.mjs';
for (const dir of CODE_SCAN_DIRS) {
  for (const file of walk(path.join(ROOT, dir))) {
    if (!CODE_EXT.test(file) || rel(file) === SELF) continue;
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, i) => {
      if (CODE_MARKER.test(line)) {
        violations.push(`${rel(file)}:${i + 1} 含未登记标记「${line.trim().slice(0, 60)}」——请先登记到 docs/tasks.md`);
      }
    });
  }
}

// ---- 3. 当前态文档中的任务型短语 ----
for (const file of markdowns) {
  const r = rel(file);
  if (PHRASE_SKIP.has(r) || r === 'README.en.md') continue;
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    if (!TASK_PHRASE.test(line)) return;
    const allowed = PHRASE_ALLOWLIST.some((a) => a.file === r && line.includes(a.text));
    if (allowed) return;
    violations.push(`${r}:${i + 1} 出现任务型表述「${line.trim().slice(0, 60)}」——请先登记到 docs/tasks.md`);
  });
}

// ---- 4. 规范任务文件名大小写冲突 ----
for (const entry of fs.readdirSync(path.join(ROOT, 'docs'), { withFileTypes: true })) {
  if (entry.name.toLowerCase() === 'tasks.md' && entry.name !== 'tasks.md') {
    violations.push(
      `docs/${entry.name} 与规范路径 docs/tasks.md 大小写冲突——在大小写不敏感文件系统上会被误判为第二份任务清单，请恢复为 tasks.md`
    );
  }
}

// 读取任务唯一来源的当前登记数（信息性输出）
let registered = null;
try {
  const tasks = fs.readFileSync(path.join(ROOT, 'docs/tasks.md'), 'utf8');
  const m = tasks.match(/任务合计：\s*\**(\d+)\**\s*项/);
  if (m) registered = Number(m[1]);
} catch { /* docs/tasks.md 缺失时交由后续检查报错 */ }

if (violations.length) {
  console.error(`✗ 任务漂移巡检失败：发现 ${violations.length} 处疑似未登记任务 / 第二份任务清单`);
  for (const v of violations) console.error('  - ' + v);
  console.error('\n请按 docs/SPEC.md §5.3 先登记 docs/tasks.md，再改原文。');
  process.exit(1);
}

console.log(`✓ 任务漂移巡检通过：docs/tasks.md 为唯一任务来源（登记未完成任务 ${registered ?? '?'} 项）；无第二份任务清单、无未登记 TODO/任务型表述`);
process.exit(0);
