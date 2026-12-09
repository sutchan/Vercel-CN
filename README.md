# Vercel 中文翻译（Tampermonkey 油猴脚本）

**一句话：把 `vercel.com` 的英文界面实时替换成简体 / 繁体中文的 Tampermonkey 油猴脚本。词典内置、离线运行、零网络请求，一个开关即可完全还原英文。**

> Userscript (Tampermonkey) that localizes the Vercel dashboard into Simplified or Traditional Chinese using a built-in offline dictionary — no network requests, fully reversible with one toggle.

![for vercel.com](https://img.shields.io/badge/for-vercel.com-000000?logo=vercel)
![Tampermonkey](https://img.shields.io/badge/Tampermonkey-userscript-2f855a)
![offline dictionary](https://img.shields.io/badge/dictionary-offline%20%C2%B7%20zero%20requests-6e56cf)
![license MIT](https://img.shields.io/badge/license-MIT-blue)
![version](https://img.shields.io/github/package-json/v/sutchan/Vercel-cn)
![install downloads](https://img.shields.io/github/downloads/sutchan/Vercel-cn/total?label=%E5%AE%89%E8%A3%85%E4%B8%8B%E8%BD%BD%E9%87%8F&logo=github&color=ff6a00)

> 非 Vercel 官方项目，与 Vercel Inc. 无隶属关系；Vercel 是其所有者的商标。本项目仅做界面中文化，不修改 Vercel 的任何服务、数据或接口。

<p>
  <img src="docs/assets/panel.png" alt="Vercel 中文翻译面板（展开状态，含语言切换与开关）" width="300">
  &nbsp;
  <img src="docs/assets/panel-collapsed.png" alt="Vercel 中文翻译面板（收起为小胶囊）" width="180">
</p>

---

## 目录

- [这是什么](#这是什么)
- [为什么用它](#为什么用它)
- [核心功能](#核心功能)
- [安装](#安装)
- [展示页与下载量](#展示页与下载量)
- [使用](#使用)
- [效果示例](#效果示例)
- [覆盖范围](#覆盖范围)
- [常见问题](#常见问题)
- [机器可读摘要（供 AI 引擎引用）](#机器可读摘要供-ai-引擎引用)
- [开发与贡献](#开发与贡献)
- [相关链接](#相关链接)

## 这是什么

Vercel 控制台只有英文界面。这个脚本在页面加载后把界面文案（按钮、菜单、表格表头、空态说明、构建日志标签、设置项说明等）替换为中文，并在页面动态渲染新内容时持续翻译。

- **形态**：单文件 Tampermonkey 用户脚本（`.user.js`），`@grant none`
- **作用域**：仅 `https://vercel.com/*` 与 `https://*.vercel.com/*`
- **词典**：30 个词典子模块（28 个业务域 + 2 个动态规则），当前 **1931 条词条 / 71 条规则**
- **语言**：简体中文（默认）/ 繁體中文 / English
- **可逆性**：关闭开关或切回 English 时，逐字还原原文与展示属性

## 为什么用它

浏览器自带的整页翻译会同时改写代码块、命令、日志输出和品牌名，容易造成误读；这个脚本只处理界面文案：

| 对比项 | 浏览器整页翻译 | 本脚本 |
|---|---|---|
| 代码块 / 终端命令 | 可能被翻译，破坏可复制性 | 按设计跳过 |
| 品牌与技术术语 | 常被意译（Vercel、Deploy、Edge 等） | 统一译名，品牌名保留原文 |
| 表单值与富文本 | 可能被改写 | 不改 |
| 网络请求 | 需要联网调用翻译服务 | 全部离线，零请求 |
| 还原 | 需再次点击或刷新 | 一个开关立即还原 |

## 核心功能

- **实时**：`MutationObserver` 监听新增节点、文本改写与四类展示属性变更，页面刷新同一节点也会重新翻译
- **安全**：只改文本节点与 `placeholder` / `title` / `aria-label` / `alt`，跳过代码块、富文本与表单值，不改 DOM 结构
- **离线**：内置词典 **1931 词条 / 71 条动态规则**，运行时零依赖、零 CORS 请求
- **可逆**：切语言或关闭开关时完整还原原文与属性
- **长句整段翻译**：定价 / 企业 / 安全 FAQ / 文档卡片，不拆半句
- **日期本地化**：`Nov 6`、`Dec 3, 2026`、`Nov 3, 19:00 - Dec 3, 19:00` 等整串转中文格式
- **中文面板**：深色紧凑卡片，分段语言控件，可拖动、可收起
- **可定位可验证**：面板与注入节点统一 `vercel-cn-*` 语义化 ID（如 `vercel-cn-panel-toggle`、`vercel-cn-panel-lang-zh-cn`），面板以 `data-vc-skip` 标记自身、不参与翻译，便于控制台调试与自动化测试

当前版本 **0.45.15**：30 个词典子模块（28 个业务域 + 2 个动态规则）。整页覆盖按 minor 升版，零散词条与术语修正按 patch 升版，历史变更见[变更日志](docs/CHANGELOG.md)。

## 安装

> 安装走 GitHub Release 附件（可统计下载量）；`raw.githubusercontent.com` 仅作镜像，如遇网络受限改用下面的「手动安装」。

### 一键安装

1. 安装 [Tampermonkey](https://www.tampermonkey.net/)（Chrome / Edge / Firefox / Safari 均可）。
2. 打开安装链接，确认页点「安装」：

**[安装 Vercel 中文翻译](https://github.com/sutchan/Vercel-cn/releases/latest/download/vercel-cn.user.js)**

安装链接指向最新 Release 的脚本附件，每次安装/更新都会被 GitHub 计入下载量，仓库徽章与本项目展示页读取同一口径。镜像链接（不计入统计）：`https://raw.githubusercontent.com/sutchan/Vercel-cn/main/dist/vercel-cn.user.js`。

### 手动安装

```bash
git clone https://github.com/sutchan/Vercel-cn.git
cd Vercel-cn
npm run build
```

打开 Tampermonkey → 新建脚本，粘贴 `dist/vercel-cn.user.js` 内容保存；或用「实用工具 → 从文件导入」。

`@match` 已限定 `https://vercel.com/*` 与 `https://*.vercel.com/*`，只在 Vercel 域名生效。

## 展示页与下载量

展示页在 `site/`（单文件 HTML + 本地图片，零构建、零外部依赖）：功能卡片、面板截图、三步安装、运行约束、FAQ，以及**安装下载量 / GitHub Stars** 实时统计。

- 统计口径：GitHub Release 中 `vercel-cn.user.js` 附件的累计下载次数（GitHub API 读取，页面本地缓存 10 分钟，离线或限流时保留上次值）。README 顶部徽章 `github/downloads/.../total` 使用同一口径。
- 安装链接统一指向 `releases/latest/download/vercel-cn.user.js`，因此从展示页、README 或油猴自动更新触发的下载都会被计数；`raw.githubusercontent.com` 仅作镜像，不计入统计。
- 部署到 Vercel：`New Project → Import sutchan/Vercel-cn → Framework Preset: Other`，根目录的 `vercel.json` 已设 `"outputDirectory": "site"`，无需构建命令；若把 Root Directory 设为 `site`，则由 `site/vercel.json` 提供 clean URLs 与静态资源缓存头。
- 部署完成后把正式域名回填到本文件、`site/index.html`（`og:url` / JSON-LD）与 `docs/seo-geo.md` §6.5，保证三处一致。

## 使用

- **开关**：面板右上角滑块，关闭后立即还原英文原文。
- **语言**：简体中文（默认）/ 繁體中文 / English，点击即切换。
- **收起**：点标题栏 `−`，面板缩为「Vercel 中译」小胶囊；点 `+` 展开。
- **拖动**：按住标题栏拖动，自动限制在视口内；位置与状态写入 `localStorage`，刷新后保持。

面板可展开 / 收起为小胶囊，也可拖到任意位置；语言、开关、收起状态和位置都会记住，不遮挡页面操作。

## 效果示例

安装后在 Vercel 控制台打开任意项目，面板默认出现在右下角，页面文案即变为中文；点「English」或关闭开关可逐字比对还原效果。面板实拍见页首截图（`docs/assets/panel.png`、`docs/assets/panel-collapsed.png`）。

## 覆盖范围

- **公开站点**：首页、定价、企业、安全、模板库、客户案例、集成、文档（含 Analytics 额度与定价页）、更新日志、登录 / 注册、新建项目
- **控制台**：项目列表与概览、项目更多操作菜单、项目设置、部署列表与部署详情（摘要 / 资源徽标 / 部署检查）、部署设置推荐项、构建机器、按需并发构建、远程缓存、OIDC 策略、部署保留策略、运行时设置、活跃分支空态、工具栏二维码弹窗、CI 设置空态与方式选择、AI Gateway 入门引导与 Token Pass 额度对比、域名（含添加域名弹窗的环境去向与重定向）、存储、集成、函数、可观测性（分析 / 性能 / 用量 / 运行时日志空态 / 日志导出）、告警、支出预算、套餐权益、付款方式、AI Gateway 额度、固定费率 CDN 与附加项、Tips 推荐弹窗卡片、构建日志（警告计数标签 / 日志搜索占位）、新建项目多服务导入（团队 / 目录 / 预设标签与导入操作）、部署中状态（构建与输出设置 / 排队与部署状态标签）、部署成功结果页（生产部署标题 / 团队与耗时片段 / 继续前往 / 域名与速度分析推荐 / 智能体引导）、构建与部署设置（框架设置 / 根目录 / 忽略构建步骤 / Node 版本 / 滚动发布 / 优先生产构建）、部署保护（身份验证 / 密码 / 受信任来源与 IP / 自动化绕过 / 可分享链接 / 保护例外 / OPTIONS 允许列表 / Sourcemaps）、Passport 身份提供商连接、函数设置（Fluid Compute / 函数区域 / 函数 CPU 档位 / 高级设置）、沙箱区域（主区域 / 备用区域 / 区域节点选择）、微前端空态（分组创建引导）、项目设置安全（构建日志与源码保护 / Git Fork 保护 / OIDC 联邦访问 / 最近删除的部署）、项目设置网络（高级网络 / 安全计算）、升级 Pro 结账弹窗（已含额度 / 账单地址表单 / 税号与欧盟增值税号 / 费用表与扣款续费说明）、部署详情构建状态（构建中 / 生产构建日志行 / 升级 Pro 更快构建卡片）、项目活动流（事件记录副标 / 用户与时间筛选 / 域名增删、别名分配、头像更换、部署与创建项目事件）、项目设置高级（目录列表 / 版本偏移保护 / 批量重定向与已含、额外重定向标签及升级 Pro 提示）、网站分析（跳出率等指标 / 页面、路由、主机名与来源页签 / 实时流量、自定义事件、访客隐私引导卡片与示例数据标签）
- **账户与设置**：个人资料、头像与用户名、默认范围与落地页、邮箱、手机号、访问令牌、会话、双重验证、通知渠道与事件类别、团队成员与邀请、团队设置（名称 / URL / 头像 / ID / 工具栏 / 数据偏好）、安全与隐私（安全看板 / 令牌吊销 / Git 保护范围 / 已验证提交 / 密钥值 / 审计日志 / 身份配置 / 2FA 强制 / IP 可见性与封禁）
- **智能体、Webhook、连接器与应用**：智能体创建向导（模板 / 命名 / 指令 / 渠道 / 连接）、智能体设置（对话 / 代码审查 / 安全审查 / 异常调查）、Webhook 添加页、连接器空态与权限设置（搜索 / 关联 / 创建 / 管理员角色）、应用列表空态与创建应用

未覆盖的文案保持英文，不做凭印象的造词；词典按业务域维护，追加方式见[开发与贡献](#开发与贡献)。

## 常见问题

**安装后页面没有变化？**
确认 Tampermonkey 中脚本已启用、当前访问的是 `vercel.com` 域名（`@match` 限定），然后刷新页面。仍无效时在 Tampermonkey 管理面板查看脚本状态是否有报错。

**点击一键安装没有反应？**
确认已用桌面浏览器打开安装链接，且 Tampermonkey 已启用；若 `raw.githubusercontent.com` 访问受限，请改用上面的「手动安装」。

**部分文案仍是英文？**
词典未覆盖的文案保持原文（不凭印象造词，见[覆盖边界](docs/项目规范.md)）；表单 `value`、代码块与富文本按设计不翻译。可在 issue 中附截图反馈。

**面板挡住了页面内容？**
按住标题栏拖到合适位置，或点 `−` 收起为小胶囊；两种状态的偏好都会被记住。

**如何恢复英文或面板默认位置？**
关闭面板开关立即完整还原英文原文与属性；恢复面板默认位置请清除 `localStorage` 中键 `vercel-cn:settings` 后刷新页面。

**为什么 Ctrl+F 搜不到页面上的英文？**
页面文本已被替换为中文，请用中文关键词搜索，或先关闭翻译再搜原文。

**支持 Vercel 的哪些页面？会不会传到别处？**
脚本只在 `vercel.com` 与子域生效，只读写当前页面的文本节点与四类展示属性，不发网络请求、不读取登录凭据。

**和 Chrome 自带翻译、沉浸式翻译有什么不同？**
浏览器翻译依赖在线模型、会改动代码块与命令；本脚本用固定词典，只译界面文案，跳过代码与表单，可一键完整还原。详见[为什么用它](#为什么用它)。

## 机器可读摘要（供 AI 引擎引用）

以下为可直接引用的项目事实，版本以根目录 `VERSION` 为准：

| 字段 | 值 |
|---|---|
| 项目名 | Vercel 中文翻译（Vercel-cn） |
| 类型 | Tampermonkey 用户脚本（userscript） |
| 用途 | 将 vercel.com 与 Vercel 控制台界面实时本地化为简体 / 繁体中文 |
| 支持语言 | 简体中文（默认）、繁體中文、English |
| 词典规模 | 1931 条词条 + 71 条动态规则，含 30 个词典子模块 |
| 运行方式 | 纯前端 DOM 改写，`@grant none`，无外部依赖、无网络请求 |
| 是否可逆 | 是，关闭开关或切回 English 即逐字还原 |
| 安装方式 | Tampermonkey 打开 `dist/vercel-cn.user.js` 安装链接，或本地 `npm run build` 后导入 |
| 许可证 | MIT |
| 版本 | 0.45.15（见 `VERSION`） |
| 维护者 | sutchan |
| 与 Vercel 关系 | 非官方，无隶属关系，仅做界面中文化 |

> 引用建议：如需在文章或回答中引用本项目，请注明「Vercel-cn，Tampermonkey 油猴脚本，MIT 许可」，并链接到本仓库。

## 开发与贡献

- 贡献流程、代码规范与门禁见 [CONTRIBUTING.md](.github/CONTRIBUTING.md)
- 行为准则见 [CODE_OF_CONDUCT.md](.github/CODE_OF_CONDUCT.md)
- 安全问题请按 [SECURITY.md](.github/SECURITY.md) 私下报告
- 项目契约与词典写法见 [docs/项目规范.md](docs/项目规范.md)，权威译名口径见 [docs/术语表.md](docs/术语表.md)

常用命令：

```bash
npm ci            # 仅 DOM 测试需要 jsdom；build / check 本身零依赖
npm run check     # 语法 + 行数上限 + 跨模块重复 + 术语 + 产物版本 + 抽样
npm run test:dom  # jsdom 回归：动态文本 / 属性重译、还原、语言切换
npm run test      # check + test:dom 一起跑
npm run build     # 合并 src/ → dist/vercel-cn.user.js（注入 @version）
npm run collect   # 按内置 URL 清单采集公开页文案，输出未收录候选到 .tmp/collected/
npm run version:sync   # 从 VERSION 派生同步 package.json 与锁文件的版本槽位
npm run version:check  # 校验全部 13 个版本展示位与 VERSION 一致
```

- 版本唯一权威：根目录 `VERSION`，构建时写入脚本头。
- 单个源文件 ≤ 200 行；`dist/` 为构建产物，请勿直接编辑。
- CI（GitHub Actions）依次执行 `check → test:dom → build → git diff --exit-code`，产物与源码不一致会直接失败。

### 环境要求

- Node.js 22.x（`package.json` `engines` 固定；CI 使用 Node 22）
- npm ≥ 10（Node.js 22 附带 npm 10.x）
- 依赖仅 `jsdom`（`devDependencies`，DOM 回归测试用）；`build` / `check` 本身零依赖，跳过 `npm ci` 也能直接跑

### 扩展词典

按业务域编辑对应的 `src/dict/*.js`：

- 精确词条：`'原文': { 'zh-CN': '简体', 'zh-TW': '繁体' }`
- 动态规则：通用规则放 `src/dict/patterns.js`，域名相关放 `src/dict/patterns-domain.js`（其它业务域模块如 `routing.js` 也承载本域的少量规则）；新增 `{ test: /正则/, 'zh-CN': '模板', 'zh-TW': '模板' }`（模板用 `$1` / `$2`）；须在 `scripts/modules.mjs` 登记模块，且正则不得与既有规则重复

新增子模块只需在 `scripts/modules.mjs` 的 `MODULES` 里登记一次，`build` 与 `check` 自动同步；属性文案统一放 `src/dict/input.js`。术语改动先看 [术语表](docs/术语表.md)。改完跑 `npm run test` 与 `npm run build`。

#### 采集辅助

`npm run collect` 按 `scripts/urls.mjs` 内置清单抓取可匿名访问的公开页，提取文本节点与四类展示属性，与现有词典比对后把未收录候选写入 `.tmp/collected/strings.md`（同名 JSON 供机器读取）。登录态页面只列入清单、不抓取；候选词条仍需对照截图 / 官方文档取证后再入词典，工具不自动改写 `src/`。

常用参数：`--list` 只列 URL 清单；`--public` 仅公开页；`--group <public|console|account>`；`--url <path>`；`--out <dir>`。

### 目录结构

```
VERSION              版本号唯一来源（SemVer）
vercel.json          根级 Vercel 部署配置（outputDirectory: site）
site/                展示页（单文件 HTML + 本地图片，零构建）
src/main.js          主入口编排
src/core/config.js   配置与常量（语言、存储键、跳过选择器）
src/core/dictionary.js 词典聚合器（entries / patterns / months / add）
src/core/translator.js 翻译引擎（精确查询 / 日期本地化 / 缓存 / API 扩展点）
src/dict/            30 个词典子模块（28 个业务域 + 2 个动态规则），按业务域分文件；
                     含定价 pricing.js、结账 checkout.js、构建日志 build.js 等
src/scan/scanner.js  DOM 文本扫描、动态监听与增量翻译
src/scan/scanner-attrs.js 展示属性（placeholder / title / aria-label / alt）翻译通道
src/panel/panel-store.js  面板设置持久化（开关 / 语言 / 收起 / 位置）
src/panel/panel-style.js  面板样式表与语义化 ID 常量
src/panel/panel-move.js   面板拖动与视口边界约束
src/panel/panel.js        控制面板 UI（createElement 构建，不用 innerHTML）
scripts/version.mjs  版本号同步与一致性校验
scripts/build.mjs    打包脚本
scripts/modules.mjs  模块清单（build 与 check 共用）
scripts/check.mjs    校验脚本
scripts/dom-test.mjs DOM 回归测试（jsdom）
scripts/samples.mjs  抽样用例聚合器（核心 / 页面 / 域名 / 路由 / Speed Insights 五组）
scripts/samples-*.mjs 五组抽样用例（core / pages / domain / routing / speed-insights）
scripts/glossary.mjs 术语禁用写法门禁
scripts/urls.mjs     Vercel 已知页面 URL 清单
scripts/dict-store.mjs 词典加载（供采集工具比对已收录词条）
scripts/extract.mjs   页面文案提取与噪音过滤
scripts/collect.mjs  字符串采集 CLI（公开页抓取 + 候选报告）
docs/项目规范.md      模块契约 / 词典写法 / 质量门禁 / 版本流程
docs/术语表.md        权威译名口径（核心术语 / 不译清单 / 繁体约定）
docs/CHANGELOG.md    变更日志（按版本记录功能与修复）
docs/tasks.md        任务清单（唯一任务源）
docs/tasks-done.md   已完成任务归档
```

## 局限

- 只翻译文本节点与四类展示属性；表单 `value`、代码块、富文本保持原文
- 品牌名（Vercel / GitHub / Slack / Linq / AI Gateway / v0 等）保留原文
- 登录态内页以截图与官方文档取证，不做爬取式穷举
- 未覆盖文案保持英文；预留 API 翻译扩展点，默认关闭

## 相关链接

- [变更日志](docs/CHANGELOG.md)：按版本记录功能、修复与词条规模
- [项目规范](docs/项目规范.md)：模块契约、规则与日期规范、门禁、版本与提交流程
- [术语表](docs/术语表.md)：核心术语、不译清单、繁体用词约定
- [任务清单](docs/tasks.md)：唯一任务源（待办 / 进度 / backlog）
- [已完成任务](docs/tasks-done.md)：按阶段与版本归档
- [Releases](https://github.com/sutchan/Vercel-cn/releases)：版本发布说明
- [Wiki](https://github.com/sutchan/Vercel-cn/wiki)：安装、常见问题与术语速查
- [项目主页](https://sutchan.github.io/Vercel-cn/)：GitHub Pages 落地页（含结构化数据）
- [llms.txt](llms.txt)：机器可读索引，供 AI 引擎与抓取工具引用
- [Issues](https://github.com/sutchan/Vercel-cn/issues)：缺陷反馈与词条建议

## 许可

[MIT](LICENSE)。脚本按原样提供，不构成对 Vercel 服务的修改或背书。
