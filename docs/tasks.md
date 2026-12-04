# Vercel 中文翻译油猴脚本 — 任务清单

> 本文档是本项目的**唯一任务来源**（single source of truth）。所有待办、进行中、已完成任务均在此维护；其他文档不维护第二份任务状态。
>
> 版本唯一权威来源：`package.json` 的 `version` 字段；构建脚本据此注入脚本头 `@version`。

## 项目概述

为 https://vercel.com/ 开发一款 Tampermonkey 油猴脚本，实现页面 UI 字符串的实时中文化翻译。

### 核心需求

1. 覆盖静态渲染与动态加载的文本内容
2. 保持页面布局不被破坏
3. 支持翻译开关
4. 支持语言切换（简体中文 / 繁体中文 / 英文）

### 技术方案

- 运行环境：Tampermonkey 油猴脚本（`@grant none`，单文件 `.user.js` 分发）
- 翻译来源：内置词典（英文 → 简体中文 / 繁体中文），离线、零 CORS、零依赖；预留 API 翻译扩展点
- 动态内容：`MutationObserver` 监听 DOM 变化，防抖后增量翻译新增文本节点
- 布局安全：仅改写 `Text.nodeValue`，跳过 `<script>/<style>/<input>/<textarea>/<code>/<pre>` 等；控制面板为 `position:fixed` 独立浮层，不进入页面布局流
- 持久化：`localStorage`（键 `vercel-cn:settings`），枚举校验
- 语言优先级：简体中文（默认）→ 繁体中文 → 英文

### 目录结构

```
src/config.js       配置与常量
src/dictionary.js   词典聚合器（注册接口 + 查询契约）
src/dict-nav.js     词典子模块：导航 / 账号 / 团队权限 / 登录流程
src/dict-project.js 词典子模块：项目 / 部署 / 构建 / 域名 / 存储
src/dict-common.js  词典子模块：通用操作 / 状态 / 空态 / 法律文案
src/dict-billing.js 词典子模块：套餐 / 账单 / 发票
src/dict-functions.js 词典子模块：函数 / 运行时 / 区域 / 请求响应
src/dict-observe.js 词典子模块：分析 / 性能 / 可观测性 / 告警
src/dict-integrations.js 词典子模块：集成 / 市场 / Git 服务商 / 存储接入
src/dict-site.js    词典子模块：站点通用 / 页脚法律 / 登录注册 / 文档导航
src/dict-product.js 词典子模块：平台与产品术语
src/dict-console.js 词典子模块：控制台导航 / 安全与网络
src/dict-account.js 词典子模块：账户设置 / 令牌 / 会话 / 双重验证
src/dict-patterns.js 词典子模块：动态规则
src/translator.js   翻译引擎（查询 / 日期本地化 / 缓存 / 扩展点）
src/scanner.js      DOM 扫描与动态监听
src/panel.js        控制面板 UI 与持久化
src/main.js         主入口编排
scripts/build.mjs   打包脚本（模块合并 → dist/vercel-cn.user.js）
scripts/check.mjs   校验脚本（词典完整性 + 跨模块去重 + 语法检查）
scripts/samples.mjs 校验抽样用例（翻译回归）
```

## 任务清单

### 阶段一：项目骨架
- [x] T-01 配置与常量模块（`src/config.js`）
- [x] T-02 内置词典模块（`src/dictionary.js`）
- [x] T-03 翻译引擎模块（`src/translator.js`）

### 阶段二：核心翻译
- [x] T-04 DOM 扫描与动态监听模块（`src/scanner.js`）
- [x] T-05 控制面板 UI 模块（`src/panel.js`）
- [x] T-06 主入口编排（`src/main.js`）

### 阶段三：工程化与交付
- [x] T-07 打包脚本（`scripts/build.mjs`）
- [x] T-08 校验脚本（`scripts/check.mjs`）
- [x] T-09 项目配置（`package.json` / `.gitignore`）
- [x] T-10 使用文档（`README.md`）

### 阶段四：词典完善
- [x] T-11 词典按业务域拆分为多模块（解除单文件 200 行限制）
- [x] T-12 扩充导航 / 账号 / 团队角色词条
- [x] T-13 扩充项目 / 部署 / 域名 / 存储 / 环境变量词条
- [x] T-14 扩充通用操作 / 状态 / 账单 / 提示词条
- [x] T-15 扩充动态规则（更长的时间单位 / 数量短语）
- [x] T-16 同步构建与校验脚本的模块清单，更新文档

### 阶段五：词库扩充（v0.3.0）

- [x] T-17 扩充导航 / 账户 / 团队权限 / 登录流程词条（含第三方登录与邀请）
- [x] T-18 扩充项目列表、构建配置、部署操作、域名与存储接入词条
- [x] T-19 扩充通用操作、确认与空态、状态机、法律与站点信息词条
- [x] T-20 新增账单子模块（`src/dict-billing.js`）：套餐 / 周期 / 支付 / 发票
- [x] T-21 新增函数子模块（`src/dict-functions.js`）：函数类型 / 执行指标 / 区域 / 缓存
- [x] T-22 新增可观测性子模块（`src/dict-observe.js`）：流量 / 性能 / 追踪 / 告警
- [x] T-23 新增集成子模块（`src/dict-integrations.js`）：市场 / Git 服务商 / 存储接入
- [x] T-24 扩充动态规则（构建/部署耗时、剩余天数、到期、今天/昨天）
- [x] T-25 校验脚本增加跨模块重复词条与重复规则检测，防止 `Object.assign` 静默覆盖
- [x] T-26 同步 `package.json` 版本号（0.3.0）与文档、模块清单

### 阶段六：对照站点补词（v0.4.0）

- [x] T-27 抓取 vercel.com 公开页面（首页 / 定价 / 企业 / 客户 / 集成 / 模板 / 文档 / 更新日志 / 法律等 22 个路由），提取未覆盖文案候选
- [x] T-28 新增站点子模块（`src/dict-site.js`）：全站页头页脚、法律文档标题、登录注册、文档导航
- [x] T-29 新增产品子模块（`src/dict-product.js`）：微前端 / 沙箱 / 工作流 / 功能开关等平台术语
- [x] T-30 新增控制台子模块（`src/dict-console.js`）：控制台分组导航、安全与网络计费字段
- [x] T-31 定价页字段（套餐对比、席位、构建机器、合规项）补入 `src/dict-billing.js`
- [x] T-32 新增动态规则：加载状态占位、`Mon D, YYYY` 绝对日期
- [x] T-33 版本号 0.4.0 同步（`package.json` / 模块头 / 构建产物）与文档更新

### 阶段七：控制台用量页修正与日期本地化（v0.5.0）

- [x] T-34 修正纯时长误译：`0s` / `12s` 不再匹配成「N 秒前」，相对时间规则强制要求 `ago`，另补纯时长与 `1m 30s` 组合规则
- [x] T-35 日期本地化下沉到引擎：`dictionary.months` 月份表 + `translator.localizeDate` 整串识别 `Nov 6` / `Dec 3, 2026` / `Nov 3, 19:00 - Dec 3, 19:00`，删除 12 条月份硬编码规则
- [x] T-36 用量页对照补词：`Reads` / `Writes` / `Bandwidth` / `Revalidations` / `Throttles` / `Fluid Active CPU` / `Execution Units` / `Edge Middleware` 等 30 条进 `src/dict-console.js`
- [x] T-37 抽样用例抽离为 `scripts/samples.mjs`（33 条，含 `0s`、日期区间、`Updated 2m ago`、混合语言长句回归），`check.mjs` 保持 ≤200 行
- [x] T-38 新增 `Updated N ago` / 纯时长规则，规则总数 32 条
- [x] T-39 版本号 0.5.0 同步（`package.json` / 模块头 / 构建产物）与文档更新

### 阶段八：账户设置页补词（v0.6.0）

- [x] T-40 依据 vercel.com/docs/accounts 的界面截图与令牌创建流程文档，梳理 `/account/settings` 各分区文案
- [x] T-41 新增账户子模块（`src/dict-account.js`）：个人资料（Display Name / 用户名 / 默认团队）、登录方式（Passkey / SAML SSO）、邮箱（Set as Primary / Add Another）、令牌（Scope / Expiration / Revoke）、会话（Active Sessions / Revoke Session）、双重验证与危险区域，共 65 条
- [x] T-42 补齐登录态页面无法匿名抓取的边界说明，版本 0.6.0 同步与文档更新

## 进度与状态

| 任务 | 状态 | 说明 |
|------|------|------|
| T-01 ~ T-10 | 已完成 | 全部模块已实现并通过 `npm run check` 校验 |
| T-11 ~ T-16 | 已完成 | 词典按业务域拆分为 4 个子模块，217 词条 / 12 规则，校验通过 |
| T-17 ~ T-26 | 已完成 | 词典扩至 8 个子模块，552 词条 / 24 规则，校验通过（v0.3.0） |
| T-27 ~ T-33 | 已完成 | 对照线上页面补词，词典扩至 11 个子模块，904 词条 / 37 规则，校验通过（v0.4.0） |
| T-34 ~ T-39 | 已完成 | 用量页修正 + 日期本地化，934 词条 / 32 规则，校验通过（v0.5.0） |
| T-40 ~ T-42 | 已完成 | 账户设置页补词，词典扩至 12 个子模块，999 词条 / 32 规则，校验通过（v0.6.0） |

## 后续增强（backlog，暂不实施）

- [ ] 属性翻译（`placeholder` / `title` / `aria-label` / `alt`）
- [ ] 外部翻译 API 兜底（未命中词典时）
- [ ] 词典在线更新 / 用户自定义词典
- [ ] 控制面板拖拽与位置记忆
