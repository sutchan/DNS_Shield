# 项目任务清单（未完成任务唯一来源 + 实时指标）

> **本文件是项目「未完成任务」与「实时指标」的唯一来源（Single Source of Truth）**。
> 已完成任务条目、历轮变更详情与开发进度全景已归档至 [tasks-done.md](./tasks-done.md)（含全部 T-P0/P1/P2/P3/P4 结构化任务、专项整改、验收标准与诊断证据、完成度快照），本文件不再重复维护已完成条目与历史叙述，避免两处口径漂移。
> 规则固化见 [SPEC.md §5.3 任务记录规范](./SPEC.md)。
> **本次同步时间戳：2026-12-26T21:05:00+08:00**。第六十五轮 修复旧版自动保存草稿覆盖内置数据（v3.23.34）：草稿改存用户编辑专用键 `dnsShield_autosave_user`，旧版无编辑标记的 `dnsShield_autosave` 草稿（可能夹带上游预设大清单）读取时不再恢复并自动清理（IndexedDB / localStorage 与旧时间戳一并删除）；预设/URL 导入 `applyRemoteSourceInput` 同步 `clearAutosave()` 并标记已接管编辑器（`sourceReplacedRef`），避免刷新后旧草稿复活，也阻止在途内置源 / 草稿恢复覆盖刚导入的预设；`writeAutosave` 写新键时顺带清旧键，降级 localStorage 同样只写新键，`clearAutosave` 清新旧键与时间戳；新增 `src/browser/__tests__/autosaveLegacyDraft.test.ts`（6 用例）并扩充 `useAutosave.test.ts` / `useDomainData.autosave.priority.test.ts`，全量测试 **83 套件 / 513 用例**；同步 `docs/SPEC.md` 自动保存/自动恢复口径、版本展示位与 12 格式产物头；未完成任务仍为 0 项。上一轮（2026-12-26T16:20:00+08:00）第六十四轮 全库代码审查与清理（v3.23.33）：聚合脚本 `extractDomain` 拒绝 `##` 等元素隐藏/脚本扩展规则、失败分支补 `clearTimeout` 与无流体积校验；`aggregate-upstream` 保留 `domains.txt` 顶部注释并对无上游命中的既有域名输出 `curated` 索引行；`useUrlManager` 取消请求按 `AbortError` 静默（`useLoading` 不弹 `fetchFailed` / `invalidUrlsFiltered`）；`ruleLines` 新增 `stripControlChars` / `sanitizeRuleToken` 净化设置项换行（防头部与规则列注入）；路由器脚本默认规则源改同源 `SITE_URL`；CSP 移除失效字体 host 并同步 `edgeone.json` / `SPEC.md`；清理 `Toast` 转出口与 `i18n` 死分支、`domains.txt` 过时统计注释、`validateOpenApi` 示例域名白名单；新增 `aggregateFetch` / `sanitizeText` 测试共 8 用例与 2 条回归断言，全量测试 **82 套件 / 504 用例**；同步版本展示位与 12 格式产物头；未完成任务仍为 0 项。上一轮（2026-12-26T00:10:00+08:00）第六十三轮 修复预设/远程清单被当作草稿恢复（v3.23.32）：定位「内置数据」显示 209249 行实为 AdGuard DNS filter 预设内容（5.3MB）被自动保存成草稿并在刷新时优先恢复、覆盖 911 行的 `public/domains.txt`；修复为 `useAutosave` 仅在 `userEditedRef`（用户真实编辑）为真时落盘，预设/URL 导入经 `applyRemoteSourceInput` 重置编辑标记，排序/去重属用户操作仍进入草稿；新增 4 用例（`useAutosave.test.ts` 未编辑不落盘，`useDomainData.autosave.priority.test.ts` 编辑落盘 / 预设远程导入重置）；全量测试 **80 套件 / 494 用例**；同步 `docs/SPEC.md` 自动保存/自动恢复口径、版本展示位与 12 格式产物头；未完成任务仍为 0 项。上一轮（2026-12-25T23:40:00+08:00）第六十二轮 三项后续改进（v3.23.31）：① 解析校验补强——`domainPrimitives.isValidDomain` 拒绝单标签 >63、域名总长 >253 与纯数字 TLD / IP 字面量，新增 `domainPrimitivesRules.test.ts` 3 用例；② 自动保存可靠性——`useAutosave` 在 `pagehide` / `visibilitychange(hidden)` 立即落盘（不弹失败提示，新增 `useAutosave.test.ts` 5 用例），`autosaveStorage` 迁移标记仅在正文写入成功后打上、写入前校验 50M 上限（新增 `autosaveMigration.test.ts` 3 用例）；③ 任务中断与清理——`useRuleWorker` 拆出 `useRuleWorker.types.ts` 并用 `disposedRef` 阻止卸载后再建 Worker，`useUrlManager` 统一 AbortController（新请求/卸载取消在途请求），`fetchWithCache` / `fetchDomainsText` / `fileUtils.fetchFromUrl(s)` 透传 `AbortSignal`（取消返回 `aborted` / `null` / 「请求已取消」且不回退缓存，新增 `fetchCancel.test.ts` 3 用例）；`fileUtils.ts` 拆出 `bodyReader.ts`；全量测试 **80 套件 / 490 用例**；同步版本展示位与 12 格式产物头；未完成任务仍为 0 项。上一轮（2026-12-25T23:00:00+08:00）第六十一轮 自定义 DNS 与白名单口径统一（v3.23.30）：白名单升为最高优先，黑名单与自定义 DNS 均按同域+子域继承豁免（运行时 `parser.finalizeParsed` / `prepareRuleData` 与预生成 `domainSource.mjs` 一致）；AdGuard 下改道输出 `! 改道 domain -> IP` 注释而非 `||domain^` 阻断，消除与 `@@||domain^` 的语义冲突；入站 `address=/domain/IP`、`server /domain/IP` 识别为自定义 DNS，黑洞 IP 仍归黑名单；拆出 `parseLine.redirect.ts` / `parseLine.vendor.ts` 保持主文件 ≤200 行；新增 `redirectWhitelist.test.ts` 8 用例，全量测试 **76 套件 / 471 用例**；同步版本展示位与 12 格式产物头；未完成任务仍为 0 项。上一轮（2026-12-25T21:25:00+08:00）第六十轮 语义化 id 全面对齐与大输入性能优化（v3.23.29）：输入统计栏 6 项补 `stat-*` 语义化 kebab-case id，`check-container-ids` 增加静态 id 命名/空值/同文件重复校验（39 个 tsx 文件）；`ruleMatcher` 改按 ParsedData 弱引用缓存归一化规则索引、后缀逐级查询，单次匹配 O(域名标签数) 而非 O(规则总数)，`sortDomains` 改用码元比较并去掉 `sortedBlocks.flat()`；新增索引等价性与 10 万级性能回归测试，全量测试 **75 套件 / 463 用例**；同步版本展示位与 12 格式产物头；未完成任务仍为 0 项。上一轮（2026-12-25T21:10:00+08:00）第五十九轮 全量代码审查与缺陷修复（v3.23.28）：修复同源路径反斜杠绕过与 Content-Length 严格解析、AdGuard 元素隐藏规则误判为黑名单、路由器脚本按目标匹配产物与 https/选项注入防护、格式开关首点异常、弹窗首帧焦点、加载期间用户编辑被远端覆盖、分类筛选清空白名单、行号/统计/语言偏好与 CSS 选择器等真实缺陷；聚合脚本保留 `+`/`@` 行且全上游失败拒绝写空索引，`check-locales` 基线缺失失败关闭；全量测试 **74 套件 / 458 用例**；同步版本展示位与 12 格式产物头；未完成任务仍为 0 项。上一轮（2026-12-25T17:15:00+08:00）第五十八轮 原型语义化 id 门禁（v3.23.27）：新增 `scripts/checks/check-prototype-ids.mjs`（`npm run check:prototype-ids`，CI lint job 执行，支持 `--file`），只读校验 `archive/prototype/dashboard.html` 的 194 个 id 无重复、均为 kebab-case，9 个 `for` 与 6 个 `aria-labelledby` 共 15 处引用均有效；同步 `docs/SPEC.md` §4.4 与目录树、`PROMPT.md` 验收命令；全量测试仍 68 套件 / 446 用例；未完成任务仍为 0 项。上一轮（2026-12-25T16:40:00+08:00）第五十七轮 代码审查修复 + 样式超行拆分 + 原型补全语义化 id（v3.23.26）：修复 IPv6 压缩形式紧邻内嵌 IPv4 的校验误判（`::192.0.2.1` 等，`domainPrimitives.ts`）；修复无 body 响应在 `content-length` 缺失/伪造时绕过 10MB 体积护栏（`fileUtils.ts`，新增 `fileUtilsSizeGuard.test.ts` 3 用例）；Pi-hole 脚本 `curl` 改 `curl -fsS -m 30`；`src/app/globals.css` 拆出 `src/styles/tokens.css` / `editor.css` / `settings.css`，`src/styles/` 共 11 个样式模块，全部源文件回到 ≤200 行；新增 `src/utils/lineSlice.ts` 行偏移切片，`OutputPreview` 虚拟预览不再全量 `split('\n')`；原型 `archive/prototype/dashboard.html` 补全约 115 个语义化 kebab-case id（含表单 `for` 关联、移动工具栏、弹窗、页脚链接）；全量测试 **68 套件 / 446 用例**；同步 `docs/SPEC.md` / `docs/01-overview.md` / 相关文档说明与版本展示位；未完成任务仍为 0 项。上一轮（2026-12-25T16:05:00+08:00）第五十六轮 视觉重塑收尾（v3.23.25）：清理未引用旧样式类（loading-overlay/spinner/text/content、logo-shield、url-panel、container-main、panel-body、section-header）；新增 `e2e/visual.spec.ts` 计算样式视觉回归门禁（浅色/深色令牌、Hero 顶罩、输出面板钴蓝顶线、代码纸表面、等宽读数、主操作位置、页脚版本号、移动端工具栏同排，随 `npm run check:a11y` 执行）；窄屏输出工具栏格式下拉与图标按钮改同排不换行；同步 `docs/SPEC.md` §4.4 与目录说明；未完成任务仍为 0 项。上一轮（2026-12-25T15:10:00+08:00）第五十五轮 全站视觉重塑「信号控制台」（v3.23.24）：重写 `globals.css` 设计令牌（新增 `--code-*`/`--hero-*`/`--shadow-panel`、暗色主按钮深墨文字）与 `src/styles/*.css` 八个样式模块；Hero 改深墨仪表顶罩 + 蓝图网格 + 细线快速入门；输出面板加 3px 钴蓝顶线、产物读数带改 4 格细线栅格；编辑器改凹陷代码纸表面；`tailwind.config.js` 圆角映射 `--radius-*`；`ui/Button` 去阴影、`ui/Badge` 改 6px 圆角；`FlowViz` Hero CTA 图标改 ArrowDown；`InputPanel`/`OutputPanel.parts` 主操作置最右、无产物时禁用下载/复制；同步 `docs/SPEC.md` §4.4 视觉层级与栅格；未完成任务仍为 0 项。上一轮（2026-12-25T13:55:00+08:00）> **本次同步时间戳：2026-12-25T13:55:00+08:00**。第五十四轮 修复内置数据来源错误（v3.23.23）：`PRESET_MIRRORS.builtin` 与 `config.domainsUrl` 默认改回站点自带 `public/domains.txt` 的同源路径 `/domains.txt`（不再默认指向 GitHub raw / jsdelivr），`NEXT_PUBLIC_DOMAINS_URL` / `NEXT_PUBLIC_PRESET_BUILTIN` 仍可覆写；`useDomainData.sources.ts` 默认同源仅拉取一次，外部源覆写时保留同源兜底；`fetchGuards` 抽出 `isSameOriginPath` 并供 `useUrlManager` / `domainFetch` / `fileUtils` 共用，放行 `/domains.txt` 同源路径（协议相对 `//host` 仍拒绝）；同步 `.env.example` / `DEPLOYMENT.md` / `docs/SPEC.md` / 模块与 FAQ 等文档说明；全量测试 67 套件 / 439 用例；版本展示位与 12 格式产物头同步；未完成任务仍为 0 项。上一轮（2026-12-25T10:55:00+08:00）第五十三轮 分支清理与关闭 dependabot（v3.23.22）：删除远端 9 个多余分支（`auto/aggregate-upstream` + 8 个 `dependabot/*`）并 prune 本地 3 个陈旧远端引用，本地与远端现仅保留 `main` / `dev`；按用户确认删除 `.github/dependabot.yml` 关闭 dependabot，同步 `docs/SPEC.md` §7.1、`docs/config.yaml`、`.github/CONTRIBUTING.md` 表述；全量测试仍 67 套件 / 433 用例；版本展示位与 12 格式产物头同步；未完成任务仍为 0 项。上一轮（2026-12-25T10:35:00+08:00）第五十二轮 线上巡检接入定时 CI（v3.23.21）：新增 `.github/workflows/online-consistency.yml`，每日 01:23 UTC 定时 + `workflow_dispatch`（可勾选 `allow-lag`）运行 `scripts/checks/check-online-consistency.mjs`，结果写入 job summary，不阻断 PR；同步 `docs/SPEC.md` §7.2、`PROMPT.md` 与 `.github/actions/setup/action.yml` 注释；全量测试仍为 67 套件 / 433 用例；版本展示位与 12 格式产物头同步；未完成任务仍为 0 项。上一轮（2026-12-25T10:20:00+08:00）第五十一轮 `.gitignore` 统一忽略全部测试类文件（v3.23.20）：以 `**/__tests__/`、`**/test-utils/`、`**/__snapshots__/`、`e2e/`、`**/*.test.*`、`**/*.spec.*`、`**/*.bench.*`、`vitest*.config.*`、`playwright*.config.*` 替换仅匹配单层目录的 `*/__tests__/`，覆盖现有全部测试类文件并忽略新增测试类文件；已跟踪测试保持跟踪不变，版本展示位与 12 格式产物头同步；未完成任务仍为 0 项。上一轮（2026-12-25T10:05:00+08:00）第五十轮 Service Worker 陈旧缓存修复与线上一致性巡检（v3.23.19）：`public/service-worker.js` 数据文件（`.txt`/`.conf`/`.yaml`/`.db`）与页面导航改 network-first（在线取最新、离线回退缓存），静态资源保持 cache-first，缓存名升 `dns-shield-cache-v4` 并在激活时清理旧缓存；新增 `src/app/__tests__/service-worker.test.ts`（vm 沙箱 7 用例）；新增可选门禁 `scripts/checks/check-online-consistency.mjs`（`npm run check:online`，比对线上版本 / `domains.txt` / `category-index.txt` / `adguard.txt` 一致性）；全量测试 67 套件 / 433 用例；版本展示位与 12 格式产物头同步；未完成任务仍为 0 项。上一轮（2026-12-25T09:50:00+08:00）第四十九轮 黑名单统计口径统一（v3.23.18）：`src/utils/parser.ts` `finalizeParsed` 白名单剔除改用 `domainMatch` 的「同域 + 子域继承」口径，与规则生成器 `prepareRuleData` 一致（解析统计与生效统计不再出现 645 vs 495 两套数字），新增 `parser.test.ts` 子域继承用例；版本展示位与 12 格式产物头同步；未完成任务仍为 0 项。上一轮（2026-12-25T09:40:00+08:00）第四十八轮 任务文档补齐（v3.23.17）：`docs/tasks-done.md` 补录第四十至四十七轮（v3.23.6～v3.23.16）归档（§二十三），活跃文档头部 `最后审查` / `文档集版本` 统一校准至 2026-12-25 / v3.23.17，版本展示位与 12 格式产物头同步；未完成任务仍为 0 项。上一轮（2026-12-25T00:30:00+08:00）第四十七轮 状态口径并入唯一源（v3.23.16）：应用户「创建 `docs/STATE.md`」诉求，为守住单一状态源纪律不新建独立文件，改为在本文件头部新增「当前状态速览（替代 `docs/STATE.md`）」记录上轮停在哪 / 下一步 / 已知坑。上一轮（2026-12-24T23:58:00+08:00）第四十六轮 `PROMPT.md` 模板校准（v3.23.15）：按通用接力执行指令模板复核项目专用版，保留任务单源 / 无 STATE / 版本 bump 链路 / 并行会话冲突预防等适配，并在验收章节前置本机快捷入口 `npm run verify:local` / `-- --full`。上一轮（2026-12-24T23:45:00+08:00）第四十五轮 首屏与统计加载态优化（v3.23.14）：域名源加载态改为挂载初始即 `true` 并与 URL 操作加载态合并进 `useHomeController.isLoading`；统计栏加载中显示占位符 `—` 与加载提示（`aria-busy`），编辑器显示加载遮罩与占位文案；`vitest.config.mts` 补齐 `@/*` 路径别名并新增加载态回归测试（66 套件，425 用例）。上一轮（2026-12-24T22:50:00+08:00）第四十四轮 线上测试问题修复（v3.23.13）：修复 `layout.tsx` 首屏内联脚本正则缺少闭合 `/` 导致的 `SyntaxError` 并补契约测试；`scripts/lib/domainSource.mjs` 改用 `domainMatch` 子域继承豁免口径并重建 12 格式产物（有效黑名单 495）；`SITE_URL` 环境变量化（默认 `https://dns.appti.cn`），同步 canonical/JSON-LD/robots/sitemap/产物演示地址并移除重复 hreflang；移除重复 GA4 注入模块与测试，CSP `connect-src` 补 `https://www.google.com`。上一轮（2026-12-24T22:07:00+08:00）第四十三轮 里程碑 `PROMPT.md` 验收命令与 CI 对齐（v3.23.12）：验收命令补齐 `check-container-ids` / `check-task-drift` / `check-category-index`。上一轮（2026-12-24T16:45:00+08:00）一键复验扩展与并行会话冲突预防（v3.23.11）：`npm run verify:local --full` 追加构建、API 契约冒烟与系统 Chrome a11y 门禁；`PROMPT.md` 新增并行会话冲突预防步骤。

> 最后审查：2026-12-26（与 package.json v3.23.34 对齐；实时指标见 §一，未完成任务见 §二，历轮详情见 [tasks-done.md](./tasks-done.md)） · 文档集版本：v3.23.17
> 维护团队：Sut / ArcesTeam

> **遗留疑问 / 审计结论**（2026-11-13 第十九轮）：
> - ~~`vercel.json` 双源 CSP 差异~~：**已解决**——`vercel.json` 文件已删除，安全响应头现为 `next.config.js` 单一来源（见 §11 与 T-DOC-01）；是否启用 `require-trusted-types-for` 转为安全增强评估项（T-SEC-01，评估已闭环）。
> - `NEXT_PUBLIC_APP_VERSION` 环境变量：已在 v3.18.1 从代码/文档移除（DEPLOYMENT.md 改为 `APP_VERSION` 单一来源），不属遗留项。
> - 第十九轮审计新增 11 项待办已全部闭环并归档，见 [tasks-done.md](./tasks-done.md)。

### 当前状态速览（替代 `docs/STATE.md`，本项目不另建状态文档）

- **上轮停在**：v3.23.34 修复旧版自动保存草稿覆盖内置数据——草稿改存用户编辑专用键并自动清理旧版无标记草稿，预设/URL 导入清除草稿并标记接管编辑器阻止在途恢复回写；全量测试 83 套件 / 513 用例；未完成任务 0 项。
- **下一步**：§二 无未完成任务，无需接续；出现新需求先登记 §二，再按 `PROMPT.md` 流程执行。
- **已知坑**：见 `PROMPT.md`「本机环境注意」——默认 forks worker 异常用 `npm run verify:local`、构建清空 `NODE_OPTIONS`、3100 端口常被占用、Playwright 用系统 Chrome channel、`node_modules` 受损执行 `npm ci`、`npm warn cache-dir` 属非阻断。

---

## 一、实时指标

| 指标 | 实测值 | 取得方式 |
|---|---|---|
| 应用版本 | v3.23.34 | `package.json` version（权威源），2026-12-26 三源同步 |
| 输出格式数 | 12 种 | `src/types/formats.ts` 的 `ALL_FORMATS` |
| i18n 语言 / 键数 | 16 种 / 递归合计 **215** 键（`check:locales` 与 `scripts/locale-baseline.json` keyCount 口径） | `node scripts/checks/check-locales.mjs` 实跑「215 键」；早期 209 / 212 / 213 已过时 |
| 测试套件 / 用例 | **83 套件 / 513 用例**（2026-12-26 `vitest run --pool=vmForks` 实跑全绿，513/513） | `vitest run` 为权威计数，由 `scripts/checks/check-doc-facts.mjs` 从 `.tmp/vitest.json` 自动读取；本机 forks worker 异常时用 `--pool=vmForks` 等价复验；82/504、80/494、80/490、76/471、68/446、67/439、67/433、66/426、66/425、65/422、61/381、59/376、57/364、54/349 为历史快照 |
| 覆盖率门禁 | 已生效且为真实值；v3.23.3 起含 `src/utils` + `src/hooks` + `src/browser` + `src/seo` 四层，全局门槛 **语句 80 / 分支 75 / 函数 85 / 行 80** 不变，并按 glob 加设 hooks 80/75/80/80、utils/browser/seo 各 85/85/85/85；`vitest.config.mts` 的 `coverage.include` 即统计分母（vitest 5 已删除 `all`），排除 `**/__tests__/**`、`*.test.ts` / `*.spec.ts` / `*.bench.ts` / `*.types.ts` / `src/test-utils/**` 与 Worker 基础设施（`useWorkerPool` / `useRuleWorker` / `ruleWorkerParallel` / `workerPoolFinalize`） | `vitest run --coverage`；2026-12-26 实测：全局语句 94.38 / 分支 88.06 / 函数 95.57 / 行 96.4；browser 94.77/91.33/89.79/97.38、hooks 92.46/80.83/96.32/96.18、seo 100/100/100/100、utils 95.52/91.49/96.71/96.18，四层门槛全达标 |
| 组件规模 | 顶层 **17** 个 `.tsx`（含 `OutputPanel.parts.tsx` / `OutputPanel.formatSelect.tsx` / `SeoContent.tsx`）+ `OutputPanel.derived.ts` / `InputPanel.types.ts`，`ui/` 8 个 | `src/components/` 实测；v3.18.0 已清理 4 个孤儿组件 |
| 源文件 >200 行 | **0 个**（2026-11-26 按真实换行数实扫 `src/` + `scripts/`） | `scripts/checks/check-doc-facts.mjs` 权威指标；T-REFACTOR-01 已拆分全部超行文件 |
| 静态门禁 | `sync-facts.mjs --check` **12 处**版本展示位与 package.json(3.23.34) 全一致；`check-locales.mjs` 16 语 / 215 递归键一致且与独立基线清单吻合；`check-openapi.mjs` 7 路径 / 7 操作通过；`check-root-clean.mjs` 根目录洁净；`check:container-ids` 39 个 tsx 文件的容器与交互元素均带语义化 kebab-case id 且无空/重复 id；`check:prototype-ids` 原型 194 个 id 无重复且 15 处引用有效；`check:category-index` 分类索引覆盖 495 个黑名单域名；`check:task-drift` 无第二份任务清单、无未登记 TODO/任务型表述；`check:doc-facts` 83 套件 / 513 用例一致；`tsc --noEmit` / `npm run lint` / `NODE_OPTIONS= npm run build`（7/7 静态页）/ `check:api-contract`（7 端点 200）全通过 | 2026-12-26 全部门禁实跑通过 |
| 无障碍门禁 | `npm run check:a11y` 已接入 CI build job：`e2e/a11y.spec.ts` 用 axe-core 扫描首页 / 关于页 / 设置弹窗 / 路由器脚本弹窗，阻断 critical 违规 | 2026-12-25 本机用系统 Chrome channel 复验 4/4 通过（`.tmp/playwright.chrome.config.ts` 临时配置，用完即删） |
| 拦截域名 | **877** 条（黑名单 645 + 白名单 232），2026-12-19 从 `316bebb` 恢复后实算 | `node scripts/generators/count-domains.mjs` 实跑；历史 127188 条（`af976b8` 聚合态）已失效，回退原因与恢复决策见 T-DATA-01；`origin/auto/aggregate-upstream` 上 7fac633 的 129348 条未合入主线，不采用 |

> **教训**：本文件中的数据型数字（键数 / 用例数 / 覆盖率 / 行数）历史上多次与实现脱节。修改前务必用脚本实算，禁止凭记忆书写。
> 2026-10-19 复核再次印证：键数、用例数、覆盖率三项均曾长期偏离真实值，且偏差方向不一致，说明凭旧记录继承数字必然失真。

---

## 二、待办任务（未完成，按优先级排序）

> **任务合计：0 项**（T-STRUCT-01 已于 2026-12-24 全门禁实跑通过并归档至 [tasks-done.md](./tasks-done.md) §二十；此前 T-CI-01 / T-SEC-01 / T-DOC-03 / T-COMPAT-01 / T-PERF-01 / T-AUD-M02 / T-DOC-04 / T-REFACTOR-01 / T-AUD-M15 / T-FEAT-01 / T-A11Y-01 亦均已归档）。
> 若后续新增任务，每条仍须含「目标 / 责任人 / 计划完成时间（绝对日期）/ 影响范围 / 验收标准」。
> **唯一来源纪律**：任何位置的任务型表述（审计报告「修：」、优化方案 O-xx、FAQ「待评估/待验证」、源码 TODO 等）必须在本文件登记；原位置只保留证据与方案，不维护第二份状态（见 SPEC §5.3）。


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

> 单一来源与派生关系：`package.json#version` 为唯一权威源；`next.config.js` 在构建期派生 `env.version`、`src/app/layout.tsx` 的 metadata / JSON-LD 不含版本号，二者均无需手改。仅被改动的源码文件同步头注释版本（禁止全仓批量刷写）。

- [ ] 递增版本号（SemVer）：`package.json` version（权威源）→ `package-lock.json` 根版本 → `src/config/version.ts` 的 `APP_VERSION` 与头注释
- [ ] 执行 `node scripts/sync-facts.mjs` 同步 12 处文档版本展示位（`README.md` 徽章/当前版本、`README.en.md` 徽章、`DEPLOYMENT.md`、SPEC、config.yaml、tasks.md、CHECKLIST），再执行 `node scripts/generators/gen-format-files.mjs` 重建 11 个格式产物头与分类索引（`public/` 禁止手改）
- [ ] 同步未纳入 `sync-facts` 的版本位：`docs/openapi.yaml` 的 `info.version`、本轮改动文件的头注释版本与 `CHANGELOG.md` 新增 `## [x.y.z]` 小节（分类 feat/fix/docs/...）
- [ ] 核对页脚版本号/build 编号展示（`Footer.tsx` 输出 `V{APP_VERSION}· build {NEXT_PUBLIC_BUILD_ID}`，2 位年，规范见 SPEC §8.1；页眉不得出现版本号）
- [ ] 本机复验：`npm run verify:local`（vmForks 覆盖测试 + `.tmp/vitest.json` 预生成 + `check:doc-facts` + lint + tsc），以及 `NODE_OPTIONS= npm run build` / `npm run check:api-contract` / `npm run check:a11y`
- [ ] 静态门禁：`node scripts/sync-facts.mjs --check` / `check-openapi` / `check-locales` / `check-security-headers` / `check-category-index` / `check-container-ids` / `check-task-drift` / `check-root-clean`（均在 `scripts/checks/`，逐项见 [CHECKLIST §门禁命令](./CHECKLIST.md#门禁命令提交前必跑)）
- [ ] 推送后由 `release.yml` 自动发布 GitHub Release：CI→Deploy 全绿后按 `package.json` 版本打 `vX.Y.Z` tag 并发布（tag 已存在则跳过，无需手动打 tag）
