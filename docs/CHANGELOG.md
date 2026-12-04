# 变更日志（CHANGELOG）

本项目遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 风格，版本号遵循语义化版本。
版本唯一权威是根目录 `package.json` 的 `version`；构建产物 `dist/vercel-cn.user.js` 的 `@version` 由构建注入。

升版粒度约定（详见[项目规范](./项目规范.md) §10）：

- 新增页面或整批覆盖 → minor（如 0.14.0）
- 零星词条补充、术语修正、缺陷修复 → patch（如 0.15.1）
- 纯文档改动 → 不升版

词条数 / 规则数为该版本发布时 `npm run check` 实测值。

## [Unreleased]

暂无。

## [0.15.1] - 2026-12-04### 修复

- 动态更新失效：文本映射改为 `{ src, out }`，页面改写同一节点时丢弃旧映射并按新原文重译
- 属性映射按单属性记录，`MutationObserver` 新增 `attributes` 监听，元素根节点也纳入属性通道
- 保留原 `@namespace`，避免 Tampermonkey 更新时生成重复脚本；补 `@homepageURL`

### 变更

- `scanner` 拆出 `scanner-attrs.js`（属性翻译通道）；新增 `scripts/modules.mjs` 作为 build / check 共用的模块清单单一来源
- 门禁补强：`check` 校验源文件 ≤ 200 行、`dist @version` 与 `package.json` 一致
- 新增 `scripts/dom-test.mjs`（jsdom）DOM 回归：动态重译 / 还原 / 语言切换
- 新增 GitHub Actions CI（`check → test:dom → build → git diff --exit-code`）
- 仓库治理：补 MIT `LICENSE`、非官方声明

## [0.15.0] - 2026-12-04

- 连接器（Connect）页 7 条：搜索、关联 / 创建按钮与空态说明（1163 词条 / 49 规则）

## [0.14.0] - 2026-12-04

- 添加域名弹窗 6 条：标题、环境去向与重定向选项；新增 `Add N Domains`、`NNN Temporary / Permanent Redirect` 3 条规则（1156 词条 / 49 规则）

## [0.13.0] - 2026-12-04

- 新增部署详情页子模块 `dict-deploy.js` 15 条（摘要 / 静态资源 / 部署检查 / 能力卡片）；新增 10 条资源徽标计数规则（1150 词条 / 46 规则）

## [0.12.0] - 2026-12-04

- 面板支持收起（`−` / `+`）与标题栏拖动，位置夹紧在视口内（边距 8px）；`collapsed` / `pos` 持久化
- 拆分 `panel-store.js`（持久化）与 `panel-move.js`（拖动）

## [0.11.3] - 2026-12-04

- 术语统一：繁体 Agent →「智慧代理」、`Secret Key` →「金鑰」、Store 简体 →「存储库」
- 新增 `docs/术语表.md`（权威译名口径）与 `scripts/glossary.mjs` 禁用写法门禁（接入 `npm run check`）

## [0.11.2] - 2026-12-04

- Webhook 添加页 9 条（含 POST 与 Pro plan 链接拆分片段），1135 词条

## [0.11.1] - 2026-12-04

- 账户设置页 19 条（头像 / 显示名称 / 默认范围 / 邮箱 / 手机号 / 用户 ID），1126 词条

## [0.11.0] - 2026-12-04

- 新增智能体创建向导子模块 `dict-agent.js` 27 条（模板 / 命名 / 指令 / 渠道 / 连接），1107 词条

## [0.10.1] - 2026-12-04

- 用量页「告警」卡片长句 1 条，1080 词条

## [0.10.0] - 2026-12-04

- 新增展示属性翻译：`placeholder` / `title` / `aria-label` / `alt`，独立跳过规则，不改表单 `value`
- 新增输入框与属性文案子模块 `dict-input.js`，1079 词条

## [0.9.1] - 2026-12-04

- 新建项目页补 6 条（协作按钮 + 被链接拆分的拖拽提示片段），1076 词条

## [0.9.0] - 2026-12-04

- 模板库卡片 7 条整句 + 4 条模板规则（`… Boilerplate`、`… with zero configuration.` 等），1070 词条 / 36 规则

## [0.8.1] - 2026-12-04

- 控制台 `Create New` 菜单 5 条（Domain / Agent / AI Gateway Key / Team Member 等），1063 词条

## [0.8.0] - 2026-12-04

- 长句整段翻译：新增 `dict-longtext.js` / `dict-security.js` / `dict-docs.js` 共 59 条（定价 / 企业 / 安全 FAQ / 文档卡片），1058 词条 / 32 规则

## [0.7.0] - 2026-12-04

- 控制面板 UI 改版：深色卡片、分段语言控件、自定义滑块开关，修复语言标签换行

## [0.6.0] - 2026-12-04

- 新增账户设置子模块 `dict-account.js` 65 条（个人资料 / 登录方式 / 邮箱 / 令牌 / 会话 / 双重验证），999 词条 / 32 规则

## [0.5.0] - 2026-12-04

- 修正纯时长误译：`0s` / `12s` 不再译成「N 秒前」，相对时间规则强制要求 `ago`
- 日期本地化下沉到引擎：`dictionary.months` + `translator.localizeDate`（`Nov 6` / `Dec 3, 2026` / 时间区间），934 词条 / 32 规则

## [0.4.0] - 2026-12-04

- 抓取 vercel.com 公开页面 22 个路由补词：新增 `dict-site.js` / `dict-product.js` / `dict-console.js`，定价页字段补入 `dict-billing.js`，904 词条 / 37 规则

## [0.3.0] - 2026-12-03

- 词库按页面大规模扩充至 8 个子模块：552 词条 / 24 规则
- 校验脚本新增跨模块重复词条与重复规则检测

## [0.2.0] - 2026-12-03

- 词典按业务域拆分为多个子模块（217 词条 / 12 规则），单文件 ≤ 200 行

## [0.1.1] - 2026-12-03

- README 增加一键安装链接；版本 bump 至 0.1.1

## [0.1.0] - 2026-12-03

- 首个可用版本：实时翻译引擎（词典 + 动态规则 + `MutationObserver`）、控制面板（开关 / 语言切换）、构建与校验脚本，107 词条 / 5 规则
