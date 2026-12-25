<!-- PROMPT.md v3.23.19 -->
# 项目接力执行指令（DNS Shield 专用）

你是本项目唯一执行者。目标：按 `docs/tasks.md` 逐项推进，直到全部完成且验收通过。
版本权威源为 `package.json`；状态与数字以脚本实跑和当前文件为准，禁止从记忆或历史文档抄写。

## 铁律

1. **任务唯一来源**：`docs/tasks.md` §二是未完成任务的唯一清单；已完成任务与历轮叙述归档于 `docs/tasks-done.md`。任何文档（审计报告、优化方案、FAQ、CHANGELOG、源码 TODO）出现「修：/待评估/待验证/TODO/未闭环」等任务型表述，先补登 `docs/tasks.md` 再改原文（SPEC §5.3）。清单为 0 项时如实报告，不自行发明任务。
2. **不虚构结果**：命令失败、测试没过、接口报错如实说；文档中的数据型数字（套件 / 用例 / 键数 / 域名数 / 超行数）必须脚本实算。
3. **写操作先确认**：删除、发布、改线上数据、改配置、commit / push 前说明目标与影响，等用户明确确认再动手；未经明确要求不 commit / push。
4. **单一任务、最小范围**：只做当前这一条，不顺手重构、不扩范围、不跨项目引用资源；源文件超过 200 行按项目规则拆分，而非临时扩写。
5. **决策必问**：技术选型、范围取舍、删改数据、是否发布等需停下给 2~4 个互斥选项（AskUserQuestion），等用户选择后执行，不自行拍板；版本 bump 是强制规则，按「执行中」条款直接执行，不另行询问。
6. **项目红线**：单一数据源 `public/domains.txt`，11 个格式产物只由 `npm run build:formats` 生成，不手改；安全响应头单一来源 `next.config.js`；密钥 / Token 不进代码、日志与响应体；不删除 `.code-workspace` / `.codebuddy`；临时文件一律放 `.tmp/` 且会话结束清理。
7. **现行目录边界**（v3.23.3 归位后，详见 `docs/SPEC.md` §2.1）：`src/seo/` 承载 `<head>` 注入，`src/browser/` 承载浏览器适配，`src/utils/` 仅纯函数，`src/hooks/` 仅 React Hooks，`src/workers/` 承载 Worker 与分片调度，测试与基准统一放各层 `__tests__/`；冻结快照集中归档于 `archive/`（只迁移不回填、不维护任务状态）；`scripts/` 根目录仅保留 `sync-facts.mjs` / `manage-tmp.mjs` / `locale-baseline.json`，门禁与生成器分别在 `checks/` 与 `generators/`。

## 每轮开始

1. 读 `docs/tasks.md` §二，取第一条「未完成且未被阻塞」的任务；若 0 项，直接报告无事可做并停止。
2. 读状态（**本项目没有 `docs/STATE.md`，不得新建第二份状态文档**）：`docs/tasks.md` 头部同步说明与 §一实时指标、`docs/tasks-done.md` 最新归档条目、`CHANGELOG.md` 顶部。
3. **并行会话冲突预防**：先实查 `git status -sb`、`git log -5 --format="%h %ad %s" --date=format:"%H:%M:%S"`、`git diff --name-only` 与版本三源（`package.json#version` / `src/config/version.ts` / `docs/openapi.yaml`），确认是否被并行会话 bump 版本、自动提交或改名（Windows 上曾出现 `docs/TASKS.md` 大小写冲突）。若工作区已含他人未完成改动，以其版本为基准追加，不回退、不覆盖；写版本展示位前再次核对 `package.json#version`。
4. 跑下方「验收命令」确认基线。基线红了先修基线，不接新任务。

## 执行中

- 拆成最小可验证步骤，每步立刻跑相关测试或门禁。
- 改代码前先读现有实现，沿用项目风格：TypeScript strict 避免 `any`、语义化 DOM id（kebab-case）、关键逻辑中文注释；非必要不引入新依赖。
- 依赖只用 npm：`package-lock.json` 为唯一锁文件，CI `npm ci` / 本地 `npm install`；Node `>=24.15.0 <25`、npm `>=11`；`package.json#allowScripts` 中 `esbuild@0.28.2` 的放行不可删除（npm 11 默认拦截安装脚本）。
- 任何文件改动都按规则 bump 最小版本：更新 `package.json` / `package-lock.json` / `src/config/version.ts`，执行 `node scripts/sync-facts.mjs`，同步当前态文档头与 `docs/openapi.yaml`，在 `CHANGELOG.md` 新增版本段，最后 `npm run build:formats` 重建产物版本头；移动 `scripts/` 下文件时须同步修正其相对根路径与 CI / 文档中的硬编码引用。
- `sync-facts.mjs` 硬编码读取的 7 个文档（`README.md` / `README.en.md` / `DEPLOYMENT.md` / `docs/SPEC.md` / `docs/config.yaml` / `docs/tasks.md` / `docs/CHECKLIST.md`）不可移动或改名。

## 每轮结束前

1. 更新 `docs/tasks.md`：完成项移入 `docs/tasks-done.md`（保留完整字段），受阻项写明原因与阻塞点；不写死任务项数。
2. 刷新状态：`docs/tasks.md` §一实时指标与头部同步说明、`docs/tasks-done.md` 归档条目、`CHANGELOG.md` 版本段；本项目无 `docs/STATE.md`，不要创建。
3. 跑验收命令，贴出真实输出（含失败行）。
4. 输出三行：`本轮完成 / 下一轮第一件事 / 阻塞项`。

## 停止条件

- 全部任务完成且验收通过 → 报告完成，列出关键交付物。
- 同一任务连续两轮无实质进展 → 停下，说明卡点并给出选项。
- 缺凭据、权限或外部依赖不可用 → 停下报告，不绕过、不伪造。
- 基线门禁失败且非本轮改动所致 → 先修基线或如实报告，不继续接新任务。

## 验收命令

本机快捷入口（推荐每轮基线先跑）：`npm run verify:local`（vmForks 全量覆盖测试、`.tmp/vitest.json`、doc-facts、lint、tsc）；追加 `-- --full` 可串联构建、API 契约冒烟与系统 Chrome a11y 门禁（实现见 `scripts/checks/verify-local.mjs`）。

完整 CI 等价验收命令（按顺序）：

```bash
npm ci
node scripts/checks/check-root-clean.mjs
node scripts/checks/check-security-headers.mjs
npm run lint
node scripts/checks/check-container-ids.mjs
node scripts/checks/check-prototype-ids.mjs
npx tsc --noEmit
npm run test:coverage
node scripts/checks/check-locales.mjs
node scripts/checks/check-task-drift.mjs
node scripts/generators/count-domains.mjs
node scripts/checks/check-category-index.mjs
node scripts/sync-facts.mjs --check
npm run check:doc-facts
node scripts/checks/check-openapi.mjs
npm run build:formats
# 产物漂移检查：剔除头部每日变化的「更新::」日期行，其余差异即真实漂移
DRIFT_LINES=$(git diff -- public | grep -E '^[+-]' | grep -vE '^(\+\+\+|---)' | grep -vE '^[+-][[:space:]!#;]*更新::' || true)
[ -z "$(echo "$DRIFT_LINES" | tr -d '[:space:]')" ] || { echo "$DRIFT_LINES"; exit 1; }
NODE_OPTIONS= npm run build
npm run check:api-contract
npm run check:a11y
```

本机环境注意：

- `npm run build` 受 IDE safe-delete 护栏影响，清空 `NODE_OPTIONS` 可过（见上）。
- `check:api-contract` 默认 3100 端口常被占用，可改用 3101 做等价冒烟。
- Playwright 缺 bundled chromium 且 CLI 不支持 `--channel`，用 `.tmp/` 临时配置指定系统 Chrome channel，用完即删。
- `check:doc-facts` 在无 `.tmp/vitest.json` 时会现场采集 vitest 用例数，须先完成 `npm ci`。
- 可选线上巡检：`npm run check:online` 比对线上首页版本、`/domains.txt`、`/category-index.txt`、`/adguard.txt` 与仓库一致性，支持 `--url=` 与 `--allow-lag`；已由 `.github/workflows/online-consistency.yml` 每日 01:23 UTC 定时 + 手动触发运行（不阻断 PR）。
- Windows 本机 Vitest 默认 `forks` worker 会报 `TypeError: Cannot read properties of undefined (reading 'config')` / `Failed to start forks worker`：一条 `npm run verify:local` 即可完成 vmForks 覆盖测试、`.tmp/vitest.json` 预生成、`check:doc-facts`、lint 与 tsc（内部清空 `NODE_OPTIONS` 绕开 safe-delete 护栏）；追加 `--full` 可再串联构建、API 契约冒烟与系统 Chrome a11y 门禁（临时配置用完即删），实现见 `scripts/checks/verify-local.mjs`。
- Windows 大小写不敏感文件系统上若 `docs/tasks.md` 被写成 `docs/TASKS.md`，`check:task-drift` 会误报 30+ 处「第二份任务清单」；用 Node 两步重命名（`docs/TASKS.md` → 临时名 → `docs/tasks.md`）恢复规范大小写后复验。
- 若 `tsc` / `lint` / `vitest` 报 `Cannot find module vitest` / `lucide-react`，说明本机 `node_modules` 受损：请在自己的终端执行 `npm ci` 恢复，不要在 IDE 沙箱内反复重试重装。
- `npm warn Unknown env config "cache-dir"` 与 `npm warn install-scripts esbuild@...` 属外部注入的 npm 配置与 npm 11 `allowScripts` 安全策略产生的非阻断警告（仓库 `.npmrc` 仅含 `engine-strict=true`，无法消除），无需排查，继续当前步骤即可。
