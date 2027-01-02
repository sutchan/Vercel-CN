# Vercel 中文翻译油猴脚本 — 已完成任务归档

> 本文档归档 `docs/tasks.md` 中已完成的任务，按阶段保留任务编号与验收说明（阶段编号按完成顺序连续编号，无重复无跳号）。
> `docs/tasks.md` 不再重复维护这些条目；最近的同步日期：2026-12-26。

## 阶段一：项目骨架

- [x] T-01 配置与常量模块（`src/config.js`）
- [x] T-02 内置词典模块（`src/dictionary.js`）
- [x] T-03 翻译引擎模块（`src/translator.js`）

## 阶段二：核心翻译

- [x] T-04 DOM 扫描与动态监听模块（`src/scanner.js`）
- [x] T-05 控制面板 UI 模块（`src/panel.js`）
- [x] T-06 主入口编排（`src/main.js`）

## 阶段三：工程化与交付

- [x] T-07 打包脚本（`scripts/build.mjs`）
- [x] T-08 校验脚本（`scripts/check.mjs`）
- [x] T-09 项目配置（`package.json` / `.gitignore`）
- [x] T-10 使用文档（`README.md`）

## 阶段四：词典完善（v0.2.0）

- [x] T-11 词典按业务域拆分为多模块（解除单文件 200 行限制）
- [x] T-12 扩充导航 / 账号 / 团队角色词条
- [x] T-13 扩充项目 / 部署 / 域名 / 存储 / 环境变量词条
- [x] T-14 扩充通用操作 / 状态 / 账单 / 提示词条
- [x] T-15 扩充动态规则（更长的时间单位 / 数量短语）
- [x] T-16 同步构建与校验脚本的模块清单，更新文档

## 阶段五：词库扩充（v0.3.0）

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

## 阶段六：对照站点补词（v0.4.0）

- [x] T-27 抓取 vercel.com 公开页面（首页 / 定价 / 企业 / 客户 / 集成 / 模板 / 文档 / 更新日志 / 法律等 22 个路由），提取未覆盖文案候选
- [x] T-28 新增站点子模块（`src/dict-site.js`）：全站页头页脚、法律文档标题、登录注册、文档导航
- [x] T-29 新增产品子模块（`src/dict-product.js`）：微前端 / 沙箱 / 工作流 / 功能开关等平台术语
- [x] T-30 新增控制台子模块（`src/dict-console.js`）：控制台分组导航、安全与网络计费字段
- [x] T-31 定价页字段（套餐对比、席位、构建机器、合规项）补入 `src/dict-billing.js`
- [x] T-32 新增动态规则：加载状态占位、`Mon D, YYYY` 绝对日期
- [x] T-33 版本号 0.4.0 同步（`package.json` / 模块头 / 构建产物）与文档更新

## 阶段七：控制台用量页修正与日期本地化（v0.5.0）

- [x] T-34 修正纯时长误译：`0s` / `12s` 不再匹配成「N 秒前」，相对时间规则强制要求 `ago`，另补纯时长与 `1m 30s` 组合规则
- [x] T-35 日期本地化下沉到引擎：`dictionary.months` 月份表 + `translator.localizeDate` 整串识别 `Nov 6` / `Dec 3, 2026` / `Nov 3, 19:00 - Dec 3, 19:00`，删除 12 条月份硬编码规则
- [x] T-36 用量页对照补词：`Reads` / `Writes` / `Bandwidth` / `Revalidations` / `Throttles` / `Fluid Active CPU` / `Execution Units` / `Edge Middleware` 等 30 条进 `src/dict-console.js`
- [x] T-37 抽样用例抽离为 `scripts/samples.mjs`（33 条，含 `0s`、日期区间、`Updated 2m ago`、混合语言长句回归），`check.mjs` 保持 ≤200 行
- [x] T-38 新增 `Updated N ago` / 纯时长规则，规则总数 32 条
- [x] T-39 版本号 0.5.0 同步（`package.json` / 模块头 / 构建产物）与文档更新

## 阶段八：账户设置页补词（v0.6.0）

- [x] T-40 依据 vercel.com/docs/accounts 的界面截图与令牌创建流程文档，梳理 `/account/settings` 各分区文案
- [x] T-41 新增账户子模块（`src/dict-account.js`）：个人资料（Display Name / 用户名 / 默认团队）、登录方式（Passkey / SAML SSO）、邮箱（Set as Primary / Add Another）、令牌（Scope / Expiration / Revoke）、会话（Active Sessions / Revoke Session）、双重验证与危险区域，共 65 条
- [x] T-42 补齐登录态页面无法匿名抓取的边界说明，版本 0.6.0 同步与文档更新

## 阶段九：文档规范化（2026-12-04）

- [x] T-43 新建 `docs/项目规范.md` V1.0：模块契约、词典编写规范、规则与日期本地化规范、质量门禁、版本与提交流程、覆盖边界、验收清单
- [x] T-44 README 增加文档索引，链接项目规范与任务清单
- [x] T-45 任务流转落地：已完成条目迁入本文件，`docs/tasks.md` 仅保留待办、进度表与 backlog，两文档不重复

## 阶段十：控制面板 UI 改版（v0.7.0）

- [x] T-46 面板视觉与排版优化：宽度 244px 固定、语言标签 `white-space:nowrap` 单行、选中项白色胶囊、未选中透明 + hover 微亮；开关改为自定义滑块（蓝/灰轨道 + 位移圆点 + 开启/关闭文字）；深色卡片贴合 Vercel 控制台风格

## 阶段十一：长句翻译（v0.8.0）

- [x] T-47 抓取 12 个公开页面（首页 / 定价 / 企业 / 安全 / AI / 文档 / 更新日志 / 客户 / 集成 / 模板 / 登录 / 注册），抽取长度 45–220 字符的整行文本，过滤已覆盖词条后得到 232 条候选
- [x] T-48 新增三个长句子模块共 59 条：`dict-longtext.js`（定价特性 + 企业能力 22 条）、`dict-security.js`（安全 FAQ / 防护说明 12 条）、`dict-docs.js`（文档中心卡片 26 条）；剔除含内联链接、被拆分半句的条目
- [x] T-49 补 3 条长句抽样回归，版本 0.8.0 同步，README / 项目规范 / 任务文档更新

## 阶段十一·附：控制台 Create New 菜单（v0.8.1）

- [x] T-50 依据控制台 `Create New` 下拉菜单截图补齐 5 条：`Create New` / `Domain` / `Agent` / `AI Gateway Key` / `Team Member`（v0.8.1）

## 阶段十二：模板库卡片（v0.9.0）

- [x] T-51 依据 Clone Template 页截图补 7 条整句：`Next.js Boilerplate` / `Flask Python Boilerplate` 两个标题、Vite+React / Next.js / Flask / Agent 四条卡片描述、页脚「只需要 Web Analytics 或 Speed Insights？创建一个空项目」
- [x] T-52 新增 4 条模板规则：`… Boilerplate` 标题、`Get started with … in seconds.`、`… with zero configuration.`、`Deploy … applications with zero configuration.`，覆盖截图之外的同类卡片
- [x] T-53 新建项目页 `/new` 补 6 条：`Collaborate on a Pro Trial`、拖拽提示整句及其被链接拆分的 `file` / `or a` / `folder` 片段（v0.9.1）；输入框 placeholder 属属性，按规范不处理

## 阶段十三：属性翻译（v0.10.0）

- [x] T-54 scanner 新增属性翻译：`placeholder` / `title` / `aria-label` / `alt` 四类展示属性，独立跳过 `code/pre/contenteditable/data-vc-skip`，不改表单 `value`
- [x] T-55 属性原文存入 `WeakMap`，语言切换/关闭时 `restoreAll()` 一并还原；增量节点同时处理文本与属性
- [x] T-56 新增 `src/dict-input.js`：`Search Projects`、`Search Projects...`、`Ask v0 to build or enter a Git repository URL…`；README / 规范 / 任务文档同步，backlog 移除属性翻译

## 阶段十四：用量页零星文案（v0.10.1）

- [x] T-57 用量页「告警」卡片正文 `Get notified when usage or errors spike across your projects.` 收录为整句（`升级到 Pro` 已有规则覆盖），1080 词条

## 阶段十五：智能体创建页（v0.11.0）

- [x] T-58 新建 `src/dict-agent.js`：页头、模板区（空白模板 / Slack 编码智能体及描述）、命名区（GitHub 权限范围 / 私有仓库名称）、指令区、渠道区（网页聊天 / Slack / GitHub / Linq 及状态与说明）、连接区（搜索占位与说明），共 27 条；`Search connections...` 走属性通道，1107 词条

## 阶段十六：账户设置页补齐（v0.11.1）

- [x] T-59 依据登录态截图补 19 条：头像区 3 条、显示名称与用户名说明 3 条、默认范围（Default Scopes / Landing Page / 团队说明）3 条、邮箱说明 2 条、手机号区 3 条、用户 ID 区 3 条，1126 词条

## 阶段十七：Webhook 添加页（v0.11.2）

- [x] T-60 补 9 条：`Add Webhooks`、项目范围说明、`Specific Projects`、事件说明、POST 句前后片段、`This feature is available on the Pro plan.` 及被链接拆分的 `This feature is available on the` / `Pro plan`，1135 词条

## 阶段十八：词典术语整理（v0.11.3）

- [x] T-61 术语整理：繁体 Agent 统一「智慧代理」（15 条由「智能體」改写）、`Secret Key` 繁体统一「金鑰」、`Create Store` / `Store Name` / `Connect Store` 简体统一「存储库」；新建 `docs/术语表.md`（核心术语 + 不译清单 + 繁体用词约定）与 `scripts/glossary.mjs` 门禁（接入 `npm run check`），README 与项目规范同步

## 阶段十九：文档全面同步（2026-12-04）

- [x] T-62 规范升 V1.1：属性翻译写入交付约束与 scanner 契约、术语表纳入文档体系与门禁清单、版本粒度改为「整页覆盖 minor / 零星词条与术语修正 patch」；README 版本与目录补 `glossary.mjs`；`tasks.md` 子模块数改正为 17、候选方向更新；`tasks-done` 将 T-50 归入 v0.8.1 独立阶段；术语表补相关文档互链

## 阶段二十：面板收起与拖动（v0.12.0）

- [x] T-63 面板遮挡修复：标题栏加收起按钮，收起后隐藏语言组与状态文字、宽度 244px → 约 149px；标题栏可拖动，位置改用 `left/top` 并夹紧在视口内（边距 8px）；`collapsed` 与 `pos` 写入 localStorage，刷新后还原；拖动与收起只保存偏好，不触发整页重译。拆分 `panel-store.js`（持久化）与 `panel-move.js`（拖动），`panel.js` 保持 200 行内

## 阶段二十一：部署详情页（v0.13.0）

- [x] T-64 新建 `src/dict-deploy.js` 15 条：`Deployment Details` / `Latest` / `Current` / `Deployment Summary` / `Static Assets`、部署检查区（标题 / 空态 / 说明 / `Add Checks` / `Not Enabled`）、`Assigning Custom Domains`、底部四张能力卡片描述；`dict-patterns` 新增 10 条徽标规则（`All/HTML/JS/CSS/Image/Misc/PAGE/API/Meta (N)` 与 `N Recommendations`），1150 词条 / 46 规则

## 阶段二十二：仓库首页改版（文档）

- [x] T-65 README 重写：顶部徽标与一句话定位、控制面板展开 / 收起实拍图（`docs/assets/panel.png`、`panel-collapsed.png`）、Private 仓库安装权限说明、使用说明（开关 / 语言 / 收起 / 拖动）、覆盖范围与门禁摘要；目录结构收敛为模块职责，详细清单保留在项目规范

## 阶段二十三：添加域名弹窗（v0.14.0）

- [x] T-66 `Add Domains` 弹窗 6 条：标题、说明整段（环境别名语义）、`Or paste multiple domains`、`Connect to an environment`、`Redirect to Another Domain`、`No Redirect`；`dict-patterns` 新增 `Add N Domains`、`NNN Temporary / Permanent Redirect` 3 条规则，1156 词条 / 49 规则

## 阶段二十四：连接器页（v0.15.0）

- [x] T-67 `dict-integrations` 新增连接器 7 条：`Connector(s)`、`Search connectors`（搜索框属性）、`Link Connector`、`Create Connector`、`No connectors connected`、空态说明整段；顶部 `Connect` 与「了解更多」沿用既有词条，1163 词条 / 49 规则

## 阶段二十五：全项目审查修复（v0.15.1）

- [x] T-68 修复动态更新失效：文本映射改为 `{ src, out }`，页面改写同一节点时丢弃旧映射并重译；属性映射按单属性记录，新增 `attributes` 监听，元素根节点也纳入属性通道
- [x] T-68 `scanner` 拆出 `scanner-attrs.js`（161 + 69 行），属性文案 `Search connectors` 归位 `dict-input`；新增 `scripts/modules.mjs` 作为 build / check 共用模块清单
- [x] T-68 门禁补强：`check` 校验源文件 ≤200 行、`dist @version` 与 `package.json` 一致；新增 `scripts/dom-test.mjs`（jsdom）覆盖动态重译 / 还原 / 语言切换；GitHub Actions 执行 `check → test:dom → build → diff`
- [x] T-68 仓库治理：补 MIT `LICENSE`、非官方声明、`@author` / `@license` / `@homepageURL` 修正；保留原 `@namespace` 以免 Tampermonkey 更新时生成重复脚本；任务文档同步版本与词条数，移除已完成 backlog

## 阶段二十六：文档全面审校（2026-12-04，文档改动不升版）

- [x] T-69 新增 `docs/CHANGELOG.md` 变更日志（Keep a Changelog 风格，0.1.0 ~ 0.15.1 全版本回溯，词条数 / 规则数为各版本 check 实测值）；README 补环境要求（Node ≥ 20 / jsdom 仅测试需要）与常见问题（FAQ）节；项目规范修正模块合并顺序（补 `panel-store` / `panel-move`）、文档体系表纳入变更日志；子模块计数措辞统一为「18 个词典子模块 = 17 业务域 + 动态规则」

## 阶段二十七：通知设置页（v0.16.0，2026-12-06）

- [x] T-70 `dict-account` 新增通知设置 25 条：`Web` / `Push` / `SMS` / `Mute` 渠道与「无项目」「订阅设备」；团队、部署、域名、集成、Git 集成、安全等事件类别；频道说明与评论通知底部长句；1188 词条 / 49 规则

## 阶段二十八：团队设置页（v0.17.0，2026-12-06）

- [x] T-71 `dict-nav` 新增团队设置 23 条：团队名称 / URL / 头像 / ID 说明、预览部署后缀片段、Vercel 工具栏（预生产 / 生产部署、默认选项、扩展程序说明）、项目级别覆盖与数据偏好长句；1211 词条 / 49 规则

## 阶段二十九：套餐与付款设置页（v0.18.0，2026-12-06）

- [x] T-72 `dict-billing` 新增套餐与付款 37 条：升级权益清单、付款方式与空态、AI Gateway 余额 / 自动充值、固定费率 CDN 配额与附加项说明；1248 词条 / 49 规则

## 阶段三十：支出管理 / 预算空态（v0.18.1，2026-12-06）

- [x] T-73 `dict-billing` 补预算说明片段、`AI Gateway budgets` 与升级提示长句 4 条；1252 词条 / 49 规则

## 阶段三十一：团队构建设置（v0.19.0，2026-12-06）

- [x] T-74 `dict-functions` 补构建机器、按需并发构建与远程缓存 23 条；`dict-security` 补 OIDC 策略与说明 6 条；`dict-project` 补部署保留策略 6 条；`dict-common` 补链接前缀片段 1 条；合并 1 条大小写重复的并发构建权益词条；1287 词条 / 49 规则

## 阶段三十二：发票页空态（v0.19.1，2026-12-06）

- [x] T-75 `dict-billing` 补 `All Invoices`、`No Invoices` 与空态说明句 3 条；1290 词条 / 49 规则

## 阶段三十三：团队成员页（v0.20.0，2026-12-06）

- [x] T-76 `dict-account` 补邀请成员表单、免费试用邀请提示、团队角色筛选、双重验证状态与日期排序 9 条；1299 词条 / 49 规则

## 阶段三十四：智能体设置页（v0.21.0，2026-12-06）

- [x] T-77 `dict-agent` 补对话开关、代码审查、安全审查、异常调查、Observability Plus 说明与用量账单提示 13 条；1312 词条 / 49 规则

## 阶段三十五：连接器权限页（v0.22.0，2026-12-06）

- [x] T-78 `dict-integrations` 补 Vercel Connect 说明、连接器权限、管理员角色与创建管理连接器选项 8 条；1320 词条 / 49 规则

## 阶段三十六：日志导出空态（v0.23.0，2026-12-06）

- [x] T-79 `dict-observe` 补 Drains 标题、数据转发说明、开始使用引导与首个日志导出升级提示 4 条；1324 词条 / 49 规则

## 阶段三十七：安全与隐私设置（v0.24.0，2026-12-06）

- [x] T-80 `dict-security` / `dict-longtext` 补安全看板、令牌吊销、Git 保护范围、已验证提交、密钥值、审计日志、身份配置、2FA 强制、IP 可见性与封禁规则 65 条；`dict-patterns` 增高优先级问题计数规则 1 条；1389 词条 / 50 规则

## 阶段三十八：应用列表空态（v0.24.1，2026-12-06）

- [x] T-81 `dict-integrations` 补 Apps 标题、团队授权说明、创建应用按钮与空态提示 4 条；`dict-input` 补通用搜索占位 1 条；1394 词条 / 50 规则

## 阶段三十九：CI 设置空态（v0.24.2，2026-12-06）

- [x] T-82 `dict-functions` 补 Vercel CI 入口、筛选器、仓库分析说明、仓库设置与手动设置入口 5 条；1399 词条 / 50 规则

## 阶段四十：AI Gateway 入门引导（v0.25.0，2026-12-07）

- [x] T-83 `dict-functions` / `dict-longtext` 补入门标题、密钥创建与导出、付费 / 免费额度、首次请求、受支持模型列表与聊天模板说明 18 条；1417 词条 / 50 规则

## 阶段四十一：Token Pass 页面（v0.26.0，2026-12-07）

- [x] T-84 `dict-functions` / `dict-longtext` 补付费额度说明、隐私留存、支持工具、更多模型提示、升级入口、Token 对比倍数与估算口径 12 条；1429 词条 / 50 规则

## 阶段四十二：项目设置页（v0.27.0，2026-12-07）

- [x] T-85 新增 `dict-project-settings` 模块，补名称与头像、项目层级、工具栏下拉、预览后缀、数据偏好、转移、暂停与删除说明 21 条；1450 词条 / 50 规则

## 阶段四十三：版本号统一来源（v0.28.0，2026-12-07）

- [x] T-86 根目录 `VERSION` 作为 SemVer 唯一来源；新增版本同步与槽位校验，对齐 `package.json`、锁文件、构建产物 `@version` 与当前文档版本；历史 CHANGELOG 与归档任务不回填

## 阶段四十四：部署设置与概览（v0.28.0，2026-12-07）

- [x] T-87 `dict-deploy` / `dict-functions` / `dict-patterns` 补推荐项说明、生产构建优先、运行时设置、函数 CPU 与保护策略、推荐清单链接、活跃分支空态与 `online` 计数规则 21 条；1471 词条 / 51 规则

## 阶段四十五：工具栏二维码弹窗（v0.28.1，2026-12-07）

- [x] T-88 `dict-deploy` 补弹窗标题、扫码说明、生产部署工具栏访问说明与扩展安装按钮 4 条；1475 词条 / 51 规则

## 阶段四十六：项目更多操作菜单（v0.28.2，2026-12-07）

- [x] T-89 `dict-common` 补收藏、管理域名、导入目录与查看 Git 仓库 4 条；1479 词条 / 51 规则

## 阶段四十七：Vercel CI 设置方式选择（v0.28.3，2026-12-07）

- [x] T-90 `dict-functions` 补方式说明、智能体方式、手动方式与开始设置按钮 6 条；1485 词条 / 51 规则

## 阶段四十八：部署设置底部提示片段修复（v0.28.4，2026-12-07）

- [x] T-91 `dict-deploy` 兼容内联代码拆分场景，补充底部更新提示前后片段 2 条；1487 词条 / 51 规则

## 阶段四十九：推荐清单机器人管理入口（v0.28.5，2026-12-07）

- [x] T-92 `dict-deploy` 补 Set Up Bot Management 1 条；1488 词条 / 51 规则

## 阶段五十：运行时日志空态（v0.28.6，2026-12-07）

- [x] T-93 `dict-observe` 补空态标题、说明、其他数据源与三类日志入口 7 条；1495 词条 / 51 规则

## 阶段五十一：团队切换弹窗（v0.28.7，2026-12-07）

- [x] T-94 `dict-common` 补搜索占位、团队空态说明与创建团队协作说明 3 条；1498 词条 / 51 规则

## 阶段五十二：字符串采集工具（v0.29.0，2026-12-07）

- [x] T-95 新增 `scripts/urls.mjs` 内置已知页面 URL 清单，`scripts/dict-store.mjs` 词典加载比对，`scripts/extract.mjs` 文案提取与噪音过滤，`scripts/collect.mjs` 采集 CLI 与候选报告；登录态页面仅列清单不抓取；1498 词条 / 51 规则

## 阶段五十三：Tips 推荐弹窗卡片（v0.29.1，2026-12-07）

- [x] T-96 按 Tips 弹窗截图补卡片标题、描述句与按钮文案 27 条（智能体 / 速度分析 / 推送通知 / Chrome 扩展 / AI Gateway 额度 / 快速导航 / Slack 集成 / Claude Code / 编码智能体插件 / Vercel Flags / 免费域名 / 固定费率 CDN）；1525 词条 / 51 规则

## 阶段五十四：构建日志界面文案（v0.29.2，2026-12-07）

- [x] T-97 `dict-input` 补日志搜索占位 Find in logs 1 条；`dict-patterns` 补警告计数标签规则（N warning lines）1 条；终端命令与输出按代码边界不译；1526 词条 / 52 规则

## 阶段五十五：仓库页 SEO/GEO（2026-12-07）

- [x] T-98 仓库页 SEO/GEO 全量改造：README 按「定义 → 对比 → 安装 → 使用 → FAQ → 事实表」重构；新增 `CONTRIBUTING.md`、`CODE_OF_CONDUCT.md`、`SECURITY.md`、`CITATION.cff`、`llms.txt` 与 Issue/PR 模板；新增 `docs/index.html` Pages 落地页（title / description / canonical / OG / Twitter + SoftwareApplication 与 FAQPage 两段 JSON-LD）、`docs/assets/social-preview.png`（1280×640）与 `docs/seo-geo.md`（基线、关键词矩阵、评估口径）；线上配置 About 中英双语描述、15 个 Topics、Website 指向 Pages、社交预览上传、Wiki 启用并落 5 页、Release `v0.29.2` 结构化正文、Pages 以 `main` / `docs` 启用；文档改动不升版

## 阶段五十六：文档全面同步（2026-12-08）

- [x] T-99 全部项目文档对齐现状：`docs/项目规范.md` 升 V1.27（文档体系补 `.github` 模板与 `docs/assets/`、新增对外元信息与 SEO 文档同步条款、版本槽位补 `CITATION.cff`、可见性表述与 Public 现状对齐、验收清单加文档一致性项）；`docs/CHANGELOG.md` 补「文档与仓库治理」Unreleased 小节；`llms.txt` 补当前版本、Pages / Wiki / Release / SEO 方案入口并去重；`CITATION.cff` 补 `date-released`、主页改指 Pages、关键词对齐 Topics；README 相关链接补 SEO 方案；`docs/术语表.md` 补 Wiki 速查页同步口径；`docs/seo-geo.md` 更新复核日期。本次文档批次不引入功能与词条变化（同批功能发布见 v0.29.3）

## 阶段五十七：AI Gateway 额度文案（v0.29.3，2026-12-08）

- [x] T-100 `dict-functions` 补 AI Gateway 入门页 3 条：额度徽标 `$0.00 Credit`、免费额度说明链接前后片段 2 条（每月含 $5、仅限部分模型且受速率限制）、卡片验证说明（验证卡片但不扣费）；示例 prompt 与请求代码块按边界保留原文；`scripts/samples.mjs` 补 3 条回归用例；同步 README 词条数与事实表、`docs/index.html`、`llms.txt`、`CITATION.cff` 与 CHANGELOG；1529 词条 / 52 规则

## 阶段五十八：新建项目多服务导入页（v0.29.4，2026-12-08）

- [x] T-101 `dict-deploy` 补新建项目多服务导入页 12 条：导入来源、Vercel 团队 / 应用预设标签、单项目与多服务导入按钮、复制提示词、项目命名与多服务检测说明、卡片外层说明、底部空态提示与「导入其他 Git 仓库 / 浏览模板」链接；可复制 prompt 正文（How services work / What I need you to do / 步骤与项目符号）与 vercel.json、bindings 代码块按边界保留原文；`scripts/samples.mjs` 补 4 条回归用例；1541 词条 / 52 规则

## 阶段五十九：新建项目部署中状态页（v0.29.5，2026-12-08）

- [x] T-102 `dict-deploy` 补部署中状态页 4 条：构建与输出设置折叠组标题、部署中状态按钮标签、部署排队中状态标题、密码保护分享提示链接前片段（复用既有 Password Protection 链接词条）；提交信息、仓库名 / 分支 / 目录 / 框架名按边界保留原文；`scripts/samples.mjs` 补 3 条回归用例；1545 词条 / 52 规则

## 阶段六十：部署成功结果页（v0.29.6，2026-12-08）

- [x] T-103 `dict-deploy` 补部署成功结果页 9 条：生产部署标题、团队名前后片段（You deployed a new project to / in 1 minute.）、继续前往按钮片段、添加自定义域名说明、启用速度分析卡片标题与访客体验说明、智能体成为 Vercel 专家标题与提示词粘贴句；团队名 Tanox 与 Claude Code / Codex / Cursor 按边界保留原文；`scripts/samples.mjs` 补 4 条回归用例；1554 词条 / 52 规则

## 阶段六十一：构建与部署设置页（v0.30.0，2026-12-08）

- [x] T-104 项目设置「构建与部署」页 27 条：`dict-project-settings` 补框架设置标题与说明、开发命令、覆盖开关、根目录说明与前后片段、忽略构建步骤说明与行为 / 自动下拉、Node 版本说明、滚动发布说明、优先生产构建说明、保留策略说明；`dict-functions` 补构建机器说明与 Pro 提示、自定义机器、Basic 机器提示、机器类型链接、按需并发说明与三选项副标；`dict-deploy` 补部署检查说明；`dict-security` 补 OIDC 策略拆分两句版长句；命令示例占位与 Basic / Elastic / Turbo 档名按边界保留原文；`scripts/samples.mjs` 补 6 条回归用例；1581 词条 / 52 规则

## 阶段六十二：部署保护设置页（v0.31.0，2026-12-08）

- [x] T-105 项目设置「部署保护」页 32 条：`dict-deploy` 补 Vercel 身份验证与登录开关、密码说明与开关、付费片段、受信任来源说明与条目、受信任 IP 说明与开关、IP/CIDR 标签、自动化绕过保护标题 / 说明 / 占位与添加密钥按钮；`dict-project-settings` 补可分享链接标题与两段说明、空态文案、团队设置查看全部、保护例外标题与说明、OPTIONS 允许列表标题 / 说明 / 开关、Sourcemaps 标题与说明；请求头 x-vercel-protection-bypass、环境变量 VERCEL_AUTOMATION_BYPASS_SECRET、CIDR、CORS 等标识按边界保留原文；`scripts/samples.mjs` 补 6 条回归用例；1613 词条 / 52 规则

## 阶段六十三：Passport 连接设置页（v0.31.1，2026-12-08）

- [x] T-106 `dict-project-settings` 补 Passport 页 5 条：创建连接按钮、身份提供商登录说明、Passport 详情链接、连接选择说明、Enterprise 套餐提示；`dict-input` 补连接下拉占位 Select connection；Passport 产品名按边界保留原文；`scripts/samples.mjs` 补 2 条回归用例；1619 词条 / 52 规则

## 阶段六十四：函数设置页（v0.32.0，2026-12-08）

- [x] T-107 项目设置「函数」页 17 条：`dict-functions` 补六大函数区域名（欧洲 / 北美 / 南美 / 亚太 / 非洲 / 中东）与 Function Regions 链接；`dict-project-settings` 补高级设置标题与说明、更改生效提示、函数区域选择说明；`dict-observe` 补 Fluid Compute 说明与指标链接、CPU 利用率说明、当前规格提示、标准 / 性能两档副标；vCPU / Memory / SSR 等规格与缩写按边界保留原文；`scripts/samples.mjs` 补 5 条回归用例；1636 词条 / 52 规则

## 阶段六十五：沙箱区域设置页（v0.33.0，2026-12-08）

- [x] T-108 项目设置「沙箱区域」页 7 条：`dict-product` 补沙箱区域标题、默认运行区域说明、快照与 Drives 同区域提示、主区域 / 备用区域标签、回退说明、Pro 与 Enterprise 套餐提示；城市节点码与 Drives 产品名按边界保留原文；顺带把遗留的 5 条部署推荐集成词条从 `dict-deploy` 分流至 `dict-integrations`，解除 deploy 200 行上限；`scripts/samples.mjs` 补 4 条回归用例；1648 词条 / 52 规则

## 阶段六十六：微前端空态页（v0.33.1，2026-12-08）

- [x] T-109 项目设置「微前端」空态页 4 条：`dict-product` 补配置说明、非微前端提示、新建分组引导、创建组按钮；`scripts/samples.mjs` 补 2 条回归用例；1652 词条 / 52 规则

## 阶段六十七：项目设置安全页（v0.34.0，2026-12-08）

- [x] T-110 项目设置「安全」页 18 条：`dict-docs` 补构建日志与源码保护、Git Fork 保护、OIDC 联邦后端访问、最近删除部署保留策略四段说明与对应标题；`dict-product` 补颁发者模式、Global 与令牌字段（Claim / Kind / Issuer / Subject / Issued At / Not Before）及最近删除部署空态；OIDC / JWT / SAML 等缩写按边界保留原文；`scripts/samples.mjs` 补 4 条回归用例；顺带落地已登记未提交的 `dict-pricing` 模块（定价权益副标 12 条）并补齐其余 6 条抽样；1681 词条 / 52 规则

## 阶段六十八：项目设置网络页（v0.35.0，2026-12-08）

- [x] T-111 项目设置「网络」页 4 条：`dict-docs` 补页面连接说明、Advanced Networking 标题、静态 IP 与 AWS PrivateLink 出站说明、安全计算网络环境配置说明；AWS / PrivateLink 等品牌与缩写按边界保留原文；`scripts/samples.mjs` 补 2 条回归用例

## 阶段六十九：升级 Pro 结账弹窗（v0.35.0，2026-12-08）

- [x] T-112 升级 Pro 结账弹窗：新增 `dict-checkout` 子模块，覆盖升级说明、已含额度、国家/地区与街道地址、团队主要地址、税号与欧盟增值税号、费用表共 11 条静态词条；另加 5 条动态规则（扣款续费长句、CDN 请求档位行、席位计数、月费价签），`scripts/samples.mjs` 补 11 条回归用例；1701 词条 / 57 规则

## 阶段七十：部署详情页构建状态（v0.35.0，2026-12-08）

- [x] T-113 部署详情页构建状态：新增 `dict-build` 子模块，覆盖「构建中」状态、生产构建日志行「Creating an optimized production build ...」、升级 Pro 更快构建卡片（说明文案 / Read Docs / Get Faster Builds with Pro）共 5 条；`scripts/samples.mjs` 补 5 条回归用例；1701 词条 / 57 规则

## 阶段七十一：Drives 产品页（v0.36.0，2026-12-08）

- [x] T-114 Drives 产品页：`dict-product` 补页面说明与「Learn more about drives」链接、Get Started 标题、三条要点（跨会话持久化 / 每盘数 TB 存储 / 多沙箱挂载快照只读）、命令区标题与说明共 8 条；Drives / Sandbox 品牌名与 TypeScript 代码块按边界保留原文；`scripts/samples.mjs` 补 6 条回归用例；1709 词条 / 57 规则

## 阶段七十二：项目活动页（v0.37.0，2026-12-08）

- [x] T-115 项目「活动」（Activity）页：`dict-product` 补全部时间、按事件筛选与重命名 / 别名分配 / 域名增删 / 头像更换 / 创建项目 / 部署等事件片段，`dict-docs` 补事件记录副标，`dict-input` 补用户搜索占位共 12 条；`translator.localizeDate` 扩展月份全称分组标题（`December 2026` → `2026年12月`）；`scripts/samples.mjs` 补 10 条回归用例；1721 词条 / 57 规则

## 阶段七十三：项目设置高级页（v0.38.0，2026-12-08）

- [x] T-116 项目设置「高级」（Advanced）页：`dict-product` 补目录列表、版本偏移保护、批量重定向标题及已含重定向、额外重定向标签与计数片段共 7 条，`dict-docs` 补三段卡片说明与升级 Pro 提示共 4 条；版本偏移保护沿用术语表 Skew Protection 口径；`scripts/samples.mjs` 补 7 条回归用例；1732 词条 / 57 规则

## 阶段七十四：网站分析页（v0.39.0，2026-12-08）

- [x] T-117 网站分析（Web Analytics）页：`dict-observe` 补跳出率指标、页面 / 路由 / 主机名 / 来源页签、示例数据标签、额度定价链接及三张引导卡片标题共 10 条，`dict-docs` 补页面副标与三段卡片说明共 4 条；Cookie / Web Analytics 按边界保留；`scripts/samples.mjs` 补 8 条回归用例；1746 词条 / 57 规则

## 阶段七十五：Analytics 额度与定价文档页（v0.40.0，2026-12-08）

- [x] T-118 文档站 Analytics 额度与定价页：`dict-pricing` 补额度表表头 / 套餐标签与计费、试用说明句共 41 条，`dict-observe` 补事件定义、用量共享、报告窗口等 FAQ 共 7 条；长句按定价域与分析域分流以解除 `dict-docs` 200 行上限；`scripts/urls.mjs` 登记该公开文档路径，`scripts/samples.mjs` 补 9 条回归用例；1794 词条 / 57 规则

## 阶段七十六：启用网站分析弹窗（v0.41.0，2026-12-08）

- [x] T-119 启用网站分析（Enable Web Analytics）弹窗：`dict-checkout` 补选项、套餐内含说明、可查看历史记录、无自定义事件、数据采集上限、Hobby / Pro 套餐卡片标题与片段共 10 条静态词条，并新增事件额度动态规则（`N events/month included`）；月费价签沿用既有规则；`scripts/samples.mjs` 补 6 条回归用例；1804 词条 / 58 规则

## 阶段七十七：网站分析开始使用引导页（v0.42.0，2026-12-08）

- [x] T-120 网站分析（Web Analytics）开始使用引导页：`dict-observe` 补国家/地区、操作系统维度页签、所选时段空态、功能开关空态及自定义事件 / 功能开关卡片说明共 8 条；`dict-pricing` 补三步接入引导（装包 / React 组件 / 部署访问）标题与说明共 9 条；`dict-agent` 补 Vercel 智能体自动接入条共 3 条；`Get Started`、`Total`、`No Custom Events` 复用既有词条；`scripts/samples.mjs` 补 8 条回归用例；1824 词条 / 58 规则

## 阶段七十八：域名筛选弹窗（v0.42.1，2026-12-08）

- [x] T-121 域名列表筛选弹窗：新增 `dict-domain` 子模块，覆盖任意域名搜索占位、Add Existing 与 Buy 按钮、Git Branch / Redirect To 标签、All Branches / All Domains 下拉共 7 条；另在 `dict-deploy` 补仓库导入检测提示 `New repository detected` 1 条；环境 / 所有环境 / 不重定向 / 验证复用既有词条；`scripts/samples.mjs` 补 8 条回归用例；1832 词条 / 58 规则

## 阶段七十九：删除项目确认弹窗与代码质量安全审计（v0.43.0，2026-12-08）

- [x] T-122 删除项目确认弹窗：`dict-product` 补永久删除说明与 `delete my project` 确认提示共 2 条静态词条；`dict-checkout` 新增输入项目名确认（`To confirm, type "<name>"`）与不可撤销警告（`Deleting <name> cannot be undone.`）2 条动态规则；`scripts/samples-pages.mjs` 补 4 条回归用例
- [x] 面板重构：`panel.js` 改为 `createElement` 构建并移除 `innerHTML`；根节点补 `data-vc-skip` / `data-vc-role`；元素 ID 统一 `vercel-cn-panel-*`（语言按钮 `vercel-cn-panel-lang-<code>`），ID 与样式拆到 `panel-style.js`；修复面板自身文本被扫描器误译（`SKIP_SELECTORS` 增 `#vercel-cn-panel` + `data-vc-skip` 双重隔离）
- [x] 安全加固：词典注册逐键 `defineProperty` 屏蔽原型污染键；`check.mjs` 增加 `innerHTML` / `insertAdjacentHTML` / `document.write` / `eval` / `new Function` 禁用写法扫描与元素 ID 前缀校验
- [x] 性能与稳健性：翻译缓存 5000 条上限、`clearCache()` 失效小写索引；scanner 跳过选择器惰性缓存、状态切换清空待处理队列；`main` body 未就绪重试、scanner 三处 body 守卫、`pointercancel` 收尾、resize 落盘防抖；`dom-test` 覆盖面板 ID、翻译隔离、收起与开关
- [x] 拆分：`samples.mjs` → `samples-core.mjs` + `samples-pages.mjs` 聚合（275 条用例不变）；`docs/index.html` 补 `site-*` / `sec-*` / `faq-*` 语义化 ID；规范升 V1.29；1834 词条 / 60 规则

## 阶段八十：引擎内部空白归一化缺陷修复（v0.43.1，2026-12-08）

- [x] T-123 排查引导页已收录标题 / 长句未命中根因：jsdom 探针确认词典层全部 HIT，问题为 React JSX 多行渲染把换行与缩进空格带进文本节点，整串与单行规整词典键不匹配；`translator.translate()` 查询前将内部连续空白（换行 / 制表 / 多空格）折叠为单空格，不改 DOM 结构、不影响原文还原；`scripts/samples-pages.mjs` 补 1 条内部空白折叠回归用例；词条 / 规则数不变，1834 词条 / 60 规则

## 阶段八十一：展示页与安装下载量（v0.44.0，2026-12-08）

- [x] T-124 新增 `site/index.html` 展示页：Hero / 功能卡片 / 截图 / 三步安装 / 运行约束 / FAQ，语义化 ID 覆盖 `site-*`、`cta-*`、`faq-*`，附 SoftwareApplication + FAQPage 结构化数据；图片走 `site/assets` 本地副本，零外部依赖
- [x] 安装下载量：GitHub API 读取 Release 附件 `vercel-cn.user.js` 的 `download_count`（页面 10 分钟本地缓存、离线保留上次值），同屏展示 Stars、词条数与版本
- [x] 统计口径统一：安装链接（站点 / README / Pages 落地页）改指 `releases/latest/download/vercel-cn.user.js`；构建头新增 `@downloadURL` / `@updateURL`
- [x] Vercel 部署就绪：根 `vercel.json`（`outputDirectory: site`）与 `site/vercel.json`（clean URLs、静态资源缓存头）；README 补部署步骤与域名回填要求
- [x] README 顶部新增 `github/downloads/.../total` 徽章；`llms.txt` 补展示页条目；规范升 V1.31；CHANGELOG [0.44.0]

## 阶段八十二：CDN 观测页（v0.44.0，2026-12-08）

- [x] T-125 `dict-observe` 补路由顺序按钮、CDN 缓存、命中率、缓存未命中、绕过缓存、错误率 (5xx)、TTFB (p90) 共 7 条静态词条；`dict-pricing` 补 CDN 页说明与升级引导长句 2 条；`dict-observe` 新增分钟 / 小时 / 天时间范围下拉 4 条动态规则；`scripts/samples-pages.mjs` 补 14 条回归用例；1843 词条 / 64 规则

## 阶段八十三：Caches 缓存管理页（v0.45.0，2026-12-08）

- [x] T-126 `dict-observe` 补 ISR 缓存、缓存命中率 2 条指标短词；`dict-pricing` 补缓存顺序按钮、清除缓存 / 历史记录页签、缓存标签 / 原始图片 / 全部内容选项、清除按钮及层级说明、运行时空态、编程清除说明、清除提问与三类选项副标长句共 16 条；`scripts/samples-pages.mjs` 补 18 条回归用例；合并 `Purge Cache` / `Purge cache` 大小写重复键；1861 词条 / 64 规则

## 阶段八十四：展示页深色 / 浅色主题切换（v0.45.1，2026-12-08）

- [x] T-127 `site/index.html` 新增双主题：CSS 变量抽离深色 / 浅色两套配色，默认跟随系统 `prefers-color-scheme`，手动切换持久化到 localStorage；导航新增日月按钮（`site-theme-toggle`，含 aria-label 与图标显隐），head 内联防闪烁脚本在首屏前写入 `data-theme`；浅色下导航底、主按钮、幽灵按钮、卡片、代码块、辉光等全量适配；监听系统主题变化且未手动选择时跟随；词典 / 规则数不变，1861 词条 / 64 规则

## 阶段八十五：域名详情抽屉与 select 选项翻译（v0.45.2，2026-12-08）

- [x] T-128 根因修复：`SKIP_SELECTORS` 含 `select` 导致所有 `option` 文案（`Production`、`307 Temporary Redirect`）不参与翻译；scanner 增加 option 例外通道，仍跳过 select 本体、不改 `value`
- [x] 词条与规则：`dict-domain` 补 DNS 传播提示句与 `Learn about DNS propagation` 2 条；`dict-patterns-domain` 新增 `View DNS Records & More for <domain>` 规则（保留箭头）
- [x] 拆分：`dict-patterns.js`（192 行）拆出 `dict-patterns-domain.js`（24 行）；抽样用例新增 `samples-domain.mjs`，`samples-pages.mjs` 回落至 195 行
- [x] 回归：`dom-test` 补 select / option 三态断言（生产 → Production → 正式），与文本、属性通道同批验证
- [x] 文档：规范升 V1.32；CHANGELOG / README / llms.txt / CITATION / 两个落地页同步 1863 条 / 65 规则与 v0.45.2

## 阶段八十六：src 源码子目录分组（结构重构，未切版本，2026-12-08）

- [x] T-130 `src/` 按职责分子目录：`core/`（config / dictionary / translator）、`dict/`（22 业务域 + 2 动态规则，文件名去掉 `dict-` 前缀）、`scan/`（scanner / scanner-attrs）、`panel/`（panel 系列），`main.js` 留 `src/` 根；`git mv` 保留历史
- [x] `scripts/modules.mjs` 清单键改为相对 `src/` 的子目录路径，合并顺序不变；`check.mjs` 词典前缀过滤改 `dict/`、去重检测 dictionary 路径同步；`dom-test.mjs` 去掉第二处硬编码模块清单，复用 MODULES；`dict-store.mjs` 复用清单无需改
- [x] 文档：规范升 V1.33（目录树 / 依赖顺序 / 词典条款）；README、术语表、urls.mjs scope 标签、nextjs-migration 路径口径同步；产物 `path:` 注释随源码路径更新，功能代码零变化，1863 词条 / 65 规则不变
- [x] 门禁：`check` / `version:check` / `test:dom` / `build` 全绿；产物与重构前仅文件头注释行差异

## 阶段八十七：账户设置底部卡片词条（v0.45.3，2026-12-09）

- [x] T-131 新增 `dict/account-danger.js` 子模块承接账户偏好重置与删除个人账户；入门提示重置 3 条：`Reset Tips`、`See onboarding tips you might have missed.`、`Resetting will make all onboarding tips re-appear.`；删除个人账户长句 1 条与 `Delete Personal Account` 按钮 1 条
- [x] 抽样用例补入 `scripts/samples-pages.mjs`；`Used when interacting with the Vercel API.` 既有收录（nav 域），未重复补；门禁 `check` / `version:check` / `test:dom` / `build` 全绿；1868 词条 / 65 规则

## 阶段八十八：CDN 路由规则页（v0.45.4，2026-12-09）

- [x] T-132 新增 `src/dict/routing.js`：页面说明长句、路由顺序提示条、搜索占位、`Create Route`、`No Routing Rules` 与空态长句共 6 条
- [x] 新增 `Routes usage` 动态规则（`0 of 100` → 「路由用量：0 / 100」），`scripts/samples-routing.mjs` 补 7 条回归
- [x] `View Routing Order`、`History` 两条旧词条已存在（分别来自 v0.44.0 / v0.45.0），截图未生效属旧版脚本；更新到最新版即可
- [x] 文档：规范升 V1.34；CHANGELOG / README / llms / CITATION / 两个落地页同步 1874 条 / 66 规则与 v0.45.4

## 阶段八十九：时间范围选择器（v0.45.5，2026-12-09）

- [x] T-133 `dict/patterns` 新增 `Last N hours / days / minutes` 3 条规则，Caches 页右上角时间下拉（`Last 12 hours` 等）可翻译
- [x] 抽样补 `Last 12 hours` / `Last 7 days` / `Last 30 days` 3 条；`Last hour` / `Last day` 由既有规则覆盖，避免正则重复
- [x] 复查截图其余英文（`Caches`、`CDN Caching`、`Cache Hit Rate`、`Purge Cache` 等）均已收录，属旧版脚本未生效；文档同步 1874 / 69

## 阶段九十：Speed Insights 接入引导页（v0.45.6，2026-12-09）

- [x] T-134 新增 `src/dict/speed-insights.js`：`Desktop` / `Mobile`、引导说明、`Install our package` / `Add the Next.js component` / `Deploy & Visit your Site`、`@vercel/speed-insights` 安装句、`<SpeedInsights/>` 组件句、首批事件句、30 秒排查长句、文档链接前缀、智能体接入两段长句共 11 条
- [x] 判定依据：既有 `pricing.js`、`agent.js` 词条针对 Web Analytics（`<Analytics>`、`page views`、`Web Analytics`），与本页 `speed-insights` / `first events` 措辞不同，按页面独立建档
- [x] 抽样新增 `samples-speed-insights.mjs` 9 条；`check` / `test:dom` / `build` 全绿；1885 词条 / 69 规则

## 阶段九十一：登录方式与团队认证（v0.45.7，2026-12-09）

- [x] T-135 沿用 `dict/account-danger.js` 补 10 条：`Sign-in Methods` 标题与引导说明、两处 `More options`、双重验证说明、`Authenticator App (TOTP)`、`Enrolled`、`Replace`、`Team Authentication` 与组织团队 / SAML 两段说明
- [x] 新增通行密钥注册计数规则 `(\d+) passkeys? registered`；抽样补入 `samples-pages.mjs` 11 条
- [x] `check` / `version:check` / `test:dom` / `build` 全绿；1895 词条 / 70 规则

## 阶段九十二：Sign in with Vercel 授权应用列表（v0.45.8，2026-12-09）

- [x] T-136 归入 `dict/integrations.js` 应用管理区块补 6 条：`Sign in with Vercel` 标题、第三方应用登录说明、`Filter...` 占位、`Owned by Vercel` / `Owned by Vercel MCP` 归属、`An MCP client`；MCP 缩写保留原文
- [x] 抽样补入 `samples-core.mjs` 6 条；`check` / `version:check` / `test:dom` / `build` 全绿；1901 词条 / 70 规则

## 阶段九十三：账单信息页发票设置（v0.45.9，2026-12-09）

- [x] T-137 `billing.js` 已满，新建 `dict/billing-invoice.js` 承接发票表单 12 条：发票邮箱接收人、公司名称与发票语言说明、254 / 64 字符数限制、采购订单说明、税号说明
- [x] 引擎优化：动态规则首字符保序跳过（首命中即停语义不变）；缓存上限改近似 LRU 淘汰最早 20%；打包按行剥离注释与空行，运行时代码零变化
- [x] 抽样补入 `samples-pages.mjs` 12 条；`check` / `version:check` / `test:dom` / `build` 全绿；1913 词条 / 70 规则

## 阶段九十四：账单条目页（Billing Items）（v0.45.10，2026-12-09）

- [x] T-138 新建 `dict/billing-items.js`：个人 / 团队分组标题、查看账单设置按钮、v0 定价页说明句共 5 条静态词条
- [x] 新增团队名占位动态规则 1 条（前往团队账单设置查看详情），归入 `dict/patterns-domain`
- [x] 抽样补入 `samples-pages.mjs` 7 条；`check` / `version:check` / `test:dom` / `build` 全绿；1918 词条 / 71 规则

## 阶段九十五：发票列表空态（v0.45.11，2026-12-09）

- [x] T-139 归入 `dict/billing-invoice.js` 补 Hobby 套餐免费、无账单周期说明长句 1 条静态词条
- [x] 抽样补入 `samples-pages.mjs` 3 条；`check` / `version:check` / `test:dom` / `build` 全绿；1919 词条 / 71 规则

## 阶段九十六：邀请（Invites）页空态（v0.45.12，2026-12-09）

- [x] T-140 归入 `dict/account-danger.js` 补邀请标题、管理 Vercel 邀请说明、No Invites Yet 空态标题、团队与组织邀请说明句共 4 条静态词条
- [x] 抽样补入 `samples-pages.mjs` 4 条；`check` / `version:check` / `test:dom` / `build` 全绿；1923 词条 / 71 规则

## 阶段九十七：域名列表页（v0.45.13，2026-12-09）

- [x] T-141 归入 `dict/domain.js` 补页说明句、Add to project 按钮、账户级域名废弃警告标题与说明、搜索占位、Third Party 标签共 6 条静态词条
- [x] 抽样补入 `samples-domain.mjs` 7 条；`check` / `version:check` / `test:dom` / `build` 全绿；1929 词条 / 71 规则

## 阶段九十八：继续前往 CDN 弹窗（v0.45.14，2026-12-09）

- [x] T-142 新建 `dict/cdn.js` 承接选择项目继续 / 部署 CDN 模板说明句、Find Project… 占位共 2 条静态词条
- [x] 抽样补入 `samples-pages.mjs` 2 条；`check` / `version:check` / `test:dom` / `build` 全绿；1931 词条 / 71 规则

## 阶段九十九：文档与仓库治理（不升版，2026-12-09）

- [x] T-143 社区健康文件 `CONTRIBUTING.md` / `CODE_OF_CONDUCT.md` / `SECURITY.md` 经 `git mv` 迁入 `.github/`（历史保留），README、`llms.txt`、`.github/ISSUE_TEMPLATE/config.yml`、`docs/seo-geo.md` 与 `.github/CONTRIBUTING.md` 内的相对链接（`../docs/`、`../LICENSE`）同步修正
- [x] 环境基线：`package.json` 与 lockfile 的 `engines.node` 由 `>=20` 收紧为 `22.x`，消除 Vercel 构建的引擎警告；README「环境要求」同步为 Node.js 22.x
- [x] 版本槽位：`scripts/version.mjs` 的 `collectVersionSlots()` 纳入 `site/index.html` 与 `docs/index.html` 的 JSON-LD `softwareVersion`（只校验不改写）；展示页删除 `paint()` 中用 `releases[0].tag_name` 覆盖 `#stat-version` 的逻辑，刷新时间改标「统计更新于」，避免最新 Release 滞后于 `VERSION` 时显示失真版本号
- [x] 无障碍：两个落地页补齐 `:focus-visible` 焦点样式、`prefers-reduced-motion` 减弱动画与 `.visually-hidden` 跳转正文链接（移除内联样式）
- [x] 仓库清洁：删除会话级产物 `.tmp/`（1.7 MB：调试截图、`collected/` 报告、Wiki 克隆与一次性脚本）与已弃用定时任务目录 `.mimocode/`（`.cron-lock` 记录的 PID 已不存在）；`.workbuddy/`（AI 协作记忆）写入 `.gitignore`
- [x] 规范与日志：`docs/项目规范.md` 升 V1.41（版本槽位补两个落地页、工具链基线 Node 22.x / npm ≥ 10、不入库目录说明、展示页版本展示口径）；`docs/CHANGELOG.md` 补治理条目
- [x] 词条 / 规则数不变（1931 / 71），版本保持 0.45.14（纯文档与仓库治理，不升版）；`npm run version:check` 通过

## 阶段一百：代码审查修复（v0.45.15，2026-12-09）

- [x] T-144 `src/core/translator.js`：缓存键改为保留大小写的规整原文。原先用小写原文作键，缓存命中不区分大小写，使大小写敏感规则（如 `^Get started with (.+) in seconds\.$`）的译文被 `get started with …` 复用，返回本应保持原文的文本
- [x] `scripts/build.mjs`：压缩改为块注释 / 模板字符串状态机，只剔除真正的整行注释与空行；原实现按行首 `//` / `/*` / `*` 过滤，模板串跨行时会把代码行当注释删掉。对现有 41 个模块比对输出逐字节一致，产物体积不变
- [x] `scripts/check.mjs`：禁用写法正则容忍空白变体并覆盖 `outerHTML` 赋值、复合赋值与 `document.writeln`；元素 ID 扫描支持双引号字面量；新增动态规则 `g` / `y` 标记拦截（`lastIndex` 会造成间歇性不命中）
- [x] 回归：`scripts/samples.mjs` 新增缓存键大小写回归并由 `check.mjs` 调用；回退到旧缓存键实现时断言稳定报「小写变体应返回 null」
- [x] 面板：`panel.js` 展开宽度回落到 CSS 默认值（不再重复写死 244px）；`panel-store.js` 位置校验改用 `Number.isFinite`
- [x] 规范升 V1.42（缓存键语义、规则不得带 `g`/`y`、门禁覆盖范围、构建压缩模板感知）；词条 / 规则数不变（1931 / 71）；`check` / `version:check` / `test:dom` / `build` 全绿

## 阶段一百零一：首页 Tips 分析与集成引导卡（v0.45.16，2026-12-15）

- [x] T-145 新建 `dict/analytics.js` 承接仪表盘分析引导卡：`Track Visitors and Page Views`（跟踪访客与页面浏览量）、`See real-time traffic, top pages, and audience trends.`（查看实时流量、热门页面与受众趋势。）、`Enable Analytics`（启用分析）共 3 条双语言静态词条；`dict/observe.js` 已 196 行、接近上限，按「满额模块按业务域新建子模块」惯例另立模块
- [x] `dict/integrations.js` 补集成引导卡空态 2 条：`No Integrations Detected`（未检测到集成）、`Connect databases, auth, and more from the Marketplace.`（从应用市场连接数据库、身份验证等更多服务。）；卡片标题「分析 / 集成」与按钮「浏览应用市场」为既有收录，复核未重复补词
- [x] `scripts/modules.mjs` 在 `dict/cdn` 之后登记 `dict/analytics`；`scripts/samples-pages.mjs` 补 7 条抽样用例；规范升 V1.44（新模块职责与子模块规模 31 个 = 29 业务域 + 2 动态规则），目录树补 `src/dict/analytics.js` 行
- [x] 版本槽位：`VERSION` 0.45.16 → `version:sync` → `install --package-lock-only` → `build`；README / `llms.txt` / `CITATION.cff` / 两个落地页 / `tasks.md` 手工槽位同步为 0.45.16 与 1936 条 / 31 个模块
- [x] 门禁全绿：`check`（1936 词条 / 71 规则）、`version:check`（13 个槽位一致）、`test:dom`、`build`
- [x] 另记：README 已按 `fiverr-cn` 结构重构（头图 + 一键安装按钮 + 快捷导航、覆盖范围状态表、工作原理流程图），并新增 `docs/assets/banner.svg` / `install-button.svg` / `architecture.svg` 三张手写 SVG（纯文档，不升版，提交 `ced924c`）

## 阶段一百零二：部署列表页菜单与保留期提示（v0.45.17，2026-12-15）

- [x] T-146 `dict/product.js` 在「最近删除的部署」区块补 3 条：`Create Deployment`（创建部署 / 建立部署）、`Git Settings`（Git 设置 / Git 設定）、`View Recently Deleted`（查看最近删除 / 檢視最近刪除）；`deploy.js` 已 195 行、`project.js` 198 行，均接近上限，故按分流惯例落在 product.js
- [x] `dict/longtext.js` 补部署保留期提示长句：`Deployment Retention is enabled for this project — some deployments will be deleted after a set time period.`（该项目已启用部署保留期 —— 部分部署会在设定的时间后被删除。）；末段「了解更多」链接与「部署保留期」菜单项为既有收录，复核未重复补词
- [x] `scripts/samples-pages.mjs` 补 5 条抽样用例；版本槽位 `VERSION` 0.45.17 → `version:sync` → `install --package-lock-only` → `build`，README / `llms.txt` / `CITATION.cff` / 两个落地页 / `tasks.md` 手工槽位同步为 0.45.17 与 1940 条
- [x] 门禁全绿：`check`（1940 词条 / 71 规则）、`version:check`、`test:dom`、`build`

## 阶段一百零三：项目设置 · 环境变量页（v0.45.18，2026-12-15）

- [x] T-147 新建 `dict/env.js`（第 32 个子模块）承接环境变量页：`Link Shared Variable`（关联共享变量 / 關聯共用變數）、`Store API keys, tokens, and config securely.`、详情链接 `Learn more about environment variables`、`Shared` 页签、筛选器 `All Editors` / `All Variables`、空态标题 `No Environment Variables Added` 与说明长句、系统环境变量开关
- [x] 系统环境变量开关的文案与链接在 DOM 中分属两个文本节点，故同时登记整句 `Enable access to System Environment Variables` 与片段 `Enable access to` / `System Environment Variables` 三条，避免只译半句
- [x] `dict/input.js` 补搜索占位 `Search variables...`；`All Types` / `Last Updated` 复核对上既有小写键 `All types`（`site.js`）与 `Last updated`（`common.js`），按大小写不敏感查询口径未重复登记（首次提交即被门禁的大小写冲突检测拦下，已修正）
- [x] `scripts/modules.mjs` 在 `dict/project-settings` 之后登记 `dict/env`；`scripts/samples-pages.mjs` 补 14 条抽样用例；规范升 V1.45（新模块职责、子模块规模 32 个 = 30 业务域 + 2 动态规则、大小写键复用口径），目录树补 `src/dict/env.js` 行
- [x] 版本槽位 `VERSION` 0.45.18 → `version:sync` → `install --package-lock-only` → `build`；README / `llms.txt` / `CITATION.cff` / 两个落地页 / `tasks.md` 手工槽位同步为 0.45.18 与 1952 条 / 32 个模块
- [x] 门禁全绿：`check`（1952 词条 / 71 规则）、`version:check`、`test:dom`、`build`

## 阶段一百零四：发布链路自动化与 GreasyFork 同步文档（不升版，2026-12-15）

- [x] T-148 新增 `.github/workflows/release.yml`：`v*` 标签触发；先硬校验标签与 `VERSION` 完全一致（不一致直接失败），再跑 `check` / `test:dom` / `build` / `git diff --exit-code`；用 `scripts/release-notes.mjs` 从 CHANGELOG 抽正文建 Release，附件固定 `dist/vercel-cn.user.js`；最后回验 `releases/latest/download/vercel-cn.user.js` 返回 200 且字节数与产物一致
- [x] 支持 `workflow_dispatch` 传入已存在标签重跑：Release 已存在时只 `gh release upload --clobber` 覆盖附件，不改正文、不动标签，作为附件上传失败后的补发通道
- [x] 新增 `scripts/release-notes.mjs`（`npm run release:notes`）：按 `## [X.Y.Z]` 整段前缀匹配抽段落（避免 `0.45.1` 命中 `0.45.18`），缺小节或空小节即失败；Release 正文与 CHANGELOG 同源
- [x] 新增 `docs/发布流程.md`：分发渠道与统计口径表、一次性准备、常规发版命令（含无 Actions 时的手工补发）、五组发布检查清单（代码门禁 / 版本槽位 / 文档 / 分发 / 发布后验证）、GreasyFork 同步三种方式（站内自动同步 / 手动更新 / 官方 CLI）与口径说明、回滚与故障处理表、命令速查
- [x] 规范升 V1.46：§1 适用范围补 `release.yml`；§2 文档体系补 `docs/发布流程.md`；§4 目录树补 `scripts/release-notes.mjs`；§10.2 补第 8 步「打标签触发发布」；新增 §10.4「发布渠道与 GreasyFork 镜像」——GreasyFork 只做镜像，其安装量不回流 GitHub 附件计数，不为对齐互刷
- [x] 文档同步：README 文档索引补「发布流程」并前置为第 2 条、开发命令补 `release:notes`；`docs/CHANGELOG.md` 增「发布链路自动化（不升版）」小节
- [x] 无功能与词条变化，版本保持 0.45.18；门禁 `check`（1952 词条 / 71 规则）、`version:check`、`test:dom`、`build` 全绿

## 阶段一百零五：GreasyFork 上架与自动同步（不升版，2026-12-15）

- [x] T-149 在 GreasyFork 发布「Vercel 中文翻译」（脚本 ID 610969，作者 SutCN）：上传 `dist/vercel-cn.user.js`（270.3 KB）、语言 zh-CN、公开用户脚本、MIT，附 HTML 版介绍（特点 / 使用 / 现状 / 链接 / 免责）
- [x] 脚本管理页「源代码同步」配置为自动：`https://raw.githubusercontent.com/sutchan/Vercel-CN/main/dist/vercel-cn.user.js`；点「更新设置并立即同步」返回「脚本已同步，但未发现更新」（同版本，符合预期），webhook-info 页已列出该脚本为「自动 同步」
- [x] 安装地址由 GreasyFork 生成：`https://update.greasyfork.org/scripts/610969/Vercel%20中文翻译.user.js`；GreasyFork 会给站内安装注入自己的更新地址，其安装量不并入 GitHub Release 附件下载量
- [x] README「安装」补 GreasyFork 入口与统计口径说明；`docs/发布流程.md` §5 按实测重写（自动同步 / 手动更新入口 / CLI / webhook 地址与事件对应），§1 渠道表、§2 准备表、发布后检查项同步
- [x] `docs/CHANGELOG.md` 的「发布链路自动化（不升版）」小节补上架记录；无功能与词条变化，版本保持 0.45.18

## 阶段一百零六：GreasyFork Listing 元信息优化（不升版，2026-12-15）

- [x] T-150 `scripts/build.mjs` 脚本头本地化：基础 `@name` / `@description` 用中文承载「汉化 / 离线词典 / 简繁英切换 / 油猴」检索词，新增 `@name:en` / `@description:en` 英文兜底；补 `@compatible chrome/edge/firefox/safari`；新增 `@supportURL`；修正 `@namespace` 由失效的 `github.com/vercel-cn/vercel-cn` 对齐为 `github.com/sutchan/Vercel-CN`；`@match` 与 `@grant none` 契约不变
- [x] 门禁：`check`（1952 词条 / 71 规则）、`version:check`、`test:dom`、`build` 通过；无功能与词条变化，版本保持 0.45.18
- [x] T-151 仓库 README / 机器可读槽位关键词对齐（不升版）：README 首屏标语、banner alt、事实表项目名、`package.json` 描述、`llms.txt`、`CITATION.cff` 与 `site/`、`docs/` 落地页的 title / OG / JSON-LD 名称对齐 GF 新中文名「Vercel 汉化脚本（离线词典·简繁英切换）」与英文 Vercel Chinese Translator；关键词补「离线词典 / 简繁英切换」
- [x] 门禁：`build` / `check`（1952 / 71）/ `version:check` / `test:dom` 通过；产物无漂移，版本保持 0.45.18

## 阶段一百零七：全仓审查收口（v0.45.19，2026-12-16）

- [x] T-150 全仓审查：四道门禁（`check` / `version:check` / `test:dom` / `build`）本机全绿、源文件无超 200 行、无待办残留；问题集中在分发链路而非代码本体
- [x] 仓库 URL 统一：GitHub 侧已改名 `Vercel-CN`，仓库内仍写 `Vercel-cn`，共 90 处 / 19 个文件（README、`llms.txt`、`CITATION.cff`、`package.json`、两个落地页、`.github/` 与 `docs/`）改为现名；其中 `sutchan.github.io/Vercel-cn/` 实测 404（Pages 路径随仓库名变更），改后 200；`github.com` / `raw` / `shields.io` 本靠 301 兜底，现不再依赖隐式重定向
- [x] 新增 `scripts/landing-check.mjs`（`npm run check:landing`）：两落地页版本号、词条 / 规则 / 子模块数字、仓库现名统一校验；校验前剔除 `<svg>` 块，避免 path 坐标串（`1.5 1.5`）被小数点串联误判为 SemVer；用「改数字 / 改版本」两处人工注入验证过能真实拦下
- [x] 门禁补位：`check.yml` 与 `release.yml` 增加 `npm run version:check` 与 `npm run check:landing`，CI 顺序固定为 `check → version:check → test:dom → check:landing → build → git diff --exit-code`
- [x] 术语统一：`dict/pricing.js`「冷启动预防与版本偏差保护」改为「版本偏移保护」，与术语表、`functions.js`、`product.js` 一致，简繁同步；`samples-pages.mjs` 用例跟进
- [x] 关闭 backlog「GitHub About 词典条数复核」：About 已是 1952 条 / 71 规则，与实测一致
- [x] 版本槽位：`VERSION` 0.45.18 → 0.45.19，`version:sync` + `build` 派生 package / 锁文件 / 产物；README、`tasks.md`、`CITATION.cff`、两个落地页 5 个手工位人工同步
- [x] 规范升 V1.47（§9 门禁四项变八项、目录树补 `landing-check.mjs`）；`docs/发布流程.md` §3.2 / §3.6 补门禁命令并写明「别只提交不打标签」的 `latest` 依赖与 12 个版本的踩坑
- [x] 门禁：`check`（1952 / 71）、`version:check`、`check:landing`、`test:dom`、`build` 全绿

## 阶段一百零八：巡检自动化（不升版，2026-12-20）

- [x] T-152 `scripts/coverage.mjs`（`npm run coverage`）：公开页抓取 → 归一（小写 / 压空白 / 剥尾随标点）→ 过滤虚词与纯符号 → 与词典键集合比对 → 跨页频次统计，把 ≥ 半数页面出现的文案单列为「全站通用」（导航 / 页脚），页面排序改看「专属待补」。参数 `--top / --group / --url / --save`；报告默认写 `.tmp/coverage/coverage.md`，`--save` 才落 `docs/覆盖率巡检.md`；全页抓取失败退出码 1，防止「0 待补」伪通过
- [x] 首跑实测（2026-12-20）：13 个公开页、待补 1233 条、其中全站通用 38 条、抓取失败 0 页；专属待补 Top：`/pricing` 185/441、`/integrations` 124/214、`/security` 119/241、`/docs/analytics/limits-and-pricing` 110/324、`/docs` 91/276
- [x] T-152 `scripts/channels-check.mjs`（`npm run check:channels`）：本地 `VERSION` + `dist` 字节数 / GitHub `releases/latest`（`tag_name`、附件字节、缺附件检测）/ GreasyFork `610969.json`（`version`、`code_size`）三方对齐，另校验 GreasyFork `namespace` = `https://github.com/sutchan/Vercel-CN`；支持 `--json`；退出码 0 一致 / 1 不一致 / 2 不可达
- [x] 代理根因与处置：本机 WinINET 系统代理 `192.168.10.100:20172` 生效，`Invoke-RestMethod` 可读 greasyfork，而 Node 裸 `fetch`、`undici`、`curl.exe` 一律 `UND_ERR_CONNECT_TIMEOUT`（Node 不读 WinINET 代理）。实测「env 预置 + `--use-env-proxy`」可通、「运行中设 env」不通，故脚本在 Windows 下读注册表 `ProxyServer`（仅 `ProxyEnable=0x1` 时）并以 `--use-env-proxy --disable-warning=UNDICI-EHPA` 自我重启，`VCN_CHANNELS_RETRY` 防递归
- [x] 验证：`npm run check:channels` 输出「✓ 双渠道一致：v0.45.19 · 277374 B · GreasyFork namespace 指向本仓库」，三方版本与字节全等
- [x] 文档：`docs/项目规范.md` 升 V1.48（目录树补两脚本、§9 新增「人工触发门禁」段、§10.4 补两渠道机械核对、§12 补 coverage 与 collect 分工）；`docs/发布流程.md` §4.E 补 `check:channels` 验证项、§5 补同步生效核对；`docs/tasks.md` 记 T-152 并把「公开页覆盖率回补」列入 §4（P1 待排期）
- [x] 巡检快照入库 `docs/覆盖率巡检.md`（`--save` 生成，2026-12-20 首版；`docs/tasks.md` §4 的「公开页覆盖率回补」backlog 指向它）
- [x] 编号说明：T-151 已在阶段一百零六被 README 关键词任务占用且未在 `tasks.md` §3 单列（历史重号），本轮顺延取 T-152
- [x] 门禁：`check`（1952 / 71）、`version:check`、`test:dom`、`check:landing`、`build` 全绿；版本保持 0.45.19

## 阶段一百零九：Tips「网站分析」引导卡漏译长句（v0.45.20，2026-12-25）

- [x] T-153 依据用户截图补入 `Collect insights on user behavior and site performance with page view metrics.` 简中「通过页面浏览量指标，洞察用户行为与站点性能。」与繁中「透過頁面瀏覽量指標，洞察使用者行為與網站效能。」，归入 `src/dict/analytics.js`；术语对齐 `dict/observe.js`（页面浏览量 / 使用者行為 / 效能）
- [x] `scripts/samples-pages.mjs` 补简中 / 繁中 2 条回归用例；改动模块头同步为 0.45.20
- [x] 版本与全链路同步：`VERSION` 0.45.19 → 0.45.20，`version:sync` 派生 `package.json` / 锁文件，`build` 重建 `dist/vercel-cn.user.js`；README、`llms.txt`、`CITATION.cff`、两落地页与 `docs/tasks.md` 版本 / 1953 计数槽位同步，`docs/CHANGELOG.md` 补 0.45.20 小节
- [x] 门禁：`check`（1953 词条 / 71 规则）、`version:check`、`test:dom`、`check:landing`、`build` 全绿

## 阶段一百一十：项目设置 Git 页补词（v0.45.21，2026-12-25）

- [x] T-154 依据用户登录态截图（`/sut/dns-shield/settings/git`）新增 `src/dict/git.js`（第 33 个词典子模块）承接该页 21 条词条：`Connected Git Repository` 标题与说明、自动代码与安全审查卡片（`Automatic code and security reviews` / Agent 审查说明 / `Available on Pro and Enterprise plans.`）、`Pull Request Comments` / `Commit Comments` / `Manage projects`、`Git Commits` 区块（`Commit Status` / `Consolidated Commit Status` / `With Soft Failures` / `Inherit from Team (Disabled)`）、`Git Large File Storage (LFS)` 标题与长句说明、`Deploy Hooks` 区块（标题 / 说明 / 空态 / `Name` / `Create Hook`）；占位 `My Example Hook` 归 `src/dict/input.js`
- [x] 取证说明：`deployment_status 事件` / `repository_dispatch 事件` 的事件后缀已由既有词条 `Events` 命中，`Learn more about` 已由既有词条命中，均不重复登记
- [x] `scripts/modules.mjs` 在 `dict/env` 后登记 `dict/git`；`scripts/samples-pages.mjs` 补 35 条简中 / 繁中抽样用例
- [x] 版本与全链路同步：`VERSION` 0.45.20 → 0.45.21，`version:sync` 派生 `package.json` / 锁文件，`build` 重建 `dist/vercel-cn.user.js`；README、`llms.txt`、`CITATION.cff`、两落地页与 `docs/tasks.md` 槽位同步为 1975 条 / 71 规则 / 33 子模块，`docs/CHANGELOG.md` 补 0.45.21 小节，`docs/项目规范.md` 升 V1.50（目录树补 `src/dict/git.js`，子模块 33 个 = 31 业务域 + 2 动态规则）
- [x] 门禁：`check`（1975 词条 / 71 规则）、`version:check`、`test:dom`、`check:landing`、`build` 全绿

## 阶段一百一十一：展示页迁移 Next.js 静态导出（T-129，0.45.21，2026-12-25）

- [x] T-129 按已拍板方案落地：渲染形态为静态导出（`output: 'export'`），范围仅 `site/` 展示页（`docs/index.html` 保持 GitHub Pages 独立落地页），Blob 仅保留选型分析本轮不接入；源码落点 `src/site/`（Next 15 App Router + React 19，独立 `package.json` / `package-lock.json`，不进 `scripts/modules.mjs` 油猴打包清单）
- [x] 区块与语义化 ID 完整迁移：`SiteNav`（主题切换，客户端）、`Hero` / `Stats`（GitHub Release 附件下载量与 Stars 客户端取数 + localStorage 10 分钟缓存，客户端）、`Features`、`Shots`、`InstallSteps`、`Specs`、`Faq`、`SiteFooter`；保留 `site-*` / `cta-*` / `faq-*` ID、双主题防闪烁脚本、GA4 与两段 JSON-LD
- [x] `src/site/lib/site-facts.mjs` 构建期从根 `VERSION` 与词典实测派生版本 / 词条 / 规则 / 子模块槽位；`scripts/build-site.mjs`（`npm run build:site`）导出 `src/site/out` → `site/`，保留 `site/vercel.json`，抹去 Next generator meta、localhost 预览 URL 与随机 DOCTYPE 注释，固定 chunk 顺序与构建 ID；GitHub 图标改 `assets/github.svg` 避免 SVG path 坐标串被 `check:landing` 误判为版本号
- [x] 工程衔接：根 `.gitignore` 忽略 `src/site/.next/` 与 `src/site/out/`；`check.yml` 补 `npm ci --prefix src/site` 与 `npm run build:site`，因 Next RSC flight 载荷跨平台存在模块引用顺序差异，`git diff --exit-code` 排除 `site/`，语义一致性由 `check:landing` 与 `version:check` 保证；`docs/项目规范.md` V1.49 改写 §14 与 §9，`docs/nextjs-migration.md` §8 同步决策与落地状态
- [x] 门禁：`check`（1975 词条 / 71 规则）、`version:check`、`test:dom`、`check:landing`、`build`、`build:site` 全绿；jsdom 冒烟确认 20 个关键语义 ID、2 段 JSON-LD、GA4 与 `site/vercel.json` 均完整

## 阶段一百一十二：项目活动页动态规则（v0.45.22，2026-12-25）

- [x] T-155 依据用户登录态截图（`/sut/github-cn/settings/activity`）新增 `src/dict/patterns-activity.js`（第 34 个词典子模块、第 3 个动态规则模块），覆盖时间范围 `Last Day` / `Last Month` / `Last N Months`、别名分配 `assigned N alias(es) to <domain>` 与部署事件 `You deployed ... to Production / Preview / (截断)` 共 7 条动态规则，简中 / 繁中同步；`scripts/modules.mjs` 在 `dict/patterns-domain` 后登记 `dict/patterns-activity`
- [x] `scripts/samples-activity.mjs` 新增 10 条回归用例，`scripts/samples.mjs` 聚合导出；修复别名规则 `aliases?` 无法匹配单数 `alias` 的正则缺陷，改为 `alias(?:es)?`
- [x] `src/site/app/layout.jsx` 的 description 规则数由硬编码 71 改为从 `getSiteFacts()` 的 `patterns` 实测值派生，防止后续规则数变动造成展示页漂移
- [x] 版本与全链路同步：`VERSION` 0.45.21 → 0.45.22，`version:sync` 派生 `package.json` / 锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README、`llms.txt`、`CITATION.cff`、两落地页与 `docs/tasks.md` 槽位同步为 1975 条 / 78 规则 / 34 子模块，`docs/CHANGELOG.md` 补 0.45.22 小节，`docs/项目规范.md` 升 V1.51（目录树与依赖顺序补 `patterns-activity.js`、`samples-activity.mjs`）
- [x] 门禁：`check`（1975 词条 / 78 规则）、`version:check`、`test:dom`、`check:landing`、`build`、`build:site` 全绿

## 阶段一百一十三：项目设置 Tracing 页补词（v0.45.23，2026-12-26）

- [x] T-156 依据用户登录态截图（`/sut/github-cn/settings/tracing`）新增 `src/dict/tracing.js`（第 35 个词典子模块、第 32 个业务域模块）承接 4 条简繁词条：`Configure how traces are sampled and collected for this project.`、`No sampling rules configured`、`Configure rules to set sampling rates by environment or path prefix.`、`Add Sampling Rule`；术语对齐 `src/dict/observe.js`（Traces＝追踪记录／追蹤紀錄，Sampling＝采样／取樣），因 `observe.js` 196 行接近 200 行上限按业务域另立模块
- [x] `scripts/modules.mjs` 在 `dict/observe` 后登记 `dict/tracing`；`scripts/samples-tracing.mjs` 新增 8 条简中 / 繁中回归用例并接入 `scripts/samples.mjs`，顺手修正其注释中写死的规则数 71
- [x] 版本与全链路同步：`VERSION` 0.45.22 → 0.45.23，`version:sync` 派生 `package.json` / 锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README、`llms.txt`、`CITATION.cff`、两落地页与 `docs/tasks.md` 槽位同步为 1979 条 / 78 规则 / 35 子模块，`docs/CHANGELOG.md` 补 0.45.23 小节，`docs/项目规范.md` 升 V1.52（目录树补 `tracing.js` 与 `samples-tracing.mjs`）
- [x] 门禁：`check`（1979 词条 / 78 规则）、`version:check`、`test:dom`、`check:landing`、`build`、`build:site` 全绿

## 阶段一百一十四：项目设置项目成员页补词（v0.45.24，2026-12-26）

- [x] T-157 依据用户登录态截图（`/sut/github-cn/settings/project-members`）新增 `src/dict/project-members.js`（第 36 个词典子模块、第 33 个业务域模块）承接 10 条简繁词条：页面说明整句与 `Team settings` 链接拆分前半段、`Assign project role`、角色说明整句与 `Team members with the` / `or` / `role can have Project Roles assigned...` 链接拆分片段、`Team Member, Access Group or Email`、`Project Role`、`Project Viewer`；术语对齐 `nav.js` / `console.js`（Viewer＝查看者／檢視者，Access Groups＝访问组／存取群組，Developer＝开发者／開發者，Contributor＝贡献者／貢獻者）；`dict/input.js` 补占位 `Add member, access group or email...`
- [x] `scripts/modules.mjs` 在 `dict/project-settings` 后登记 `dict/project-members`；`scripts/samples-project-members.mjs` 新增 18 条简中 / 繁中回归用例并接入 `scripts/samples.mjs`
- [x] 版本与全链路同步：`VERSION` 0.45.23 → 0.45.24，`version:sync` 派生 `package.json` / 锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README、`llms.txt`、`CITATION.cff`、两落地页与 `docs/tasks.md` 槽位同步为 1990 条 / 78 规则 / 36 子模块，`docs/CHANGELOG.md` 补 0.45.24 小节，`docs/项目规范.md` 升 V1.53（目录树补 `project-members.js` 与 `samples-project-members.mjs`）
- [x] 门禁：`check`（1990 词条 / 78 规则）、`version:check`、`test:dom`、`check:landing`、`build`、`build:site` 全绿；按用户选择仅本地提交，暂不推送 main、不打标签

## 阶段一百一十五：沙箱区域页新版文案补词（v0.45.25，2026-12-26）

- [x] T-158 依据用户登录态截图（`/sut/github-cn/settings/sandboxes`）在 `src/dict/sandbox-regions.js`（第 37 个词典子模块、第 34 个业务域模块）承接 `src/dict/product.js` 原「沙箱区域」段 7 条词条（product.js 已 195 行接近上限，迁出后不删旧词条以兼容旧页面），并补入新版文案 `Sandboxes can only use Snapshots and Drives from the same region...`、`Follower regions`、`Failover regions are available on the Pro and Enterprise plans...`、`Upgrade to Pro.` 及 `Sandboxes can only use` / `and` / `from the same region...` 链接拆分片段共 8 条简繁词条；沿用「备用区域」口径，区域名 `Washington, D.C., USA (East) – iad1` 按不译口径保留
- [x] `scripts/modules.mjs` 在 `dict/product` 后登记 `dict/sandbox-regions`；`scripts/samples-sandbox-regions.mjs` 新增 20 条简中 / 繁中回归用例并接入 `scripts/samples.mjs`
- [x] 版本与全链路同步：`VERSION` 0.45.24 → 0.45.25，`version:sync` 派生 `package.json` / 锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README、`llms.txt`、`CITATION.cff`、两落地页与 `docs/tasks.md` 槽位同步为 1998 条 / 78 规则 / 37 子模块，`docs/CHANGELOG.md` 补 0.45.25 小节，`docs/项目规范.md` 升 V1.54（目录树补 `sandbox-regions.js` 与 `samples-sandbox-regions.mjs`）
- [x] 门禁：`check`（1998 词条 / 78 规则）、`version:check`、`test:dom`、`check:landing`、`build`、`build:site` 全绿；按用户选择仅本地提交，暂不推送 main、不打标签

## 阶段一百一十六：部署保护页补词（v0.45.26，2026-12-26）

- [x] T-159 依据用户登录态截图（`/sut/github-cn/settings/deployment-protection`）补齐漏译：根因是 Vercel 把 `OIDC tokens` / `IP addresses` / `CORS preflight` / `x-vercel-protection-bypass` / `VERCEL_AUTOMATION_BYPASS_SECRET` / `pre-production domains` 渲染为内联链接或代码元素，导致文本节点被拆分、`deploy.js` 与 `project-settings.js` 的整句词条失配；另有 3 处文案微调（`CI, or local tooling` → `CLI, or local testing`、URL 后加逗号、`Preview deployment` → `Preview Deployment`）。因两模块已 195 / 200 行满额，新建 `src/dict/deployment-protection.js`（第 38 个词典子模块、第 35 个业务域模块）承接 21 条简繁新变体与拆分片段，旧词条保留兼容旧页面
- [x] `scripts/modules.mjs` 在 `dict/deploy` 后登记 `dict/deployment-protection`；`scripts/samples-deployment-protection.mjs` 新增 29 条简中 / 繁中回归用例并接入 `scripts/samples.mjs`
- [x] 版本与全链路同步：`VERSION` 0.45.25 → 0.45.26，`version:sync` 派生 `package.json` / 锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README、`llms.txt`、`CITATION.cff`、两落地页与 `docs/tasks.md` 槽位同步为 2019 条 / 78 规则 / 38 子模块，`docs/CHANGELOG.md` 补 0.45.26 小节，`docs/项目规范.md` 升 V1.55（目录树补 `deployment-protection.js` 与 `samples-deployment-protection.mjs`）
- [x] 门禁：`check`（2019 词条 / 78 规则）、`version:check`、`test:dom`、`check:landing`、`build`、`build:site` 全绿；按用户选择仅本地提交，暂不推送 main、不打标签

## 阶段一百一十七：首轮公开页词典覆盖率回补（v0.45.27，2026-12-26）

- [x] T-160 依据 `npm run coverage` 与 `npm run collect -- --public` 的公开页抓取取证（13 页、采集 1280 条、待补候选 841 条），按规范 §9「公开页面抓取」口径过滤价格 / 日期 / 品牌与专有名词 / 代码资源名 / 人名 / 链接拆分残片，保留 522 条可译候选并按页面分组；新建 7 个词典子模块（第 39~45 个、均为业务域模块）：`src/dict/coverage-pricing-1.js`、`coverage-pricing-2.js`、`coverage-home.js`、`coverage-security.js`、`coverage-integrations.js`、`coverage-docs.js`、`coverage-enterprise.js`，共补 359 条简繁词条；`Loading status...` 繁中统一为既有「正在載入狀態…」口径，避免与 `dict/patterns.js` 动态规则冲突
- [x] `scripts/modules.mjs` 登记 7 个 `coverage-*` 模块；`scripts/samples-coverage.mjs` 从每个模块长句优先抽样 10 条、简繁双用例共 140 条并接入 `scripts/samples.mjs`
- [x] 版本与全链路同步：`VERSION` 0.45.26 → 0.45.27，`version:sync` 派生 `package.json` / 锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README、`llms.txt`、`CITATION.cff`、两落地页与 `docs/tasks.md` 槽位同步为 2378 条 / 78 规则 / 45 子模块，`docs/CHANGELOG.md` 补 0.45.27 小节，`docs/项目规范.md` 升 V1.56（目录树补 7 个 `coverage-*.js` 与 `samples-coverage.mjs`），`docs/覆盖率巡检.md` 由 `npm run coverage -- --save` 重生成（待补 841 条、全站通用 25 条）
- [x] 门禁：`check`（2378 词条 / 78 规则）、`version:check`、`test:dom`、`check:landing`、`build`、`build:site` 全绿；按用户选择仅本地提交，暂不推送 main、不打标签

## 阶段一百一十八：文档体系梳理（不升版，2026-12-26）

- [x] T-161 文档体系梳理（纯文档治理，不升版，`VERSION` 保持 0.45.27）：新增 [`docs/README.md`](./README.md) 文档总索引——按「规范与门禁 / 任务与进度 / 发布与巡检 / 方案档案 / 社区与协作 / 机器可读与公开落地页」分类列出全部文档与职责，给出新用户 / 贡献者 / 发布者三条阅读路径，明确本文件是仓库文档索引、与 `docs/index.html`（GitHub Pages 公开落地页）职责不同，并把版本与计数口径指向 `VERSION` 与 `npm run check`；在 `README.md`、`docs/项目规范.md` §2 与 `llms.txt` 三处互指该索引
- [x] 口径校准：README 展示页段改为「源码 `src/site/`、产物 `site/`（`npm run build:site` 生成、禁止手改）、`docs/index.html` 为独立单文件静态落地页」，域名回填改为改 `src/site/` 后重建并同步 `docs/index.html` 与 `docs/seo-geo.md` §6.5；README 开发命令补 `npm ci --prefix src/site` 与 `npm run build:site`，槽位说明区分自动派生（package / 锁文件 / `dist` / `site`）与人工同步（README、`docs/tasks.md`、`CITATION.cff`、`docs/index.html`、`llms.txt`）；`PROMPT.md` 删除把 `src/site/`、`scripts/build-site.mjs` 当「来源不明文件」的示例，验收命令与 `check.yml` 对齐（补 `npm ci --prefix src/site` / `npm run build:site`，末步改 `git diff --exit-code -- . ':!site'`）；`docs/发布流程.md` 头注 2026-12-26，把「check.yml 四个 job」改为实际的单一 `check` job 并列出步骤，示例写死旧版本改 `<X.Y.Z>` / `<词条数>/<规则数>` 占位、旧版号检查参数化，§3.4 展示页改为改 `src/site/` 后重建，§4.B 拆分派生槽位与人工同步槽位，§7 速查补 `version:check` / `check:landing` / `build:site`
- [x] `docs/项目规范.md` 升 V1.57 并补变更行：§2 文档体系表补全 `docs/README.md`、`docs/覆盖率巡检.md`、`docs/nextjs-migration.md`、`PROMPT.md`、`docs/assets/*`、`site/index.html` 与 `src/site/`、`llms.txt` / `CITATION.cff`，并写明 `docs/tasks.md` ↔ `docs/TASKS.md` 同一硬链接约束；§4 目录树补 `docs/README.md`；§6.10 / §8 / §10.4 / §12 抽样用例口径校准为 `scripts/samples-*.mjs`（由 `scripts/samples.mjs` 聚合）；§7 规则顺序按 `patterns.js` → `patterns-domain.js` → `patterns-activity.js` 实际合并顺序校准（倒计时规则在 `patterns.js` 末尾）；§10.1 精确化 13 个受管槽位（`site/index.html` 无事实表版本行，`CITATION.cff` 的 `date-released` 不在 `version:check` 校验范围）；§10.3 CI 顺序与 §9 第 9 条及 `check.yml` 对齐；§13 验收清单补 `check:landing`、`docs/README.md`、`docs/发布流程.md` 与对外元信息项
- [x] 历史档案定位标注：`docs/seo-geo.md` 顶部标注「历史基线快照 + 当前口径 0.45.27 / 2378 条」，§4.1 仓库名口径改为现名 `sutchan/Vercel-CN`，§4.2 About 示例数字更新为 2378 条并注明需人工更新 GitHub About（引用 `docs/tasks.md` §4 新待办），§4.8 / §5 / §6.2 的「v0.6.0 / 为 v0.29.2 建 Release」改为历史方案说明并指向 `docs/发布流程.md` 与 `docs/CHANGELOG.md`，§6.5 的 About 与 README 标题计数标注为历史快照；`docs/nextjs-migration.md` 顶部 / §2 / §5 / §8 统一为「历史方案（T-129 已实施），当前实施状态以 §8 为准」；`docs/tasks-done.md` 头注同步日期改 2026-12-26
- [x] 术语机械门禁扩容：`scripts/glossary.mjs` 的 `BANNED_TERMS` 由 5 条扩至 30 条——繁体 15 条（智能體 / 密鑰 / 佈署 / 賬戶 / 信息 / 數據 / 代碼 / 視頻 / 網絡 / 默認 / 加載 / 搜索 / 設置 / 創建 / 用戶(?!端)）与简体 15 条（存储库 3 条既有 + 智慧代理 / 專案 / 帳戶 / 函式 / 檔案 / 網路 / 權杖 / 網域 / 範本 / 快取 / 應用程式 / 使用者 12 条反向校验）；逐条依据 `docs/术语表.md`，繁「項目」「文件」「支持」「保存」等同形合法用法不进机械门禁，并在 `docs/术语表.md` 新增「机械门禁覆盖范围」写明 30 条规则与人工约定边界
- [x] 社区与对外文件同步：`.github/CONTRIBUTING.md` 统一项目全名、文档表补 `docs/README.md`、动态规则模块补 `patterns-domain.js` / `patterns-activity.js`、用例改 `samples-*.mjs`、槽位表述区分产物派生与人工同步；`.github/PULL_REQUEST_TEMPLATE.md` 自检补 `version:check`、`check:landing`、术语表与发布流程同步项；`.github/SECURITY.md` 支持范围注明当前 0.45.27 及「随发布人工核对」
- [x] 台账与变更日志：`docs/tasks.md` §4 登记「GitHub 仓库 About 需人工更新为 2378 条词条 / 78 条规则」待办，§2 / §3 汇总更新至 `T-01 ~ T-161`；`docs/CHANGELOG.md` 在 `[Unreleased]` 末尾追加本次文档治理小节，历史 `## [X.Y.Z]` 小节未改
- [x] 门禁：`check`（2378 词条 / 78 规则，新增 25 条术语规则在既有词典上零误伤）、`version:check`（13 槽位一致）、`test:dom`、`check:landing`、`build` 全绿；纯文档治理，版本保持 0.45.27，未改动 `dist/` 与 `site/`；按用户选择仅本地提交，暂不推送 main、不打标签

## 阶段一百一十九：项目设置通用页补词（v0.45.28，2027-01-01）

- [x] T-162 依据用户登录态截图（`/sut/rust-fancyzones/settings/general`）补齐项目设置通用页漏译：根因是 Vercel 将 `team` / `Chrome extension` / `toolbar in production` / `Vercel Toolbar` / `.vercel.app` / `Pro plan` / `per month` / `Team Settings` 渲染为独立文本节点或内联元素导致整句词条失配，另有 `team-level custom domain suffix` 文案变化与 `project’s` 弯引号变体；因 `project-settings.js` 已 200 行满额，新建 `src/dict/project-general.js`（第 46 个词典子模块、第 43 个业务域模块）承接 10 条简繁词条（`Default (controlled at the` / `level)`、工具栏提示长句合并片段、`Learn more about the`、自定义域名后缀标题 / 说明合并句 / 优先说明、`for $100`、`Improve models with this project’s data`、`Disabled globally at Team level. To manage, open`），旧词条保留兼容旧页面
- [x] `scripts/modules.mjs` 在 `dict/project-settings` 后登记 `dict/project-general`；`scripts/samples-project-general.mjs` 新增 20 条简中 / 繁中回归用例并接入 `scripts/samples.mjs`
- [x] 版本与全链路同步：`VERSION` 0.45.27 → 0.45.28，`version:sync` 派生 `package.json` / 锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README、`llms.txt`、`CITATION.cff`、两落地页与 `docs/tasks.md` 槽位同步为 2388 条 / 78 规则 / 46 子模块，`docs/CHANGELOG.md` 补 0.45.28 小节，`docs/项目规范.md` 升 V1.58（目录树补 `project-general.js` 与 `samples-project-general.mjs`）
- [x] 门禁：`check`（2388 词条 / 78 规则）、`version:check`、`test:dom`、`check:landing`、`build`、`build:site` 全绿

## 阶段一百二十一：站点产物与工具链修复（不升版，2027-01-01）

- [x] T-164 导出产物残留本机地址（实测确认）：`grep localhost:3000 site/` 命中 `site/404.html` 与 `site/index.txt`，404 页首行还带 Next 构建 ID 注释 `<!--vercel_cn_site-->`；`scripts/build-site.mjs` 的后处理只喂 `index.html`，404 与 RSC 载荷被整体放过。改为遍历导出目录全部 `.html` / `.txt`，统一去构建 ID 注释、去 generator meta、`http://localhost:3000/assets/` 归一为 `assets/`，末尾断言残留即非零退出
- [x] 社交预览图地址（根因）：`src/site/app/layout.jsx` 的 `openGraph.images` 写相对路径 `assets/social-preview.png`，静态导出未设 `metadataBase` → Next 解析为 `http://localhost:3000/assets/social-preview.png`，`twitter:image` 再由 OG 派生同样污染。新增 `src/site/lib/site-constants.mjs` 的 `SOCIAL_IMAGE_URL`（`raw.githubusercontent.com/sutchan/Vercel-CN/main/site/assets/social-preview.png`，与 `docs/index.html` 同口径），OG 与 Twitter 显式引用；重导出后 `site/index.html` 的 `og:image` / `twitter:image` 均为该绝对地址
- [x] `version:check` 静默成功：`node scripts/version.mjs` 无参数原先把 `command` 当 undefined，两个分支都不进、直接走到文件末尾 `exit 0`；`npm run` 里漏写 `check` 会被当成已校验。改为 `runCli()` + `invokedDirectly` 判定，未知命令打印用法并 `exit 2`；顺带修掉「导入即执行 CLI」（`check.mjs` import 本模块会被 usage 分支 `exit 2` 打断）的副作用
- [x] 两处诊断与防护：`scripts/landing-check.mjs` 旧仓名检查的报错文案原写「仍含旧仓名 sutchan/Vercel-CN」（写成现名，自相矛盾）→ `Vercel-cn`；`scripts/extract.mjs` 增加 `doc.body` 为空时的空表返回，避免 `createTreeWalker(null)` 抛错中断整轮采集
- [x] 台账与门禁：`docs/tasks.md` 的 T-163 / T-164 行按新→旧排序（原先 T-163 落在 T-161 之后），第 2 / 3 节汇总更新到 `T-01 ~ T-164`；`docs/项目规范.md` 升 V1.60 并在 §14 补「导出产物不得残留 localhost」「社交预览图用仓库绝对地址」两条；`docs/CHANGELOG.md` 在 `[Unreleased]` 顶部补本节
- [x] 发布门禁与 `site/` 口径对齐：`release.yml` 的 `git diff --exit-code` 未排除 `site/`，与 `check.yml`「RSC flight 载荷在 Windows / Linux 间不可字节级复现」的既有结论矛盾，打标签发布会因 `site/` 抖动误判失败 → 改为 `git diff --exit-code -- . ':!site'`；实测同一提交连续两次 `build:site` 的 `index.html` 差 2 行、`404.html` 差 4 行（`self.__next_f.push` 分段边界漂移，43 字节），据此把 `site/` 不承诺字节可复现的口径写进规范 §14，并修正 `build-site.mjs` 里「保证导出字节级可复现」的过度声明
- [x] 门禁：`check`（2388 词条 / 78 规则 / 0.45.28）、`version:check`、`test:dom`、`check:landing`、`build`、`build:site` 全绿；`site/` 重新导出后 404.html 首行无构建 ID 注释、三份导出文件均无 `localhost:3000`；版本保持 0.45.28，未升版

## 阶段一百二十：更新链路脚本审查修复（不升版，2027-01-01）

- [x] T-163 版本号漂移（实测确认）：`scripts/ci-loop/config.mjs` 里 `export const VERSION = '0.45.27'` 是字面量，根 `VERSION` 已到 0.45.28，于是 `reports/ci-loop/stopped.json` 的 `version`、`latest.md` 的「版本」行与请求 GitHub / Vercel 的 `User-Agent` 全部停在 0.45.27；`version:check` 只校验仓库内 13 个展示槽位，扫不到 `scripts/`，属静默漂移。改为 `readFileSync(根 VERSION)` + SemVer 校验，非法或缺失回退 `unknown`，不再需要人工同步
- [x] 机械守卫：`scripts/version.mjs` 新增 `scanHardcodedVersionConstants()`，递归扫 `scripts/**/*.mjs`，命中 `const VERSION = 'x.y.z'` 即报错并计入 `version:check` 与 `npm run check`；正则以 `^\s*(?:export\s+)?const\s+VERSION\s*=` 锚定声明，不误伤文件头 `* version: 0.45.28` 注释与 `import { VERSION }`（5 条正反用例探针通过）
- [x] 产物换行假红（实测确认）：`dist/vercel-cn.user.js` 在 `.gitattributes` 无属性，`core.autocrlf=true` 的本机会检出 CRLF，实测字节 352480 B vs 仓库内 LF 347154 B，差 5326 B，`npm run check:channels` 恒报「GreasyFork / GitHub 产物字节 ≠ 本地」。`.gitattributes` 补 `dist/vercel-cn.user.js text eol=lf`（`git check-attr` 已生效），`scripts/channels-check.mjs` 改为先读取再 CRLF→LF 归一后计字节，旧 CRLF 克隆也不误报
- [x] 文档校准：`docs/发布流程.md` §3.1 自检路径 `E:\Github\Vercel-cn` → `E:\Github\vercel-cn`，§4.E 的 `check:channels` 条目补「本地字节按 LF 归一统计」；`docs/项目规范.md` 升 V1.59，§10.1 补「硬编码守卫」与「产物换行」两条；`docs/CHANGELOG.md` 在 `[Unreleased]` 顶部补本节
- [x] 门禁：`check`（2388 词条 / 78 规则 / 0.45.28）、`version:check`（13 槽位一致 + 守卫 0 命中）、`test:dom`、`check:landing`、`build`（产物字节不变、无漂移）全绿；`check:channels` 退出码 2（本机 GitHub / GreasyFork 不可达，按约定**不算通过**，三方可比性待联网复核）；版本保持 0.45.28，未升版

## 阶段一百二十二：公开页词典覆盖率回补第二轮（v0.45.29，2027-01-01）

- [x] T-165 取证：`npm run coverage` 按「专属待补」排序（`/pricing` 118/448、`/integrations` 103/214、`/security` 81/242、`/docs` 65/264），再用 `npm run collect -- --url /pricing`（448 采 / 118 待补）与 `--url /security`（242 采 / 83 待补）取逐条候选原文；按规范 §9 排除价格数字、`Up to N` 额度、第三方产品 / 认证名与被内联元素切断的半句，仅保留可整段落词条的整数条目
- [x] 新增 `src/dict/coverage-round2.js`（第 47 个词典子模块、第 44 个业务域模块）41 条简繁词条：定价页 `Flat Rate CDN` 说明长句与 `Included in Flat Rate CDN`、`Vercel Container Registry Image Storage`、`Blob Advanced Operations`、`Scale your app,` / `control your costs` 内联拆片段、`About DeepSeek peak hours`、`How does Vercel calculate usage?`、`Do you offer custom invoicing?`，安全页 `AI and agents are creating new ways in ...`、`Does Vercel use subprocessors?`、`Is Vercel TISAX Compliant?`、`flagged a vulnerability:`、`recursion protection`
- [x] 术语与重复：`應用程式` / `快取` / `遞迴` / `智慧代理` 按 `docs/术语表.md` 与 `scripts/glossary.mjs` 书写；`A new era of building. A new era of risk.` 已由 `dict/coverage-security` 收录，本轮复用既有译文（`check` 的跨模块重复检测先拦下一次重复落词，随即删除本地重定义）
- [x] `scripts/modules.mjs` 在 `dict/coverage-enterprise` 后登记 `dict/coverage-round2`；新增 `scripts/samples-coverage-round2.mjs`（36 条 / 18 组简繁）并由 `scripts/samples.mjs` 聚合成 `SAMPLES`；首轮抽样写成「构建的新时代，风险的新时代。」与既有译文不符，按实际译文（`构建的新时代，也是风险的新时代。`）校正后才过 `check`
- [x] `docs/覆盖率巡检.md` 重新生成：2027-01-01 实测 13 页待补 815 条（全站通用 24 条），`/integrations` 103/214、`/pricing` 99/448、`/security` 79/242、`/docs` 65/264
- [x] 版本与全链路同步：`VERSION` 0.45.28 → 0.45.29，`version:sync` 派生 `package.json` / 锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README、`llms.txt`、`CITATION.cff`、`docs/index.html`、`docs/README.md`、`docs/seo-geo.md`、`docs/assets/feature-blocks.svg`（含 `aria-label`）与 `docs/tasks.md` 槽位同步为 2429 条 / 78 规则 / 47 个词典子模块（44 业务域 + 3 动态规则）；`docs/CHANGELOG.md` 补 0.45.29 小节，`docs/项目规范.md` 升 V1.61
- [x] 门禁：`check`（2429 词条 / 78 规则 / 0.45.29）、`version:check`（13 槽位一致）、`test:dom`、`check:landing`、`build`、`build:site` 全绿；`check:channels` 退出码 2（本机 GreasyFork 不可达，GitHub 侧可比，按约定不算通过）

## 阶段一百二十三：自定义词典 MVP（v0.46.0，2027-01-01）

- [x] T-166 立项与拍板：backlog P2「用户自定义词典」三项待决一次定死——① 存储格式 `{"v":1,"entries":{"原文":{"zh-CN":"…","zh-TW":"…"}}}`，独立键 `vercel-cn:user-dict`（与 `vercel-cn:settings` 分开，面板设置坏数据不会连坐词条）；② 冲突合并为「用户词条 > 内置 > 日期本地化 > 动态规则」，导入按原文合并覆盖、其余保留；③ 原文还原沿用既有 scanner 原文快照，词典不参与还原，所以用户词条命中的节点照样能逐字还原
- [x] 新增 `src/core/user-dict.js`（约 190 行）：`ensure()` 首次读 localStorage、`normalizeTable()` 逐条校验（原文长度、至少一种语言、丢弃未知语言键、屏蔽 `__proto__` / `constructor` / `prototype`）、`lookup()` 小写索引、`importText()` 合并后校验序列化体积再落盘、`exportJson()` 2 空格缩进、`clear()` 双清；限额按规范 §3 读 `config`（2000 条 / 512 KB / 单条原文 200 字符）
- [x] 新增 `src/panel/panel-dict.js`：面板底部「自定义词典 · N 条」+ `导入` / `导出` / `清空`；导入走隐藏 `<input type=file>` + `FileReader`（只读本地文件），导出走 `Blob` + `a[download]`，清空走 `window.confirm`；成功 / 失败用 3 秒提示（失败橙、成功绿），收起面板时随语言组一并隐藏
- [x] 接线：`scripts/modules.mjs` 在 `core/dictionary` 后登记 `core/user-dict`、在 `panel/panel-move` 后登记 `panel/panel-dict`（须早于 `panel/panel`）；`src/core/translator.js` 把用户词条查询提到最前，并压掉 4 行注释让文件回到 200 行内（首版 202 行被 `check` 拦下）；`src/panel/panel.js` 调 `panelDict.mount()` 与 `setCollapsed()`
- [x] 回归：`scripts/dom-test.mjs` 新增 9 条断言——词典区 5 个语义化 ID、用户词条覆盖 `Production` →「正式环境」、非法条目 `added=1 / skipped=2`、繁体「正式環境」、关闭开关逐字还原、导出 JSON 往返一致、非法 JSON / 缺 `entries` / 空文件三种拒绝路径、清空后回到内置译文「正式」
- [x] 文档：README 增「功能」行与「自定义词典（本地导入 / 导出）」小节（格式示例、优先级、限额、导入导出行为）、目录树补两个新模块；`docs/index.html` 事实表补「自定义词典」行；`llms.txt` 关键事实补一条；`docs/项目规范.md` 升 V1.62（§3 新增「自定义词典是唯一允许的用户数据入口」+ 限额，§4 目录树补两文件）；`docs/tasks.md` §4 把该 P2 标记为「已交付 MVP」并把两条 P3 架构红线项改为「决定不做」+ 决策理由
- [x] 版本与门禁：`VERSION` 0.45.29 → 0.46.0（新增用户可见能力 → minor），`version:sync` 派生 `package.json` / 锁文件，`build` 重建 `dist/`（v0.46.0），`build:site` 重导出 `site/`；`check`（2429 / 78 / 0.46.0）、`version:check`、`test:dom`、`check:landing` 全绿

## 阶段一百二十四：未命中原文收集与待补模板（v0.47.0，2027-01-01）

- [x] T-167 决策依据：先实测 `/integrations` 待补 110 条（`npm run collect -- --url /integrations`，214 采 / 104 已收录），逐条判读后发现构成为第三方产品名、`Open <产品名>` aria-label、被内联元素切成的单字片段（`the` / `to` / `with` / `for`）与 3 条整句 → 单字片段入词典会误伤正文、产品名不进词典，「按页扫缺口」的维护侧收益已归零。据此把 backlog 该 P1 标记为「已收敛」并把缺口改由用户侧自助
- [x] 新增 `src/core/miss-log.js`：`add()` 只收含字母、长度 2–200 的原文，同原文按首次出现去重并计数，上限 300 条后停止新增（先到的更可能是首屏核心文案）；`list()` / `count()` / `clear()` / `template()`（导出空译占位的自定义词典模板）；仅内存，刷新即清空，不落盘、不联网
- [x] 接线：`src/core/translator.js` 在用户词条 / 内置词条 / 日期 / 规则全部未命中时 `ns.missLog.add(src)`；`scripts/modules.mjs` 在 `core/user-dict` 之后登记 `core/miss-log`；`src/panel/panel-dict.js` 加 `待补` 按钮（沿用抽出的 `download()` 本地下载），无待补时提示「本页没有待补文案」
- [x] 回归：`scripts/dom-test.mjs` 补 8 条断言——注入 `Never translated sentence.` 后 `clearCache` + `applyState` 应记 1 条且页面保持原文、`a` / `12345` / 201 字符被过滤、同原文不重复、模板里是 `{'zh-CN':'','zh-TW':''}` 空占位、`list()` 与 `count()` 一致、`clear()` 归零；`待补` 按钮的语义化 ID 纳入面板 ID 断言
- [x] 文档：README「功能」行与「自定义词典」小节补 `待补` 说明（内存态、300 条上限、纯数字不收集）；规范升 V1.63（§3 新增「未命中收集」口径并与 `npm run coverage` 分工，§4 目录树补 `core/miss-log.js`）；`docs/tasks.md` 把「公开页覆盖率回补」改为「已收敛（不再排期）」并写清实测构成
- [x] 版本与门禁：`VERSION` 0.46.0 → 0.47.0，`version:sync` 派生，`build` / `build:site` 重建；`check`（2429 / 78 / 0.47.0）、`version:check`、`test:dom`、`check:landing` 全绿

## 阶段一百二十五：展示页回填正式域名（v0.47.1，2027-01-01）

- [x] T-168 取证：内置浏览器访问 github.com 持续 `snapshot_failed`（连根页都加载不出、URL 停在上一页），About 页面改不动 → 改用只读 GitHub API 读 `homepage` 与 `description`，取到线上域名 `https://vercel.appti.cn`；`Invoke-WebRequest` 实测该域名 HTTP 200、返回 0.47.x 产物，确认就是 `site/` 的 Vercel 生产站点
- [x] 同时取到线上 About 当前值「内置离线词典 1952 条 / 规则 71 条」→ 与 0.47.1 的 2429 / 78 差 477 条，Backlog 该 P1 的阻塞说明与实测值、两条可行路径（手改 / 给 PAT）写进 `docs/tasks.md` §4，并把现成文案落到同节供直接粘贴
- [x] 代码：`src/site/lib/site-constants.mjs` 新增 `SITE_URL`；`src/site/app/layout.jsx` 加 `metadataBase`（=`SITE_URL`，这是 T-164 社交预览图被解析成 localhost 的根因收敛）、`alternates.canonical`、`openGraph.url`、JSON-LD `SoftwareApplication.url`，`featureList` 补自定义词典条目
- [x] 导出实测（`npm run build:site`）：`site/index.html` 含 `og:url` ×2、`rel="canonical"` ×1、正式域名 ×6、`localhost:3000` 0 处；`build-site` 的 localhost 断言继续通过
- [x] 文档：README 部署段写明当前正式域名与 `SITE_URL` 驱动关系；`llms.txt` 展示页条目给出在线地址；`docs/seo-geo.md` §6.5 刷 Website 字段（Pages 与 Vercel 并存）与 About 复核值；规范 §14 改为「`SITE_URL` 单点维护 + 同步 README / seo-geo §6.5」，作废原「不设 metadataBase」结论，升 V1.64
- [x] 版本与门禁：`VERSION` 0.47.0 → 0.47.1（metadata 与文档修正 → patch），`version:sync` + `build` + `build:site`；`check`（2429 / 78 / 0.47.1）、`version:check`、`test:dom`、`check:landing` 全绿

## 阶段一百二十六：展示页抓取入口（v0.47.2，2027-01-01）

- [x] T-169 判据：0.47.1 已把正式域名写进 canonical / `og:url` / JSON-LD `url`，但 `site/` 与 `docs/` 两个可索引页面都没有 `robots.txt` 与 `sitemap.xml`，搜索引擎只能靠外链发现——补抓取入口比继续堆词条更能改变「能否被找到」
- [x] `scripts/build-site.mjs`：导入 `SITE_URL`，在 localhost 断言之后生成 `site/robots.txt`（`User-agent: *` / `Allow: /` / `Sitemap: ${SITE_URL}/sitemap.xml`）与 `site/sitemap.xml`（`<loc>${SITE_URL}/</loc>`、`changefreq=weekly`、`priority=1.0`）；域名继续单点维护，换域名不用改脚本
- [x] `docs/` 补 Pages 版 `robots.txt` 与 `sitemap.xml`，指向 `https://sutchan.github.io/Vercel-CN/`（`priority=0.8`）
- [x] 实测：重建后 `site/robots.txt` / `site/sitemap.xml` 内容与 `SITE_URL` 一致，`site/index.html` 仍无 `localhost:3000`
- [x] 文档：规范 §14 新增「抓取入口」条款、升 V1.65；CHANGELOG 补 0.47.2；`docs/tasks.md` 记 T-169 并修正被批量替换误改的 T-168 版本号
- [x] 版本与门禁：`VERSION` 0.47.1 → 0.47.2，`version:sync` + `build` + `build:site`；`check` / `version:check` / `test:dom` / `check:landing` 全绿

## 阶段一百二十七：渠道巡检转无人值守（不升版，T-170，2027-01-01）

- [x] 判据：`check:channels` 是唯一能发现「GitHub 与 GreasyFork 两条发布链分叉」的检查（历史教训 v0.45.7 ~ v0.45.18 连续 12 个版本未打标签、`latest` 停在 v0.45.6），但它需要公网、本机到不了 greasyfork.org（恒 exit 2），`check.yml` 里也没有这一步——等于从未在任何地方真正执行过，只能靠人记得手动跑
- [x] `.github/workflows/channels.yml`：每次推送与每日 09:00（UTC+8）`schedule` + `workflow_dispatch`，`npm ci` → `npm run build` → `npm run check:channels -- --ci`；与 `check.yml` 分开，避免外网抖动把主门禁带红
- [x] `scripts/channels-check.mjs` 新增 `--ci`：本地版本同时领先两个渠道＝「已提交未发布」的合法中间态 → 打印告警、exit 0；两渠道已跟上却仍不一致、或 GreasyFork `namespace` 不再指向本仓库 → exit 1；`exit 2`（不可达）由 workflow 降级为 `::warning::` 不判失败
- [x] 新增 `cmpVersion`（只比 `x.y.z` 数字段、缺失段按 0、去 `v` 前缀、不可解析视为最小）与 `--self-test` 的 7 组不触网用例（含 `0.47.10 > 0.47.9`、`v` 前缀、空字符串）；`check.yml` 增一步 `check:channels -- --self-test`，本机实测输出「✓ cmpVersion 自检通过：7 组」
- [x] 文档：规范 §9 人工触发门禁段补 `--ci` / `--self-test` 语义并把 CI 顺序写进 §9 第 9 条与 §10.3，§10.4 增「真实比对固定在每日巡检」，升 V1.66；`docs/发布流程.md` §4.E 增「无人值守的三方巡检」、§5 说明本机 exit 2 时以 CI 结论为准；CHANGELOG `[Unreleased]` 记录
- [x] 范围：只动治理脚本、workflow 与文档，`src/`、词典、`dist/`、`site/` 均无变化，版本保持 0.47.2；`check` / `version:check` / `test:dom` / `check:landing` 全绿

## 阶段一百二十八：渠道巡检真跑通（不升版，T-171，2027-01-02）

- [x] 先证伪：把 `check:channels` 搬进 CI 后，Actions 访问 `greasyfork.org/scripts/610969.json` 返回 **HTTP 403**（Cloudflare 挡机房 IP，换浏览器 UA 也无效），门禁只会降级告警，等于仍未真正比对
- [x] 兜底通道：`scripts/channels-check.mjs` 新增 `getText` / `parseUserJs`，JSON 被拦时改拉 `update.greasyfork.org` 的脚本文本（脚本管理器真正下载的地址），从文件头解析 `@version` / `@namespace`；两条都失败才 exit 2，报错分别带「通道 + HTTP 状态码 / 超时码 / 非 JSON」
- [x] 真实结论：回退生效后首次比对只剩 1 处差异——`GreasyFork 产物字节 365886 ≠ 本地 365642`（+244 B），**GreasyFork 版本一直是同步的**，从来没有版本分叉；差异来自 GreasyFork 改写托管文件
- [x] 口径修正：更新地址路径不比字节（`size: null` + `observed`），表格标注「未比（更新地址，托管副本改写字节：N B）」；统计 JSON 可用时仍严格比字节
- [x] 可观测性：workflow 在 exit 1 时把差异逐条挂成 `::error::` 注解（无需登录即可在 API / PR 界面看到）；`--json` 增 `forkVia`；`--self-test` 增 `parseUserJs` 样例（CRLF→LF）
- [x] 文档：规范 §9 两处与头部升 V1.67；`发布流程.md` §4.E 清单与巡检段补「为什么有时只比版本」；CHANGELOG `[Unreleased]` 记录
- [x] 范围：只动治理脚本、workflow 与文档，版本保持 0.47.2；`check` / `version:check` / `test:dom` / `check:landing` / `--self-test` 全绿

## 阶段一百二十九：自定义词典限额口径与空译模板提示（v0.47.3，2027-01-02）

- [x] 缺陷 1（字节口径）：`src/core/user-dict.js` 的 512 KB 判断用 `String.length`（UTF-16 字符数），中文每字 3 字节 → 实际限额被放宽到约 1.5 MB，与「落盘 ≤ 512 KB」说明不符，也易撞 `localStorage` 配额。改用 `TextEncoder` 统计 UTF-8 字节（无该 API 退回字符数），三处判断（原文长度、导入文件、合并后序列化）同口径，并暴露 `userDict.byteLen()`
- [x] 缺陷 2（死胡同）：面板「待补」导出的模板译文为空串，用户在填空前导入只会看到「没有可用词条」。现明确报「译文还是空的：先填 zh-CN 或 zh-TW 再导入」，并保留 `skipped` 计数
- [x] 回归：`scripts/dom-test.mjs` 补 3 组断言（空模板提示不含笼统文案、汉字 `byteLen`=3、字节统计边界），汇总行标出「空模板提示 / UTF-8 字节限额」，`test:dom` 通过
- [x] 文档：README 限额说明补「按 UTF-8 字节计」；CHANGELOG 补 0.47.3；`docs/tasks.md` 记 T-172；规范自定义词典条款同步字节口径
- [x] 版本与门禁：`VERSION` 0.47.2 → 0.47.3，`version:sync` 派生 package.json / 锁文件，手工同步 README（当前版本 + 事实表）/ `docs/tasks.md` 当前版本 / `CITATION.cff` / `llms.txt` / `docs/index.html`（JSON-LD + 事实表），`build` + `build:site`；`check`（2429 / 78 / 0.47.3）、`version:check`、`test:dom`、`check:landing` 全绿

## 阶段一百三十：性能基线进 CI（不升版，T-173，2027-01-02）

- [x] 判据：词典已 2429 条 / 78 规则 / 47 子模块，但全仓没有任何手段回答「这一轮补词后翻译变慢了吗」——没有基线就没有回归
- [x] `scripts/perf.mjs`（`npm run perf`）：`vm` 沙箱加载核心模块（不挂 MutationObserver、不用 jsdom），1200 次查询工作集（抽样命中句 : 未命中长句 = 2:1），分别测索引构建 / 冷缓存 / 热缓存，`--json` 出机读结果
- [x] 实测：冷缓存 39.4 ms（0.033 ms/次，命中 800）、热缓存 30.0 ms（0.025 ms/次）、索引构建约 2 ms → 现有规模下纯翻译链路不是瓶颈，此前的「规则首字符索引」「缓存 LRU」优化已足够
- [x] 阈值刻意留两个数量级余量（冷 ≤ 6000 ms、热 ≤ 1500 ms）：只拦算法退化到 O(n²) 这类量级问题，不做毫秒级门禁，避免 CI 机器差异随机红
- [x] 接入：`check.yml` 在 `check:landing` 之后加 `npm run perf`；规范 §9 第 9 条与 §10.3 的 CI 顺序、README 开发命令同步；CHANGELOG `[Unreleased]` 记录
- [x] 范围：只动治理脚本、workflow 与文档，版本保持 0.47.3；`check` / `version:check` / `test:dom` / `check:landing` / `perf` 全绿

## 阶段一百三十一：渠道巡检的「镜像滞后」宽限（不升版，T-174，2027-01-02）

- [x] 首次真正吃到自建门禁的报警：`3abeff6`（T-173）后 `channels` 判 failure，注解只有一条实质结论 `✗ GreasyFork 版本号 0.47.2 ≠ 本地 0.47.3`——GitHub 已发 v0.47.3，GreasyFork 自动同步还没轮到
- [x] 定位：这不是缺陷而是镜像同步周期；但门禁把它当硬失败，会让 main 在每次发布后红 1 天，报警就失去信噪比
- [x] 改：`--ci` 增「镜像宽限」分支——GitHub 已与本地同版本、唯一差异是 GreasyFork 版本落后、且 release 发布不足 24 h（`FORK_GRACE_HOURS`）→ exit 0 + `⚠`；超 24 h → exit 1 并给出手动同步出口（GreasyFork「更新设置并立即同步」/ 上传产物）
- [x] `channels.yml` 把 exit 0 情形下的 `⚠` 也挂 `::warning::`，避免「绿了但没人看」；人工本机跑不带 `--ci` 仍严格比对
- [x] 文档：规范升 V1.69、`docs/发布流程.md` 新增 §5.3、CHANGELOG `[Unreleased]`；`node --check` 与 `--self-test`（7 组）通过，实际行为由下一次 `channels` 运行（当前正好处于宽限窗口内）验证

## 阶段一百三十二：双落地页去重（不升版，T-175，2027-01-02）

- [x] 问题：`site/`（Vercel，`https://vercel.appti.cn`）与 `docs/`（GitHub Pages，`https://sutchan.github.io/Vercel-CN/`）是同一份落地页的两个实现，两边的 canonical / og:url / JSON-LD `url` 各指自己 → 搜索引擎眼里是两份重复内容，权重对半
- [x] 定位：`SITE_URL` 早已单点在 `src/site/lib/site-constants.mjs`（T-168 回填正式域名时建立），Pages 侧是手写页，没接这个单点
- [x] 改：`docs/index.html` 的 canonical / og:url / JSON-LD `url` 全部改为 `https://vercel.appti.cn`；`docs/robots.txt` 的 Sitemap 与 `docs/sitemap.xml` 的 `loc` 一并改指主站（镜像保留 `Allow: /`，但不单独提交索引）
- [x] 加门禁：`check:landing` 新增两条断言——两页 canonical 与 og:url 必须都等于 `SITE_URL`；`docs/robots.txt`、`docs/sitemap.xml` 必须含 `SITE_URL` 且不得出现 `sutchan.github.io` 自指
- [x] 效果：双站并存但只有主站参与排名；Pages 仍可访问、可分享，只是明确声明为镜像
- [x] 校验：`check` / `version:check` / `check:landing`（v0.47.3 · 2429 / 78 / 47）全绿；规范升 V1.70

## 阶段一百三十三：集成市场页覆盖率回补第二轮（v0.47.4，T-176）

- [x] 判据：`npm run coverage` 巡检 13 页，`/integrations`（集成市场）专属待补 111 / 214，是当前缺口最大的一页；`npm run collect -- --url /integrations` 出 110 条候选
- [x] 筛选：110 条候选里 78 条是集成产品名（Clerk / Neon / Sentry / Supabase / Postgres…）、品牌缩写（CMS / NoSQL / AWS）与被内联元素拆碎的单词（`the` / `to` / `with` / `build,` / `starts.`），全部不收——收这些会把产品名翻成中文，反而降低可读性
- [x] 新增 `src/dict/coverage-integrations2.js`（20 条）：3 个 aria-label、8 个分类词（`Agents` / `Platforms` / `fullstack` / `marketing` / `transactional` / `secure` / `cold` / `zero`）、4 条整句卡片描述
- [x] 新增 `src/dict/patterns-card.js`：`^Open ([A-Z][\w .+-]{0,39})$` → `打开 $1` / `開啟 $1`。26 个 `Open <产品名>` 卡片 aria-label 一条规则覆盖；边界收紧为「首字母大写 + 无句末标点 + 长度受限」，`Open the dashboard to view logs.` 这类整句不命中
- [x] 回归：`scripts/samples-integrations2.mjs` 24 组用例接入聚合，覆盖三条 aria-label、分类词简繁、四条长句、`Open AWS` / `Open Prisma Postgres` / `Open Vercel Web Analytics` 命中，以及「整句不误译」「不与既有 `Open Source` 词条冲突」两条边界
- [x] 门禁：`check`（2445 / 79 / 49）、`version:check`、`test:dom`、`check:landing`（v0.47.4 · 2445 / 79 / 49）、`glossary`、`perf` 全绿；`dist/vercel-cn.user.js` 367995 B
- [x] 顺手修：`docs/tasks.md` 里 T-172 行的版本列被批量替换误改成 0.47.4（已知坑，规范 §15），已改回 0.47.3；README / `llms.txt` / `CITATION.cff` / `docs/seo-geo.md` / `docs/tasks.md` 的事实数字同步到 2445 / 79 / 49

## 阶段一百三十四：文档首页覆盖率回补（v0.47.5，T-177）

- [x] 判据：`/docs` 待补 64 / 265，且这些标签在 `/docs` 全部子页复用（`/docs/analytics/limits-and-pricing` 的待补清单与首页高度重合），单位收益高于单页专属文案
- [x] 新增 `src/dict/coverage-docs2.js`（15 条，第 50 个词典子模块）：6 条导航与无障碍标签、5 条 AI 分组卡片描述、4 条基础设施分组卡片描述
- [x] 不收：SDK / 产品名 13 个（Workflow SDK、Flags SDK、Vercel Blob、Vercel MCP、Delivery Network、Token Pass、Drives…）、框架名 6 个（Nuxt、SvelteKit、Nitro、FastAPI…）、社媒名 3 个、5 条日期（由 translator 日期本地化处理）、5 条更新日志标题
- [x] 回归：`scripts/samples-docs2.mjs` 27 组用例接入聚合，含简繁术语（建置 / 智慧代理 / 串流 / 快取 / 身分驗證 / 伺服器 / 合規）
- [x] 效果：`npm run coverage -- --url /docs` 待补 64 → 44，剩余全部是产品名与更新日志标题（按设计不译）
- [x] 门禁：`check`（2460 / 79 / 50）、`version:check`、`test:dom`、`check:landing`（v0.47.5）、`glossary`、`perf`（冷 132.8 ms / 热 11.3 ms）全绿；产物 370883 B
- [x] 踩坑记录：升版时 `CITATION.cff` 的槽位写作 `version: "0.47.4"`（带引号）、README 事实表的版本行是 `| 版本 | 0.47.4（见 VERSION） |`，两处按裸 `0.47.4` 替换会漏；`version:check` 正是靠这两条拦下来的

## 阶段一百三十五：安全页覆盖率回补与认证徽标规则（v0.47.6，T-178）

- [x] 判据：`/security` 待补 73 / 242；`High` / `Critical` 是安全评审表格成列出现的界面文案，`X certification` 徽标 alt 有 6 个，都是「补一次管一片」
- [x] 新增 `src/dict/coverage-security2.js`（14 条）：风险等级与状态 4 条、区块入口 3 条、FAQ 问句 1 条、FAQ 答句 7 条（`<a>` 内联导致抓取被切两段，逐段独立成立才收）
- [x] 新增 `src/dict/patterns-cert.js`：`^([A-Z0-9][A-Z0-9 ]{0,24}?) certification$` → `$1 认证` / `$1 認證`，覆盖 SOC 2 / ISO 27001 / ISO 42001 / PCI DSS / HIPAA / GDPR / DPF
- [x] **抽样用例抓出一条真缺陷**：首版规则允许任意英文单词开头，`We finished the certification` 被译成「We finished the 认证」。收紧为「全大写字母与数字」后该用例回到不译；这条坑写进 CHANGELOG 与本文，避免下次再放宽
- [x] 不收：10 个认证与合规名、7 个厂商名、SDK / 框架名、示例域名与文件名
- [x] 门禁：`check`（2477 / 80 / 52）、`version:check`、`test:dom`、`check:landing`（v0.47.6）、`glossary`、`perf` 全绿；产物 374851 B
- [x] 升版踩坑：`build` 只重建 `dist/`，`site/index.html` 的 eyebrow 与 `#stat-version` 要跑 `build:site` 才跟上，`version:check` 会先红——已在 `docs/发布流程.md` §3 的槽位清单里体现

## 阶段一百三十六：定价页覆盖率回补第三轮（v0.47.7，T-179）

- [x] 判据：`/pricing` 84 条候选仍是最大缺口；`Up to N` 与 `Starting at $X per 1K/1M` 成列出现、价格随时变，属规则而非词条
- [x] 新增 `src/dict/coverage-pricing-3.js`（21 条）：额度说明 6 条、内联拆片段 9 条、长句 6 条
- [x] 新增 `src/dict/patterns-quota.js`：`^Up to ([\d,]+)$` → `最多 $1`；`^Starting at \$([\d.]+) per (1[KMB])$` → `每 $2 起价 $X`
- [x] **抽样用例抓出模板转义缺陷**：译文写成 `$$1`，`String.replace` 解析为「字面 `$` + 字符 `1`」，金额退化成 `$1`；正确写法 `$$$1`。两条用例（1K / 1M）同时红才暴露，已写进 `dict/patterns-quota.js` 文件头，避免后续规则重复踩
- [x] 不收：4 类模型名、SDK / 产品名、6 个认证名、文档锚点与纯价格碎片
- [x] 门禁：`check`（2498 / 82 / 54）、`version:check`、`test:dom`、`check:landing`（v0.47.7）、`glossary` 全绿；产物 378902 B

## 阶段一百三十七：企业方案页与模板库覆盖率回补（v0.47.8，T-180）

- [x] 两页合并一轮发布，避免为 10 来条词条各发一次版：`/enterprise` 58 条候选、`/templates` 48 条候选
- [x] 新增 `src/dict/coverage-enterprise2.js`（11 条）：企业能力分组 4 条、SLA 1 条、描述片段 4 条、场景句 2 条；客户名 / 产品名 / SQL 关键字 / 示例域名 / 人名全部不收
- [x] 新增 `src/dict/coverage-templates.js`（4 条整句）与 `src/dict/patterns-thumb.js`（缩略图 alt 规则）
- [x] **规则边界两次被抽样用例推着改**：① 首版要求首字母大写 → `eve Web Chat thumbnail` 漏掉；② 放开后 `open the thumbnail` 会译成「open the 缩略图」。最终口径「前缀不含 the/a/an/of/to/in/on/at/for/and/with」，两条边界用例（小写名字命中、整句不命中）同时守住
- [x] 门禁：`check`（2513 / 83 / 57）、`version:check`、`test:dom`、`check:landing`（v0.47.8）、`glossary` 全绿；产物 382007 B

## 阶段一百三十八：登录 / 注册 / 新建项目 / 联系页回补（v0.47.9，T-181）

- [x] 三个流程页候选合计 28 条，`/login` + `/signup` + `/new` 合并一轮发布：`dict/coverage-auth.js` 11 条
- [x] `/contact` 23 条候选里 21 条是产品名 / 社媒品牌名（不收），新增 `dict/coverage-contact.js` 3 条（`More ways to connect` + 两条状态条整串）
- [x] **状态前缀规则方案作废**：`^Vercel Status: (.+)$` → `Vercel 状态：$1` 的分组不递归翻译，`$1` 仍是英文；改为两条整串词条，删除 `patterns-status.js`
- [x] `check` 的跨模块重复检测拦下 8 条已存在词条（联系页渠道简介 4 条、新建项目页说明 3 条、`Don't have an account?` 1 条），已剔除
- [x] 术语门禁纠正一处：`with Passkey` 繁中「通行密鑰」→「通行金鑰」
- [x] 门禁：`check`（2526 / 83 / 59）、`glossary`、`version:check`、`test:dom`、`check:landing`（v0.47.9）全绿；产物 383637 B

## 阶段一百三十九：更新日志页 AI Gateway 句式规则化（v0.47.10，T-182）

- [x] `/changelog` 41 条候选：34 条为产品名 / 人名 / 采集噪声（不收），7 条是同一句式 → 优先规则化而非逐条补词条
- [x] 新增 `dict/patterns-gateway.js`（3 条规则：`on AI Gateway` / `on Y in AI Gateway` / `in public beta on AI Gateway.`），从具体到宽泛排序，`(?: (?:is|are))?` 吃掉系动词
- [x] 新增 `dict/coverage-changelog.js`（6 条：两条单发标题、两个职位、搜索空态、主题 `system` 选项）
- [x] 边界用例：无主语句 `Now available on AI Gateway`、缺句号的 public beta 句均不命中（后者 ` now available` 只出现一次，落不到规则，宁可不译）
- [x] 门禁：`check`（2532 / 86 / 61）、`glossary`、`version:check`、`test:dom`、`check:landing`（v0.47.10）全绿；产物 385161 B

## 阶段一百四十：首页营销文案回补（v0.47.11，T-183）

- [x] 首页 27 条候选：新增 `dict/coverage-home2.js` 10 条（首屏标语 5、智能体专区 3、客户数片段 1、演示台词 1）
- [x] 明确不收跨段拼接片段：`Mintlify powers documentation for over 20,000`、`Notion powers millions`、`Zapier serves over 100 million`（数字被 `<span>` 切开，硬译会断句）
- [x] 术语门禁拦下 4 条 zh-TW「智能體」→「智慧代理」，统一后过检
- [x] 门禁：`check`（2542 / 86 / 62）、`glossary`、`version:check`、`test:dom`、`check:landing`（v0.47.11）全绿；产物 387377 B

## 阶段一百四十一：采集报告分层 + 全称月份日期（v0.47.12，T-184）

- [x] 新增 `scripts/no-translate.mjs`：品牌 / SQL / 字段名 / 域名 / 作者行 / 句中片段 / 规则已覆盖 七类判定，只影响采集报告，不参与运行时翻译
- [x] `scripts/collect.mjs` 输出拆「待补候选」与「已知不译（附归类）」两段，摘要与 CLI 同步显示
- [x] 收敛实测：`/enterprise` 46→0、`/docs` 47→0、`/new` 1→0、`/changelog` 17→3、`/` 27→5、`/signup` 13→4；剩 `/pricing` 34、`/security` 29、`/templates` 23 待下轮分类
- [x] 新增 `dict/patterns-date-full.js`（12 条：全称月份 + 日 + 年），补上内置日期本地化只认三字母缩写的缺口；缩写仍归引擎，规则只写全称
- [x] 补词条 3 条：`Continue with Claude`、`By`、`Features`
- [x] 门禁：`check`（2545 / 98 / 63）、`glossary`、`version:check`、`test:dom`、`check:landing`（v0.47.12）全绿；产物 388883 B

## 阶段一百四十二：采集待补全站归零（v0.47.13，T-185）

- [x] `/pricing` 34 → 0：把 `Up to N` / `Starting at $X per 1K|1M` 与新增的 `$X/mo` 规则同时写进引擎与采集判定
- [x] `/security` 29 → 0：`<认证名> certification` 徽标归规则；logo alt 与合规缩写归 brand；补 1 条真实整句（Snowflake 流失分析）
- [x] `/templates` 23 → 0：`patterns-thumb` 放开介词 `on`——`Express on Bun thumbnail` 是真实模板名，`open the thumbnail` 仍由 `the` 挡住；补 2 条用例
- [x] 修 `BARE_DOMAIN` 回溯缺陷（`dataprivacyframework.gov` 判不出）并新增 URL 路径判定
- [x] `/signup` `/changelog` `/` 剩余 12 条逐条归类（logo alt → brand、采集噪声与跨段拼接 → fragment）
- [x] 结果：13 页采集待补全部为 0，报告只剩「已知不译」清单
- [x] 门禁：`check`（2547 / 99 / 63）、`glossary`、`version:check`、`test:dom`、`check:landing`（v0.47.13）全绿；产物 389515 B

## 阶段一百四十三：覆盖率口径修正（v0.47.14，T-186）

- [x] 新增 `scripts/text-key.mjs` 统一归一（小写 + 折叠空白 + 去尾标点），`coverage` 与 `dict-store` 共用；修掉「词典键带句号、页面串被归一」导致的已收录误报
- [x] `coverage` 接入 `no-translate` 分类，分母剔除品牌 / SQL / 字段名 / 域名 / 句中片段 / 规则已覆盖
- [x] 输出逐页与整体「覆盖率」列，`docs/覆盖率巡检.md` 用新口径重生成
- [x] 修正后真实数字：13 页、待补 114、可译串覆盖率 1855/1969 = 94.2%（剔除不译 398）
- [x] 归零页面：`/` `/pricing` `/enterprise` `/security` `/login` `/contact` `/new`；剩余集中在 `/integrations`（76/214，产品名待分类）与 `/docs/analytics/limits-and-pricing`（38/326）

## 阶段一百四十四：覆盖率口径二次修正与全站归零（v0.47.15，T-187 / T-188）

- [x] `scripts/extract.mjs` 比对键改用 `toKey()`，与 `dict-store` / `coverage` 同口径；`/integrations` 待补 99 → 1（98 条为已收录整句被误判的假缺口）
- [x] `scripts/no-translate.mjs`：集成目录 40 余个产品名入 brand；`Open <产品名>`、`$X trial credit` 计为规则已覆盖；新增半句启发（全小写碎片 / 悬空虚词收尾 / 小写起始多词串 / 品牌名收尾）
- [x] 判定顺序改为「专用类别先行」，`GROUP BY` 归 sql、`<模板名> thumbnail` 归 rule，不再被通用碎片启发抢走归类
- [x] `src/dict/patterns-card.js` 增加小写起始规则：`Open fal` → 「打开 fal」，负向断言挡住整句与 `Open menu`；新增 `scripts/samples-integrations3.mjs` 并接入聚合
- [x] `src/dict/patterns-quota.js` 增加 `$X trial credit` → 「$X 试用额度」；新增 `src/dict/coverage-docs3.js` 回补 4 条
- [x] 结果：13 页待补 0，可译串覆盖率 1856/1856 = 100%（剔除不译 508 条）
- [x] 规模 2551 / 101 / 64，产物 390472 B；门禁 check / version:check / test:dom / check:landing / perf / glossary 全绿

## 阶段一百四十五：公开页扩容与营销页补词（v0.47.16，T-189）

- [x] `scripts/urls.mjs` 新增 12 个实测 200 的公开页，巡检面从 13 页扩到 25 页
- [x] 新增 `dict/coverage-ai.js`（53 条）、`dict/coverage-agent2.js`（73 条）、`dict/coverage-agent3.js`（弯引号变体），均登记 `scripts/modules.mjs`
- [x] `scripts/no-translate.mjs` 新增演示噪声判定（时间戳 / commit 哈希 / 频道名 / 状态码 / 文件名 / 目录）与客户 logo 品牌
- [x] `/ai`、`/agent` 两页待补归零；新增 `scripts/samples-ai.mjs` 并接入聚合，覆盖营销页文案与小写 `Open <产品名>` 规则
- [x] 规模 2685 / 101 / 67（58 业务域 + 9 动态规则），产物 414203 B
- [x] 门禁 check / version:check / test:dom / check:landing / perf / glossary 全绿

## 阶段一百四十六：客户案例页补词（v0.47.17，T-190）

- [x] 新增 `src/dict/patterns-story.js`：`Read <客户名> story` → 「阅读 <客户名> 案例」，负向断言挡住非品牌主语
- [x] `scripts/no-translate.mjs` 新增 `LOGO_ALT`（无空格驼峰 alt）判定与 44 个客户品牌，client logo 不再计入缺口
- [x] 新增 `src/dict/coverage-customers.js`：页面文案 6 条、行业分类 6 条、故事标题 8 条、证言 3 条（直引号 + 弯引号双写）
- [x] `/customers` 待补 93 → 1~2（证言随机轮换，无法静态收敛，报告中如实保留）
- [x] 新增 `scripts/samples-customers.mjs` 并接入聚合，覆盖故事标题规则与边界
- [x] 规模 2710 / 102 / 69，产物 419135 B；门禁 check / version:check / test:dom / check:landing / perf / glossary 全绿
