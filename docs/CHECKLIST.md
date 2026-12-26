# 质量检查清单

> 最后审查：2026-12-26（与 package.json v3.23.34 对齐；第十九轮 UI 改进新增可读性与对比度、CTA 与统计口径、引导与 FAQ 折叠等验收项；第十八轮全量文档核查同步组件/依赖删除与 CI npm 门禁、语言/主题切换位置；冻结快照按声明保留） · 文档集版本：v3.23.17
> 权威级别：发布验收规范 · 任务状态见 `docs/tasks.md`，本文只作逐项核验、不维护任务条目。

## 目录

- [门禁命令（提交前必跑）](#门禁命令提交前必跑)
- [UI/UX 设计规范](#uiux-设计规范)
- [代码质量](#代码质量)
- [冗余预防（每次提交前）](#冗余预防每次提交前)
- [导出产物正确性](#导出产物正确性)
- [状态与竞态](#状态与竞态)
- [shadcn/ui 组件规范](#shadcnui-组件规范)
- [文档完整性](#文档完整性)
- [文件结构](#文件结构)
- [功能验证](#功能验证)
- [Web 管理工具](#web-管理工具)
- [路由器兼容性](#路由器兼容性)
- [Git 规范](#git-规范)
- [维护检查](#维护检查)

## 门禁命令（提交前必跑）

```bash
node scripts/checks/check-root-clean.mjs      # 根目录洁净度
node scripts/sync-facts.mjs --check    # 12 处版本展示位
npm run check:doc-facts                # 套件/用例、键数、域名数、展示位、超行数、格式数
npm run check:locales                  # 16 语 / 215 递归键
npm run check:container-ids            # 容器与交互元素语义化 id
npm run check:category-index           # 分类索引覆盖全部黑名单域名
npm run check:task-drift               # 任务型表述 / 第二份任务清单巡检
node scripts/checks/check-openapi.mjs         # OpenAPI 7 路径
node scripts/checks/check-security-headers.mjs # next.config.js 与 edgeone.json 安全头一致
npm run check:api-contract             # 端点契约冒烟
npm run check:a11y                     # axe 无障碍扫描 + 视觉契约回归（CI build job）
npm run lint && npx tsc --noEmit && npm run test
```

完整门禁与发布流程见 [SPEC §7.2](./SPEC.md#72-协作流程与提交前门禁2026-11-22-起)；任一失败不得提交。

## UI/UX 设计规范

- [ ] 无 emoji 作为 UI 图标（使用 Lucide SVG）
- [ ] 颜色使用 CSS 变量（无硬编码颜色值）
- [ ] 按钮悬停有视觉反馈
- [ ] 所有可点击元素有 cursor-pointer
- [ ] 过渡动画平滑（150-300ms）
- [ ] 响应式适配（Mobile / Tablet / Desktop）
- [ ] 深色/浅色模式切换正常
- [ ] 焦点状态可见（键盘导航）
- [ ] 空状态有统一组件（`src/components/ui/EmptyState.tsx`）
- [ ] 错误状态有清晰提示
- [ ] 加载状态有反馈
- [ ] 辅助文本 ≥12px、正文 14px，`--muted-foreground` 对比度 ≥4.5:1（WCAG AA），灰字不得叠加透明度
- [ ] 折叠控件使用 Lucide 图标（无字符图标），分组标签不使用全大写
- [ ] 主 CTA 唯一：输入区 `#parse-btn` 为主按钮，输出区仅「刷新预览」次级变体
- [ ] 统计口径不重复：输入区只显示输入解析结果，输出区只显示产物统计，行数标签写明口径
- [ ] Hero 快速入门三步为可聚焦锚点；FAQ 用 `details/summary` 折叠且答案保留在 SSR HTML
- [ ] 设置弹窗内可一键明暗切换（v3.22.1 起由 Header 移入设置弹窗）

## 代码质量

- [ ] 代码格式符合项目规范
- [ ] 无硬编码敏感信息
- [ ] 文件编码为 UTF-8
- [ ] TypeScript 类型完整
- [ ] 文件头注释版本格式正确
- [ ] 单个源文件不超过 200 行（代码文件强制，文档不拆分）
- [ ] 所有可定位元素使用 kebab-case 语义 id，且无重复 id

## 冗余预防（每次提交前）

- [ ] `node node_modules/typescript/bin/tsc --noEmit --noUnusedLocals --noUnusedParameters`：0 处未使用导入 / 变量 / 参数
- [ ] `npm run lint`：无未使用变量、无死代码告警；禁止保留注释掉的代码块
- [ ] 新增工具函数前先搜 `src/utils/`：同契约实现只保留一份，包装函数复用底层实现而非复制循环或判定逻辑
- [ ] 新增静态资源前比对内容哈希，避免重复文件；一次性脚本 / 日志 / 截图只放 `.tmp/`
- [ ] 会话结束运行 `npm run tmp:clean`，再跑 `npm run check:root-clean` 确认根目录无散落临时产物
- [ ] 版本只改 `package.json` 权威源，随后 `node scripts/sync-facts.mjs`；`src/config/version.ts` 由 `version.test.ts` 守护，`package-lock.json` 不得残留旧版本

## 导出产物正确性

- [ ] 12 种格式的头部每一非空行均以该格式注释符开头（含「使用方法」说明行）
- [ ] Bind RPZ 注释符为 `;`，其余格式按 `headerConfigs.ts` 取值
- [ ] `scripts/lib/formatHeaders.mjs` 与运行时 `generateHeader` 的注释符、usage 行保持一致
- [ ] 多 URL 合并内容有总量护栏（当前 50MB），单 URL 仍有 10MB 上限

## 状态与竞态

- [ ] 本地草稿优先于远端清单：任何网络/存储时序下用户编辑都不被覆盖
- [ ] 异步（Worker）结果落地前校验请求序号与输入快照，过期结果丢弃
- [ ] Worker 卸载时结算全部挂起任务，不让调用方 `await` 永挂
- [ ] 弹窗 Escape 仅关闭栈顶弹窗；滚动锁使用引用计数实现
- [ ] 首屏内联脚本按 localStorage 恢复 `<html lang>` / `dir` / `.dark`，刷新无 RTL 跳动与深色闪白
- [ ] `useTheme` 初始化不写 localStorage，仅用户显式切换时持久化（保留「跟随系统」）
- [ ] `aria-live` 只在统计容器声明一次，不逐项播报

## shadcn/ui 组件规范

- [ ] `src/components/ui/Button.tsx` 使用 cva 管理变体
- [ ] `src/components/ui/Button.tsx` 支持 isLoading 状态
- [ ] `src/components/ui/Badge.tsx` 支持 success/warning/error 变体
- [ ] 格式切换由 `OutputPanel.formatSelect.tsx` 单一「格式」下拉承担（v3.15.5 起）；验收查触发器 `output-format-select-btn` 与菜单项 `format-item-{fmt}`；`Tabs.tsx` 组件与 `@radix-ui/react-tabs` 依赖已删除
- [ ] `src/components/ui/EmptyState.tsx` 空状态文案与图标语义一致（v3.22.x 新增）
- [ ] `src/components/ui/Input.tsx` 支持 ref 传递
- [ ] 所有组件使用 `cn()` 合并类名
- [ ] 所有组件使用 `forwardRef`

## 文档完整性

- [ ] `docs/README.md` 索引完整：导航覆盖全部文档，术语表与版本控制口径与正文一致
- [ ] `docs/01-overview.md` / `docs/03-modules.md` / `docs/04-api.md` / `docs/05-user-guide.md` / `docs/06-faq-troubleshooting.md` / `docs/07-improvements.md` 头部格式、章节目录与事实数字一致
- [ ] `docs/05-security-assessment-csp.md` 评估结论与 SPEC §12.1 当前 CSP 一致
- [ ] `docs/openapi.yaml` 与 `docs/04-api.md` 端点、版本、示例一致（`check-openapi` 通过）
- [ ] `docs/TEMP-FILES.md` 与 `scripts/checks/check-root-clean.mjs` 白名单一致
- [ ] 冻结快照（`archive/AUDIT-REPORT-v3.19.0.md`、`archive/STRUCTURE-REVIEW.md`、`archive/prototype/`）保留「冻结快照声明」，不回填当前状态
- [ ] `README.md` 存在且内容完整
- [ ] `README.en.md` 存在且英文内容完整
- [ ] `CHANGELOG.md` 变更记录完整
- [ ] `.github/CONTRIBUTING.md` 贡献指南完整
- [ ] `.github/SECURITY.md` 安全指南完整
- [ ] `.github/SUPPORT.md` 支持文档完整
- [ ] `.github/CODE_OF_CONDUCT.md` 行为准则完整
- [ ] `.github/PULL_REQUEST_TEMPLATE.md` PR 模板完整
- [ ] `.github/FUNDING.yml` 赞助配置完整
- [ ] `.github/ISSUE_TEMPLATE/` 含 bug_report 与 feature_request 模板
- [ ] `DEPLOYMENT.md` 部署指南完整
- [ ] `docs/SPEC.md` 规范文档完整
- [ ] `docs/tasks.md` 未完成任务清单 + 实时指标完整（未完成任务唯一来源，不得在其他文档另建任务清单）
- [ ] `docs/tasks-done.md` 已完成任务归档完整（含开发进度全景，与 tasks.md 不重复维护）
- [ ] `docs/CHECKLIST.md` 检查清单完整
- [ ] `docs/config.yaml` 配置文件完整且 version 与 package.json 一致

## 文件结构

文件结构以 **SPEC.md §2** 为权威定义，下列清单仅作存在性/正确性抽查，避免与 SPEC 重复维护导致漂移：

- [ ] 根目录文件结构符合 [SPEC.md §2](./SPEC.md#2-文件结构) 定义
- [ ] `.github/` 目录 Community Health Files 完整（见文档完整性清单）
- [ ] `public/` 静态产出（domains.txt / whitelist.txt / hosts.txt / dnsmasq.conf / adguard.txt / manifest.json / service-worker.js）存在且格式正确
- [ ] `src/app/` 路由文件（page.tsx / Home.tsx / globals.css / layout.tsx / robots.ts / sitemap.ts）存在且功能完整
- [ ] `src/components/`、`src/hooks/`、`src/utils/`、`src/types/`、`src/config/`、`src/locales/`、`src/workers/` 模块齐全；重点存在性抽查：`OutputPanel.formatSelect.tsx` / `useWorkerPool.ts` / `parseAggregate.ts` / `parseShard.worker.ts` / `useWorkerPool.singleflight.test.ts`
- [ ] `scripts/checks/check-root-clean.mjs` 与 `.github/actions/setup/action.yml` 存在，且 `ci.yml` 的 `CI Gate` `needs` 含 `rootclean`；根目录无散落临时文件（规范见 [TEMP-FILES.md](./TEMP-FILES.md)，`npm run check:root-clean` 自检通过）
- [ ] `archive/prototype/` 目录及 `archive/prototype/shadcn/` 设计规范完整
- [ ] 根配置文件（`package.json` / `next.config.js` / `tsconfig.json` / `tailwind.config.js` / `postcss.config.js`）正确且依赖完整

## 功能验证

- [ ] Dnsmasq 规则格式正确 (`address=/domain/IP`)
- [ ] Hosts 文件格式正确 (`IP domain`)
- [ ] AdGuard 规则格式正确 (`||domain^`)
- [ ] 白名单格式正确 (`@@||domain^`)
- [ ] IPv4 阻止功能正常
- [ ] IPv6 阻止功能正常
- [ ] 自动去重功能正常
- [ ] 通配符处理正常
- [ ] 头部注释生成正确
- [ ] 文件下载功能正常
- [ ] 白名单功能正常（`+` 前缀）
- [ ] 注释域名功能正常（`!` 前缀）
- [ ] 自定义 DNS 功能正常（`@` 前缀）

## Web 管理工具

- [ ] URL 导入功能正常
- [ ] 预设源加载正常
- [ ] 手动编辑功能正常
- [ ] 本地文件加载正常
- [ ] 生成规则功能正常
- [ ] 预览功能正常
- [ ] 复制到剪贴板功能正常
- [ ] 下载功能正常
- [ ] 主题切换功能正常
- [ ] 语言切换功能正常
- [ ] 自动保存/恢复功能正常

## 路由器兼容性

- [ ] 梅林固件测试通过
- [ ] OpenWrt 测试通过
- [ ] 小米路由器测试通过
- [ ] 华硕路由器测试通过
- [ ] TP-Link 路由器测试通过

## Git 规范

- [ ] `.gitignore` 配置正确
- [ ] 提交信息符合规范
- [ ] 版本号已更新

## 维护检查

- [ ] 规则有效性已验证
- [ ] 无效域名已清理
- [ ] 上游更新已同步
