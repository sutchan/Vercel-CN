# Vercel 中文翻译（Tampermonkey 油猴脚本）

将 https://vercel.com/ 的英文界面实时翻译为中文，支持简体中文 / 繁体中文 / 英文切换与翻译开关。

## 功能

- 覆盖静态渲染与动态加载的文本内容（`MutationObserver` 监听 + 增量翻译）
- 保持页面布局不被破坏（跳过代码块 / 富文本区域 / 表单值，不改 DOM 结构）
- 内置词典（1150 词条 / 46 条动态规则），离线、零依赖、零 CORS 请求
- 同时翻译文本节点与 `placeholder` / `title` / `aria-label` / `alt`，切换语言或关闭时可完整还原
- 覆盖站点公开页、项目控制台、用量页、账户设置页（资料 / 令牌 / 会话 / 双重验证）、智能体创建向导与 Webhook 添加页
- 长句整段翻译：定价特性说明、企业能力、安全页 FAQ 与文档中心卡片描述
- 模板库卡片：标题与描述的整句翻译（如 `Next.js Boilerplate`、`Get started with …`）
- 日期本地化：整串识别 `Nov 6` / `Dec 3, 2026` / `Nov 3, 19:00 - Dec 3, 19:00` 并转中文格式
- 浮动控制面板：深色紧凑卡片，开关 + 语言分段控件（标签单行不换行），可拖动、可收起为小胶囊，偏好与位置持久化到 `localStorage`
- 语言优先级：简体中文（默认）→ 繁体中文 → 英文

当前版本 **0.13.0**，词典共 **18 个业务域子模块**；新增整页覆盖按 minor 升版，纯词条补充或术语修正按 patch 升版。

## 覆盖范围

- **公开站点**：首页、定价、企业、安全、模板库、客户案例、集成、文档、更新日志、登录 / 注册、新建项目页
- **控制台**：项目列表与概览、部署列表与部署详情（摘要 / 资源徽标 / 部署检查）、构建、域名、存储、集成、函数、可观测性（分析 / 性能 / 用量）、告警
- **账户与设置**：个人资料、头像与用户名、默认范围与落地页、邮箱、手机号、访问令牌、会话、双重验证
- **智能体与 Webhook**：智能体创建向导（模板 / 命名 / 指令 / 渠道 / 连接）、Webhook 添加页

## 安装

### 一键安装（推荐）

1. 先安装 [Tampermonkey](https://www.tampermonkey.net/) 浏览器扩展。
2. 点击一键安装链接，Tampermonkey 会自动弹出脚本安装确认页，点「安装」即可：

**[安装 Vercel 中文翻译脚本](https://raw.githubusercontent.com/sutchan/Vercel-cn/main/dist/vercel-cn.user.js)**

> 若点击后未弹出安装页，请检查 Tampermonkey 是否已启用；也可复制链接到浏览器地址栏打开。

### 本地安装（开发用）

```bash
npm run build
```

构建后打开 Tampermonkey 管理面板 → 新建脚本，将 `dist/vercel-cn.user.js` 内容粘贴保存；或选择「实用工具 → 从文件导入」。

> `@match` 已限定 `https://vercel.com/*` 与 `https://*.vercel.com/*`，仅在这些域名生效。

## 开发

```bash
npm run build   # 合并 src/ 模块 → dist/vercel-cn.user.js
npm run check   # 语法检查 + 词典完整性 + 翻译引擎抽样
```

## 目录结构

```
src/config.js       配置与常量（语言、存储键、跳过选择器）
src/dictionary.js   词典聚合器（注册接口，词条按业务域拆分）
src/dict-nav.js     词典子模块：导航 / 账号 / 团队权限 / 登录流程
src/dict-project.js 词典子模块：项目 / 部署 / 构建 / 域名 / 存储
src/dict-deploy.js 词典子模块：部署详情（摘要 / 静态资源 / 部署检查）
src/dict-common.js  词典子模块：通用操作 / 状态 / 空态 / 法律文案
src/dict-billing.js 词典子模块：套餐 / 账单 / 发票
src/dict-functions.js 词典子模块：函数 / 运行时 / 区域 / 请求响应
src/dict-observe.js 词典子模块：分析 / 性能 / 可观测性 / 告警
src/dict-integrations.js 词典子模块：集成 / 市场 / Git 服务商 / 存储接入
src/dict-site.js    词典子模块：站点通用 / 页脚法律 / 登录注册 / 文档导航
src/dict-product.js 词典子模块：平台与产品术语
src/dict-console.js 词典子模块：控制台导航 / 安全与网络
src/dict-input.js   词典子模块：输入框与属性文案（placeholder / title / alt）
src/dict-agent.js   词典子模块：智能体创建向导（模板 / 命名 / 指令 / 渠道）
src/dict-account.js 词典子模块：账户设置 / 令牌 / 会话 / 双重验证
src/dict-longtext.js 词典子模块：长句（定价特性 / 企业能力）
src/dict-security.js 词典子模块：长句（安全 FAQ / 防护说明）
src/dict-docs.js    词典子模块：长句（文档中心卡片描述）
src/dict-patterns.js 词典子模块：动态规则（时间 / 耗时 / 倒计时）
src/translator.js   翻译引擎（查询 / 日期本地化 / 缓存 / API 扩展点）
src/scanner.js      DOM 扫描与动态监听
src/panel-store.js  面板设置持久化（开关 / 语言 / 收起 / 位置）
src/panel-move.js   面板拖动与视口边界约束
src/panel.js        控制面板 UI（开关 / 语言 / 收起）
src/main.js         主入口编排
scripts/build.mjs   打包脚本
scripts/check.mjs   校验脚本
scripts/samples.mjs 校验抽样用例
scripts/glossary.mjs 术语禁用写法（供校验调用）
docs/项目规范.md     项目规范（模块契约 / 词典写法 / 门禁 / 版本文档流程）
docs/术语表.md       权威译名口径（核心术语 / 不译清单 / 繁体用词约定）
docs/tasks.md       任务清单（唯一任务源：待办 / 进度 / backlog）
docs/tasks-done.md  已完成任务归档
```

## 文档

- [项目规范](docs/项目规范.md)：模块契约、词典与规则编写规范、质量门禁、版本与提交流程、覆盖边界
- [术语表](docs/术语表.md)：权威译名口径，术语改动先改此表，再由 `npm run check` 拦截禁用写法
- [任务清单](docs/tasks.md)：唯一任务源，未完成项、进度汇总与 backlog
- [已完成任务](docs/tasks-done.md)：按阶段归档的历史任务

## 扩展词典

按业务域编辑对应的 `src/dict-*.js` 子模块：

- 精确词条：在对应子模块的 `add({...})` 中新增 `'原文': { 'zh-CN': '简体', 'zh-TW': '繁体' }`
- 动态规则：在 `src/dict-patterns.js` 数组中新增 `{ test: /正则/, 'zh-CN': '模板', 'zh-TW': '模板' }`（模板用 `$1`/`$2` 占位）

> 请勿直接编辑 `dist/vercel-cn.user.js`（构建产物）。新增子模块时须同步 `scripts/build.mjs` 与 `scripts/check.mjs` 的模块清单。

修改后运行 `npm run check` 校验、`npm run build` 重新打包。

## 局限（见 docs/tasks.md 后续增强）

- 仅翻译文本节点与 `placeholder` / `title` / `aria-label` / `alt` 四类展示属性；表单 `value`、代码块、富文本区域保持原文
- 品牌名（Vercel / GitHub / Slack / Linq / AI Gateway / v0 等）保留原文；登录态内页以截图与官方文档取证，不做逐条穷举
- 词典未覆盖的文案保持英文原文（预留了 API 翻译扩展点，默认关闭）
