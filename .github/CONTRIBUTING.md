<!-- 最后审查：2026-11-22（与 package.json v3.19.2 对齐；第二十轮：分支命名与仓库长期分支策略对齐 SPEC §7.1、代码规范指向 SPEC §4.5、新增提交前门禁清单、头注释版本修正） -->

# 贡献指南

欢迎参与 DNS Shield 项目的开发和维护！本指南将帮助你了解如何为项目做出贡献。

> **规范以 [`docs/SPEC.md`](../docs/SPEC.md) 为准**：目录职责见 SPEC §2.1，编码规范见 §4.5，任务记录规范见 §5.3，分支策略见 §7.1，提交前门禁见 §7.2。本指南只讲协作流程，二者冲突时以 SPEC 为准。

## 贡献方式

### 1. 报告问题

如果你发现了 bug 或有新功能建议，请在 GitHub 上创建一个 issue：

1. 访问 [GitHub Issues](https://github.com/sutchan/DNS_Shield/issues)
2. 点击 "New Issue"
3. 选择合适的模板（Bug 报告或功能请求）
4. 填写详细信息，包括：
   - 问题描述
   - 复现步骤
   - 预期行为
   - 实际行为
   - 环境信息（浏览器、操作系统等）
   - 相关截图或日志（如有）

### 2. 提交代码

如果你想直接修改代码并提交 PR，请按照以下步骤操作：

#### 2.1  Fork 仓库

1. 访问 [DNS Shield 仓库](https://github.com/sutchan/DNS_Shield)
2. 点击右上角的 "Fork" 按钮，将仓库复制到你的 GitHub 账户

#### 2.2  克隆仓库

```bash
# 克隆你 fork 的仓库
git clone https://github.com/YOUR_USERNAME/DNS_Shield.git

# 进入项目目录
cd DNS_Shield

# 添加 upstream 远程仓库
git remote add upstream https://github.com/sutchan/DNS_Shield.git
```

#### 2.3  创建分支

```bash
# 创建并切换到新分支
git checkout -b feature/your-feature-name
```

分支命名规范（贡献者分支）：
- 功能分支：`feature/功能名称`
- 修复分支：`fix/问题描述`
- 文档分支：`docs/文档名称`
- 紧急修复分支：`hotfix/问题描述`
- 非紧急缺陷分支：`bugfix/问题描述`
- 发布准备分支：`release/版本号`

> **仓库长期分支仅 `main` 与 `dev` 两个**（SPEC §7.1）。贡献分支合并后请删除自己的远程分支；依赖升级类分支（如 dependabot 的破坏性大版本）不要直接合入 `main`，应在 `dev` 上逐个验证后再合。

#### 2.4  进行修改

根据你的贡献类型进行相应的修改：

- **添加/修改域名**：编辑 `public/domains.txt` 文件
- **修改 Web 管理工具**：编辑 `src/` 目录下的文件
- **更新文档**：编辑相应的文档文件

#### 2.5  测试修改

确保你的修改不会破坏现有功能：

1. 运行 Web 管理工具，测试基本功能
2. 生成规则文件，检查格式是否正确
3. 验证修改是否解决了问题

#### 2.6  提交更改

```bash
# 添加修改的文件
git add .

# 提交更改，使用规范的提交信息
git commit -m "feat: 添加新功能描述"  # 功能添加
# 或
git commit -m "fix: 修复问题描述"    # 问题修复
# 或
git commit -m "docs: 更新文档描述"    # 文档更新
```

提交信息规范：
- `feat: 描述` - 新功能
- `fix: 描述` - 修复问题
- `docs: 描述` - 文档更新
- `chore: 描述` - 其他更改
- `refactor: 描述` - 代码重构
- `style: 描述` - 代码风格调整
- `test: 描述` - 测试相关
- `perf: 描述` - 性能优化
- `ci: 描述` - CI/CD 配置变更
- `revert: 描述` - 回滚提交

#### 2.7  推送分支

```bash
# 推送分支到你的 fork
git push origin feature/your-feature-name
```

#### 2.8  创建 Pull Request

1. 访问你的 fork 仓库
2. 点击 "Compare & pull request"
3. 填写 PR 描述，包括：
   - 更改内容
   - 解决的问题（如果有）
   - 测试情况
4. 点击 "Create pull request"

## 开发流程

### 1. 环境设置

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 运行生产服务器
npm run start
```

### 2. 代码规范

完整约定见 [SPEC §4.5 编码规范](../docs/SPEC.md)，要点：

- 使用 TypeScript（`strict: true`），生产代码禁用 `any` 与游离 `console.*`（统一走 `utils/logger`）
- `src/` 下源文件（含测试）≤200 行；`src/utils/` 必须是可在 node 环境单测的纯函数
- 单一数据源：版本号、默认设置、格式清单、GEO 文案均只允许一处定义
- Hook 返回值与 Context `value` 须 `useMemo` 稳定；Worker 须做任务标识校验并结算挂起任务
- 所有用户可见文案走 `useT()` / locale JSON，新增键同步 16 语
- 遵循 ESLint 规则（`next/core-web-vitals` + `next/typescript`），注释只写「为什么」

### 3. 测试规范

- 提交前必跑门禁（缺一不得提交）：

  ```bash
  node scripts/checks/check-root-clean.mjs      # 根目录临时文件洁净度
  node scripts/sync-facts.mjs --check    # 13 处文档版本展示位
  npm run check:locales                     # 16 语 / 212 键一致
  npm run lint && npx tsc --noEmit && npm run test
  ```

- 确保所有功能正常工作
- 测试不同浏览器兼容性
- 验证生成的规则文件格式正确
- 改动 `public/domains.txt` 时另跑 `node scripts/generators/count-domains.mjs` 核对计数

### 4. 临时文件与产物规范

所有**一次性文件**统一存放到仓库根的固定子目录 `.tmp/`（已被 `.gitignore` 忽略），禁止散落在仓库根或其他目录：

- **应放入 `.tmp/`**：一次性脚本与探针、调试输出、运行日志、中间产物、转换/翻译类临时程序
- **禁止散落**：仓库根、`scripts/` 等正式目录不得出现 `_` 前缀的临时脚本或测试文件（如 `_probe.mjs`、`_tmp.test.ts`）
- **门禁**：`scripts/checks/check-root-clean.mjs` 是 CI 首步的根目录清洁度门禁，会拦截上述散落条目并要求归位到 `.tmp/`
- **工作流工具链**：`.github/actions/setup` 与各工作流已升级至 `actions/checkout@v5` / `actions/setup-node@v6` / `actions/upload-artifact@v5`；依赖缓存改用 setup-node 内置 `cache: 'npm'`（不再需要独立的 `actions/cache` 与 pnpm store 路径解析）（2026-11-12 实况；升级记录见 CHANGELOG `[Unreleased]`）
- **会话结束即清理**：`.tmp/` 内容视为可随时删除的缓存；需要长期留存的证据（截图、报告）应写入 `docs/`，或固化为测试断言随代码入库
- **正式产物目录**：测试覆盖率、审计报告等输出写入 `coverage/`、`reports/`（均已 gitignore），不得写入仓库根

## 维护流程

### 1. 域名管理

- **添加域名**：在 `public/domains.txt` 中添加新域名，遵循格式规范
- **删除域名**：从 `public/domains.txt` 中删除无效或过期的域名
- **更新规则**：使用 Web 管理工具生成更新后的规则文件

### 2. 版本发布

- 遵循 SemVer 版本号规范（patch / minor / major 按变更级别）
- 更新 `package.json` version（权威源）与 `src/config/version.ts` APP_VERSION、`next.config.js` env.version、`docs/config.yaml`
- 运行 `node scripts/sync-facts.mjs` 同步 13 处文档展示位，`--check` 校验
- 运行 `node scripts/generators/gen-format-files.mjs` 重建 `public/` 11 个产物头部版本
- 仅更新被改动文件的头注释版本号（禁止全仓库批量刷写）
- 新增 `CHANGELOG.md` 对应版本小节并记录版本变更说明
- **GitHub Release 自动发布（无需手动打 tag）**：`release.yml` 在 `Deploy` 工作流于 `main` 分支全绿（即 `push → CI → Deploy` 门禁链路全部成功）后，自动按 `package.json` 版本创建轻量 tag `vX.Y.Z` 并发布 Release（含规则文件 zip 与全部单文件资产）；tag 已存在则跳过。开发者侧只需本地执行 `npm version patch|minor|major` 后 `git push`，无需手动打 tag

## 行为准则

- 尊重其他贡献者
- 提供建设性的反馈
- 遵循项目的代码和文档规范
- 保持提交历史清晰

## 联系方式

如果有任何问题或建议，可以通过以下方式联系项目维护者：

- GitHub Issues：[https://github.com/sutchan/DNS_Shield/issues](https://github.com/sutchan/DNS_Shield/issues)

感谢你的贡献！