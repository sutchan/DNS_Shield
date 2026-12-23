// eslint.config.mjs v3.23.0
// Next 16 移除了 `next lint` 与 `next.config.js` 的 `eslint` 选项，lint 改为直接调用
// ESLint CLI；`eslint-config-next@16` 要求 ESLint 9+，故配置从 .eslintrc.json（eslintrc 格式）
// 迁移为 flat config。
// 规则集与旧配置一一对应：next/core-web-vitals + next/typescript；
// ignorePatterns 迁移为 ignores（脚本以下划线开头的临时脚本约定不变）。
import { defineConfig } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    // CommonJS 配置文件（Next/Tailwind/PostCSS 均按 CJS 加载）用 require 是合法的，
    // `@typescript-eslint/no-require-imports` 面向 TS 源码，这里按文件类型豁免。
    files: ['**/*.config.js', '*.cjs', 'next.config.js'],
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  {
    ignores: ['.tmp/**', 'scripts/_*.mjs', 'node_modules/**', '.next/**', 'coverage/**', 'playwright-report/**', 'test-results/**'],
  },
]);
