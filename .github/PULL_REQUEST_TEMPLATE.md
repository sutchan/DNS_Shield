<!-- 最后审查：2026-11-12（与 package.json v3.17.4 对齐；第十八轮全量文档核查） -->
<!-- 提交 Pull Request 前请填写以下信息，删除不必要的部分 -->

## 变更说明

<!-- 简要描述本次 PR 的改动内容与目的（1-2 句话） -->

## 变更类型

<!-- 勾选适用项（在 [ ] 中填 x） -->

- [ ] feat: 新增功能
- [ ] fix: 修复缺陷
- [ ] docs: 文档更新
- [ ] style: 代码风格调整
- [ ] refactor: 代码重构
- [ ] perf: 性能优化
- [ ] test: 测试相关
- [ ] chore: 构建/依赖/配置变更

## 关联 Issue

<!-- 关联并关闭相关 issue，例如：Closes #123 -->

## 改动详情

<!-- 列出主要改动点，便于审查 -->

-

## 测试说明

<!-- 描述如何验证本次改动，确认功能正常 -->

- [ ] `npm run lint` 通过
- [ ] `npm run test` 通过（如涉及规则生成/解析逻辑）
- [ ] `npm run build` 成功
- [ ] `node scripts/checks/check-root-clean.mjs` 通过（CI 首步 `rootclean` 门禁）与 `node scripts/sync-facts.mjs --check` 通过（文档版本展示位）
- [ ] 手动验证主流程（域名解析、规则生成、复制/下载）

## 代码审查自查清单（提交前）

<!-- 依据下列代码审查自查清单，提交前逐项自查 -->

- [ ] **命名规范**：变量/函数/组件命名清晰、无拼写错误，遵循项目约定
- [ ] **代码结构**：单一职责、无过度嵌套；纯逻辑归入 `src/utils/`，含 React/DOM 的部分归入 `hooks/` 或 `components/`
- [ ] **可读性**：复杂逻辑有精简注释；无大段调试日志残留
- [ ] **错误处理**：外部输入（URL/文件名/用户文本）已校验；异常被捕获并以 toast/UI 错误态反馈，未透出原始错误栈
- [ ] **安全性**：输出以 React 文本节点渲染（非 `dangerouslySetInnerHTML`）；无硬编码密钥；文件名/URL 经净化与校验
- [ ] **性能**：回调经 `useCallback` 稳定（避免 memo 组件 props 抖动）；无不必要的重渲染；耗时计算已防抖/缓存
- [ ] **测试覆盖**：核心逻辑（`src/utils`）有单测；新增/修改逻辑同步补充测试
- [ ] **类型安全**：`tsconfig` 开启 `strict`，无 `any` 绕过；`tsc --noEmit` 通过
- [ ] **可访问性**：交互元素有 `aria-*` / `label`，表单字段关联正确
- [ ] **无 console 残留**：生产路径无 `console.*`（调试日志统一经 `src/utils/logger`）

## 检查清单

- [ ] 提交信息遵循 `type: 描述` 规范
- [ ] 已同步更新版本号（package.json / src/config/version.ts / next.config.js / docs/config.yaml / 13 处文档展示位 / public/ 产物头部 / 被改动文件头注释）
- [ ] 已更新 CHANGELOG.md
- [ ] 无密钥、Token 等敏感信息泄露
