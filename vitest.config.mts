// vitest.config.mts v3.23.14
// 单元测试配置：覆盖纯逻辑层（src/utils）、编排层（src/hooks）、浏览器适配层（src/browser）与 SEO 层（src/seo）。
// v3.23.0：vitest 3.2.7 → 5.1.2（配套 vite 8）。两处配置随大版本移除：
//  - `esbuild.jsx: 'automatic'`：vite 8 的转换管线默认对 .tsx 启用 automatic
//    runtime，该字段已不在 ESBuildOptions 类型中，保留会让 tsc 报 TS2769。
//  - `coverage.all`：v5 起不再把未 import 的源文件计入分母（等价于旧的 all:false），
//    字段本身已从 CoverageOptions 删除；下方注释保留历史口径说明。
// 环境策略：默认 node（纯逻辑用例)；hooks 用例在文件头用
// `// @vitest-environment jsdom` 逐文件声明，避免为纯逻辑测试引入 DOM 开销。
import { defineConfig } from 'vitest/config';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  // v3.23.14：补齐 tsconfig paths 的 `@/*` 别名，组件测试才能解析 `@/utils/cn` 等导入
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // v3.23.0：vite 8 默认用 oxc 转换，JSX runtime 取自 tsconfig 的 `jsx` 字段；
  // 项目 tsconfig 为 Next 要求的 `jsx: preserve`，测试里需显式改为 automatic，
  // 否则 .tsx 组件（无 `import React`）会报 “content contains invalid JS syntax”。
  oxc: { jsx: { runtime: 'automatic' } },
  test: {
    environment: 'node',
    // 补齐 jsdom 缺失的 localStorage / matchMedia 桩（见 src/test-utils/setup.ts）
    setupFiles: ['src/test-utils/setup.ts'],
    include: ['src/**/*.{test,spec}.ts'],
    coverage: {
      provider: 'v8',
      // 统计口径：v5 起 `coverage.include` 是「必须纳入统计的文件集合」——匹配到的文件即使
      // 未被任何测试 import 也会以 0% 计入分母（等价于旧版的 all:true）。因此这里只列
      // 四个被测层，并显式排除非产品文件（基准脚本、纯类型声明），避免分母被稀释。
      // utils = 纯逻辑层；hooks = 状态编排层；browser = 浏览器适配层；seo = 元数据与脚本注入层（v3.23.3 起纳入门禁）
      include: ['src/utils/**/*.ts', 'src/hooks/**/*.ts', 'src/browser/**/*.ts', 'src/seo/**/*.ts'],
      // test-utils 为测试辅助代码（renderHook 等），不属于被测源码；
      // *.bench.ts 只在 `npm run benchmark:large` 下运行；*.types.ts 无运行时代码。
      // v3.23.0（用户决策）：Worker 基础设施不计入覆盖率——jsdom 没有真实 Worker，
      // 单测只能用假对象验证协议与单飞，真正的并发/超时行为由浏览器 a11y/冒烟链路覆盖，
      // 计入分母会把整层覆盖率拉到无意义的水平。清单显式列出，便于日后改判。
      exclude: [
        '**/*.test.ts',
        '**/*.spec.ts',
        '**/*.bench.ts',
        '**/*.types.ts',
        'src/test-utils/**',
        'src/hooks/useWorkerPool.ts',
        'src/hooks/useRuleWorker.ts',
        'src/workers/ruleWorkerParallel.ts',
        'src/workers/workerPoolFinalize.ts',
      ],
      reporter: ['text', 'html'],
      thresholds: {
        // T-P1-07 已补齐编排层测试（useRules / useDomainData / useUrlManager /
        // useHomeController / useTheme / useLoading / useFlowTokens），
        // 门槛由临时的 50/75/80/50 提升回项目原定的 80/75/85/80。
        // 2026-10-19 实测：语句 87.42 / 分支 86.0 / 函数 89.83 / 行 87.42。
        // 编排层 src/hooks 整体已达 语句 88.52 / 分支 82.0 / 函数 88.37 / 行 88.52，
        // 四项均有余量，故按原定目标值恢复门禁。
        statements: 80,
        branches: 75,
        functions: 85,
        lines: 80,
        // T-AUD-M13：按 glob 分设门禁，避免整体均值掩盖某一层退化。
        // 2026-11-25 实跑：hooks 86.15/81.19/83.63/86.15，utils 89.23/91.63/92.15/89.23。
        'src/hooks/**': { statements: 80, branches: 75, functions: 80, lines: 80 },
        'src/utils/**': { statements: 85, branches: 85, functions: 85, lines: 85 },
        'src/browser/**': { statements: 85, branches: 85, functions: 85, lines: 85 },
        'src/seo/**': { statements: 85, branches: 85, functions: 85, lines: 85 },
      },
    },
  },
});
