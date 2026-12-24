# 项目任务清单（未完成任务唯一来源 + 实时指标）

> **本文件是项目「未完成任务」与「实时指标」的唯一来源（Single Source of Truth）**。
> 已完成任务条目、历轮变更详情与开发进度全景已归档至 [tasks-done.md](./tasks-done.md)（含全部 T-P0/P1/P2/P3/P4 结构化任务、专项整改、验收标准与诊断证据、完成度快照），本文件不再重复维护已完成条目与历史叙述，避免两处口径漂移。
> 规则固化见 [SPEC.md §5.3 任务记录规范](./SPEC.md)。
> **本次同步时间戳：2026-12-23T23:45:00+08:00**。第三十八轮 代码冗余清理（2026-12-23）：删除未使用导入与死导出、收敛私有导出、合并 4 处重复实现；未完成任务仍为 **0 项**，归档见 [tasks-done.md](./tasks-done.md) §十九；版本升至 v3.23.2。上一轮（2026-12-23T20:05:00+08:00）第三十七轮 `useRules` 派生化（2026-12-23）：规则文本改为 `useMemo` 计算（`parsedData`+`settings`+`t`+`currentFormat` 的纯派生值），删除 effect 内 `setState` 回写与全仓最后一处 `react-hooks/set-state-in-effect` 豁免；「生成」按钮只做 toast 反馈，不再重复计算同口径文本，「生效后统计」回调移到提交阶段 effect。覆盖率随之收敛为 91.13/84.35/92.6/93.39（用例数不变）。版本升至 v3.23.1。上一轮（2026-12-23T19:25:00+08:00）第三十六轮 框架大版本升级与白名单口径统一（2026-12-23）：软件供应链安全驱动的破坏性升级——`next` 14.2.25 → **16.5.3**（Turbopack 默认构建，7 页静态生成通过）、`react`/`react-dom` 18 → **19.3.1**（`lucide-react` 0.312 → 1.96 以匹配 React 19 peer）、`vitest` 3.2.7 → **5.1.2**（`vitest.config.ts`/`vitest.bench.config.ts` 改 `.mts`，vite 8 配置加载器要求 ESM）、`eslint` 8 → **9.39.5** + `eslint-config-next` 16（删除 `.eslintrc.json`，新增 `eslint.config.mjs` flat config，`lint` 改为 `eslint .`，因 Next 16 移除 `next lint`）。React 19 迁移 11 个文件的 `RefObject<T | null>` 签名，`UrlSection` 改用布尔 `inert`（删除 React 18 垫片）。覆盖率口径随 v5 变更（`coverage.all` 已删，`include` 即分母）：排除 `*.bench.ts`/`*.types.ts` 与 Worker 基础设施四个文件，门槛保持 80/75/85/80 不变。**白名单统一为同域 + 子域继承豁免**（新增 `src/utils/domainMatch.ts` 单一实现，生成侧与测试器共用，消除"测试器说已豁免、产物仍拦子域"的口径分裂）。新增 3 个测试套件 27 个用例（`idb` / `cachedFetch` / `domainMatch`），并借此修出 `idb.ts` 的真实崩溃：`indexedDB.open` 同步抛错时 `catch` 读未初始化的 `attempt` 触发 TDZ，异常逃出「永不 reject」契约。全量测试 **65 套件 / 423 用例全绿**，全局覆盖率 91.16/84.35/92.6/93.41。拆分行约束收口：`src/utils/rulesGenerator.test.ts` 因新增子域继承用例增至 211 行，按关注点拆为基础语义（本体）与后增格式/header（`rulesGenerator.formats.test.ts`），共享设置抽到 `src/test-utils/rulesGeneratorTestKit.ts`，用例总数不变；复扫 `src`/`scripts`/`e2e` 超 200 行文件归零。上一轮（2026-12-23T19:40:00+08:00）第三十五轮 代码审查与缺陷修复（2026-12-23）：按「代码审查 → 修复 → id/拆分 → 测试 → 文档/版本」执行。① 超行拆分：全仓 `src`/`scripts`/`e2e` 最大文件 `SettingsForm.tsx` 恰 200 行，**无 >200 行源文件**，无需再拆；② 语义化 id：静态 id 234 个，无重复（`howto`/`main-content` 两处为注释与跨路由同名，不构成 DOM 冲突）、无非 kebab-case 命名；把门禁从「仅容器」扩展到「容器 + 交互元素」（原生 button/input/select/textarea 与 Button/Input/Textarea/SelectTrigger 调用），`src/components/ui/*` 豁免、Radix `<Select>` 改查 `<SelectTrigger>`，破坏性验证可捕获缺 id；③ 修复 5 个缺陷（含 1 处架构级重复实现）：`ruleLines` bind 通配对 `*.domain` 生成 `*.*.domain` 非法 RPZ 行、`writeAutosave` 时间戳写入失败未兜底、`addUrl` 可重复添加同一 URL、`useCategoryIndex` 拉取无超时且头部注释把索引来源写成了 `aggregate-upstream`（实为 `gen-format-files`）；④ 安全：直接依赖 `postcss` 升至 `^8.5.35`（修 4 条 high），`next@14.2.x` 的 1 critical + 多条 high advisory 需 `next@16.5.3`（跨两大版本 + React 19）才能修，已在 CHANGELOG 记录暴露面收窄依据与待决策；⑤ 28 个源文件尾部多余空行规范化（纯格式，不改文件头版本）。未完成任务仍为 **0 项**。因文件修改按项目规则升至 v3.22.14。上一轮（2026-12-23T16:10:00+08:00）第三十四轮 分类索引覆盖门禁（2026-12-23）：新增 `scripts/check-category-index.mjs`（`npm run check:category-index`）按集合比对 `public/category-index.txt` 与 `domains.txt` 黑名单——索引去重后的域名集合必须与黑名单域名集合完全相等（一域多源多行属正常），缺失/多余各列前 10 条并非零退出，行格式非法直接失败；CI data job 新增 `Verify category index covers all blocked domains` 步骤，与既有「索引非空」断言并存（非空只证明文件在，集合比对才证明覆盖全，防生成逻辑退化后线上静默漏域名）。本地双向验证：正常 644/644 通过；删除末行 → 报缺失 `zeus-api.vemarsdev.com` 且 exit=1，恢复后复绿。未完成任务仍为 **0 项**，无条目需要迁移。因文件修改按项目规则升至 v3.22.13，12 处文档展示位与规则产物头同步校准。上一轮（2026-12-23T13:40:00+08:00）第三十三轮 环境与仓库整洁度（2026-12-23）：清理 `.tmp/`、`.next/`、`coverage/` 共约 263MB 本地冗余产物（受控文件零改动，清理后 `git status` 干净、四条门禁全绿）；Node 24.24.0 经 fnm 1.39.0 落地（用户 PATH 与 `FNM_DIR` 持久化、PowerShell 5.1/7 双 profile 初始化），新增 `.node-version`（24.24.0）并入仓并在 `check-root-clean.mjs` 白名单登记，避免门禁误判；未完成任务仍为 **0 项**，无条目需要迁移。因文件修改按项目规则升至 v3.22.12，12 处文档展示位与 11 个规则产物头同步校准。**本轮同时修复 T-REL-01 回归**：`public/category-index.txt` 在 `0d6b596` 数据回退时被删除，导致 CI 的索引断言、契约冒烟与聚合门禁连锁失败（v3.22.8~v3.22.11 因此未发布）；修复方式是由 `gen-format-files.mjs` 生成索引，未命中任何上游源的黑名单域名标记为 `curated`（新增第 6 个分类键 + 16 语 label，键数 214→215）。上一轮（2026-12-21T22:15:00+08:00）第三十二轮 工程门禁补强（2026-12-21）：新增容器语义化 id 门禁 `scripts/check-container-ids.mjs`（`npm run check:container-ids`，对 `src/**/*.tsx` 的 `div/section/main/header/footer/nav/aside/article/dialog/form` 强制要求 `id`，本批 16 个文件共补 38 处容器 id，`Badge` 改为必传 `id`）与任务文档漂移巡检 `scripts/check-task-drift.mjs`（`npm run check:task-drift`：勾选框仅允许出现在 tasks.md / CHECKLIST.md、代码禁 TODO/FIXME、活跃文档禁任务型表述）；容器 id 规则写入 SPEC §4.4 / §2 / §7.2、docs/README.md、CHECKLIST.md，并接入 CI 的 lint 与 data 两个 job。未完成任务仍为 **0 项**，无条目需要迁移。因文件修改按项目规则升至 v3.22.10，12 处文档展示位与 11 个规则产物头同步校准。上一轮（2026-11-27T17:07:06+08:00）第三十一轮 Vercel 配置治理：`deploy.yml` 移除 `VERCEL_TOKEN` 命令行参数（仅由环境变量注入），GA4 变量按 Vercel 项目环境变量 / EdgeOne GitHub Secret 分源，部署 URL 临时文件改写入 `$RUNNER_TEMP`，`.vercel/` 纳入 `.gitignore`，并清理陈旧注释、root-clean 白名单与 `.npmrc` 节点约束描述。未完成任务仍为 **0 项**，无条目需要迁移。因文件修改按项目规则升至 v3.22.6，12 处文档展示位与 11 个规则产物头同步校准。上一轮（2026-11-27T15:34:17+08:00）第三十轮任务台账复核：实查 `docs/tasks.md` 与 `docs/tasks-done.md`，未完成任务 **0 项**、已完成任务归档完整，无条目需要迁移；`v3.22.4` tag 与 Release（14 资产）是已归档的历史闭环实证，不随本次文档同步改写。按项目版本规则，文档更新触发最小版本升级 v3.22.4 → v3.22.5，12 处文档展示位与 11 个规则产物头同步校准。上一轮（2026-11-27T14:14:43+08:00）第二十九轮文档体系全面整理：统一头部元数据 / 目录 / 术语 / 导航，事实漂移校正（Node ≥24.15.0、61 套件 / 381 用例、0 个超行文件），13 项优化建议补齐归档状态；README / README.en 新增「项目状态」聚合节（最新变更 / 已知边界 / 待办入口 / 关键决策），`04-api.md` §7.1 补端点验证状态，`01-overview.md` §5 标注状态基线；同步刷新 IDE 项目记忆与仓库内 `MEMORY.md`。未完成任务仍为 0 项，仅保留实时指标与日常维护清单。

> 最后审查：2026-12-23（与 package.json v3.23.4 对齐；**第三十六轮 2026-12-23 框架大版本升级与白名单口径统一**：Next 16.5.3 + React 19.3.1 + vite 8 + vitest 5 + ESLint 9 flat config 落地，白名单统一子域继承豁免，覆盖率口径排除 Worker 层，新增 3 套件 27 用例并修出 idb TDZ 崩溃，版本升至 v3.23.0；**第三十五轮 2026-12-23 代码审查与缺陷修复**：id 门禁扩展到交互元素、4 个缺陷修复、postcss 升 8.5.35、Next 14 漏洞留待升级决策；**第三十四轮 2026-12-23 分类索引覆盖门禁**：`check:category-index` 集合比对门禁落地并接入 CI data job；**第三十三轮 2026-12-23 环境与仓库整洁度**：清理 `.tmp` / `.next` / `coverage` 约 263MB、Node 24.24.0 经 fnm 落地并新增 `.node-version`，版本升至 v3.22.12（含 T-REL-01 分类索引回归修复）；**第三十二轮 2026-12-21 工程门禁补强**：容器语义化 id 门禁 + 任务文档漂移巡检落地并接入 CI，规则写入 SPEC §4.4，16 个文件补 38 处容器 id；**第三十一轮 2026-11-27 Vercel 配置治理**：令牌不入 argv、变量分源、`.vercel/` 忽略与陈旧配置清理，版本升至 v3.22.6；**第三十轮 2026-11-27 任务台账复核**：未完成任务 0 项、归档完整，版本升至 v3.22.5；**第二十九轮 2026-11-27 文档体系全面整理与记忆同步**：头部/目录/术语/导航统一、事实漂移校正、优化建议归档状态补齐、README 项目状态聚合节与 API 验证状态；**第二十八轮 2026-11-26 发版链路闭环**：CI / Deploy / Release 全绿，v3.22.4 tag 与 Release（14 资产）已生成，T-CI-01 归档；**第二十七轮 2026-11-26 发版链路取证与修复**：定位 CI 三项失败、Deploy「假成功」与 Release 事件判定缺陷并落地修复；**第二十六轮 2026-11-26 任务治理与门禁收口**：修复出站 host 白名单引入的 7 个遗留测试失败（全量 61 套件 / 381 用例全绿），扩展路由器兼容映射（三级分级 + 产品边界），新增 axe + Playwright 无障碍门禁，版本三源与 11 个产物统一至 v3.22.4；**第二十五轮**文档系统性标准化、OpenAPI 语义校验与 `/category-index.txt` 端点、任务台账集中化；**第二十四轮**全量文档核查；**第二十三轮**任务闭环专项；历史轮次摘要见 [tasks-done.md](./tasks-done.md)）
> 维护团队：Sut / ArcesTeam

> **遗留疑问 / 审计结论**（2026-11-13 第十九轮）：
> - ~~`vercel.json` 双源 CSP 差异~~：**已解决**——`vercel.json` 文件已删除，安全响应头现为 `next.config.js` 单一来源（见 §11 与 T-DOC-01）；是否启用 `require-trusted-types-for` 转为安全增强评估项（T-SEC-01，评估已闭环）。
> - `NEXT_PUBLIC_APP_VERSION` 环境变量：已在 v3.18.1 从代码/文档移除（DEPLOYMENT.md 改为 `APP_VERSION` 单一来源），不属遗留项。
> - 第十九轮审计新增 11 项待办已全部闭环并归档，见 [tasks-done.md](./tasks-done.md)。

---

## 一、实时指标

| 指标 | 实测值 | 取得方式 |
|---|---|---|
| 应用版本 | v3.23.4 | `package.json` version（权威源），2026-12-24 三源同步 |
| 输出格式数 | 12 种 | `src/types/formats.ts` 的 `ALL_FORMATS` |
| i18n 语言 / 键数 | 16 种 / 递归合计 **215** 键（`check:locales` 与 `scripts/locale-baseline.json` keyCount 口径） | `node scripts/checks/check-locales.mjs` 实跑「215 键」；早期 209 / 212 / 213 已过时 |
| 测试套件 / 用例 | **66 套件 / 428 用例**（2026-12-23 `npm run test:coverage` 实跑全绿，428/428） | `vitest run` 为权威计数，由 `scripts/checks/check-doc-facts.mjs` 从 JSON 报告自动读取；61/381、59/376、57/364、54/349 为历史快照 |
| 覆盖率门禁 | 已生效且为真实值；v3.23.3 起含 `src/utils` + `src/hooks` + `src/browser` + `src/seo` 四层，全局门槛 **语句 80 / 分支 75 / 函数 85 / 行 80** 不变，并按 glob 加设 hooks 80/75/80/80、utils/browser/seo 各 85/85/85/85；`vitest.config.mts` 的 `coverage.include` 即统计分母（vitest 5 已删除 `all`），排除 `**/__tests__/**`、`*.test.ts` / `*.spec.ts` / `*.bench.ts` / `*.types.ts` / `src/test-utils/**` 与 Worker 基础设施（`useWorkerPool` / `useRuleWorker` / `ruleWorkerParallel` / `workerPoolFinalize`） | `vitest run --coverage`；2026-12-23 实测：语句 91.13 / 分支 84.35 / 函数 92.6 / 行 93.39（hooks 91.2/78.22/94.73/94.94），全部达标；v3.23.3 目录归位后待复验 |
| 组件规模 | 顶层 **17** 个 `.tsx`（含 `OutputPanel.parts.tsx` / `OutputPanel.formatSelect.tsx` / `SeoContent.tsx`）+ `OutputPanel.derived.ts` / `InputPanel.types.ts`，`ui/` 8 个 | `src/components/` 实测；v3.18.0 已清理 4 个孤儿组件 |
| 源文件 >200 行 | **0 个**（2026-11-26 按真实换行数实扫 `src/` + `scripts/`） | `scripts/checks/check-doc-facts.mjs` 权威指标；T-REFACTOR-01 已拆分全部超行文件 |
| 静态门禁 | `sync-facts.mjs --check` **12 处**版本展示位与 package.json(3.23.4) 全一致；`check-locales.mjs` 16 语 / 215 递归键一致且与独立基线清单吻合；`check-openapi.mjs` 7 路径 / 7 操作通过；`check-root-clean.mjs` 根目录洁净；`check:container-ids` 39 个 tsx 文件的容器与交互元素均带语义化 id；`check:category-index` 分类索引覆盖 644 个黑名单域名；`check:task-drift` 无第二份任务清单、无未登记 TODO/任务型表述；`check:doc-facts` 静态口径一致（Vitest 指标待依赖恢复复验）；`tsc --noEmit` / `npm run lint` 待依赖恢复复验 | 2026-12-24 静态门禁实跑；编译/测试门禁受本机 node_modules 阻塞（见 T-STRUCT-01） |
| 无障碍门禁 | `npm run check:a11y` 已接入 CI build job：`e2e/a11y.spec.ts` 用 axe-core 扫描首页 / 关于页 / 设置弹窗 / 路由器脚本弹窗，阻断 critical 违规 | CI run 45852491146 实跑 4/4 通过；本机用 Chrome channel 复验 4/4 通过 |
| 拦截域名 | **877** 条（黑名单 645 + 白名单 232），2026-12-19 从 `316bebb` 恢复后实算 | `node scripts/generators/count-domains.mjs` 实跑；历史 127188 条（`af976b8` 聚合态）已失效，回退原因与恢复决策见 T-DATA-01；`origin/auto/aggregate-upstream` 上 7fac633 的 129348 条未合入主线，不采用 |

> **教训**：本文件中的数据型数字（键数 / 用例数 / 覆盖率 / 行数）历史上多次与实现脱节。修改前务必用脚本实算，禁止凭记忆书写。
> 2026-10-19 复核再次印证：键数、用例数、覆盖率三项均曾长期偏离真实值，且偏差方向不一致，说明凭旧记录继承数字必然失真。

---

## 二、待办任务（未完成，按优先级排序）

> **任务合计：1 项**（2026-12-24 目录结构优化 T-STRUCT-01；此前 T-CI-01 / T-SEC-01 / T-DOC-03 / T-COMPAT-01 / T-PERF-01 / T-AUD-M02 / T-DOC-04 / T-REFACTOR-01 / T-AUD-M15 / T-FEAT-01 / T-A11Y-01 均已归档）。
> 若后续新增任务，每条仍须含「目标 / 责任人 / 计划完成时间（绝对日期）/ 影响范围 / 验收标准」。
> **唯一来源纪律**：任何位置的任务型表述（审计报告「修：」、优化方案 O-xx、FAQ「待评估/待验证」、源码 TODO 等）必须在本文件登记；原位置只保留证据与方案，不维护第二份状态（见 SPEC §5.3）。

### T-STRUCT-01 · 目录结构优化与冻结快照归档（受阻：本机依赖环境）

- **目标**：按 2026-12-24 用户选定的五项方案重组目录：① 低风险归位（消除双 utils 目录与 `src/hooks/` 非 hook 模块）；② 测试文件按层集中至 `__tests__/`；③ `src/app/(seo)/` 与 `src/utils/` 浏览器耦合层分离；④ 冻结快照集中归档至 `archive/`；⑤ `scripts/` 按 `checks/`、`generators/` 职责分组，使目录职责与 SPEC §2.1 对齐。
- **责任人**：Sut / ArcesTeam（AI 执行）
- **计划完成时间**：2026-12-24
- **影响范围**：`src/`（约 80+ 文件移动与 import 调整）、`archive/`（新增）、`vitest.config.mts`、门禁脚本（`check-root-clean.mjs` / `check-task-drift.mjs`）、`docs/SPEC.md` 与当前态文档引用、`package.json` 至 v3.23.3。严禁改动 `public/` 12 个订阅产物、`sync-facts.mjs` 硬编码 7 文档与独一份 `DNS_Shield.code-workspace`；冻结快照只迁移不删除。
- **验收标准**：`npm run lint`、`npx tsc --noEmit`、`npx vitest run --coverage`、`node scripts/sync-facts.mjs --check`、`node scripts/checks/check-root-clean.mjs`、`node scripts/checks/check-task-drift.mjs`、`node scripts/checks/check-doc-facts.mjs`、安全头/OpenAPI/容器 id/分类索引门禁与 `NODE_OPTIONS= npm run build` 全通过；在线订阅 URL 与页面行为不变。
- **当前进展与阻塞（2026-12-24）**：五项方案的文件归位与文档/门禁同步已完成（335 跟踪文件守恒、66 套件守恒、0 超行文件、516 处相对引用静态校验 0 断链）；`sync-facts --check`、`check-openapi`、`check-root-clean`、`check-task-drift`、`check-locales`、`check-security-headers`、`check-category-index`、`check:container-ids`、`build:formats` 均实跑通过。阻塞点：本机 `node_modules` 在中断的依赖重装中被破坏（`vitest/dist`、`lucide-react` 缺失），后续 `npm ci` / `npm install` 均受 Windows 文件删除环境限制长时间无进展，导致 `tsc` / `lint` / `vitest` / `build` 与 `check:doc-facts` 的 Vitest 指标采集无法在本会话复验。**下一步**：在用户本机终端完成 `npm ci` 后复跑上述四项与 `check:doc-facts`，再归档至 `tasks-done.md`。

> **状态重评（2026-11-27T09:09:31+08:00）**：全部已登记任务均已完成并归档，本文件无未完成任务；发布链路已实测闭环（CI / Deploy / Release 全绿，`v3.22.4` tag 与 Release 已生成）。
> **状态重评（2026-11-27T15:34:17+08:00）**：本轮复核后未完成任务仍为 **0 项**，无需迁移条目或调整优先级；§三日常维护清单、§四定期任务与 §五版本发布清单为周期性操作提醒，不是已登记任务，不参与完成度统计。
> **状态重评（2026-12-21T22:15:00+08:00）**：第三十二轮工程门禁补强的两项交付（容器语义化 id 门禁、任务文档漂移巡检）随本轮直接闭环，不登记为待办；未完成任务仍为 **0 项**。

> **当前未完成任务：T-STRUCT-01（进行中）**；T-CI-01 的完整取证链与闭环实证已归档至 [`tasks-done.md`](./tasks-done.md)。

---

## 三、日常维护清单

- [ ] 检查现有规则有效性
- [ ] 测试新广告域名
- [ ] 更新 `public/domains.txt` 原始域名
- [ ] 启动开发服务器：`npm run dev`（端口 3000，由 `package.json` 的 `next dev -p 3000 -H 0.0.0.0` 固定）
- [ ] 访问本地开发地址（http://localhost:3000）生成新规则
- [ ] 更新 `public/dnsmasq.conf`（或直接运行 `node scripts/generators/gen-format-files.mjs` 一次性重建全部格式）
- [ ] 更新 `public/hosts.txt`
- [ ] 更新 `public/adguard.txt`
- [ ] 更新 `public/whitelist.txt`

## 四、定期任务

- [ ] 每 2 周检查一次规则有效性
- [ ] 清理无效 / 过期域名
- [ ] 优化规则匹配效率
- [ ] 合并上游更新（AdGuard / EasyList / NeoHosts）— 现已由 `aggregate.yml` 每周自动聚合
- [ ] 检查并更新依赖版本
- [ ] 运行构建确保功能正常（`npm run build`）

## 五、版本发布清单

- [ ] 递增版本号（SemVer）— 同步更新所有单一来源（全量 `search_content` 核对，勿漏）
- [ ] `package.json` version（权威源）
- [ ] `src/config/version.ts` APP_VERSION（派生源）
- [ ] `next.config.js` env.version
- [ ] `src/app/layout.tsx` metadata / JSON-LD / 头注释
- [ ] `docs/config.yaml` version
- [ ] `docs/SPEC.md` 当前版本 + 第 4.3 节版本号
- [ ] `docs/tasks.md` 本文件版本声明
- [ ] `README.md` 当前版本
- [ ] `README.en.md` 版本徽章
- [ ] `DEPLOYMENT.md` 变量表 + 示例
- [ ] `public/*.txt` / `*.conf` / `*.yaml` 静态样例头部版本号（`# 版本::` / `! 版本::`）— 运行 `node scripts/generators/gen-format-files.mjs`
- [ ] 页脚版本号/build 编号展示正确（`Footer.tsx` 输出 `V{APP_VERSION}· build {NEXT_PUBLIC_BUILD_ID}`，2 位年，规范见 SPEC §8.1）
- [ ] 更新 `CHANGELOG.md` 变更记录（新增 `## [x.y.z]` 小节，分类 feat/fix/docs/...）
- [ ] 跑全量门禁：`node scripts/sync-facts.mjs --check` / `npm run check:doc-facts` / `npm run check:locales` / `node scripts/checks/check-openapi.mjs` / `npm run check:api-contract` / `node scripts/checks/check-security-headers.mjs` / `npm run check:a11y` / `npm run check:root-clean`（逐项见 [CHECKLIST §门禁命令](./CHECKLIST.md#门禁命令提交前必跑)）
- [ ] 推送后由 `release.yml` 自动发布 GitHub Release：CI→Deploy 全绿后按 `package.json` 版本打 `vX.Y.Z` tag 并发布（tag 已存在则跳过，无需手动打 tag）

---

## 六、审计报告未闭环项详情（2026-11-25 迁移）

> 来源：[`archive/AUDIT-REPORT-v3.19.0.md`](../archive/AUDIT-REPORT-v3.19.0.md)（v3.19.0 冻结快照，2026-11-18）。该报告 `:141` 明确「当前待办未含本轮深层发现」；本章将其中带「修：」建议的 29 条统一迁移到本文件，使任务状态只有一个维护位置。**29 条现已全部闭环并归档至 [tasks-done.md](./tasks-done.md)**（含 HIGH 全部条目与 LOW 全部条目）；原报告为历史证据快照，不再维护任务状态，状态与完成情况只看 `tasks-done.md`。
> 已登记映射（不在本章重复）：H-01 → T-SEC-02、B-01 / H-05 的 `.npmrc` 部分 → T-BUILD-01、M-01 → T-SEC-01 / T-DOC-01、M-14 / L-08 → T-VER-01、M-16 的重复行号部分 → T-PERF-02、M-02 → T-AUD-M02、M-15 → T-AUD-M15、O-01~O-10 → 对应优化任务。

### HIGH（0 项）

审计报告 HIGH 类条目已全部闭环（T-SEC-02 / T-AUD-H02~H04 / T-AUD-M02 / T-AUD-M15 等，见 `tasks-done.md`）。

### LOW（0 项）

审计报告 LOW 类条目已全部闭环（见 `tasks-done.md` §十）。

### 统一验收标准（适用于已归档条目）

1. 对照当前代码核实问题是否仍存在，在条目下附证据（文件:行号或实跑输出）；
2. 仍存在则按上述方向修复，补对应回归测试，并跑 `npm run lint && npx tsc --noEmit && npm run test` 全绿；
3. 若已在后续版本修复，附提交或测试证据后移入 [`tasks-done.md`](./tasks-done.md)，**不重复实施**。
