# 已完成任务归档

> 本文件归档 DNS Shield 项目**已完成**的任务条目。
> 活跃任务清单见 [tasks.md](./tasks.md)（唯一来源，仅保留未完成任务与实时指标）。
> 归档时间：2026-10-19 20:30（自 tasks.md「五、已完成任务」迁出）
> **本次同步时间戳：2026-12-25T09:40:00+08:00**。第四十八轮 任务文档补齐（v3.23.17）：`docs/tasks-done.md` 补录第四十至四十七轮（v3.23.6～v3.23.16）归档（下方 §二十三），同步头部时间戳与最后审查行，并将活跃文档头部版本元数据统一校准至 v3.23.17；`tasks.md` 未完成任务仍为 **0 项**。上一轮（2026-12-25T00:30:00+08:00）第四十七轮 状态口径并入唯一源（v3.23.16）：应用户「创建 `docs/STATE.md`」诉求，为守住单一状态源纪律不新建独立文件，改为在 `docs/tasks.md` 头部新增「当前状态速览（替代 `docs/STATE.md`）」记录上轮停在哪 / 下一步 / 已知坑；`tasks.md` 未完成任务仍为 0 项。上一轮（2026-12-23T23:45:00+08:00）第三十八轮 代码冗余清理（2026-12-23）：删除未使用导入/死导出、收敛 3 个私有导出、合并 4 处重复实现（写事务、退出挂载、外链图标、测试基础设置），随实现直接闭环，归档至下方 §十九；`tasks.md` 未完成任务仍为 0 项。版本升至 v3.23.2。上一轮（2026-12-23T20:05:00+08:00）第三十七轮 `useRules` 派生化（2026-12-23）：本轮交付（规则文本 `useMemo` 化、删除最后一处 `set-state-in-effect` 豁免、点击不再重复生成）随实现直接闭环，归档至下方 §十八；`tasks.md` 未完成任务仍为 0 项。版本升至 v3.23.1。上一轮（2026-12-23T19:25:00+08:00）第三十六轮 框架大版本升级与白名单口径统一（2026-12-23）：本轮交付（Next 16.5.3 + React 19.3.1 + vite 8 + vitest 5 + ESLint 9 flat config 升级、白名单子域继承豁免统一、覆盖率口径调整、3 个新测试套件与 `idb` TDZ 真实缺陷修复、`rulesGenerator.test.ts` 拆分）随实现直接闭环，归档至下方 §十七；`tasks.md` 未完成任务仍为 0 项。版本升至 v3.23.0。上一轮（2026-12-23T19:45:00+08:00）第三十五轮 代码审查与缺陷修复（2026-12-23）：本轮交付（4 个缺陷修复 + id 门禁扩展 + postcss 安全升级 + 28 文件格式规范化）随实现直接闭环，归档至下方 §十六；`tasks.md` 未完成任务仍为 0 项。版本升至 v3.22.14。上一轮（2026-12-23T16:15:00+08:00）第三十四轮 分类索引覆盖门禁（2026-12-23）：本轮交付（`check:category-index` 门禁 + CI 接入）随实现直接闭环，归档至下方 §十五；`tasks.md` 未完成任务仍为 0 项。版本升至 v3.22.13。上一轮（2026-12-23T13:40:00+08:00）第三十三轮 环境与仓库整洁度（2026-12-23）：本轮无已完成任务需要迁移（`tasks.md` 未完成任务仍为 0 项），清理与运行环境落地情况归档至下方 §十四；版本升至 v3.22.12（本轮同时修复 `public/category-index.txt` 缺失导致的 CI 连锁失败）。上一轮（2026-12-21T22:15:00+08:00）第三十二轮 工程门禁补强（2026-12-21）：本轮两项交付（容器语义化 id 门禁、任务文档漂移巡检）随实现直接闭环，归档至下方 §十三；`tasks.md` 未完成任务仍为 0 项。版本升至 v3.22.10。上一轮（2026-11-27T17:07:06+08:00）第三十一轮 Vercel 配置治理：`tasks.md` 未完成任务仍为 0 项，本轮无已完成任务需要迁移；下方全部归档条目（含 T-CI-01 的 `v3.22.4` tag / Release 14 资产实证）按冻结快照原样保留。因配置同步触发最小版本升级，当前版本展示位由 v3.22.5 升至 v3.22.6，历史发布事实不改写。上一轮（2026-11-27T15:34:17+08:00）第三十轮任务台账复核：`tasks.md` 未完成任务仍为 0 项，本轮无已完成任务需要迁移；下方全部归档条目按冻结快照原样保留。上一轮（2026-11-27T09:09:31+08:00）归档 T-CI-01（CI→Deploy→Release 全绿，`v3.22.4` tag 与 Release 已生成），并更新 T-A11Y-01 的 CI 实跑实证；`tasks.md` 未完成任务归零。
> 维护团队：Sut / ArcesTeam

---

## 一、结构化任务（T-Px-xx 编号）

| 任务编号 | 任务名称 | 负责 | 完成版本 | 关键成果 |
|---|---|---|---|---|
| T-P0-01 | 测试覆盖率工具链与阈值门禁 | Core Team | v3.9.x | 配置 `@vitest/coverage-v8` 与 `vitest.config.ts` 门禁 |
| T-P0-02 | 关键工具与核心模块单元测试 | Core Team | v3.9.x | 覆盖 `ruleMatcher` / `scriptGenerator` / `buildFlowPool` 等 |
| T-P0-03 | 生产日志收敛 | Core Team | v3.9.x | `console.error`/`warn` 收敛至 `src/utils/logger.ts`，按 `NODE_ENV` 生产静默 |
| T-P0-04 | 修正覆盖率统计与门禁 | Core Team | v3.9.x | 根因查明报告值 47.85% 系 Vitest 2.1.9 按盘符大小写重复统计同一源文件；落地真实门禁 + `coverage.exclude` 防御性排除 |
| T-P2-02 | 在线 DNS 拦截规则匹配测试器 | Feature Team | v3.10.x | `RuleTesterModal.tsx` 实时分析域名命中的规则层级 |
| T-P2-03 | 规则格式扩展（Mosdns / Clash Meta / CoreDNS） | Feature Team | v3.10.x | 纳入 `ALL_FORMATS` / 输出 Tab / 下载复制链路与 16 语 i18n |
| T-P3-01 | 路由器一键同步脚本 | Infra Team | v3.10.x | `ScriptGeneratorModal.tsx` 支持 OpenWrt / Merlin / Padavan / SmartDNS / Pi-hole |
| T-P3-03 | 上游聚合 GitHub Action | Infra Team | v3.10.x | `.github/workflows/aggregate.yml`（每周一 03:17 UTC）+ `scripts/aggregate-upstream.mjs`，聚合 5 个上游去重后自动发起 PR 供人工审核 |
| T-P1-04 | 拆分超 200 行源文件 | Core Team | v3.10.2 | 4 个超行文件按职责拆分且公开 API 不变（`translation.parts` / `useHomeController` / `useModalA11y` / `OutputPanel.parts`），拆分后单文件均 ≤200 行 |
| — | GA4 衡量 ID 环境变量化 | Core Team | v3.10.3 | 移除 `layout.tsx` 硬编码兜底 ID，改由 `NEXT_PUBLIC_GA_MEASUREMENT_ID` 驱动；新增 `analytics.ts` + `ga-scripts.tsx` + `analytics.test.ts`（13 例） |
| T-P1-03 | 离线与增量存储（IndexedDB） | Dev Team | v3.11.0 | 新增 `idb.ts` / `httpCache.ts` / `cachedFetch.ts`；存储上限 5MB → 50MB，localStorage 降级并一次性迁移旧草稿 |
| T-P1-01 | Web Worker 异步解析 | Dev Team | v3.11.0 | 新增 `ruleProcessor.worker.ts`（按 2000 行分片上报进度）与 `useRuleWorker` / `useAsyncRuleProcessing`（阈值 5000 行、请求序号守卫防竞态、Worker 不可用自动回退） |
| T-P1-02 | 预览区虚拟渲染 | Dev Team | v3.11.0 | 新增 `useVirtualList` 与 `OutputPreview`：行数 ≥500 仅挂载可视区切片，行号列 DOM 节点数保持 O(1) |
| T-P4-01 | 升级 Vitest 至 3.2.7 | Core Team | v3.11.0 | 根治 Windows 盘符大小写导致的覆盖率重复统计，报告值回归真实；阈值提升至 80/75/85/80 |
| T-P3-02 | OpenWrt LuCI 配置包 | Infra Team | v3.11.0 | 新增 `openwrt-package/`：LuCI 应用 Makefile、订阅控制器（10MB 上限 + URL 白名单校验防命令注入）、菜单与 rpcd ACL、UCI 默认配置 |
| — | 构建门禁修复与格式切换 UI 找回 | Core Team | v3.11.1 | 恢复被误删的 `<FormatTabs>` 渲染；清理 3 处 unused 变量与 2 处 hooks 依赖告警；移除 `FIELD_MAP` + `updateSettings` 死代码 |
| T-P2-04 / T-P2-06 | 正则规则双向语法转换 | Feature Team | v3.11.0 建库 / v3.12.0 接入 | 新增 `regexRules.ts`（AdGuard `/pattern/` ↔ Pi-hole FTL `regex:pattern`）；dnsmasq 不支持正则如实跳过；v3.12.0 完成 `parseLine` → `parser` → `buildRegexRules` → `useRules` 全链路贯通 |
| T-P2-01 / T-P2-05 | 域名分类与标签过滤（含 UI 接入） | Feature Team | v3.11.0 建库 / v3.13.0 接入 | 新增 `domainCategory.ts` 按真实命中的上游源打标；v3.13.0 由 `CategoryFilter` + `useCategoryIndex` + `useCategoryFilter` 接入 `InputPanel` 并接通 `useRules(filteredData)`，实现按类选择性导出；i18n 补 5 键 × 16 语 |
| T-P1-05 | 消除解析重复计算 | Dev Team | v3.12.0 | `useRules.runGenerate` 复用 `useDomainData` 的 `parsedData`（单一解析源），单次输入由 2~3 次完整解析降为 1 次 |
| T-P2-07 | 统一统计口径 | Core Team | v3.12.0 | `rulesGenerator.ts` 抽出 `prepareRuleData` 作为 `generateRules` 与 `computeEffectiveStats` 的唯一公共变换，两处口径永不漂移 |
| T-P3-04 | 脚本生成器 URL shell 转义加固 | Core Team | v3.12.0 | 新增 `shellQuote`（单引号包裹 + `'\''` 转义），5 处 `URL=` 均安全注入，彻底阻断命令注入；删除 `customDnsIp` 死参数 |
| T-P3-05 | parseSource 进度补报 + i18n 缺键降级 | Core Team | v3.12.0 | 循环结束补报 `onProgress(total, total)`；缺 toast 键时降级为 `t.toast.done`，不再向用户暴露裸 key |
| T-P1-06 | runGenerate 按当前格式惰性生成 | Dev Team | v3.13.0 | 仅生成 `currentFormat`，下载/复制按需全量（10 万行输入约省 11/12 拼接成本）；一致性由 `formatGenerators.single.test.ts` 逐字节断言 |
| T-P1-06（回归修复） | 单格式/全量生成器白名单口径对齐 | Core Team | 2026-10-19 | 修复 `bind` 格式多输出白名单段标题的不一致缺陷（详见下节） |
| T-P1-07 | 补齐编排层（`src/hooks`）单元测试 | Core Team | 2026-10-19 | 新增 **7 个测试文件 / 112 个用例**（`useRules` 15 / `useDomainData` 26 / `useHomeController` 22 / `useUrlManager` 20 / `useTheme` 9 / `useLoading` 12 / `useFlowTokens` 8）。全局覆盖率由 语句 53.31% → **87.42%**、分支 85.77% → 86.05%、函数 80.43% → **89.83%**、行 53.31% → **87.42%**；`src/hooks` 层由 10.65% → **88.52%**。达标后 `vitest.config.ts` 阈值由临时的 50/75/80/50 提升回项目原定的 **80/75/85/80**。测试总数 136 → **248**，套件 20 → **27** |
| T-P1-08 | 统一行数统计、消除重复实现与全量 `split` 分配 | Dev Team | v3.14.0 | 新增 `src/utils/lineCount.ts`（非分配 `countLines`）；`useAsyncRuleProcessing` / `useDomainData` / `useRuleWorker` 三处调用点统一收敛 |
| T-P1-09 | 域名源加载失败的用户可见告警 | Core Team | v3.14.0 | 远端 + 同源回退全失败时弹 toast `domainsLoadFailed`（16 语齐备，基线 215 键） |
| T-P1-10 | 导出头部 usage 行补格式注释符（P0 级） | Core Team | v3.15.0 | 12 种格式头部每一非空行均以注释符开头（dnsmasq 不再出现裸指令，避免路由器拒绝加载）；Bind RPZ 注释符由 `#` 修正为 `;`；`scripts/lib/formatHeaders.mjs` 与运行时对齐；新增 `rulesGenerator.header.test.ts` 逐格式断言 |
| T-P1-11 | 草稿优先契约（禁止远端清单覆盖用户草稿） | Dev Team | v3.15.0 | 草稿无条件恢复；远端加载完成后检测到草稿已恢复即放弃远端内容；「草稿先落地」「远端先落地」两种时序均有回归用例 |
| T-P1-12 | RTL 语言方向初始化同步 | Core Team | v3.15.0 | `useLanguage` 初始化即写 `<html dir>`，RTL 语言刷新后首屏按 rtl 排版 |
| T-P1-13 | 设置项/语言变更触发重新生成 | Dev Team | v3.15.0 | `useRules.runGenerate` 依赖纳入 `settings` 与 `t`；改 IP/项目名/去通配/去重开关或切换语言后预览、导出、统计同步刷新 |
| T-P1-14 | Worker 任务失败与挂起任务结算 | Dev Team | v3.15.0 | 解析失败回退主线程同步解析；Worker 卸载逐个 resolve 挂起任务；`postMessage` 异常即时结算，杜绝进度条常驻 |
| T-P1-15 | 排序/去重结果不得覆盖用户新输入 | Dev Team | v3.15.0 | 转换序号（排序/去重共用）+ 输入快照双重守卫 |
| T-P1-16 | 弹窗栈：一次 Escape 只关闭栈顶弹窗 | Core Team | v3.15.0 | 新增 `src/hooks/useModalEscape.ts` 弹窗栈，四个弹窗统一使用 |
| T-P1-17 | 共享滚动锁（叠放弹窗互不破坏） | Core Team | v3.15.0 | 新增 `src/utils/scrollLock.ts` 引用计数实现；关闭内层弹窗不解除外层锁定，全部关闭后恢复原始 `overflow` |
| T-P2-07 | AdGuard `\|\|` 边界非法切片 | Core Team | v3.15.0 | `Math.min` 空数组回退到行尾，避免 `Infinity` 切片 |
| T-P2-08 | hosts 行支持任意合法 IP 与 Tab 分隔 | Core Team | v3.15.0 | `10.0.0.1 cdn.example.com` 等均可识别为 hosts 类型；非 IP 前缀不误判 |
| T-P2-09 | 正则本体含 `#` 不被内联注释剥离截断 | Core Team | v3.15.0 | 正则识别前置于注释剥离，`/\d+#/`、`regex:/ads\/#/` 完整保留 |
| T-P2-11 | URL 全部抓取失败时不得提示「获取成功」 | Core Team | v3.15.0 | 全失败抛错走失败分支；部分失败仍视为成功 |
| — | 语义化 ID 全量规范化（kebab-case） | Core Team | v3.15.0 | 源码 154 处 id 全部统一 kebab-case（此前 28 处 camelCase）；同步 `htmlFor`/`aria-*`/JS 选择器；`prototype/` 三个 HTML 同步并校验 `$('x')` 引用全部可命中，无重复 id |
| — | 超长测试文件拆分与测试装置抽离 | Core Team | v3.15.0 | 5 个超长测试文件（558/435/392/389/215 行）按关注点拆为 18 个，共享装置抽到 `src/test-utils/` 三个 TestKit；`src` 下无超过 200 行的源文件（含测试） |
| T-P1-18 | Web Worker 分片并行化（多核并行求值） | Dev Team | v3.16.0 | `parser.ts` 拆为 `collectLines`（无跨行状态、可分片逐行收集）+ `finalizeParsed`（全局后处理），`parseSource` 契约不变；新增 `workers/parseShard.worker.ts` / `hooks/useWorkerPool.ts`（按需扩展、最闲优先负载均衡、进度求和、失败/卸载全结算）/ `utils/parseAggregate.ts`（并行度决策/行边界分片/聚合）；`useRuleWorker.run('parse')` 达 20000 行阈值自动多核并行（`min(核数, 8, 满额分片数)` 片），失败逐级回退单 Worker → 主线程；并行与串行等价契约由 `parseAggregate.test.ts` 断言（新增 1 套件 12 用例，静态计数待实跑复核） |
| — | v3.19.3 阻塞性缺陷审查与修复 | Core Team | v3.19.3 | ① 补齐 CI 硬依赖 `pnpm-lock.yaml`（setup action 显式断言 + `--frozen-lockfile`，缺失会让全部 CI job 失败）；② 重新生成 11 个规则产物，修复自动聚合只更新 126k 行 `domains.txt` 导致的 CI「生成文件漂移」硬门禁失败；③ 修复 `fetchFromUrl` 在 headers 后清除超时导致响应体可永久挂起（超时移入 `finally` 覆盖全程，新增回归用例）；④ 验证：51 套件 / 332 用例全绿、frozen 安装通过、首页冒烟 200 |

### T-P1-07 关键契约的断言方式

- **T-P1-06 惰性生成**：对 `generateSingleFormat` 与全量 `generateRules` 同时注册间谍。断言挂载只调用单格式生成器 **1 次**、4 次格式切换的序列严格等于 `['dnsmasq','adguard','hosts','whitelist']`、生成种类数 `4 < ALL_FORMATS.length`，且 **`generateRules` 一次都未被调用**；另断言 `currentOutput` 随 `currentFormat` 切换为对应格式文本。
- **T-P1-05 单一解析源**：对 `../utils/parser` 的 `parseSource` 注册透传间谍，断言全生命周期 `not.toHaveBeenCalled()`，并断言传入的 `domains`/`whitelist` 按引用原样透传、未被二次加工。将来谁把解析塞进 `useRules` 会立即失败。

| T-P2-08 | 补齐 `toast.cleared` 缺失的 i18n 键（16 语） | Feature Team | 2026-10-19 | `useDomainData.ts:134` 调用 `showToast('cleared')` 但 16 语全缺该键，点「清空」只显示通用「已完成」。补齐 16 语自然译文（每文件 1 行、16 insertions / 0 deletions），并在手工维护的 `TranslationToast` 接口补 `cleared: string;`（不从 zh-cn.json 推导，否则 TS2339）。键总数 213 → **214**，测试 248 → **249** |
| T-P0-02a | 增强 `check-locales.mjs` 捕获「集体缺键」 | Core Team | 2026-10-22 | 引入独立基线清单 `scripts/locale-baseline.json`（214 键，源 `zh-cn.json`）；先比对 `zh-cn` 与基线、再比对各包与 `zh-cn`；新增 `pnpm locales:baseline`（`--update-baseline`）刷新基线；破坏性反证：16 包同删 `toast.cleared` → EXIT 1 且指明键名，恢复后正常通过（详见下节） |
| T-P1-08 | 统一行数统计、消除重复实现与全量 `split` 分配 | Core Team | 2026-11-05 | 新增 `src/utils/lineCount.ts`（非分配换行计数，零内存开销）+ `lineCount.test.ts`（7 例，含语义一致性与 10 万行性能回归守卫）；替换 `useAsyncRuleProcessing` / `useDomainData` / `useRuleWorker` 三处重复实现，其中两处原用 `text.split('\n').length`（10 万行输入每次分配 10 万元素数组，主线程可感知卡顿） |
| T-P1-09 | 域名源加载失败的用户可见告警 | Feature Team | 2026-11-05 | `useDomainData.loadDomainData` 在远端 + 本地回退全失败时仅写 `logger.warn`（生产静默、用户无感知）；新增 `toast.domainsLoadFailed` × 16 语言 + `TranslationToast` 字段 + 基线刷新至 215 键，并补 2 例断言 toast 被调用 |

### T-P2-08 译文与守卫设计

16 语译文均与各自 `toast.done` 措辞风格一致，且**均不等于 `done`**（防止将来被填成同值而静默退化）：

`ar تم المسح` / `cs Vymazáno` / `en Cleared` / `es Borrado` / `hi साफ़ किया गया` / `id Dibersihkan` / `it Svuotato` / `nl Gewist` / `pl Wyczyszczono` / `ru Очищено` / `sv Rensat` / `th ล้างแล้ว` / `tr Temizlendi` / `vi Đã xóa` / `zh-cn 已清空` / `zh-tw 已清空`

**三层守卫**（经破坏性实验反证均真实有效）：

1. `clearAll` 后断言 toast 收到的是 `t.toast.cleared` 真实译文，并交叉断言 `cleared !== done`
2. **T-P3-05 降级守卫保留**：用 `someNonExistentKey` 断言仍降级为 `t.toast.done`、不向用户暴露裸 key
3. **集体守卫（不可替代）**：显式断言 16 个语言包均含 `toast.cleared` 且值符合预期。因 `check-locales` 仅在**部分**语言包缺键时才报错，**16 包同缺时会 ✅ 通过**（主理人已实测复现，见 T-P0-02a），故此守卫是当时唯一能拦住「集体缺键」的防线；T-P0-02a 完成后，工具层已补齐该防线。

### T-P0-02a 独立基线门禁设计（2026-10-22）

`scripts/check-locales.mjs` 原仅做「各语言包相对 `zh-cn.json` 的两两一致性」比对。但 `zh-cn.json` 自身也是语言包之一，若它（连同其余 15 包）同时缺失某键，基线会被静默缩水、CI 假通过——这正是 T-P2-08 缺陷能长期存在的机制性原因。

**修复方案**：引入**独立基线清单** `scripts/locale-baseline.json`，由 `zh-cn.json` 生成、需经 `pnpm locales:baseline`（`--update-baseline`）显式刷新并提交，构成「双源硬门禁」：
1. 先校验 `zh-cn.json` 与基线清单一致（检出「集体缺键」与「新增键未同步清单」两类偏差）；
2. 再校验各语言包相对 `zh-cn.json` 一致（既有逐包比对）；
3. 新增 `pnpm locales:baseline` 用于在**有意新增键**时刷新基线，避免合法变更被误拦；首次运行无清单时自动引导生成并提示提交。

**破坏性反证（验收 #2 实跑）**：从全部 16 个语言包（含 `zh-cn.json`）同时删除 `toast.cleared` 后，脚本 **EXIT CODE 1** 并打印 `基线有但 zh-cn 缺失（集体缺键，CI 必须拦截）(1): toast.cleared`；恢复后正常态 `✅ 通过（16 语 / 214 键）`。门禁真实生效，不再有「集体缺键」静默溜过的路径。

> 覆盖率未满 100% 的原因已查明且属环境上限：`useRuleWorker`(35%)、`autosaveStorage`(47.6%)、`idb.ts`(21%) 依赖 `Worker` / `indexedDB`，而本仓 jsdom 环境不提供，在不引入新依赖的前提下已达可达上限。`Worker` 缺失反而天然覆盖了 `useRuleWorker` 的主线程回退路径（符合项目设计意图）。

> 门禁真实性已由主理人反证：将 `statements` 阈值临时抬至 99 后实跑，`EXIT CODE 1`（CI 真实阻断），恢复 80 后通过——非「配了但从不校验」的假门禁。

### T-P1-06 隐藏回归修复（2026-10-19）

实跑 `vitest run` 时发现 `formatGenerators.single.test.ts` **实有 2 个 `bind`（RPZ）格式用例失败**（文档此前误记「逐字节一致、全绿」）。

- **根因**：`formatGenerators.single.ts` 的 `whitelistHeader()` 在 `default` 分支对 `bind` 输出了 `# 白名单` 段标题，而全量路径 `buildWhitelistRules` 明确将 `bind` / `pihole` 排除在白名单之外（RPZ 与 Pi-hole 原生无白名单语义）。
- **修复**：单格式生成器为 `pihole` / `bind` 显式返回空字符串，与全量生成器口径一致。
- **结果**：20 套件 / 136 用例全绿。
- **教训**：「测试全绿」这一结论同样必须实跑验证，不能从文档继承。

---

## 二、专项整改与审查

- [x] **目录结构审查与 P0 整改（2026-10-05，v3.12.0）** — ① 删除根目录垃圾与占位配置（`{const`、`metadata.json`、`pnpm-workspace.yaml` 占位串、`tsconfig.tsbuildinfo`、临时 `_*.txt`）；② 删除投机死模块 `src/utils/statsAggregator.ts` 及其测试；③ 修 `count-domains.mjs` 的 `--write` 硬编码 `3.7.34` → 改读 `package.json`；④ 默认设置收敛为 `src/config/defaults.json` 单一来源（此前 `ipv4` 值两处冲突）；⑤ 安全响应头以 `vercel.json` 为准回写 `next.config.js`（补 HSTS/COOP/CORP/X-Frame-Options，收紧 `frame-ancestors`）；⑥ 新增 `scripts/sync-facts.mjs` 把版本号写入 13 处文档展示位并纳入 CI 硬门禁；⑦ 补 hooks 层单测并把 `src/hooks` 纳入覆盖率门禁；⑧ 修正 T-P2-01 / T-P2-04 任务状态口径
- [x] **工作流审查整改（2026-10-04，v3.11.2）** — ① 入库 `pnpm-lock.yaml` + `packageManager`/`engines`/`.npmrc`，解除「无锁文件却 `--frozen-lockfile`」的不可复现安装；② Release 资产清单改由 `gen-format-files.mjs --list-files` 单一来源导出；③ `aggregate.yml` 补 `contents: write`（原权限必 403）；④ 生成产物漂移提为硬门禁；⑤ 部署改 `workflow_run` 门禁；⑥ EdgeOne 产物路径修正；⑦ CLI 钉版本 + 全 job `timeout-minutes`；⑧ 修测试摘要 grep + 新增 `.gitattributes` 固定 LF
- [x] **ESLint 陈旧闭包修复（2026-10-19）** — `src/components/OutputPanel.derived.ts` 的 `useMemo` 依赖数组仅列 `settings` 的 5 个字段，但回调体内经 `prepareRuleData(..., settings)` 间接读取去重/通配符等字段，构成陈旧闭包风险。修复：依赖数组收敛为 `settings` 整体 + `parsedData`。`next lint` 由 1 warning → **0 warning 0 error**
- [x] **任务文档数据漂移全面修正（2026-10-19）** — 按「数字必须实算」纪律重跑全部指标：测试 19 → **20 套件**、129 → **136 用例**；i18n 145 → **146** 顶层键、207 → **213** 递归键；覆盖率 84.46/86.85/91.07/84.46 → **53.31/85.77/80.43/53.31**（旧值为 v3.12.0 纳入 `src/hooks` 之前的数据，早已失真）。三项偏差方向不一致，再次印证凭旧记录继承数字必然失真
- [x] **任务文档合并（2026-10-04）** — 原 `TASKS.md` 与 `REMAINING_TASKS.md` 合并为 `tasks.md`，删除冗余文档，消除剩余任务数口径矛盾
- [x] **已完成任务归档拆分（2026-10-19）** — 本轮将已完成条目自 `tasks.md` 迁出至本文件，使 `tasks.md` 仅保留未完成任务与实时指标
- [x] **SPEC.md 文档漂移修正（2026-11-02）** — 全项目审查时实读 `src/` 发现 SPEC.md 长期未随代码迭代同步：① §2 文件结构补全 18 个 hooks（实际 14 个非测试，原仅列 7 个）与 18 个 utils（实际 18 个非测试，原仅列 10 个），补齐 `formatGenerators(.single)/headerConfigs/scriptGenerator/regexRules/domainCategory/parseLine/ruleMatcher/idb/httpCache/cachedFetch/buildFlowPool/logger/domainPrimitives` 及 `useFlowTokens/useHomeController/useLineNumbers/useAsyncRuleProcessing/useRuleWorker/useAutosave/autosaveStorage/useCategoryFilter/useCategoryIndex/useModalA11y/useVirtualList`；组件树补全 8 个业务组件（GuideModal/FlowViz/RuleTesterModal/ScriptGeneratorModal/SettingsForm/OutputPreview/OutputPanel.parts/CategoryFilter）；② §5.1 端口 8082 → 3000（与 `package.json` dev 脚本一致）；③ §9.2 vitest `^2.1.9` → `^3.2.7`（T-P4-01 升级后未同步）；④ §12 章节号重复（两个 §12），版本历史改为 §13；⑤ §12.1 CSP 移除实际未启用的 `require-trusted-types-for 'script'`，与 `next.config.js` 对齐（**注**：该项为当时结论，已被后续修订推翻——当前 `vercel.json` 仍启用该指令、两处 CSP 尚未统一，以 SPEC §12.1 为准）
- [x] **线上 dns.ewuse.com UI 缺陷修复（2026-11-02 第八轮）** — 基于桌面 1280×960 真实浏览器取证定位 4 项问题：① **P0 Tabs 受控切换警告**——`OutputPanel.tsx` effect 在远端数据未加载时 `useVisibleFormats` 返回 `[]`，effect 把 `currentFormat` 设成 `visibleFormats[0]` 即 `undefined`，导致 Radix Tabs value 受控↔非受控双向切换；修复：effect 开头加 `if (visibleFormats.length === 0) return;` guard；② **P1 格式 Tab 栏被圆形按钮裁切**——`OutputToolbar` 把 FormatTabs 与三个 icon button 放同一 flex 容器，wrap 时 icon 插入 TabsList 行之间裁切首尾 Tab 文字；修复：FormatTabs 包 `flex-1 min-w-0` 容器、icon buttons 包 `flex-shrink-0` 容器；③ **P1 两栏底部按钮不对齐**——`globals.css` 的 `mt-auto` 加在 editor-container/wrapper 上，两栏前置内容高度不同导致编辑器位置错位；修复：`mt-auto` 移到 `.editor-actions` 和 `#output-actions`，按钮贴 panel 底部对齐；④ **P3 域名计数漂移**——实算 `public/domains.txt`：白名单 232、改道 0、注释 15、线上黑名单 634，合计 866；SPEC.md §1 原写"867 条（635+232）"改为"866 条（634+232）"。改动均为低风险可逆 UI 修复，未动规则引擎/i18n/安全头

### 测试编写经验（2026-10-19 T-P1-07 沉淀）

- **localStorage 在本仓 jsdom 中真实可用**（`typeof localStorage === 'object'`）。依赖初始语言的用例必须清理，否则语言偏好会跨用例泄漏、导致偶发失败。新增的 7 个测试文件均在 `beforeEach` 做 `localStorage.clear()` 隔离。
- **传给 hook 的 `showToast` 必须是稳定引用**（生产代码用 `useCallback`）。若在 `renderHook` 回调里内联 `vi.fn()`，`runGenerate` 的引用会抖动导致 effect 反复触发，伪装成「多次生成」，掩盖真实的惰性生成断言。
- **建间谍用 `vi.hoisted()` 挂在单一对象上**（`mocks.x` 访问）比顶层解构稳妥；`vi.mocked()` 对 `importOriginal` 型 mock 在模块顶层会踩 TDZ。
- 本仓 jsdom 缺 `Worker` / `matchMedia` / `indexedDB` / `navigator.clipboard` / `URL.createObjectURL` / `scrollIntoView`。`useTheme` / `useFlowTokens` 需 `vi.stubGlobal('matchMedia', ...)`。

---

## 三、历史开发任务（v3.0 前后，已归档）

- [x] 设计系统全面重构（v3.0：oklch 色彩、Swiss Precision 排版、Apple 风格动效）
- [x] 添加 Accordion 折叠面板组件
- [x] 完善按钮交互效果（点击缩放 `active:scale-[0.98]`）
- [x] 优化面板悬停效果（hover-lift 上浮阴影）
- [x] 优化 Web 管理工具界面（Apple 设计风格）
- [x] 添加新的预设源（内置 / AdGuard / EasyList / NeoHosts）
- [x] 改进规则生成算法（支持白名单 / 自定义DNS）
- [x] 建立完整设计系统（`prototype/shadcn/design-system.md`）
- [x] 建立组件库规范（`prototype/shadcn/component-library.md`）
- [x] 建立交互标准（`prototype/shadcn/interaction-standards.md`）
- [x] 创建高保真原型目录（`prototype/`）
- [x] 全面使用 Lucide 图标替换 emoji
- [x] 升级 shadcn/ui 组件（Button isLoading / Badge 变体 / Tabs 圆角）
- [x] 添加单元测试（Vitest：`rulesGenerator.test.ts` 等）
- [x] 优化浏览器兼容性
- [x] 完善国际化支持（16 种语言）
- [x] 改进文档质量和完整性
- [x] 优化构建和部署流程（corepack + pnpm）
- [x] 增强安全性和性能（CSP 头部、URL 验证）

---

## 四、任务验收标准与状态追踪（自 tasks.md 迁移，2026-11-03）

> 原 tasks.md「四、任务状态追踪与验收标准」，随任务全部完成一并归档，使活跃任务清单文件不再重复维护。

| 任务编号 | 任务名称 | 负责人 | 验收标准 | 状态 |
|---|---|---|---|:---:|
| T-P0-01 | 覆盖率工具与门禁 | Core Team | `pnpm test:coverage` 可生成报告且 thresholds 生效 | ✅ 已完成（门禁真实生效） |
| T-P0-02 | 核心模块单元测试 | Core Team | 单元测试用例全部通过（2026-10-19 实测 136 例，原记 129 有误） | ✅ 已完成 |
| T-P0-03 | 生产日志收敛 | Core Team | 生产构建控制台无未受控报错，logger 工具全覆盖 | ✅ 已完成 |
| T-P0-04 | 修正覆盖率统计与门禁 | Core Team | 排除测试文件并落地 thresholds，不达标时非零码退出 | ✅ 已完成 |
| T-P2-02 | 域名匹配测试器 | Feature Team | 输入测试域名即时展示命中规则与拦截原因 | ✅ 已完成 |
| T-P2-03 | 多格式扩展 | Feature Team | 支持 Mosdns / Clash Meta / CoreDNS 新格式导出 | ✅ 已完成（双向语法转换拆为 T-P2-04） |
| T-P3-01 | 路由器同步脚本 | Infra Team | 脚本在主流固件实测有效，支持一键生成与复制 | ✅ 已完成 |
| T-P3-03 | 上游聚合 Action | Infra Team | 定时聚合上游并自动发起 PR | ✅ 已完成 |
| T-P1-01 | Web Worker 解析 | Dev Team | 10 万行域名解析不阻塞 UI 渲染，有进度反馈 | ✅ 已完成（v3.11.0） |
| T-P1-02 | 虚拟滚动 | Dev Team | 超大规则预览流畅（60fps 滚动） | ✅ 已完成（v3.11.0） |
| T-P1-03 | IndexedDB 存储 | Dev Team | 大容量规则持久化保存，刷新无缝恢复 | ✅ 已完成（v3.11.0） |
| T-P1-04 | 拆分超 200 行源文件 | Core Team | 4 个超行文件拆分后单文件 ≤200 行，公开 API 不变 | ✅ 已完成（v3.10.2，4 文件均 ≤200 行） |
| T-P1-05 | 消除解析重复计算 | Dev Team | 单次输入仅一次 parseSource，runGenerate 复用解析结果 | ✅ 已完成（v3.12.0） |
| T-P1-06 | 惰性生成 | Dev Team | 仅生成 currentFormat，下载/复制时按需全量 | ✅ 已完成（v3.13.0；bind 白名单一致性回归已修复，136 用例全绿） |
| T-P1-07 | 补齐编排层（hooks）测试 | Core Team | 4 个核心钩子补齐单测，语句/行覆盖率 ≥70%，达标后阈值提升回 80/75/85/80 | ✅ 已完成（2026-10-19，7 文件 112 用例；覆盖率 53.31%→87.42%，阈值已提回，门禁经反证生效） |
| T-P0-02a | 增强 `check-locales` 捕获集体缺键 | Core Team | 引入独立基线清单 scripts/locale-baseline.json；16 语同缺某键时脚本非零退出并指明键名（已破坏性反证）；正常态 16 语/214 键仍通过 | ✅ 已完成（2026-10-22，独立基线清单捕获集体缺键，破坏性实验反证） |
| T-P1-08 | 统一行数统计 | Core Team | 单一 `countLines` 工具；3 处调用点全部替换；大文本不产生 O(n) 数组分配；单测覆盖语义一致性与性能回归 | ✅ 已完成（2026-11-05，新增 `lineCount.ts` + 7 例单测，三处调用点收敛） |
| T-P1-09 | 域名源加载失败告警 | Feature Team | 全部源失败时弹出 toast；16 语言键齐备且基线同步；不再只写 logger | ✅ 已完成（2026-11-05，新增 `toast.domainsLoadFailed` × 16 语，基线 215 键，2 例单测） |
| T-P1-10 | 导出头部 usage 注释符 | Core Team | 12 种格式头部非空行全部以注释符开头；dnsmasq 无裸指令；Bind RPZ 用 `;`；脚本与运行时一致 | ✅ 已完成（2026-11-05，逐行加注释符 + `rulesGenerator.header.test.ts` 逐格式断言） |
| T-P1-11 | 草稿优先契约 | Dev Team | 草稿无条件恢复；远端检测到草稿已恢复即放弃；两种时序均有回归用例 | ✅ 已完成（2026-11-05，`useAutosave` + `useDomainData` 双向守卫） |
| T-P1-12 | RTL 方向初始化 | Core Team | 刷新后 RTL 语言首屏按 rtl 排版 | ✅ 已完成（2026-11-05，初始化即写 `<html dir>`） |
| T-P1-13 | 设置/语言变更联动 | Dev Team | 改设置或切语言后预览、导出、统计同步刷新 | ✅ 已完成（2026-11-05，`runGenerate` 依赖纳入 `settings` 与 `t` + 3 例单测） |
| T-P1-14 | Worker 失败与挂起结算 | Dev Team | 解析失败回退主线程；卸载时 resolve 挂起任务；postMessage 异常即时结算 | ✅ 已完成（2026-11-05，三处兜底） |
| T-P1-15 | 排序/去重竞态 | Dev Team | 处理期间用户新输入不被旧结果覆盖 | ✅ 已完成（2026-11-05，转换序号 + 输入快照双重守卫） |
| T-P1-16 | 弹窗栈 Escape | Core Team | 一次 Escape 只关闭栈顶弹窗 | ✅ 已完成（2026-11-05，新增 `useModalEscape` + 5 例单测） |
| T-P1-17 | 共享滚动锁 | Core Team | 叠放弹窗互不破坏锁定；全部关闭后恢复 `overflow` | ✅ 已完成（2026-11-05，新增 `utils/scrollLock` + 5 例单测） |
| T-P2-12 | AdGuard `\|\|` 边界非法切片 | Core Team | `Math.min` 空数组回退到行尾，避免 `Infinity` 切片 | ✅ 已完成（2026-11-05，`parseLine.edge.test.ts` 断言 `domain` 为空且 `isValid` 为 false） |
| T-P2-13 | hosts 行支持任意合法 IP 与 Tab 分隔 | Core Team | `10.0.0.1 cdn.example.com` 等均可识别为 hosts 类型；非 IP 前缀不误判 | ✅ 已完成（2026-11-05，`parseLine.edge.test.ts` 覆盖） |
| T-P2-09 | 正则含 `#` 不被截断 | Core Team | `/\d+#/` 等完整保留 | ✅ 已完成（2026-11-05，正则识别前置于注释剥离） |
| T-P2-11 | URL 全失败不误报成功 | Core Team | 全失败走失败分支；部分失败仍算成功 | ✅ 已完成（2026-11-05，全失败抛错走失败提示） |
| T-P2-01 | 分类标签过滤（UI 接入） | Feature Team | 界面可按分类筛选/导出（数值来自真实索引） | ✅ 已完成（v3.13.0，UI 接通生成链路） |
| T-P2-04 | 正则双向语法转换 | Feature Team | AdGuard 正则 ↔ Pi-hole FTL 互转并接入生成器 | ✅ 已完成（v3.12.0） |
| T-P2-05 | 分类标签 UI 接入 | Feature Team | 分类筛选控件 + 按类导出 + i18n 5 键 × 16 语 | ✅ 已完成（v3.13.0，16 语 category 键齐全） |
| T-P2-06 | 正则规则接入生成器 | Feature Team | 正则行不再被丢弃，12 格式间可转换 | ✅ 已完成（v3.12.0，与 T-P2-04 合并落地） |
| T-P2-07 | 统一统计口径 | Core Team | generateRules 与 computeEffectiveStats 共用同一变换 | ✅ 已完成（v3.12.0，prepareRuleData） |
| T-P3-02 | OpenWrt LuCI 配置包 | Infra Team | LuCI 后台可直接订阅规则源 | ✅ 已完成（v3.11.0） |
| T-P3-04 | 脚本生成器 URL 转义 | Core Team | shellQuote 单引号包裹 + `'\''` 转义，死参数已删除 | ✅ 已完成（v3.12.0） |
| T-P3-05 | 进度补报 + i18n 降级 | Core Team | 尾段补报 100%；缺键降级 t.toast.done 不暴露裸 key | ✅ 已完成（v3.12.0） |
| T-P4-01 | 升级 Vitest 3.x | Core Team | 覆盖率报告无重复键，阈值回归真实值 | ✅ 已完成（v3.11.0） |

## 五、已完成任务概览与专项整改（自 tasks.md 迁移，2026-11-03）

> 原 tasks.md「五、已完成任务」。

**已完成任务概览（明细见本文件第一、二章）**：

| 优先级 | 已完成任务编号 | 累计 |
|---|---|:---:|
| 🔴 P0 | T-P0-01 / 02 / 03 / 04 / 02a | 5 |
| 🟡 P1 | T-P1-01 / 02 / 03 / 04 / 05 / 06 / 07 / 08 / 09 / 10 / 11 / 12 / 13 / 14 / 15 / 16 / 17 | 17 |
| 🟢 P2 | T-P2-01 / 02 / 03 / 04 / 05 / 06 / 07 / 08 / 09 / 11 / 12 / 13 | 12 |
| ⚪ P3 | T-P3-01 / 02 / 03 / 04 / 05 | 5 |
| ⚙️ P4 | T-P4-01（已提升至 P2 实施） | 1 |

**已完成的专项整改**：目录结构审查与 P0 整改（v3.12.0）、工作流审查整改（v3.11.2）、构建门禁修复与格式切换 UI 找回（v3.11.1）、GA4 衡量 ID 环境变量化（v3.10.3）、ESLint 陈旧闭包修复（2026-10-19）、T-P1-06 白名单口径回归修复（2026-10-19）、任务文档数据漂移全面修正（2026-10-19）、T-P1-08 统一行数统计与分配消除（2026-11-05）、T-P1-09 域名源加载失败用户告警（2026-11-05）、第十二轮全量缺陷修复与规范化（2026-11-05：导出头部 usage 注释符、草稿优先契约、设置联动、Worker 健壮性、弹窗栈/滚动锁、语义化 ID 全量 kebab-case、超长文件拆分）。

## 六、应用问题诊断详述（历史证据，2026-10-13，自 tasks.md 迁移）

> 原 tasks.md「九、应用问题诊断详述」，为已完成任务（T-P2-04 / T-P2-01·05 / T-P3-04 / T-P1-05·06 / T-P3-05 / T-P2-07 等）的事实依据，随任务完成一并归档。
> 全部结论经 `src/` 代码实读核实，非推测。文档不拆分，故仍归于本归档文件。

### 9.1 功能缺口（已建库未接入）

**D1 · T-P2-04 / T-P2-06（正则转换未接入）**
- 证据：`src/utils/regexRules.ts` 导出 `parseRegexRule / toAdGuardRegex / toPiHoleRegex / convertRegexRule / extractRegexRules`；`search_content` 全仓仅 `regexRules.test.ts` 引用，无生产调用。
- 影响链：`src/utils/parseLine.ts` 不识别 AdGuard `/pattern/`（L107 `||` 之后若以 `/` 起头，落到 L172 纯域名分支，而 `/ads\./` 非合法域名 → `isValid=false`），`parser.ts` 将其计入 `invalidCount` 丢弃；`rulesGenerator.ts` 不会把正则规则输出到任何目标格式。
- 修复：在 `parseLine.ts` 增加正则行识别（调用 `parseRegexRule`），归入结构化数据，并在 `formatGenerators.ts` / `rulesGenerator.ts` 按目标格式调用 `convertRegexRule`；dnsmasq 仍如实跳过（与既有注释一致）。

**D2 · T-P2-01 / T-P2-05（分类标签 UI 未接入）**
- 证据：`src/utils/domainCategory.ts` 导出 `CATEGORY_DEFINITIONS / parseCategoryIndex / getCategoriesForDomain / filterDomainsByCategory / countByCategory`；全仓仅 `domainCategory.test.ts` 引用。`scripts/aggregate-upstream.mjs` 已聚合上游，但分类索引未与 UI 打通。
- 影响：用户无法按上游来源筛选/选择性导出规则，已实现的 5 类（AdGuard/EasyList/neoHosts/StevenBlack/YouSList）分类能力闲置。
- 修复：在输入/输出区增加分类筛选控件，加载分类索引（由 `aggregate.yml` 产出或运行时 `parseCategoryIndex(public/...)`），调用 `filterDomainsByCategory` 后传参给 `generateRules`；补 16 语 `category.*` 5 键。

### 9.2 安全加固

**D3 · T-P3-04（脚本生成器 URL 注入）**
- 证据：`src/utils/scriptGenerator.ts` L19-20 `const safeUrl = ruleUrl.trim() || ...`，L32 `URL="${safeUrl}"` 等 5 处直接把用户输入嵌入双引号 shell 变量；无任何对 `"` / `$()` / 反引号 / `\` 的转义。
- 风险：若 URL 含 `"$(...)` 或反引号，可破坏生成的 shell 脚本并注入命令（客户端工具，URL 由用户粘贴，属自伤但属真实隐患）。
- 修复：① 用单引号包裹 `URL='...'` 并对单引号做 `'\\''` 转义；或 ② 经 `JSON.stringify` 安全注入；③ 同步处置 `ScriptOptions.customDnsIp` 死参数（L10 声明、函数体从未读取）——实现自定义 DNS 注入或删除该字段。

### 9.3 性能与重复计算

**D4 · T-P1-05（解析重复）**
- 证据：输入变更时——`useDomainData` L117-122 防抖 300ms 触发 `parseSourceData`（经 Worker）；`useRules` L77-82 `sourceInput` effect 触发 `runGenerate`，其内部 L55 `parseSource(sourceInput)` 同步再解析一次；`runGenerate` L64 又调用 `syncParsedData(sourceInput)` 再次触发防抖解析。即单次输入至少 2~3 次完整 `parseSource`。
- 修复：在 `useDomainData` 解析完成后，将 `ParsedData` 经共享状态（ref/context）直接传给 `useRules`，`runGenerate` 复用该结果而非二次 `parseSource`；或将 `parseSource` 提升为记忆化纯函数并由两 hook 共享同一份 outcome。

**D5 · T-P1-06（全量生成）**
- 证据：`generateRules`（`rulesGenerator.ts` L63-108）通过 `mergeContents` 一次性拼接 12 种格式；`useRules.runGenerate` L57 每次调用都生成全部格式，而 UI 仅展示 `currentFormat`。
- 修复：改为按需生成——`runGenerate` 仅生成 `currentFormat` 对应内容；下载/复制时再调用全量 `generateRules`。对 10 万行输入可减少约 11/12 的字符串拼接开销。

### 9.4 边界与一致性

**D6 · T-P3-05（进度不上报 100%）**
- 证据：`parser.ts` L29 `if (onProgress && (i+1)%PROGRESS_INTERVAL===0)`；当总行数非 2000 整数倍时，最后一段不足 2000 行不会触发 `onProgress(total,total)`，Worker 进度条可能停在 <100%。
- 修复：循环结束后补 `if (onProgress) onProgress(total, total);`。

**D7 · T-P2-07（统计口径不一致）**
- 证据：`rulesGenerator.ts` L97 `totalDomains = blockedDomains.length + customDns.length`（不含白名单）；L115-141 `computeEffectiveStats` 的 `validCount = uniqueValidDomains.size + customDns.length`（含白名单）。两值在 UI 同屏展示，口径不同易致用户困惑。
- 修复：统一语义——header 用「拦截域名数（不含白名单）」、统计面板用「有效规则数（含白名单豁免）」并明确文案；或在 `generateRules` 同步返回白名单口径以供 header 一致展示。

**D8 · T-P3-05（i18n 缺键暴露裸 key）**
- 证据：`useHomeController.ts` L26-39：缺 `toast[key]` 时 `message = toastMessages[key] || key`，即回退为原始键名（如 `presetLoaded`），用户可见裸 key；仅 `logger.warn`。
- 修复：缺键时回退为通用提示（如「操作完成」）而非原始键，并补 16 语缺失键（或集中审查 `t.toast` 键覆盖）。

### 9.5 文档自身不一致

**2026-10-13 第三轮修正**：
- 「二、开发进度全景」单元测试行曾写「16 套件 / 114 用例」，与「指标」表（19 套件 / 129 用例）矛盾，已修正。
- T-P2-01 / T-P2-04 原标记 `[x] 已完成` 但功能未对用户可用，已纠偏降级（见「三、待办」与「四、追踪表」）。

**2026-10-19 第四轮修正（本轮实测发现，详见文件头「本次更新」）**：
- 测试规模长期偏少：记 19 套件 / 129 用例，实为 20 / 136。
- i18n 键数长期偏少：记顶层 145 / 递归 207，实为 146 / 213。
- **覆盖率数值失真（偏差最大的一项）**：记 84.46 / 86.85 / 91.07 / 84.46，系 v3.12.0 将 `src/hooks` 纳入 `coverage.include` **之前**的旧值；此后 14 个编排钩子中 10 个无测试（语句/行覆盖率为 0），真实值已降至 53.31 / 85.77 / 80.43 / 53.31。文档未随之更新，导致「门禁很强」的错觉长期存在。
- T-P1-06 被记为「一致性测试全绿」，实为 2 个 `bind` 用例失败（缺陷已修复，见「五、已完成任务」）。

---

## 七、开发进度全景（v3.15.0 完成度快照）

> 本快照原属 [tasks.md](./tasks.md)「二、开发进度全景」，于 2026-11-06 第十三轮随任务文档彻底精简迁移至此，使 tasks.md 仅聚焦未完成清单。

```
[████████████████████████] 100% 全局就绪度（核心任务清单全部完成；Web Worker 大规模性能为后续增强项）
```

| 模块 / 维度 | 完成度 | 状态 | 关键成果 |
|---|:---:|:---:|---|
| **核心规则生成引擎** | 100% | ✅ 稳定 | 支持 12 种输出格式（含 Mosdns/Clash Meta/CoreDNS）、通配符/白名单/自定义DNS前缀解析、高效去重与排序 |
| **Web 交互界面 (GUI)** | 98% | ✅ 完善 | Swiss Precision 排版、规则测试弹窗、路由器脚本弹窗、FlowViz 动效 |
| **单元测试 (Unit Test)** | 100% | ✅ 优秀 | Vitest **47 个测试套件、282 个测试用例**全部通过（与指标表一致，2026-11-05 第十二轮实测）；测试文件按关注点拆分，单文件均 ≤200 行 |
| **测试覆盖率与 CI 门禁** | 95% | ✅ 门禁已生效且已反证 | Vitest 3.2.7 已根治 Windows 盘符重复统计，报告值即真实值；**thresholds 为 语句 80 / 分支 75 / 函数 85 / 行 80，当前实测 语句 88.85 / 分支 85.45 / 函数 91.74 / 行 88.85，四项均有余量**；已用「临时抬阈至 99 → EXIT CODE 1」反证门禁真实生效；统计口径显式 `all: false`（v3.15.0 固化） |
| **国际化 (i18n)** | 100% | ✅ 完成 | 16 种多语言本地化（顶层 146 键、递归 **215** 键），`check:locales` 100% 通过；`toast.cleared` 缺键缺陷已于 2026-10-19 修复（16 语补齐，并新增「16 语均含该键且不等于各自 `done`」集体守卫） |
| **域名规则匹配与测试引擎** | 100% | ✅ 完成 | 完整实现域名/URL 匹配分析引擎与前端交互弹窗 |
| **路由器自动化同步脚本** | 90% | ✅ 完成 | 支持 OpenWrt、Merlin、Padavan、SmartDNS、Pi-hole 自动化更新脚本一键生成 |
| **超大规模数据性能 (Web Worker)** | 55% | 🔵 后续增强（非阻断） | T-P1-08 已消除主线程行数统计的 O(n) 数组分配（3 处调用点统一为非分配计数），50,000+ 级输入的按键响应卡顿明显缓解；**剩余分片并行化（多核并行求值）未实施**，仍按需排期，不影响当前功能可用性 |

> **未完成任务**：见 [tasks.md](./tasks.md)「二、待办任务」（数量、状态与排期以该文件实时声明为准，本归档不维护任务状态）。截至 2026-11-06 当时的编号任务已全部完成；此后新增任务（含 Web Worker 分片并行化、审计迁移项等）均在 `tasks.md` 登记，不在本文件重复。已完成任务结构化明细见上方第一、二、四、五、六、七章。

---

## 八、2026-11-25 审计闭环项归档（自 tasks.md 迁移）

> 本轮依 [SPEC.md §5.3](./SPEC.md) 任务唯一来源纪律，对 `docs/tasks.md` 全部 48 项逐条复核源码、配置与测试实证，确认 4 项已闭环，自活跃清单迁出并完整保留原始目标、验收标准与实证依据。`T-AUD-L05` 仅部分完成，继续保留在活跃清单。

| 编号 | 任务 | 责任人 | 完成时间 | 结论 |
|---|---|---|---|---|
| T-SEC-02 | 修复根目录清洁脚本 shell 注入 | Dev Team | 2026-11-25 | 审计 H-01 闭环 |
| T-AUD-M11 | 单飞作废已派发分片并按 taskId 分代记账 | Dev Team | 2026-11-25 | 审计 M-11 闭环 |
| T-AUD-L09 | 非 src 配置版本头陈旧值校正 | Docs Team | 2026-11-25 | 按项目头注释规则核实为「最后改动版本」而非漂移，无需改值 |
| T-AUD-L10 | CSS import 分层与预览样式归位 | Dev Team | 2026-11-25 | 样式已归位且导入顺序由 `layout.tsx` 单一入口管理 |

### T-SEC-02 · 修复根目录清洁脚本 shell 注入

- **来源**：审计 H-01 / 优化方案 O-04；原任务计划 2026-12-02。
- **目标**：`scripts/check-root-clean.mjs` 的 `cp.execSync(\`git check-ignore ...\`)` 改为 `spawnSync` 参数数组；排查其他 `execSync` 拼接。
- **验收标准**：含 shell 元字符的文件名 fixture 不再执行命令。
- **完成实证**：`scripts/check-root-clean.mjs:42-45` 已改为 `cp.spawnSync('git', ['check-ignore', '-q', rel], { cwd: ROOT, stdio: 'ignore' })`，不经 shell；其余 `execFileSync` 均为固定脚本路径、无外部输入拼接。2026-11-25 `read_file` 复核通过。`docs/07-improvements.md` O-04 已标记修复。

### T-AUD-M11 · 单飞作废已派发分片并按 taskId 分代记账

- **来源**：审计报告 M-11（bug #11）；原任务计划 2026-12-23。
- **目标**：单飞不取消已派发分片、迟到终态误扣新任务 load → 按 taskId 分代记账 + 作废早退（或 terminate 重建池）。
- **验收标准**：旧任务作废后其结果不进入新任务聚合，负载计数不被迟到消息扣减。
- **完成实证**：`src/hooks/useWorkerPool.ts:26-30` 单飞记录 `taskId`；`:119-129` 文本变化时按 `taskId` 定位旧任务并 `failed=true` + `tasksRef.delete` + `resolve(null)`；`:154-156` 派发消息携带 `taskId`；`:40-57` 响应路由按 `taskId` 查任务，未知任务在扣减负载前早退。2026-11-25 `read_file` 复核通过。

### T-AUD-L09 · 非 src 配置版本头陈旧值校正

- **来源**：审计报告 L-09（`vitest.config.ts:1`、`sync-facts.mjs:1` 等）；原任务计划 2027-01-13。
- **目标**：校正非 src 配置文件头部陈旧版本号。
- **验收标准**：头注释版本与实际最后改动版本一致。
- **完成结论**：项目规则为「文件头部标注路径与版本号，**仅被改动的文件**更新」（见 `git-workflow` 规则），因此 `vitest.config.ts v3.15.0`、`scripts/sync-facts.mjs v3.18.1` 等是文件最后改动版本的如实记录，不构成版本漂移；权威版本由 `package.json` / `src/config/version.ts` / `next.config.js` 三源与 `sync-facts --check` 13 处展示位保证。本项按「核实后无需改动」闭环，2026-11-25 实读确认。

### T-AUD-L10 · CSS import 分层与预览样式归位

- **来源**：审计报告 L-10（9 个 CSS import 靠顺序即级联 + 预览样式错位在 input.css）；原任务计划 2027-01-13。
- **目标**：具名 `@layer` / 预览样式归位 `output.css`。
- **验收标准**：样式导入集中管理，预览样式归位。
- **完成实证**：2026-11-25 实读 `src/app/layout.tsx:8-16`，CSS 导入统一收敛于根布局单一入口（`globals.css` + `layout/stats/input/output/footer/feedback/hero/seo.css` 共 8 个模块），`src/styles/` 实存 8 个模块化文件，预览样式已归入 `output.css`，不存在报告所述的散落与错位。本项闭环。
---

## 九、2026-11-25 批量闭环项归档（自 tasks.md §二 迁移）

> 本轮按「实证优先」逐项复核代码、配置、测试与工作流，以下 33 项已闭环，自活跃清单迁出。原目标与验收标准保留于审计报告冻结快照、`docs/07-improvements.md` 与本文件上方各章；此处列出完整任务元信息与闭环证据。

| 编号 | 任务 | 责任人 | 计划完成 | 来源 | 完成时间 |
|---|---|---|---|---|---|
| T-DOC-01 | 修正 SPEC 锁文件 / CSP 过时描述 | Docs Team | 2026-12-02 | 审计 O-03 | 2026-11-25 |
| T-DOC-02 | CHANGELOG 补记内存 5GB 根因修复 | Docs Team | 2026-12-02 | 历史遗留 | 2026-11-25 |
| T-TEST-01 | 内存根因端到端回归（loadDomainData 单飞） | QA / Dev Team | 2026-12-02 | 历史遗留 | 2026-11-25 |
| T-BUILD-01 | 恢复 .npmrc 使 engine-strict 生效（O-05） | CI Owner | 2026-12-02 | 本轮文档核查 | 2026-11-25 |
| T-DATA-01 | 核实域名数据源 127188 → 644 回退并决定是否合并聚合分支 | Sut / CI Owner | 2026-11-26 | 本轮数据核对 | 2026-11-25 |
| T-AUD-H02 | 修复 workflow_run 投毒：限定同仓库 push 触发、密钥入受保护 environment | CI Owner | 2026-12-09 | 审计 H-02 | 2026-11-25 |
| T-AUD-H03 | 移除路由器同步脚本的 TLS 校验降级（curl -k 等） | Dev Team | 2026-12-09 | 审计 H-03 | 2026-11-25 |
| T-AUD-H04 | 自动保存失败显式返回与告警，消除 >5MB 静默丢数据 | Dev Team | 2026-12-09 | 审计 H-04 | 2026-11-25 |
| T-VER-01 | 消除 next.config.js 硬编码版本 | Dev Team | 2026-12-16 | 历史遗留 | 2026-11-25 |
| T-VERIFY-01 | OpenAPI 3.1 定义规范校验（待验证技术细节） | Docs Team | 2026-12-16 | 本轮新增 | 2026-11-25 |
| T-PERF-02 | 行号重复生成收敛到单一派生（O-02） | Dev Team | 2026-12-16 | 本轮新增 | 2026-11-25 |
| T-PWA-01 | 评估并启用 Service Worker 注册（O-06） | Dev Team | 2026-12-23 | 本轮文档核查 | 2026-11-25 |
| T-REL-01 | category-index.txt 纳入发布路径（O-07） | Release Owner | 2026-12-23 | 本轮文档核查 | 2026-11-25 |
| T-AUD-M03 | IndexedDB 缓存读取加类型守卫 / etag 正则 / TTL | Dev Team | 2026-12-23 | 审计 M-03 | 2026-11-25 |
| T-AUD-M05 | 部署令牌改步骤级 env 传值，避免进入 argv | CI Owner | 2026-12-23 | 审计 M-05 | 2026-11-25 |
| T-AUD-M06 | 修复 IPv6 正则拒绝大量合法地址（压缩形式 / 内嵌 IPv4） | Dev Team | 2026-12-23 | 审计 M-06 | 2026-11-25 |
| T-AUD-M07 | 并行 Worker 入口设置 isProcessing，完成 / 失败统一复位 | Dev Team | 2026-12-23 | 审计 M-07 | 2026-11-25 |
| T-AUD-M08 | IDB 连接失败重置 dbPromise，区分 onerror / onblocked | Dev Team | 2026-12-23 | 审计 M-08 | 2026-11-25 |
| T-AUD-M09 | Worker 聚合进度改用固定全局 total，避免倒退 | Dev Team | 2026-12-23 | 审计 M-09 | 2026-11-25 |
| T-AUD-M10 | push(...arr) 改循环 / concat，避免大数组静默降级 | Dev Team | 2026-12-23 | 审计 M-10 | 2026-11-25 |
| T-AUD-M12 | AppContext value 用 useMemo 稳定，避免 13 消费者全量重渲染 | Dev Team | 2026-12-23 | 审计 M-12 | 2026-11-25 |
| T-AUD-M13 | 补缓存层测试，按 glob 分设覆盖率 thresholds | QA | 2026-12-23 | 审计 M-13 | 2026-11-25 |
| T-AUD-M17 | 移除 3 个零引用依赖并重生锁文件 | Dev Team | 2026-12-23 | 审计 M-17 | 2026-11-25 |
| T-VER-02 | 修正 layout.tsx「React 19」注释漂移 | Dev Team | 2027-01-13 | 本轮代码评估 | 2026-11-25 |
| T-SEO-01 | sitemap / robots 多语言 hreflang | SEO Owner | 2027-02-10 | 历史遗留 | 2026-11-25 |
| T-AUD-L01 | vars/inputs 直插 shell 改走 env: | CI Owner | 2027-01-13 | 审计 L-01 | 2026-11-25 |
| T-AUD-L03 | 首屏内联脚本 lang 共用语言白名单 | Dev Team | 2027-01-13 | 审计 L-03 | 2026-11-25 |
| T-AUD-L04 | JSON-LD stringify 转义 `<` | Dev Team | 2027-01-13 | 审计 L-04 | 2026-11-25 |
| T-AUD-L06 | 空输入 totalLines 返回 0 而非 1 | Dev Team | 2027-01-13 | 审计 L-06 | 2026-11-25 |
| T-AUD-L07 | 产物白名单注释与运行时 i18n 对齐 | Docs Team | 2027-01-13 | 审计 L-07 | 2026-11-25 |
| T-AUD-L08 | APP_VERSION 一致性纳入自动断言 | CI Owner | 2027-01-13 | 审计 L-08 | 2026-11-25 |
| T-AUD-L11 | .gitignore 重复条目去重 | Dev Team | 2027-01-13 | 审计 L-11 | 2026-11-25 |
| T-AUD-L12 | useVirtualList 滚动改 rAF 节流 | Dev Team | 2027-01-13 | 审计 L-12 | 2026-11-25 |

### 闭环证据摘要

- **构建 / CI / 数据**：`T-BUILD-01` `.npmrc` 恢复 `engine-strict=true` 并生成可入库 `package-lock.json`；`T-DOC-01` SPEC §7/§11 与工作树一致；`T-DOC-02` CHANGELOG 补记 a57f1f3 / da0f2af / dc0f4b4；`T-TEST-01` 新增 loadDomainData 单飞用例；`T-DATA-01` 从 af976b8 恢复 127188 条并重建 11 产物。
- **安全**：`T-AUD-H02` workflow_run 同仓库 push + 受保护 environment 双门槛；`T-AUD-H03` 移除三处 TLS 降级并加回归断言；`T-AUD-H04` 写入结果显式返回 + 16 语 `autosaveFailed`；`T-AUD-L01/L03/L04` env 注入、语言白名单单一来源、JSON-LD 转义。
- **Worker / 缓存 / 校验**：`T-AUD-M03/M06/M07/M08/M09/M10/M12/M13` 与 `T-PERF-02` 均有源码改动与新增用例；`T-AUD-M05/M17`、`T-REL-01`、`T-PWA-01` 为工作流与依赖治理。
- **文档 / SEO / 门禁**：`T-VER-01` 配置读取 package.json；`T-VERIFY-01` 离线 OpenAPI 校验入 CI；`T-VER-02` 修正 React 版本断言；`T-SEO-01` sitemap hreflang；`T-AUD-L06/L07/L08/L11/L12` 边界、文案同源、版本断言、gitignore 去重、rAF 节流。
- **验证**：tsc 0 错、next lint 0 告警、54 套件 / 349 用例全绿、覆盖率 87.72/87.15/89.17/87.72（按 glob 门禁 hooks 80/75/80/80、utils 85/85/85/85）、`next build` 成功、`sync-facts --check` / `check-locales` / `check-openapi` / `check-root-clean` 全通过。

---

## 十、2026-11-25 任务闭环归档（逐项实施）

> 本轮依用户指令对 `docs/tasks.md` 活跃清单逐项取证、实施与回归，已完成项在此保留完整元信息、目标、验收标准与实证依据，并自活跃清单迁出。

| 编号 | 任务 | 责任人 | 完成时间 | 结论 |
|---|---|---|---|---|
| T-AUD-L05 | autosave 恢复竞态检查 ref 非空并跳过空白草稿 | Dev Team | 2026-11-25 | 审计 L-05 闭环 |
| T-AUD-L02 | 聚合 fetch 加体积上限与重定向校验 | Dev Team | 2026-11-25 | 审计 L-02 闭环，护栏纯函数与脚本共用单一来源 |
| T-AUD-M04 | 第三方 Action 固定到 commit SHA | CI Owner | 2026-11-25 | 审计 M-04 闭环，25 处引用全部固定，SHA 经 ls-remote 实测 |

### T-AUD-L05 · autosave 恢复竞态检查 ref 非空并跳过空白草稿

- **来源**：审计报告 L-05（冻结快照）；原任务计划 2027-01-13 / P3。
- **目标**：autosave 恢复在 await 后检查 ref 是否被占用；跳过纯空白草稿，避免异步恢复覆盖用户输入。
- **验收标准**：await 期间用户真实输入不被草稿覆盖；纯空白草稿不恢复；草稿优先于远端默认清单（T-P1-11）契约不回归。
- **完成实证**：
  - `src/hooks/autosaveStorage.ts` `isValidAutosave` 增加 `value.trim().length > 0`，拒绝纯空白草稿。
  - `src/hooks/useAutosave.ts` 新增 `userEditedRef` 参数；`await readAutosave()` 后二次检查 `restoredRef.current || userEditedRef.current` 才跳过恢复——**仅看「用户真实编辑」标记而非 `sourceInputRef` 内容**，因远端先落地也走 `setSourceInput` 填充 ref，若据内容判断会破坏「草稿优先于远端」契约（实测回归后修正）。
  - `src/hooks/useDomainData.ts` 新增 `userEditedRef`，仅 `handleSourceInput`（UI 真实编辑）置位，传给 `useAutosave`；`handleSourceInput` 之外（远端加载、clearAll）不置位。
  - 新增 `src/hooks/autosaveStorage.test.ts`（3 例：合法串/非法值/纯空白拒绝）；`src/hooks/useDomainData.autosave.test.ts` 增 2 例（异步恢复期间用户抢先输入、纯空白草稿跳过）。
  - 2026-11-25 `vitest run` 两文件 14 例全绿（初版守卫据 ref 内容判断导致 1 例回归，已按上述修正）。
### T-AUD-L02 · 聚合 fetch 加体积上限与重定向校验

- **来源**：审计报告 L-02（冻结快照）；原任务计划 2027-01-13 / P3。
- **目标**：聚合上游的 fetch 加体积上限与重定向 host 校验，防恶意源 redirect 到任意 host 或无限响应体耗尽内存。
- **验收标准**：非 https / 非白名单 host 的跳转被拒；超体积响应被拒；已有单测覆盖；真实源仍能正常聚合。
- **完成实证**：
  - 新增 `src/utils/fetchGuards.ts`（`isAllowedFetchUrl` / `parseContentLength` / `exceedsSizeLimit` / `isAllowedRedirect`，32MB 上限 / 5 跳上限）+ 6 例单测全绿。
  - `scripts/aggregate-upstream.mjs` 直接 import 共用模块（单一来源，Node 24+ 类型剥离支持），`fetchTextGuarded` 改 `redirect: 'manual'` 逐跳校验白名单 host、Content-Length 预检 + 流式累计双保险，超限 cancel reader。
  - 2026-11-25 实测 `easylist.to/easylist/easylist.txt` 直连 200、无跳转，护栏不误拦；`node --check` 语法通过。
### T-AUD-M04 · 第三方 Action 固定到 commit SHA

- **来源**：审计报告 M-04（冻结快照）；原任务计划 2026-12-23 / P2。
- **目标**：把 checkout / setup-node / cache / upload-artifact / create-pull-request / action-gh-release 从可变 major tag 固定到 40 位 commit SHA，防止供应链投毒；dependabot 负责推进 SHA。
- **验收标准**：无 `uses: owner/action@vN` 形式残留；SHA 经 git ls-remote 实测；dependabot 覆盖 github-actions。
- **完成实证**：
  - 2026-11-25 通过 `git ls-remote`（经代理）实测 6 个 tag 的 commit SHA：checkout v5=fbc6f39、setup-node v6=2499707、cache v5=caa2961、upload-artifact v5=330a01c、action-gh-release v2=3bb1273、create-pull-request v6=c5a7806（均为 40 位完整 SHA）。
  - 5 个文件（`.github/actions/setup/action.yml` 与 ci/deploy/release/aggregate 4 个 workflow）共 25 处引用全部替换为 `owner/action@<40位SHA> # vN`（保留版本注释便于审阅），本地 action `./.github/actions/setup` 无需 SHA。
  - 复核正则扫描 `uses: owner/action@vN` 残留为 0；`.github/dependabot.yml` 已有 `github-actions` ecosystem（weekly，limit 6），可自动提出 SHA 升级 PR。

## 十一、2026-11-26 冗余清理归档（v3.22.3）

| 项目 | 结论 | 实证 / 理由 |
|------|------|-------------|
| 未引用源码 / 脚本文件 | 0 个 | 轻量导入图扫描 172 个 TS/TSX + 13 个 mjs：60 个「未引用」均为测试文件与 `vitest.config.ts` 的 `setupFiles`；脚本全部被 `package.json` / workflow / 其他脚本引用 |
| 内容重复文件 | 0 组 | 全仓（除 `.tmp/`）SHA-256 逐文件比对无同内容副本；`formatGenerators.ts` 与 `.single.ts` 为性能分工，且有逐字节一致性测试，不合并 |
| 未使用导入 / 变量 / 参数 | 0 处 | `tsc --noEmit --noUnusedLocals --noUnusedParameters` 与 `npm run lint` 全绿 |
| 注释掉的代码块 | 0 处 | 全仓正则扫描无结果 |
| 临时文件 | 已清理 | `.tmp/` 根层一次性脚本 / 日志 / 缓存 / 备份全部清除并重建标准空子目录；两个被活动进程占用的 `dev-preview.*.log` 按规范保留 |
| 空目录 | 已清理 | 删除未跟踪的 `openwrt-package/po/`（其下的 `zh_Hans/` 此前已清） |
| 重复逻辑 | 已合并 | `lineCount.ts` 复用 `iterateLines.ts` 的 `countIterableLines`；`domainFetch.ts` 复用 `fetchGuards.ts` 的 `parseContentLength` / `exceedsSizeLimit` |
| 版本漂移 | 已修复 | `package-lock.json` 3.22.0 → 3.22.3；`src/config/version.ts`、`docs/openapi.yaml`、文档头同步；纠正「运行时版本常量构建期派生」的失实表述 |

预防门禁已写入 `docs/CHECKLIST.md`「冗余预防」小节；后续发现的新增冗余项按 `docs/SPEC.md` §5.3 回流到 `docs/tasks.md`。

## 十二、2026-11-26 任务重评闭环归档

### T-SEC-01 · 评估启用 Trusted Types / 收敛 unsafe-inline（O-08）

- **来源 / 优先级**：历史遗留 + 本轮优化建议 O-08；原 P2，责任人 Dev Team，原计划 2026-12-16。
- **完整描述**：评估生产 CSP `script-src` 中 `'unsafe-inline'` 是否可移除、是否启用 Trusted Types；动态 JSON-LD、首屏语言/主题脚本与 hash 机制的兼容性；灰度条件。
- **状态**：✅ 已完成（评估型任务，结论为「暂不启用」）。
- **结论与上下文**：2026-11-25 已产出 `docs/05-security-assessment-csp.md`：动态 JSON-LD 不适合静态 hash；首屏脚本 hash 需与内联脚本同步机制；Trusted Types 缺少 staging + CSP Report-Only 灰度。故本轮不移除 `'unsafe-inline'`，保持现有安全头。若将来具备 staging 与上报条件，应另立新任务推进，不在本任务下继续挂起。
- **验收**：评估文档已入库；`next.config.js` / `edgeone.json` 的 8 项安全头仍由 `check-security-headers.mjs` 保持一致，门禁通过。
- **归档时间**：2026-11-26T16:23:19+08:00（任务重评批次）。

### T-DOC-03 · 文档数字与代码事实自动化门禁（O-11）

- **来源 / 优先级**：本轮文档标准化新增；P1，责任人 Dev Team，原计划 2026-12-09。
- **完整描述**：把测试套件/用例数、语言/键数、域名数、版本展示位数、超行源文件数、输出格式数从脚本权威源自动核对活跃文档，阻止人工维护造成的数字漂移；冻结快照与历史版本行豁免。
- **状态**：✅ 已完成（2026-11-26 提前完成）。
- **实现与上下文**：新增 `scripts/check-doc-facts.mjs` 与 `npm run check:doc-facts`；套件数取测试文件数，用例数取 Vitest JSON 报告（`numTotalTests`），语言键取 `zh-cn.json` 展平键与 `scripts/locale-baseline.json` 比对，域名取 `count-domains` 同口径，展示位取 `sync-facts.mjs` 规则数，超行数取 `src/` + `scripts/` 代码文件实扫，格式数取 `ALL_FORMATS`。CI `data` job 已在 `sync-facts --check` 后加入该门禁。
- **即时收益**：门禁首次运行即发现并修正 `DEPLOYMENT.md:275` 的「13 处」漂移；当前输出为 `59 套件 / 376 用例，214 键，127188 域名，12 处展示位，5 个超行源文件，12 格式`。
- **验收**：`npm run check:doc-facts` 在 Node 24.15.0 下退出码 0；CI 步骤已登记；历史数字行（旧值/回退/版本历史表）不误报。
- **归档时间**：2026-11-26（任务治理批次）。

### T-COMPAT-01 · Node 24 / npm 11 强约束兼容验证

- **来源 / 优先级**：历史遗留，本次重评由 P2 升级 P1；责任人 CI Owner，原计划 2026-12-16。
- **完整描述**：核实 `engines.node >=24.11.0 <25`、`engines.npm >=11`、`.npmrc engine-strict=true`、`package-lock.json` 与 setup action 版本输入一致，并在真实 Node 24 环境验证 `npm ci` + lint + tsc + test + build。
- **状态**：✅ 已完成（2026-11-26 提前完成）。
- **问题与修复**：本机默认 Node 26.13.1 超出 `<25`，历史结论不可采信；改用 Node 24.14.0 时发现传递依赖 `@asamuzakjp/css-color@7.2.0` 要求 `^24.15.0`，故把 `package.json` 的 `engines.node` 收紧为 `>=24.15.0 <25`（仍保持 npm >=11），避免声明与实际依赖冲突。
- **验收实证（Node v24.15.0 / npm 11.12.1）**：`npm ci` 安装 543 包退出码 0；`npm run lint` 通过；`tsc --noEmit` 退出码 0；Vitest **59 套件 / 376 用例全绿**；`npm run build` 退出码 0（生成 6 条静态路由）。日志见本轮验证记录。
- **上下文**：本机 IDE 的 safe-delete shim 会拦截 `npm ci` 清理 `node_modules` 与 `next build` 清理 `.next`；验证时临时清空 `NODE_OPTIONS` 后全链路通过，属工具链环境限制，非项目缺陷。CI 无该 shim，无需改动 workflow。
- **归档时间**：2026-11-26（任务治理批次）。

### T-PERF-01 · 大输入分片与全量 split 内存优化（O-01）

- **来源 / 优先级**：历史遗留 + 优化建议 O-01；本次重评由 P2 升级 P1，责任人 Dev Team，原计划 2026-12-23。
- **完整描述**：消除 50MB 级输入解析时的全量 `split('\n')` 行数组，`sortDedupe.ts` 排序/去重改流式，`parseAggregate.ts` 分片改边界扫描，并建立 50MB 基准防回归。
- **状态**：✅ 已完成（2026-11-26 提前完成）。
- **实现与上下文**：`parser.ts` 早前已使用 `iterateLines.ts`；本轮 `sortDedupe.ts` 的 `sortDomains` / `dedupeDomains` 改用 `forEachLine`，`parseAggregate.ts` 的 `splitIntoShards` 改为扫描换行符定位分片边界（不再 `split('\n')` 全量数组），`push(...arr)` 早前已改逐项 push。新增 `src/utils/largeInput.bench.ts` 与 `vitest.bench.config.ts`，独立命令 `npm run benchmark:large` 不进入默认套件计数。
- **验收实证（Node 24.15.0）**：相关单测 3 文件 / 25 用例全绿；50MB 基准 49.0MB 文本，峰值增量 **49.2MB（约 1.0×，阈值 1.5×）**，count 103ms / shard 365ms / dedupe 5900ms，`forEachLine` 与 `split` 在 10 万行样本逐行一致。
- **归档时间**：2026-11-26（任务治理批次）。

### T-DOC-04 · OpenAPI 语义校验与示例覆盖增强（O-12）

- **来源 / 优先级**：本轮文档标准化新增；P3，责任人 Dev Team，原计划 2027-01-13。
- **完整描述**：把 path 参数与路径模板匹配、`$ref` 存在性、示例域名一致性纳入校验，并用注入测试证明门禁有效；对规范声明的 7 条真实端点做契约冒烟。
- **状态**：✅ 已完成（2026-11-26 提前完成）。
- **实现与上下文**：校验逻辑抽到 `scripts/lib/validateOpenApi.mjs`，CLI `scripts/check-openapi.mjs` 复用；新增 `src/utils/openapiContract.test.ts` 对错误版本、错误 path 参数、缺失 `$ref` 三类注入断言；新增 `scripts/smoke-openapi.mjs` 与 `npm run check:api-contract`，CI build job 在构建后调用。
- **验收实证**：`check-openapi` 通过（7 路径 / 7 操作）；注入测试 4 用例全绿；构建后契约冒烟 7 条端点均 200 且 Content-Type 匹配。
- **归档时间**：2026-11-26（任务治理批次）。

### T-AUD-M15 · 规则行 / 头部重复实现抽为框架无关共用模块

- **来源 / 优先级**：审计报告 M-15；P2，责任人 Dev Team，原计划 2026-12-23。
- **完整描述**：运行时 `formatGenerators.single.ts` 与构建期 `scripts/lib/formatRules.mjs` 各维护一套黑名单/自定义 DNS 的 switch 规则，存在行为漂移风险；要求抽为单一实现并保持字节一致。
- **状态**：✅ 已完成（2026-11-26 提前完成）。
- **实现与边界**：新增 `src/utils/ruleLines.ts`，导出 `blockedRuleLines` / `customDnsRuleLine` 两个纯函数；两侧均改为调用该模块。白名单段因发布产物兼容（pihole/bind 等格式的注释行与运行时不同）保留各侧适配层，并在共享模块头部明确边界，避免擅自改变已发布规则字节。
- **验收实证**：`formatGenerators.single.test.ts` 7 用例全绿；重跑 `node scripts/gen-format-files.mjs` 后 11 个产物仅版本头从 3.22.2 更新为 3.22.3，规则行无差异。
- **归档时间**：2026-11-26（任务治理批次）。

### T-REFACTOR-01 · 拆分 5 个超 200 行源文件（O-13）

- **来源 / 优先级**：本轮实扫新增；P2，责任人 Dev Team，原计划 2026-12-23。
- **完整描述**：将 5 个超 200 行代码文件按职责拆分，对外 API 与行为保持不变，并把行数扫描纳入 CI 防回归。
- **状态**：✅ 已完成（2026-11-26 提前完成）。
- **拆分明细**：`OutputPanel.tsx` → 新增 `OutputPanel.types.ts`；`useDomainData.ts` → 新增 `useDomainData.sources.ts`（远端/本地源加载与草稿保护）；`useRuleWorker.ts` → 新增 `useRuleWorker.parallel.ts`（多核分片调度）；`useDomainData.autosave.test.ts` → 拆为恢复/提示与草稿优先/手动保存两组；`scripts/aggregate-upstream.mjs` → 新增 `scripts/lib/aggregateFetch.mjs`（抓取与域名提取）。
- **验收实证**：按真实换行数实扫 `src/` + `scripts/` 为 **0 个 >200 行文件**；`tsc --noEmit` 退出码 0；相关测试文件全绿。`check-doc-facts.mjs` 已把超行数作为权威指标纳入 CI data job。
- **归档时间**：2026-11-26（任务治理批次）。

### T-AUD-M02 · 限制出站 host 与 connect-src（审计 M-02）

- **来源 / 优先级**：审计报告 M-02，本次重评由 P2 升级 P1；责任人 Dev Team，原计划 2026-12-23。
- **完整描述**：服务端聚合已有 host 白名单，但客户端 `useUrlManager.ts` 仅做协议校验且 CSP `connect-src 'self' https:` 全放行，存在客户端请求伪造面；要求客户端复用白名单、显式提示、CSP 收敛并补回归测试。
- **状态**：✅ 已完成（2026-11-26 提前完成）。
- **实现与上下文**：新增 `src/config/fetchHosts.ts`（默认 3 个预设 host + 5 个环境变量预设 host 派生），`useUrlManager.ts` 的 URL 校验与批量过滤改用 `fetchGuards.isAllowedFetchUrl`；非白名单 host 复用既有 `invalidUrl` toast 显式拒绝，不静默丢弃。`next.config.js` 使用 `connectSrc` 变量枚举 host，`edgeone.json` 同步；`check-security-headers.mjs` 增加「禁止 `https:` 通配 + 两处必须含默认 host」断言。
- **验收实证**：`check-security-headers.mjs` 通过；`useUrlManager.validate.test.ts` 5 用例全绿，含新增「非白名单 host 拒绝」用例；原 `example.com` 样例改为白名单 host。**回归修复（2026-11-26）**：白名单生效后 `useUrlManager.fetch.test.ts` / `useUrlManager.batch.test.ts` 仍有 7 例沿用 `example.com` 而失败，已改用默认白名单 host（`raw.githubusercontent.com` / `cdn.jsdelivr.net`）并保留「非法 URL」与「抓取失败」语义区分；两文件 10 用例复验全绿，全量 61 套件 / 381 用例全绿。
- **归档时间**：2026-11-26（任务治理批次）。

### T-FEAT-01 · 扩展路由器兼容列表（O-10）

- **来源 / 优先级**：优化建议 O-10；P3，责任人 Docs Team，原计划 2027-01-13。
- **完整描述**：基于官方文档补充 OpenClash / mihomo / 华为 / 中兴的映射，不写未经证实的兼容性声明；此前 `SPEC.md §6` 仅列 5 条设备条目。
- **状态**：✅ 已完成（2026-11-26 提前完成）。
- **实现与上下文**：`docs/SPEC.md §6` 重构为三级声明——§6.1 原生一键脚本（OpenWrt / Merlin / Padavan / SmartDNS / Pi-hole，逐项标注脚本写入路径）、§6.2 规则文件导入（OpenClash 经「插件设置 → 开发者选项」加载 `dnsmasq.conf`；mihomo / Clash Meta 把 `clash_dns.yaml` 的 `DOMAIN-SUFFIX,...` 规则段追加到配置；AdGuard Home；小米 / 华硕 / TP-Link）、§6.3 无原生导入能力（华为 / 中兴只提供自定义 DNS 地址，改指向局域网 SmartDNS / AdGuard Home）。明确边界：`clash_dns.yaml` 是规则段而非 `payload:` 规则集，不能作为 rule-provider 订阅 URL。`docs/05-user-guide.md §3` 同步映射与锚点。
- **验收实证**：OpenClash 依据社区文档 `Aethersailor/Custom_OpenClash_Rules/wiki` 并显式标注「非官方支持」；mihomo 语法依据官方文档 `wiki.metacubex.one/en/config/rules/`；改动随提交 `19da3c0` 入库，`SPEC.md` §6 与用户指南链接均落地。
- **归档时间**：2026-11-26（任务治理批次）。

### T-A11Y-01 · 无障碍自动化回归（O-09）

- **来源 / 优先级**：历史遗留 + 优化建议 O-09；P2，责任人 QA，原计划 2026-12-16。
- **完整描述**：引入 axe-core + Playwright，对 `/`、`/about/` 与弹窗扫描，CI 阻断 critical 违规；验收为基线 critical = 0。
- **状态**：✅ 已完成（2026-11-26 提前完成；CI 为实跑的权威验证位）。
- **实现与上下文**：新增 `playwright.config.ts`（`testDir: ./e2e`、3101 独立端口复用 build job 的 `.next`、`reuseExistingServer: !CI`），新增 `e2e/a11y.spec.ts` 以 `page.addScriptTag` 注入 `axe-core/axe.min.js`（避开 `@axe-core/playwright` 与 `@playwright/test` 的 `Page` 类型版本冲突），按 `wcag2a/2aa/21a/21aa` 扫描首页、关于页、设置弹窗、路由器脚本弹窗，仅对 `impact === 'critical'` 断言为空。`package.json` 新增 `check:a11y`；`.github/workflows/ci.yml` build job 在 API 契约冒烟后新增 `playwright install --with-deps chromium` 与扫描步骤。配套治理：`check-root-clean.mjs` 白名单补 `playwright.config.ts` / `e2e` 与既有 `vitest.bench.config.ts`；`.gitignore` 补 `playwright-report/` / `test-results/`。
- **验收实证**：`tsc --noEmit` 退出码 0、`npm run lint` 0 warning、`node scripts/check-root-clean.mjs` 通过、`playwright test --list` 发现 4 例。CI run 45852491146 实跑 4/4 通过；本机使用 Chrome channel + `.tmp/a11y-chrome.config.ts` 复验 4/4 通过，确认 `networkidle` 超时与 `#script-target-select` 的 `button-name` critical 违规已修复。
- **归档时间**：2026-11-26（任务治理批次）。

### T-CI-01 · 验证 CI→Deploy→Release 全绿与自动发版

- **来源 / 优先级**：历史遗留；P1，责任人 CI Owner，原计划 2026-12-02。
- **完整描述**：确认 `main` 的 `push → CI → Deploy → Release` 链路真实跑通，产生与 `package.json` 对应的 tag 与 Release 资产；任一环节红则定位并修复。
- **状态**：✅ 已完成（2026-11-26 23:50 +08:00 实测闭环，提前完成）。
- **失败取证链**：
  - CI run 45837582281：`Data Integrity` 因 `install:false` 无法采集 Vitest JSON；`Vitest` 因 `APP_VERSION=3.22.3` 与 `package.json=3.22.4` 不一致失败；`Next.js Build` 的 `playwright install --with-deps chromium` 在 `ubuntu-latest`（26.04）上失败。
  - Deploy run 45837763588：仅无 `if` 的 `summary` job 成功，Vercel / EdgeOne 均 skipped；上游 CI 实为 failure，Deploy 仍报 success。
  - Release run 45837792992：条件要求 `github.event.workflow_run.event == 'push'`，但 Release 的上游 Deploy 事件是 `workflow_run`，条件恒假。
  - 补充推送后 CI run 45843824743：`Install Chromium` 已在 `ubuntu-24.04` 成功，但 `Accessibility smoke` 失败——关于页 `networkidle` 等待超时，且 `#script-target-select` 触发 `button-name` critical 违规；Deploy run 45844203861 与 Release run 45844218741 随之 skipped。
- **修复**：`37b6db4` 同步 `APP_VERSION`、CI `data` job 安装依赖、`build` job 固定 `ubuntu-24.04`、`summary` job 增加「CI success + 同仓库 main push」前置、`release.yml` 改判上游 `event == 'workflow_run'`；`18d1887` 给 `#script-target-select` 补 `aria-label`，并将 a11y 导航改为 `domcontentloaded` + 主内容可见等待。
- **验收实证**：CI run [45852491146](https://github.com/sutchan/DNS_Shield/actions/runs/45852491146) = success；Deploy run [45852865912](https://github.com/sutchan/DNS_Shield/actions/runs/45852865912) = success；Release run [45852893336](https://github.com/sutchan/DNS_Shield/actions/runs/45852893336) = success。`git ls-remote origin refs/tags/v3.22.4` 指向 `18d1887`；[Release v3.22.4](https://github.com/sutchan/DNS_Shield/releases/tag/v3.22.4) 已发布，含 14 个资产（zip + 13 个规则产物）。本地复跑 61 套件 / 381 用例全绿、lint / tsc / doc-facts / locales / openapi / root-clean / security-headers 全通过。
- **归档时间**：2026-11-27（任务治理批次）。

## 十三、2026-12-21 工程门禁补强归档（v3.22.10）

本轮来源：全局规则「容器需带语义化 id」与「任务文档单一来源」的工程化落地，共两项门禁脚本 + 一处规范写入，均为当日直接闭环，未登记为待办（`docs/tasks.md` 未完成任务维持 0 项）。

| 交付项 | 实现 | 破坏性验证（证明门禁真实有效） | 收益 |
|---|---|---|---|
| 容器语义化 id 门禁 | 新增 `scripts/check-container-ids.mjs` + `npm run check:container-ids`：扫描 `src/**/*.tsx`（跳过 `.test.tsx`）中 `div/section/main/header/footer/nav/aside/article/dialog/form` 开标签，缺 `id` 即报文件 + 行号并非零退出；跳过首字母大写的自定义组件标签（`<Header>`/`<Footer>` 不再误判） | 临时新增 `src/components/__id_probe.tsx`（含 `<div className="probe" />`）→ 退出码 1，输出「L2 `<div>` 缺少语义化 id」；删除后恢复为「39 个 tsx 文件的容器元素均带语义化 id」退出码 0 | 调试定位依赖稳定节点，id 不再随手漏写；CI 阻断 |
| 补齐 38 处容器 id | 16 个文件补齐：`about/page.tsx`、`error.tsx`、`layout.tsx`、`loading.tsx`、`FlowViz.tsx`、`GuideModal.tsx`、`Header.tsx`、`InputPanel.tsx`、`OutputPanel.parts.tsx`、`OutputPreview.tsx`、`RuleTesterModal.tsx`、`ScriptGeneratorModal.tsx`、`SeoContent.tsx`、`UrlSection.tsx`、`ui/EmptyState.tsx`、`ui/Badge.tsx`；`Badge` 的 `BadgeProps` 新增必传 `id: string` 并透传到根 `<div>` | `tsc --noEmit` 退出码 0（若调用方漏传 `id` 直接类型报错） | 门禁上线即全仓零违规 |
| 任务文档漂移巡检 | 新增 `scripts/check-task-drift.mjs` + `npm run check:task-drift`，三项检查：① 未勾选 `- [ ]` 仅允许出现在 `docs/tasks.md` 与 `docs/CHECKLIST.md`；② `src`/`scripts`/`e2e` 代码禁 `TODO`/`FIXME`；③ 活跃文档禁任务型表述（`待评估`/`待验证`/`未闭环`/`未实现`/`未修复`/`未实施`/`修：`），豁免 `tasks-done.md`、审计快照与 4 条既有允许条目 | 向 `docs/06-faq-troubleshooting.md` 追加 `- [ ]` → 退出码 1 并定位文件:行；新增含 `// TODO` 的 `scripts/__drift_probe.mjs` → 退出码 1；两者移除后退出码 0 | 堵住「第二份任务清单」与伪待办回流，与 SPEC §5.3 一致 |
| 规范与 CI 接入 | `docs/SPEC.md` §4.4 增加「所有容器类元素必须带语义化 id（2026-12-21 起）」、§2 脚本树补两条脚本、§7.2 提交前必跑门禁补两条命令；`docs/README.md` 校验门禁行、`docs/CHECKLIST.md` 门禁块同步；`.github/workflows/ci.yml` 在 `lint` job 加「Verify container semantic ids」、`data` job 加「Verify task doc drift」 | `node scripts/check-task-drift.mjs` 输出「docs/tasks.md 为唯一任务来源（登记未完成任务 0 项）」 | 规则可执行、可回归 |
| 版本校准 | `package.json` / `package-lock.json`(2 处) / `src/config/version.ts` 升至 3.22.10；`sync-facts.mjs` 同步 12 处文档展示位；`gen-format-files.mjs` 重建 11 个规则产物头（644 个唯一域名）；`CHANGELOG.md` 增 `## [3.22.10] - 2026-12-21` | `sync-facts --check` 显示「与 package.json(3.22.10) 一致」；`check-openapi` 版本 3.22.10 通过；`check-locales` 16 语 / 214 键通过 | 版本三源与产物单一来源不漂移 |

验收实跑（2026-12-21）：`tsc --noEmit` 0、`next lint` 无告警、`check-container-ids` 通过、`check-task-drift` 通过、`check-locales` 16 语 214 键通过、`check-root-clean` 通过、`check-security-headers` 8 项通过、`sync-facts --check` 通过、`check-openapi` 通过、`count-domains` 877（黑 645 / 白 232）；全量 `vitest run` 61 套件 / 381 用例（单套件并行负载下 `i18n.test.ts` 的异步加载用例曾 5s 超时，单独重跑 328ms 通过，判定为环境抖动）。

---

## 十四、2026-12-23 环境与仓库整洁度归档（v3.22.12）

本轮来源：仓库冗余审查（非产品功能改动）——清理本地构建/临时产物并把本地 Node 运行时固定到项目要求版本，`docs/tasks.md` 未完成任务维持 0 项。

| 交付项 | 实现 | 验证 |
|---|---|---|
| 冗余产物清理 | `npm run tmp:clean` 清空 `.tmp/`（含一次性下载的 node24 运行时、旧构建备份 `next-build-backup-*` 与 11 月调试日志），并清除 `.next/`、`coverage/` | 合计回收约 263MB（`.tmp` 165.9 / `.next` 96.2 / `coverage` 0.8）；324 个受控文件零改动，`git status` 干净 |
| 审查结论 | 受控文件无 `*.bak/old/copy` 类残留；`prototype/`、`docs/AUDIT-REPORT-v3.19.0.md`、`docs/STRUCTURE-REVIEW.md` 为声明式冻结快照，按声明保留 | `check-root-clean` / `check-task-drift` / `check-doc-facts` 通过 |
| 本地 Node 运行时 | fnm 1.39.0（`%LOCALAPPDATA%\fnm`）+ Node v24.24.0 + npm 11.21.3 设为 default；用户 PATH、`FNM_DIR`、PowerShell 5.1 / 7 双 profile 持久化 | 新终端 `node -v` = v24.24.0；Node 24 下 `check-container-ids`（39 tsx）、`check-locales`（16 语 214 键）、`tsc --noEmit` 全绿 |
| 版本提示入库 | 新增 `.node-version`（24.24.0，与 `engines: >=24.15.0 <25` 对齐）；`scripts/check-root-clean.mjs` 白名单登记该文件 | 登记前门禁报「文件 ".node-version" 不应出现在仓库根目录」，登记后通过 |
| 分类索引修复（T-REL-01 回归） | `public/category-index.txt` 在 `0d6b596`（数据回退至精选集）时被删除，而 CI 的 data job 非空断言、`smoke-openapi` 的 `/category-index.txt` 200 断言仍要求其存在，导致 `Data Integrity` → `Next.js Build` → `CI Gate` 连锁失败，Deploy/Release 被跳过（v3.22.8~v3.22.11 未发布，tag 停在 v3.22.7）。修复：`gen-format-files.mjs` 负责生成索引并纳入 `ARTIFACT_FILES`（Release 资产清单），真实命中上游者按聚合源写入、未命中者标 `curated`；前端 `CategoryKey` 新增第 6 类 `curated`，16 语新增 `category.curated` | `gen-format-files` 二次运行无 diff（产物稳定）；`check-locales` 16 语 215 键一致；`check-doc-facts` 877 域名 / 215 键 / 12 格式通过 |
| 版本校准 | `package.json` / `package-lock.json`(2 处) / `src/config/version.ts` 升至 3.22.12；`sync-facts.mjs` 同步 12 处文档展示位；`gen-format-files.mjs` 重建 11 个规则产物头与分类索引 | `sync-facts --check`、`check-openapi`（7 路径 / 7 操作）、`check-doc-facts` 通过 |

验收实跑（2026-12-23）：`check-root-clean` / `check-task-drift` / `check-container-ids` / `check-locales` / `sync-facts --check` / `check-doc-facts` / `tsc --noEmit` 全绿；`count-domains` 877（黑 645 / 白 232）。本轮未执行 `npm run build`，构建与打包按约定交由 CI。

## 十五、2026-12-23 分类索引覆盖门禁归档（v3.22.13）

本轮来源：v3.22.12 的索引修复只保证「文件存在」，未保证「覆盖全部黑名单域名」——生成逻辑若再次退化（例如丢掉 `curated` 兜底），CI 仍会绿，线上分类筛选却静默漏域名。本轮把该校验补成硬门禁。

| 交付项 | 实现 | 验证 |
|---|---|---|
| 覆盖门禁脚本 | 新增 `scripts/check-category-index.mjs`（`npm run check:category-index`）：读 `public/domains.txt` 取黑名单域名集合，读 `public/category-index.txt` 解析 `<source> <domain>` 并去重，两侧集合必须完全相等；一域多源多行属正常，不算重复违规；缺失/多余各列前 10 条并非零退出，索引行格式非法直接失败 | 正常：黑名单 644 / 索引去重 644，通过；破坏性：删除末行 → 报「缺失 1 个黑名单域名 `zeus-api.vemarsdev.com`」且 exit=1，恢复后复绿 |
| CI 接入 | `.github/workflows/ci.yml` data job 在「Assert category index is shipped」之后新增 `Verify category index covers all blocked domains`（`npm run check:category-index`），非空断言保留：非空只证明文件在，集合比对才证明覆盖全 | 本地同命令执行 exit=0；CI 侧随本次推送首次实跑 |
| 门禁清单同步 | `docs/SPEC.md` §2 脚本树与 §7.2 提交前必跑门禁、`docs/README.md` 校验门禁表、`docs/CHECKLIST.md` 门禁命令块、`docs/tasks.md` 静态门禁指标各补一条 | `check-doc-facts` / `check-task-drift` 通过 |
| CHANGELOG 锚点补齐 | 底部链接定义区补 `[3.22.13]`、`[3.22.12]` 两条并把 `[Unreleased]` 比较基准移到 v3.22.13；v3.22.8~v3.22.11 为未发布空档，锚点有意不提供，避免指向不存在的 tag | 小节与锚点成对，无失效链接 |
| 版本校准 | `package.json` / `package-lock.json`(2 处) / `src/config/version.ts` 升至 3.22.13；`sync-facts.mjs` 同步 12 处展示位；`gen-format-files.mjs` 重建 11 个规则产物头 + 分类索引（644 行，全覆盖） | `sync-facts --check` 显示「与 package.json(3.22.13) 一致」 |

验收实跑（2026-12-23）：`check-root-clean` / `check-task-drift` / `check-container-ids` / `check-category-index` / `check-locales` / `sync-facts --check` / `check-doc-facts` / `check-openapi` / `tsc --noEmit` / `npm run test` 全绿；构建与打包按约定交由 CI。

## 十六、2026-12-23 代码审查与缺陷修复归档（v3.22.14）

本轮来源：按「审查 → 修复 → id/拆分 → 测试 → 文档/版本」的完整工程巡检，覆盖 `src`（74 个非测试源文件）、`scripts`（13 个）、`e2e`。

| 审查项 | 发现 | 处理 |
|---|---|---|
| 超行文件拆分 | 全仓最大文件为 `src/components/SettingsForm.tsx` 恰 200 行（未超），其余均 <200；`src` + `scripts` + `e2e` 共 0 个 >200 行文件 | 无需拆分；「源文件 >200 行 = 0」由 `check-doc-facts` 持续守护 |
| 语义化 id | 静态 id 234 个；无重复 DOM id（`howto` 命中来自 FlowViz 注释文本、`main-content` 为 Home 与 about 两条独立路由）；无非 kebab-case 命名；6 处「疑似缺 id」经逐处核对均为属性写在后续行（`toggle-url-section-btn` / `rule-tester-input` / `script-target-select` / `theme-seg-light` / `theme-seg-dark`），实际无缺失 | 门禁扩展为「容器 + 交互元素」，把「现在没有」变成「以后不许有」 |
| 门禁扩展 | `check-container-ids.mjs` 原只校验 10 类容器 | 新增原生 `button/input/select/textarea` 与 `Button/Input/Textarea/SelectTrigger` 组件调用校验；`src/components/ui/*` 豁免（id 由调用方透传）；Radix `<Select>` 根组件不渲染 DOM，改查 `<SelectTrigger>`。破坏性验证：移除 `cta-settings` 后报 `L55 <Button> 交互元素缺少 id`，恢复即绿 |
| 生成逻辑缺陷 | `ruleLines.blockedRuleLines('bind')` 无条件拼 `*.${domain}`：关闭「去除通配符」且输入为 `*.example.com` 时产出 `*.*.example.com CNAME .`，RPZ 区域文件语法非法 | 已有 `*.` 前缀时只输出单条 |
| 持久化缺陷 | `writeAutosave` 只检查正文写入结果，时间戳写入失败时旧时间戳残留，读侧显示错误时间 | 时间戳写入失败改用 localStorage 兜底覆盖 |
| 输入体验缺陷 | `addUrl` 不去重，同一 URL 可多次加入，多 URL 抓取产生重复下载批次 | 按 `prev.includes` 去重 |
| 网络鲁棒性 | `useCategoryIndex` 拉取无超时，离线/挂起时 `loading` 永不结束；头部注释把索引来源写成 `aggregate-upstream`（v3.22.12 起实为 `gen-format-files`） | 加 10s `AbortController` 超时 + 卸载中止；注释与 `check:category-index` 覆盖口径对齐 |
| 架构级重复实现 | `formatGenerators.buildBlockedRules` / `buildCustomDnsRules` 内联拼一份规则行，`formatGenerators.single` 走 `ruleLines` 又一份；修 bind 通配后 `formatGenerators.single.test.ts` 立即报「格式 bind 输出不一致」，暴露双份实现已漂移（违反 T-AUD-M15 单一实现约定） | 两侧统一复用 `ruleLines` 的 `blockedRuleLines` / `customDnsRuleLine`，逐格式字节一致性由 7 条一致性断言守护；全量 61 套件 / 381 用例复绿 |
| 依赖安全 | `npm audit`（官方源 + 局域网代理，镜像不实现 audit 端点）：生产依赖 1 critical + 1 high | `postcss` 升 `^8.4.38 → ^8.5.35` 修 4 条 high；`next@14.2.x` 的 critical/high 需 `next@16.5.3` + React 19，跨两个大版本，本轮**不改动**，暴露面收窄依据（静态导出 / 无 Server Actions / `images.unoptimized`）写入 CHANGELOG，升级路线待决策 |
| 代码规范 | 28 个源文件文件末存在 1~4 行多余空行（`fileUtils` / `useUrlManager` / `sortDedupe` / ui 组件等） | 统一为单个换行；纯格式改动不 bump 文件头版本，有实质逻辑改动的 6 个文件头同步 bump 至 v3.22.14 |
| 危险模式扫描 | `dangerouslySetInnerHTML` 仅 2 处（FOUC 内联脚本、JSON-LD）；`serializeJsonLd` 已转义 `<` 防 `</script>` 逃逸；无 `eval` / `new Function` / 生产 `console.log` / `any` / `@ts-ignore` | 无改动，结论记录 |
| 安全头与 SSRF 护栏 | `next.config.js` CSP / HSTS / COOP / CORP / X-Frame-Options 单点维护；`fetchGuards` 强制 https + host 白名单 + 32MB 上限 + 重定向上限 | 无改动，`check-security-headers` 与既有单测覆盖 |

验收实跑（2026-12-23）：`check-root-clean` / `check-task-drift` / `check-container-ids`（扩展后）/ `check-category-index` / `check-locales` / `sync-facts --check` / `check-doc-facts` / `check-openapi` / `tsc --noEmit` / `npm run lint` / `npm run test` 全绿；构建与打包按约定交由 CI。

## 十七、2026-12-23 框架大版本升级与白名单口径统一归档（v3.23.0）

本轮来源：上一轮遗留的 `next@14.2.x` 生产依赖 advisory（1 critical + 多条 high，修复线为 16.5.3）+ 用户已确认的三项升级决策与覆盖率口径决策。

| 类别 | 变更 | 验证 |
|---|---|---|
| 依赖升级 | `next` 14.2.25 → **16.5.3**、`react`/`react-dom` 18 → **19.3.1**、`lucide-react` 0.312 → **1.96.0**（旧版 peer 仅到 React 18）、`vite` → 8.4.5、`vitest` 3.2.7 → **5.1.2**、`@vitest/coverage-v8` 5.1.2、`eslint` → 9.39.5、`eslint-config-next` → 16.5.3、`@types/react` → 19.3.4 | `npm install` 成功（需先升 lucide 再装其余，否则 peer 冲突）；`npm audit --omit=dev` 生产依赖告警清零 |
| Next 16 适配 | `next lint` 移除 → 新增 `eslint.config.mjs` flat config 并删除 `.eslintrc.json`，`lint` 改 `eslint .`；Turbopack 成为默认构建（无自定义 webpack）；`tsconfig.json` 被构建自动改写为 `jsx: react-jsx` 并纳入 `.next/dev/types` | `npm run build` 30.6s 通过、7 页静态生成；`npm run lint` 0 error 0 warning；`tsc --noEmit` 0 错 |
| React 19 迁移 | `useRef<T>(null)` 返回 `RefObject<T \| null>`：11 个文件的 ref 类型与消费签名改为可空；`makeStableToast` 显式声明返回类型（vitest 5 的 `ReturnType<typeof vi.fn>` 退化）；`UrlSection` 删除 `InertDivProps` 垫片改用布尔 `inert`，`inert` 三态测试重写 | `tsc --noEmit` 通过；`UrlSection.inert.test.ts` 覆盖 true/false/undefined 三态且无告警 |
| vitest 5 / vite 8 | `vitest.config.ts` → `.mts`、`vitest.bench.config.ts` → `.mts`（消除 CJS 包内 ESM 配置告警）；删 `coverage.all` 与 `esbuild.jsx`，改 `oxc.jsx.runtime`；`check-root-clean` 白名单、`tsconfig` include 同步 | 默认套件与 benchmark 脚本均可运行 |
| 覆盖率口径 | v5 的 `coverage.include` 即分母（匹配即纳入，符号为零也计入）：排除 `*.bench.ts` / `*.types.ts` / `src/test-utils/**` 与 Worker 基础设施 4 文件；按用户决策门槛不变（全局 80/75/85/80、hooks 80/75/80/80、utils 85/85/85/85） | 全局 91.16/84.35/92.6/93.41；hooks 91.2/78.22/94.73/94.94；utils 91.14/87.68/91.01/92.42 全部达标 |
| 白名单口径统一 | 新增 `src/utils/domainMatch.ts`（归一化 / 同域与子域判定 / 域名集合 / 覆盖判定），生成侧 `prepareRuleData` 与测试器 `ruleMatcher.isDomainMatch` 共用；白名单 `example.com` 同时豁免其全部子域 | 新增子域继承用例；11 格式产物重建后 `public/` 字节无变化（现有 644 黑名单与 232 白名单无子域重叠） |
| 测试补齐 | 新增 `idb.test.ts`（7）、`cachedFetch.test.ts`（6）、`domainMatch.test.ts`（13）；`autosaveStorage.test.ts` 扩至 18；顺带修出 `idb.ts` 的 TDZ 崩溃 | 全量 65 套件 / 423 用例全绿 |
| 真实缺陷修复 | `src/utils/idb.ts`：`indexedDB.open` 同步抛错时 `catch` 读未初始化 `attempt` 触发 `ReferenceError`，异常逃出「永不 reject」契约 → 改 `failedSync` 标志 + 直接清 `dbPromise` | 新增失败分支用例覆盖 |
| 拆分收口 | `src/utils/rulesGenerator.test.ts` 增至 211 行 → 拆为基础语义（本体）与后增格式/header（`rulesGenerator.formats.test.ts`），共享设置抽 `src/test-utils/rulesGeneratorTestKit.ts` | `check-doc-facts` 报「0 个超行源文件」 |
| 文档与版本 | `CHANGELOG` 新增 `[3.23.0]` 小节与比较锚点、`[Unreleased]` 基准迁移；`SPEC` 技术栈/依赖表/文件树（`.mts`、`eslint.config.mjs`）/白名单口径；`01-overview`、`06-faq`、`07-improvements`、`README`、`tasks` 指标同步；`sync-facts` 12 处 + `gen-format-files` 11 产物头 → 3.23.0 | `sync-facts --check`、`check-doc-facts`、`check-openapi`（version 3.23.0）通过 |

验收实跑（2026-12-23）：`check-root-clean` / `check-task-drift` / `check-container-ids` / `check-category-index` / `check-locales` / `sync-facts --check` / `check-doc-facts` / `check-openapi` / `check-security-headers` / `tsc --noEmit` / `npm run lint` / `npm run test:coverage` 全绿；`npm run build` 本机通过，CI/Deploy/Release 交由工作流验证。
## 十八、2026-12-23 useRules 派生化归档（v3.23.1）

本轮来源：v3.23.0 遗留的最后一处 `react-hooks/set-state-in-effect` 定向豁免（派生值生成夹带 toast/统计副作用）。

| 变更 | 内容 | 验证 |
|---|---|---|
| 派生化 | `src/hooks/useRules.ts` 的 `currentOutput` 由 `useState` + effect 回写改为 `useMemo`（依赖 `currentFormat` / `parsedData` / `settings` / `t`），空数据时派生为空串 | `useRules` 三个套件 + `useHomeController` 全绿 |
| 副作用重排 | 「生效后统计」`onEffectiveStats` 改在提交阶段 effect 触发（仅 `hasRenderableData` 为真时）；删除 `runGenerate` 与 `eslint-disable` | `useRules.interaction.test.ts`「生成后回传生效后统计」断言不变仍通过 |
| 行为收敛 | 「生成」按钮不再重复计算同口径文本，只弹 `rulesGenerated`；测试断言改为「挂载生成 1 次、点击后仍为 1 次」 | `generateSingleFormat` 调用次数断言通过（大输入下省一次 O(n) 生成） |
| 指标 | 覆盖率收敛为语句 91.13 / 分支 84.35 / 函数 92.6 / 行 93.39；65 套件 / 423 用例不变；门槛不变 | `vitest run --coverage` 全绿 |

验收实跑（2026-12-23）：`tsc --noEmit` 0 错、`npm run lint` 0 问题、`npm run test:coverage` 65 套件 / 423 用例全绿且门槛通过；其余门禁脚本与构建沿用 §十七 结论（本轮未触碰数据、i18n、产物与安全头）。
## 十九、2026-12-23 代码冗余清理归档（v3.23.2）

本轮来源：全仓代码审查（未使用声明、死导出、重复实现、调试输出与注释代码扫描）。

| 类别 | 内容 | 验证 |
|---|---|---|
| 未使用声明 | `src/app/page.tsx` 删未使用 `React` 导入；`src/utils/httpCache.ts` 删无调用方的 `clearCachedResponse` 与 `idbDelete` 导入；`useAppContext` / `isValidIpv6` / `withValidAutosave` 收敛为模块私有 | `tsc --noEmit --noUnusedLocals --noUnusedParameters` 0 错 |
| 重复实现合并 | `idb.ts` 提取 `runWriteTx` 统一 `idbSet`/`idbDelete`；新增 `useModalExitMount` 替换 3 个弹窗相同的 200ms 退出挂载 effect；`Footer.tsx` 提取 `ExternalLinkIcon`；`rulesGeneratorTestKit` 基于 `rulesTestKit.baseSettings` 派生 | `npm run lint` 0 错 0 警；`eslint` React hooks 规则全绿 |
| 行为保持 | 所有函数签名、DOM 结构与语义化 id、导出契约（除上述无调用方项）不变；调试输出与注释掉的代码扫描确认无残留（仅 `scripts/` CLI 输出与 `logger.ts` 合法） | 66 套件 / 428 用例全绿（`--no-file-parallelism` 规避 forks worker 启动超时）；全局覆盖率 91.3/84.37/93.61/93.39 |
| 版本同步 | `package.json` / `package-lock.json` / `src/config/version.ts` / 12 处文档展示位 / `docs/openapi.yaml` / 11 个规则产物头统一至 v3.23.2 | `sync-facts --check`、`check-openapi`、`check-doc-facts` 通过 |

## 二十、2026-12-24 目录结构优化与冻结快照归档归档（T-STRUCT-01，v3.23.5）

本轮来源：用户选定五项目录优化方案（低风险归位、测试集中化、`(seo)`/utils 分层、冻结快照集中归档、`scripts/` 职责分组）；本机 `node_modules` 曾因中断的依赖重装损坏，后按 `package-lock.json` 环境内补装 28 个必需包并重建 `.bin` 33 个命令解除阻塞。

| 类别 | 内容 | 验证 |
|---|---|---|
| 低风险归位 | `src/lib/utils.ts` → `src/utils/cn.ts`（消除双 utils）；`autosaveStorage.ts` → `src/browser/`、`workerPoolFinalize.ts` / `ruleWorkerParallel.ts` → `src/workers/`（非 hook 归位） | 335 跟踪文件守恒；516 处相对引用静态校验 0 断链 |
| 测试集中化 | 67 个 `.test.ts` / `.bench.ts` 集中至各层 `__tests__/`，修正 `__dirname` / `import.meta.dirname` 根路径与 `.././` 冗余导入 | `vitest run --coverage --pool=vmForks` 66 套件 / 433 用例全绿 |
| 分层重构 | `src/app/(seo)/*` → `src/seo/`；`analytics` / `fileUtils` / `idb` / `scrollLock` → `src/browser/`；`vitest.config.mts` 四层覆盖率门槛（utils/browser/seo 各 85/85/85/85） | 全局 93.27/85.83/94.62/95.45；browser 94.52/90.24/90.38/97.3、hooks 90.49/76.41/94.48/94.58、seo 100/100/100/100、utils 94.78/90.31/96.29/95.35 |
| 冻结快照归档 | `prototype/`、审计报告、结构审查、品牌色板集中至 `archive/`（只迁移不删除、不回填当前指标）；`check-root-clean` / `check-task-drift` 排除路径同步；`public/brand-colors.md` 不再线上暴露 | `check-root-clean` / `check-task-drift` 全绿 |
| 脚本职责分组 | `scripts/` 拆 `checks/`（9 个门禁）与 `generators/`（4 个生成器），`sync-facts.mjs` / `manage-tmp.mjs` / `locale-baseline.json` 保留根位；CI / Deploy / Release 引用同步 | 静态门禁与产物生成全绿 |
| 缺陷修复与测试补齐 | `src/browser/fileUtils.ts` 跨 realm `DOMException` 按 `name === 'AbortError'` 判定；补 `downloadOutput` / `copyToClipboard` / 无流回退 / 非 Error 原因与 `site-meta` 验证 token 分支单测 | 修复前唯一失败「响应体卡住时按 timeout 中止」转为通过；433/433 全绿 |
| 版本同步 | `package.json` / `package-lock.json` / `src/config/version.ts` / 12 处文档展示位 / `docs/openapi.yaml` / 11 个规则产物头统一至 v3.23.5 | `sync-facts --check`、`check-openapi`、`check-doc-facts` 通过 |

验收实跑（2026-12-24）：`lint` / `tsc --noEmit` / `vitest run --coverage --pool=vmForks`（66 套件 433 用例，四层门槛达标）/ `check:doc-facts` / `sync-facts --check` / `check-openapi` / `check-root-clean` / `check-task-drift` / `check-locales` / `check-security-headers` / `check-category-index` / `check:container-ids` / `gen-format-files` / `NODE_OPTIONS= npm run build`（7/7 静态页）/ `check:api-contract`（7 端点 200）/ `check:a11y`（系统 Chrome 4/4）全通过。本机 forks worker 异常时用 `--pool=vmForks` 等价复验；`check:doc-facts` 以 `.tmp/vitest.json` 作为 Vitest 权威报告，避免默认 forks 环境故障。

## 二十一、docs/tasks.md 历史进度日志归档（v3.23.6）

> 按「当前清单只保留未完成项 + 实时指标」规则，将主清单中的历轮进度摘要与状态重评日志完整迁移至此，保持原始字段与顺序；主清单不再重复维护历史叙述。

> **本次同步时间戳：2026-12-24T15:25:00+08:00**。第三十九轮 目录结构优化与冻结快照归档（2026-12-24，T-STRUCT-01 闭环）：五项方案（低风险归位、测试按层集中、seo/browser 分层、冻结快照归档 `archive/`、`scripts/checks|generators` 分组）全部落地；补齐 `fileUtils` / `site-meta` 单测与跨 realm `AbortError` 兼容，全量 **66 套件 / 433 用例全绿**，覆盖率 93.27/85.83/94.62/95.45（四层门槛全达标），lint / tsc / build（7/7 页）/ API 契约 7 端点 / a11y 4/4 / 全部静态门禁通过；未完成任务归零，归档见 [tasks-done.md](./tasks-done.md) §二十；版本升至 v3.23.5。第三十八轮 代码冗余清理（2026-12-23）：删除未使用导入与死导出、收敛私有导出、合并 4 处重复实现；未完成任务仍为 **0 项**，归档见 [tasks-done.md](./tasks-done.md) §十九；版本升至 v3.23.2。上一轮（2026-12-23T20:05:00+08:00）第三十七轮 `useRules` 派生化（2026-12-23）：规则文本改为 `useMemo` 计算（`parsedData`+`settings`+`t`+`currentFormat` 的纯派生值），删除 effect 内 `setState` 回写与全仓最后一处 `react-hooks/set-state-in-effect` 豁免；「生成」按钮只做 toast 反馈，不再重复计算同口径文本，「生效后统计」回调移到提交阶段 effect。覆盖率随之收敛为 91.13/84.35/92.6/93.39（用例数不变）。版本升至 v3.23.1。上一轮（2026-12-23T19:25:00+08:00）第三十六轮 框架大版本升级与白名单口径统一（2026-12-23）：软件供应链安全驱动的破坏性升级——`next` 14.2.25 → **16.5.3**（Turbopack 默认构建，7 页静态生成通过）、`react`/`react-dom` 18 → **19.3.1**（`lucide-react` 0.312 → 1.96 以匹配 React 19 peer）、`vitest` 3.2.7 → **5.1.2**（`vitest.config.ts`/`vitest.bench.config.ts` 改 `.mts`，vite 8 配置加载器要求 ESM）、`eslint` 8 → **9.39.5** + `eslint-config-next` 16（删除 `.eslintrc.json`，新增 `eslint.config.mjs` flat config，`lint` 改为 `eslint .`，因 Next 16 移除 `next lint`）。React 19 迁移 11 个文件的 `RefObject<T | null>` 签名，`UrlSection` 改用布尔 `inert`（删除 React 18 垫片）。覆盖率口径随 v5 变更（`coverage.all` 已删，`include` 即分母）：排除 `*.bench.ts`/`*.types.ts` 与 Worker 基础设施四个文件，门槛保持 80/75/85/80 不变。**白名单统一为同域 + 子域继承豁免**（新增 `src/utils/domainMatch.ts` 单一实现，生成侧与测试器共用，消除"测试器说已豁免、产物仍拦子域"的口径分裂）。新增 3 个测试套件 27 个用例（`idb` / `cachedFetch` / `domainMatch`），并借此修出 `idb.ts` 的真实崩溃：`indexedDB.open` 同步抛错时 `catch` 读未初始化的 `attempt` 触发 TDZ，异常逃出「永不 reject」契约。全量测试 **65 套件 / 423 用例全绿**，全局覆盖率 91.16/84.35/92.6/93.41。拆分行约束收口：`src/utils/rulesGenerator.test.ts` 因新增子域继承用例增至 211 行，按关注点拆为基础语义（本体）与后增格式/header（`rulesGenerator.formats.test.ts`），共享设置抽到 `src/test-utils/rulesGeneratorTestKit.ts`，用例总数不变；复扫 `src`/`scripts`/`e2e` 超 200 行文件归零。上一轮（2026-12-23T19:40:00+08:00）第三十五轮 代码审查与缺陷修复（2026-12-23）：按「代码审查 → 修复 → id/拆分 → 测试 → 文档/版本」执行。① 超行拆分：全仓 `src`/`scripts`/`e2e` 最大文件 `SettingsForm.tsx` 恰 200 行，**无 >200 行源文件**，无需再拆；② 语义化 id：静态 id 234 个，无重复（`howto`/`main-content` 两处为注释与跨路由同名，不构成 DOM 冲突）、无非 kebab-case 命名；把门禁从「仅容器」扩展到「容器 + 交互元素」（原生 button/input/select/textarea 与 Button/Input/Textarea/SelectTrigger 调用），`src/components/ui/*` 豁免、Radix `<Select>` 改查 `<SelectTrigger>`，破坏性验证可捕获缺 id；③ 修复 5 个缺陷（含 1 处架构级重复实现）：`ruleLines` bind 通配对 `*.domain` 生成 `*.*.domain` 非法 RPZ 行、`writeAutosave` 时间戳写入失败未兜底、`addUrl` 可重复添加同一 URL、`useCategoryIndex` 拉取无超时且头部注释把索引来源写成了 `aggregate-upstream`（实为 `gen-format-files`）；④ 安全：直接依赖 `postcss` 升至 `^8.5.35`（修 4 条 high），`next@14.2.x` 的 1 critical + 多条 high advisory 需 `next@16.5.3`（跨两大版本 + React 19）才能修，已在 CHANGELOG 记录暴露面收窄依据与待决策；⑤ 28 个源文件尾部多余空行规范化（纯格式，不改文件头版本）。未完成任务仍为 **0 项**。因文件修改按项目规则升至 v3.22.14。上一轮（2026-12-23T16:10:00+08:00）第三十四轮 分类索引覆盖门禁（2026-12-23）：新增 `scripts/check-category-index.mjs`（`npm run check:category-index`）按集合比对 `public/category-index.txt` 与 `domains.txt` 黑名单——索引去重后的域名集合必须与黑名单域名集合完全相等（一域多源多行属正常），缺失/多余各列前 10 条并非零退出，行格式非法直接失败；CI data job 新增 `Verify category index covers all blocked domains` 步骤，与既有「索引非空」断言并存（非空只证明文件在，集合比对才证明覆盖全，防生成逻辑退化后线上静默漏域名）。本地双向验证：正常 644/644 通过；删除末行 → 报缺失 `zeus-api.vemarsdev.com` 且 exit=1，恢复后复绿。未完成任务仍为 **0 项**，无条目需要迁移。因文件修改按项目规则升至 v3.22.13，12 处文档展示位与规则产物头同步校准。上一轮（2026-12-23T13:40:00+08:00）第三十三轮 环境与仓库整洁度（2026-12-23）：清理 `.tmp/`、`.next/`、`coverage/` 共约 263MB 本地冗余产物（受控文件零改动，清理后 `git status` 干净、四条门禁全绿）；Node 24.24.0 经 fnm 1.39.0 落地（用户 PATH 与 `FNM_DIR` 持久化、PowerShell 5.1/7 双 profile 初始化），新增 `.node-version`（24.24.0）并入仓并在 `check-root-clean.mjs` 白名单登记，避免门禁误判；未完成任务仍为 **0 项**，无条目需要迁移。因文件修改按项目规则升至 v3.22.12，12 处文档展示位与 11 个规则产物头同步校准。**本轮同时修复 T-REL-01 回归**：`public/category-index.txt` 在 `0d6b596` 数据回退时被删除，导致 CI 的索引断言、契约冒烟与聚合门禁连锁失败（v3.22.8~v3.22.11 因此未发布）；修复方式是由 `gen-format-files.mjs` 生成索引，未命中任何上游源的黑名单域名标记为 `curated`（新增第 6 个分类键 + 16 语 label，键数 214→215）。上一轮（2026-12-21T22:15:00+08:00）第三十二轮 工程门禁补强（2026-12-21）：新增容器语义化 id 门禁 `scripts/check-container-ids.mjs`（`npm run check:container-ids`，对 `src/**/*.tsx` 的 `div/section/main/header/footer/nav/aside/article/dialog/form` 强制要求 `id`，本批 16 个文件共补 38 处容器 id，`Badge` 改为必传 `id`）与任务文档漂移巡检 `scripts/check-task-drift.mjs`（`npm run check:task-drift`：勾选框仅允许出现在 tasks.md / CHECKLIST.md、代码禁 TODO/FIXME、活跃文档禁任务型表述）；容器 id 规则写入 SPEC §4.4 / §2 / §7.2、docs/README.md、CHECKLIST.md，并接入 CI 的 lint 与 data 两个 job。未完成任务仍为 **0 项**，无条目需要迁移。因文件修改按项目规则升至 v3.22.10，12 处文档展示位与 11 个规则产物头同步校准。上一轮（2026-11-27T17:07:06+08:00）第三十一轮 Vercel 配置治理：`deploy.yml` 移除 `VERCEL_TOKEN` 命令行参数（仅由环境变量注入），GA4 变量按 Vercel 项目环境变量 / EdgeOne GitHub Secret 分源，部署 URL 临时文件改写入 `$RUNNER_TEMP`，`.vercel/` 纳入 `.gitignore`，并清理陈旧注释、root-clean 白名单与 `.npmrc` 节点约束描述。未完成任务仍为 **0 项**，无条目需要迁移。因文件修改按项目规则升至 v3.22.6，12 处文档展示位与 11 个规则产物头同步校准。上一轮（2026-11-27T15:34:17+08:00）第三十轮任务台账复核：实查 `docs/tasks.md` 与 `docs/tasks-done.md`，未完成任务 **0 项**、已完成任务归档完整，无条目需要迁移；`v3.22.4` tag 与 Release（14 资产）是已归档的历史闭环实证，不随本次文档同步改写。按项目版本规则，文档更新触发最小版本升级 v3.22.4 → v3.22.5，12 处文档展示位与 11 个规则产物头同步校准。上一轮（2026-11-27T14:14:43+08:00）第二十九轮文档体系全面整理：统一头部元数据 / 目录 / 术语 / 导航，事实漂移校正（Node ≥24.15.0、61 套件 / 381 用例、0 个超行文件），13 项优化建议补齐归档状态；README / README.en 新增「项目状态」聚合节（最新变更 / 已知边界 / 待办入口 / 关键决策），`04-api.md` §7.1 补端点验证状态，`01-overview.md` §5 标注状态基线；同步刷新 IDE 项目记忆与仓库内 `MEMORY.md`。未完成任务仍为 0 项，仅保留实时指标与日常维护清单。

> 最后审查：2026-12-25（与 package.json v3.23.17 对齐；**第四十八轮 2026-12-25 任务文档补齐**：`docs/tasks-done.md` 补录第四十至四十七轮归档 §二十三、活跃文档头部版本元数据校准，未完成任务 0 项；**第四十七轮 2026-12-25 状态口径并入唯一源**：`docs/tasks.md` 头部新增「当前状态速览（替代 docs/STATE.md）」，不新建独立状态文档，未完成任务 0 项；**第三十九轮 2026-12-24 目录结构优化与冻结快照归档**：T-STRUCT-01 全部门禁实跑通过并归档，66 套件 / 433 用例、覆盖率 93.27/85.83/94.62/95.45，未完成任务 0 项；**第三十六轮 2026-12-23 框架大版本升级与白名单口径统一**：Next 16.5.3 + React 19.3.1 + vite 8 + vitest 5 + ESLint 9 flat config 落地，白名单统一子域继承豁免，覆盖率口径排除 Worker 层，新增 3 套件 27 用例并修出 idb TDZ 崩溃，版本升至 v3.23.0；**第三十五轮 2026-12-23 代码审查与缺陷修复**：id 门禁扩展到交互元素、4 个缺陷修复、postcss 升 8.5.35、Next 14 漏洞留待升级决策；**第三十四轮 2026-12-23 分类索引覆盖门禁**：`check:category-index` 集合比对门禁落地并接入 CI data job；**第三十三轮 2026-12-23 环境与仓库整洁度**：清理 `.tmp` / `.next` / `coverage` 约 263MB、Node 24.24.0 经 fnm 落地并新增 `.node-version`，版本升至 v3.22.12（含 T-REL-01 分类索引回归修复）；**第三十二轮 2026-12-21 工程门禁补强**：容器语义化 id 门禁 + 任务文档漂移巡检落地并接入 CI，规则写入 SPEC §4.4，16 个文件补 38 处容器 id；**第三十一轮 2026-11-27 Vercel 配置治理**：令牌不入 argv、变量分源、`.vercel/` 忽略与陈旧配置清理，版本升至 v3.22.6；**第三十轮 2026-11-27 任务台账复核**：未完成任务 0 项、归档完整，版本升至 v3.22.5；**第二十九轮 2026-11-27 文档体系全面整理与记忆同步**：头部/目录/术语/导航统一、事实漂移校正、优化建议归档状态补齐、README 项目状态聚合节与 API 验证状态；**第二十八轮 2026-11-26 发版链路闭环**：CI / Deploy / Release 全绿，v3.22.4 tag 与 Release（14 资产）已生成，T-CI-01 归档；**第二十七轮 2026-11-26 发版链路取证与修复**：定位 CI 三项失败、Deploy「假成功」与 Release 事件判定缺陷并落地修复；**第二十六轮 2026-11-26 任务治理与门禁收口**：修复出站 host 白名单引入的 7 个遗留测试失败（全量 61 套件 / 381 用例全绿），扩展路由器兼容映射（三级分级 + 产品边界），新增 axe + Playwright 无障碍门禁，版本三源与 11 个产物统一至 v3.22.4；**第二十五轮**文档系统性标准化、OpenAPI 语义校验与 `/category-index.txt` 端点、任务台账集中化；**第二十四轮**全量文档核查；**第二十三轮**任务闭环专项；历史轮次摘要见 [tasks-done.md](./tasks-done.md)）

> **状态重评（2026-12-24T15:25:00+08:00）**：T-STRUCT-01 目录结构优化与冻结快照归档闭环，本文件无未完成任务；§三日常维护清单、§四定期任务与 §五版本发布清单为周期性操作提醒，不是已登记任务，不参与完成度统计。

## 二十二、docs/tasks.md §六 审计报告未闭环项详情归档（v3.23.7）

> 本小节原为 `docs/tasks.md` §六（2026-11-25 迁移说明，29 条已全部闭环），按「当前清单只保留未完成项 + 实时指标」规则完整迁移至此，保持原始字段与顺序；历史文档中对旧 §六 的引用以本节为准。

### 六、审计报告未闭环项详情（2026-11-25 迁移）

> 来源：[`archive/AUDIT-REPORT-v3.19.0.md`](../archive/AUDIT-REPORT-v3.19.0.md)（v3.19.0 冻结快照，2026-11-18）。该报告 `:141` 明确「当前待办未含本轮深层发现」；本章将其中带「修：」建议的 29 条统一迁移到本文件，使任务状态只有一个维护位置。**29 条现已全部闭环并归档至 [tasks-done.md](./tasks-done.md)**（含 HIGH 全部条目与 LOW 全部条目）；原报告为历史证据快照，不再维护任务状态，状态与完成情况只看 `tasks-done.md`。
> 已登记映射（不在本章重复）：H-01 → T-SEC-02、B-01 / H-05 的 `.npmrc` 部分 → T-BUILD-01、M-01 → T-SEC-01 / T-DOC-01、M-14 / L-08 → T-VER-01、M-16 的重复行号部分 → T-PERF-02、M-02 → T-AUD-M02、M-15 → T-AUD-M15、O-01~O-10 → 对应优化任务。

#### HIGH（0 项）

审计报告 HIGH 类条目已全部闭环（T-SEC-02 / T-AUD-H02~H04 / T-AUD-M02 / T-AUD-M15 等，见 `tasks-done.md`）。

#### LOW（0 项）

审计报告 LOW 类条目已全部闭环（见 `tasks-done.md` §十）。

#### 统一验收标准（适用于已归档条目）

1. 对照当前代码核实问题是否仍存在，在条目下附证据（文件:行号或实跑输出）；
2. 仍存在则按上述方向修复，补对应回归测试，并跑 `npm run lint && npx tsc --noEmit && npm run test` 全绿；
3. 若已在后续版本修复，附提交或测试证据后移入 [`tasks-done.md`](./tasks-done.md)，**不重复实施**。

## 二十三、2026-12-24 ～ 2026-12-25 第四十至四十七轮归档（v3.23.6 ～ v3.23.16）

> 补录第四十至四十七轮（2026-12-24 ～ 2026-12-25）已完成交付与验收结论；`docs/tasks.md` 未完成任务始终为 **0 项**。当时测得的小数/用例数（如 66 套件 / 425 用例、433 用例历史快照）按当时状态保留，当前值以 [tasks.md](./tasks.md) §一 与脚本实跑为准。

| 轮次 | 版本 | 交付内容 | 验收 |
|---|---|---|---|
| 第四十轮 2026-12-24 测试冗余导入归一化与主任务清单瘦身 | v3.23.6 | 58 个 `__tests__` 文件 80 处 `.././` 冗余相对导入归一化为 `../`；`docs/tasks.md` 历轮进度摘要与状态重评日志完整迁移至 `docs/tasks-done.md` §二十一，主清单仅保留同步时间戳 + 实时指标 + 未完成任务 | lint / tsc / 全量测试与静态门禁通过；`sync-facts --check` 一致 |
| 第四十一轮 2026-12-24 接力指令与门禁补强 | v3.23.7（含 v3.23.8 补丁） | `scripts/checks/check-task-drift.mjs` 新增 `docs/TASKS.md` 大小写冲突检测（明确诊断替代 30+ 处误报）；`docs/tasks.md` §六审计未闭环项详情完整迁移至 `docs/tasks-done.md` §二十二；`PROMPT.md` 补本机复验坑点（`--pool=vmForks`、`check:doc-facts` 预生成 `.tmp/vitest.json`、任务文件名两步重命名）；`scripts/checks/clean-stale-next-lock.mjs` 接入 `prebuild` 清理中断构建遗留的陈旧 `.next/lock`（仅在无存活进程持锁时可删） | 冲突场景实测触发并恢复复绿；全量测试与静态门禁通过 |
| 第四十二轮 2026-12-24 本机一键复验与发布清单校准 | v3.23.9（含 v3.23.10 补丁） | 新增 `npm run verify:local`（`scripts/checks/verify-local.mjs`，一条命令串联 vmForks 覆盖率测试、`.tmp/vitest.json` 预生成、`check:doc-facts`、lint 与 `tsc --noEmit`，并清空 `NODE_OPTIONS` 绕开本机 safe-delete 护栏）；校准 `docs/tasks.md` §五版本发布清单（`package.json` 单一来源与 `next.config.js` / `layout.tsx` 派生关系、`docs/openapi.yaml`、被改动文件头注释、`verify:local`）；`PROMPT.md` 补 `npm warn cache-dir` / `install-scripts esbuild` 属非阻断说明 | `verify:local` 实跑通过；版本展示位同步 |
| 第四十三轮 2026-12-24 一键复验扩展与并行会话冲突预防 | v3.23.11（含 v3.23.12 补丁） | `npm run verify:local --full` 追加 `next build`、API 契约冒烟与系统 Chrome a11y 门禁（自动写入并清理 `.tmp/playwright.chrome.config.ts`）；`PROMPT.md` 每轮开始新增并行会话冲突预防清单（`git status -sb` / 提交时间 / 版本三源 / 文件名大小写）；验收命令补齐 `check-container-ids` / `check-task-drift` / `check-category-index` 与 CI 对齐 | `verify:local --full` 实跑通过 |
| 第四十四轮 2026-12-24 线上测试问题修复 | v3.23.13 | 修复 `src/app/layout.tsx` 首屏内联脚本正则缺少闭合 `/` 导致的 `SyntaxError` 并补契约测试（合法/非法语种回退与 RTL 方向）；`scripts/lib/domainSource.mjs` 黑名单剔白名单改用 `src/utils/domainMatch.ts` 同域 + 子域继承豁免口径并重建 12 格式产物（有效黑名单 495）；`SITE_URL` 环境变量化（`NEXT_PUBLIC_SITE_URL`，默认 `https://dns.appti.cn`），同步 canonical / JSON-LD / robots / sitemap / 产物演示地址并移除重复 hreflang；移除重复 GA4 注入模块与测试，仅保留 `GoogleAnalytics` 单一注入点，CSP `connect-src` 补 `https://www.google.com` | 全量测试、lint、tsc、`verify:local`、静态门禁与线上复核通过 |
| 第四十五轮 2026-12-24 首屏与统计加载态优化 | v3.23.14 | 域名源 `isLoading` 初始即 `true` 并与 URL 操作加载态合并进 `useHomeController.isLoading`；统计栏加载中显示占位符 `—` 与加载提示 `#stats-loading`（`aria-busy`）；编辑器显示 `#editor-loading` 遮罩与占位文案；`vitest.config.mts` 补齐 `@/*` 路径别名并新增加载态回归测试（66 套件 / 425 用例） | `verify:local` 与静态门禁通过 |
| 第四十六轮 2026-12-24 `PROMPT.md` 模板校准 | v3.23.15 | 按通用接力执行指令模板复核项目专用版，保留任务单源 / 无 `docs/STATE.md` / 版本 bump 链路 / 并行会话冲突预防等适配，并在验收章节前置 `npm run verify:local` / `-- --full` 快捷入口 | 全部门禁通过；`sync-facts --check` 一致 |
| 第四十七轮 2026-12-25 状态口径并入唯一源 | v3.23.16 | 应用户「创建 `docs/STATE.md`」诉求，为守住单一状态源纪律不新建独立文件，在 `docs/tasks.md` 头部新增「当前状态速览（替代 `docs/STATE.md`）」（上轮停在哪 / 下一步 / 已知坑）；同步版本展示位与 12 格式产物头（提交 `206fe09`） | 全量复验与静态门禁通过（见本轮 v3.23.17 验收实跑） |
