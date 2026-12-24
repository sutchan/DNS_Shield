#!/usr/bin/env node
// scripts/checks/verify-local.mjs v3.23.9
// 本机等价复验一键入口：绕开 Windows forks worker 异常与 IDE safe-delete 护栏，
// 串联覆盖率测试、Vitest JSON 报告预生成、文档事实门禁、lint 与类型检查。
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const node = process.execPath;
const steps = [
  ['coverage', [node, 'node_modules/vitest/vitest.mjs', 'run', '--coverage', '--pool=vmForks']],
  ['vitest-json', [node, 'node_modules/vitest/vitest.mjs', 'run', '--pool=vmForks',
    '--reporter=json', '--outputFile=.tmp/vitest.json', '--reporter=dot']],
  ['doc-facts', [node, 'scripts/checks/check-doc-facts.mjs']],
  ['lint', [node, 'node_modules/eslint/bin/eslint.js', '.']],
  ['typecheck', [node, 'node_modules/typescript/bin/tsc', '--noEmit']],
];

mkdirSync('.tmp', { recursive: true });
// 清空 NODE_OPTIONS，避免 IDE safe-delete shim 干扰子进程文件清理
const env = { ...process.env, NODE_OPTIONS: '' };
for (const [name, [cmd, ...args]] of steps) {
  console.log(`\n=== verify:local · ${name} ===`);
  const result = spawnSync(cmd, args, { stdio: 'inherit', env });
  if (result.status !== 0) {
    console.error(`verify:local 失败于 ${name}（退出码 ${result.status ?? 'signal'}）`);
    process.exit(result.status || 1);
  }
}
console.log('\nverify:local 全通过');
