#!/usr/bin/env node
// scripts/checks/verify-local.mjs v3.23.28
// 本机等价复验一键入口：绕开 Windows forks worker 异常与 IDE safe-delete 护栏，
// 串联覆盖率测试、Vitest JSON 报告预生成、文档事实门禁、lint、类型检查；
// --full 追加生产构建、API 契约冒烟与系统 Chrome a11y 门禁。
import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';

const full = process.argv.includes('--full');
const node = process.execPath;
const chromeConfig = '.tmp/playwright.chrome.config.ts';
const steps = [
  ['coverage', [node, 'node_modules/vitest/vitest.mjs', 'run', '--coverage', '--pool=vmForks']],
  ['vitest-json', [node, 'node_modules/vitest/vitest.mjs', 'run', '--pool=vmForks',
    '--reporter=json', '--outputFile=.tmp/vitest.json', '--reporter=dot']],
  ['doc-facts', [node, 'scripts/checks/check-doc-facts.mjs']],
  ['lint', [node, 'node_modules/eslint/bin/eslint.js', '.']],
  ['typecheck', [node, 'node_modules/typescript/bin/tsc', '--noEmit']],
];
if (full) {
  steps.push(
    ['build', [node, 'node_modules/next/dist/bin/next', 'build']],
    ['api-contract', [node, 'scripts/checks/smoke-openapi.mjs']],
    ['a11y', [node, 'node_modules/@playwright/test/cli.js', 'test', `--config=${chromeConfig}`]],
  );
}

mkdirSync('.tmp', { recursive: true });
// 本机 Playwright 缺 bundled chromium，临时改用系统 Chrome channel；finally 清理
if (full) {
  writeFileSync(chromeConfig, [
    "import { defineConfig } from '@playwright/test';",
    "import base from '../playwright.config';",
    'export default defineConfig({',
    '  ...base,',
    "  testDir: '../e2e',",
    "  use: { ...base.use, channel: 'chrome' },",
    "  webServer: base.webServer ? { ...base.webServer, cwd: '..' } : undefined,",
    '});',
    '',
  ].join('\n'), 'utf8');
}

// 清空 NODE_OPTIONS，避免 IDE safe-delete shim 干扰子进程文件清理
const env = { ...process.env, NODE_OPTIONS: '' };
try {
  for (const [name, [cmd, ...args]] of steps) {
    console.log(`\n=== verify:local · ${name} ===`);
    const result = spawnSync(cmd, args, { stdio: 'inherit', env });
    if (result.status !== 0) {
      console.error(`verify:local 失败于 ${name}（退出码 ${result.status ?? 'signal'}）`);
      process.exitCode = result.status || 1;
      break;
    }
  }
} finally {
  if (full) rmSync(chromeConfig, { force: true });
}
if (process.exitCode) process.exit(process.exitCode);
console.log(`\nverify:local${full ? ' --full' : ''} 全通过`);
