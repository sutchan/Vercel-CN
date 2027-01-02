<div align="center">
  <img src="docs/assets/banner.svg" alt="Vercel 汉化脚本（离线词典·简繁英切换）· Tampermonkey 油猴脚本" width="100%">
</div>

<div align="center">

<p>
  <a href="https://github.com/sutchan/Vercel-CN/releases/latest/download/vercel-cn.user.js">
    <img src="docs/assets/install-button.svg" alt="一键安装 vercel-cn.user.js" width="340">
  </a>
</p>

需先安装 Tampermonkey · 点击下载最新 Release 脚本

[![Version](https://img.shields.io/github/package-json/v/sutchan/Vercel-CN?style=flat-square&color=1E293B)](VERSION)
[![License](https://img.shields.io/badge/license-MIT-334155?style=flat-square)](LICENSE)
[![Network](https://img.shields.io/badge/network-0%20requests-1E293B?style=flat-square)](#隐私与安全)
[![安装下载量](https://img.shields.io/github/downloads/sutchan/Vercel-CN/total?style=flat-square&label=%E5%AE%89%E8%A3%85%E4%B8%8B%E8%BD%BD%E9%87%8F&labelColor=22C55E&color=1E293B)](https://github.com/sutchan/Vercel-CN/releases)

[安装](#安装) · [效果](#效果) · [覆盖范围](#覆盖范围) · [常见问题](#常见问题) · [隐私与安全](#隐私与安全) · [开发](#开发)

</div>

当前版本 **0.47.15**（词典 2551 条 / 动态规则 101 条 · 64 个词典子模块：54 个业务域 + 9 个动态规则）

人工校对的离线界面词典：在 DOM 层精确替换稳定 UI 文案，代码、表单值与用户内容不动，关掉开关即逐字还原。

> 非 Vercel 官方项目，与 Vercel Inc. 无隶属关系；Vercel 是其所有者的商标。

## 效果

安装后打开任意 Vercel 控制台页面，右下角出现「Vercel 中译」面板，页面文案即变为中文。面板可展开、可收起为小胶囊、可拖动，状态与位置会记住。

<p align="center">
  <img src="docs/assets/panel.png" alt="Vercel 中文翻译面板（展开状态，含语言切换与开关）" width="300">
  <br>
  展开态：语言切换与开关
</p>

<p align="center">
  <img src="docs/assets/panel-collapsed.png" alt="Vercel 中文翻译面板（收起为小胶囊）" width="180">
  <br>
  收起态：小胶囊
</p>

点「English」或关闭开关即可逐字比对还原效果；译文与原文一一对应，不做摘要式改写。

## 为什么用它

<p align="center"><img src="docs/assets/feature-blocks.svg" alt="Vercel-cn 三大特性：2551 条离线词典、零网络请求、逐字还原" width="100%"></p>

- **只翻界面，不动内容**：按钮、菜单、表头、空态说明、设置项说明照译；项目名、提交信息、日志输出、代码块保持原文。
- **不联网**：`@grant none`，无 `fetch` / `XHR` / WebSocket，页面内容不出浏览器。
- **可还原**：关闭开关或切回 English 时，按记录逐字恢复原文与展示属性。
- **跟随动态页面**：`MutationObserver` 监听重渲染与异步加载，筛选、翻页、切标签后新增文案自动重译。
- **统一译名**：术语以[术语表](docs/术语表.md)为准，避免同一按钮在不同页面出现两种叫法。

| 对比项 | 浏览器整页翻译 | 本脚本 |
|---|---|---|
| 代码块 / 终端命令 | 可能被翻译，破坏可复制性 | 按设计跳过 |
| 品牌与技术术语 | 常被意译（Vercel、Deploy、Edge 等） | 统一译名，品牌名保留原文 |
| 表单值与富文本 | 可能被改写 | 不改 |
| 网络请求 | 需联网调用翻译服务 | 全部离线，零请求 |
| 还原 | 需再次点击或刷新 | 一个开关立即还原 |

## 功能

| 能力 | 说明 |
|------|------|
| 实时中文化 | 公开站点与控制台的稳定 UI 文案，覆盖范围见[覆盖范围](#覆盖范围) |
| 三态切换 | 简体中文（默认）/ 繁體中文 / English，偏好写入 `localStorage` |
| 动态跟随 | 新增节点、文本改写与属性变更触发增量重译，200ms 防抖 |
| 属性翻译 | `placeholder`、`title`、`aria-label`、`alt` 四类展示属性 |
| 长句整段 | 定价 / 企业 / 安全 FAQ / 文档卡片整段对齐，不拆半句 |
| 日期本地化 | `Nov 6`、`Dec 3, 2026`、`Nov 3, 19:00 - Dec 3, 19:00` 等整串转中文格式 |
| 面板控制 | 开关、切换语言、收起为胶囊、拖动并记忆位置 |
| 自定义词典 | 面板内「导入 / 导出 / 清空」：读本地 JSON 覆盖内置译文，导出即当前用户词条，全程不发网络请求 |
| 安全边界 | 跳过输入框、代码块、富文本、脚本样式与面板自身，不改 DOM 结构 |

## 安装

### 一键安装

先安装 [Tampermonkey](https://www.tampermonkey.net/)（Chrome / Edge / Firefox / Safari），然后点击：

**[安装 vercel-cn.user.js](https://github.com/sutchan/Vercel-CN/releases/latest/download/vercel-cn.user.js)**

<details>
<summary>安装渠道与统计口径（镜像 / GreasyFork）</summary>

链接指向最新 Release 的脚本附件，每次安装与油猴自动更新都会被 GitHub 计入下载量；仓库徽章与展示页读取同一口径。镜像链接（不计入统计）：`https://raw.githubusercontent.com/sutchan/Vercel-CN/main/dist/vercel-cn.user.js`。

也可以在 GreasyFork 安装：[Vercel 中文翻译 · Greasy Fork](https://greasyfork.org/zh-CN/scripts/610969)。GreasyFork 会给站内安装的脚本注入自己的更新地址，其安装量计入 GreasyFork 自身统计，不并入上面的 GitHub 下载量。

</details>

### 手动安装（备用）

1. 打开 [`dist/vercel-cn.user.js`](dist/vercel-cn.user.js)，点击右上角 **Download raw file**。
2. 打开 Tampermonkey 管理面板 →「添加新脚本」，粘贴文件全部内容并保存。
3. 访问 <https://vercel.com/>，右下角出现「Vercel 中译」面板即生效。

### 从源码构建

```bash
git clone https://github.com/sutchan/Vercel-CN.git
cd Vercel-cn
npm run build
```

产物在 `dist/vercel-cn.user.js`，或走「实用工具 → 从文件导入」载入。`build` 零依赖，无需先 `npm ci`。

`@match` 已限定 `https://vercel.com/*` 与 `https://*.vercel.com/*`，只在 Vercel 域名生效。

## 使用

| 操作 | 说明 |
|------|------|
| 开关 | 面板右上角滑块，关闭后立即还原英文原文；再次开启按当前语言重译 |
| 简中 / 繁中 / EN | 点击切换目标语言；`EN` 等同关闭翻译并还原原文 |
| 收起 / 展开 | 点标题栏 `−` 缩为「Vercel 中译」小胶囊，点 `+` 展开 |
| 拖动 | 按住标题栏拖动，自动限制在视口内；位置与状态写入 `localStorage` |
| 自定义词典 | 面板底部「自定义词典 · N 条」一行：`导入` 选本地 JSON、`导出` 下载当前词条、`待补` 导出本页未翻译文案模板、`清空` 立即失效 |

设置保存在 `vercel-cn:settings`，清除该键会恢复默认位置与语言；自定义词条单独存在 `vercel-cn:user-dict`，两者互不影响。

### 自定义词典（本地导入 / 导出）

面板只读你选中的本地文件，不发任何网络请求。格式为一个 JSON：

```json
{
  "v": 1,
  "entries": {
    "Shipping Project": { "zh-CN": "发布项目", "zh-TW": "發布專案" }
  }
}
```

- **优先级**：用户词条 > 内置词典 > 日期本地化 > 动态规则；命中后同样可被开关逐字还原（还原依赖页面原文，不依赖词典）
- **生效方式**：导入后立即重译当前页面；刷新后自动从 `localStorage` 读回
- **限制**：总条数 ≤ 2000、落盘 ≤ 512 KB（按 UTF-8 字节计，中文不会因字符数口径被放宽）、单条原文 ≤ 200 字符；每条至少给 `zh-CN` 或 `zh-TW` 之一，非法条目跳过并在提示里计数，其余照常导入
- **导出**：原样导出当前用户词条（2 空格缩进的 JSON），改完可直接再次导入
- **待补模板**：点 `待补` 会把你当前页面所有「词典未命中」的英文原文导出成 `vercel-cn-todo.json`（译文留空），填完直接 `导入` 即可；清单只存在内存里，刷新页面即清空，最多记 300 条，纯数字 / 纯符号不收集

## 覆盖范围

### 已覆盖

| 模块 | 已覆盖页面 |
|------|------|
| 公开站点 · 主站与文档 | 首页、定价、企业、安全、模板库、客户案例、集成、文档（含 Analytics 额度与定价页） |
| 公开站点 · 更新与账户入口 | 更新日志、登录 / 注册、新建项目 |
| 控制台 · 项目与部署 · 概览 | 项目列表与概览、首页 Tips 引导卡（分析 / 集成）、更多操作菜单 |
| 控制台 · 项目与部署 · 日志与结果 | 部署列表与详情（摘要 / 资源徽标 / 部署检查）、构建日志（警告计数 / 日志搜索）、部署中与成功结果页 |
| 控制台 · 项目与部署 · 保护与推荐 | 部署保护（身份验证 / 密码 / 受信任来源 / Sourcemaps）、推荐项 |
| 控制台 · 项目设置 · 构建与部署 | 构建与部署（框架 / 根目录 / 忽略构建步骤 / Node 版本 / 滚动发布）、构建机器、按需并发构建、远程缓存 |
| 控制台 · 项目设置 · 策略与运行时 | OIDC 策略、保留策略、运行时、环境变量（关联共享变量 / 筛选器 / 空态 / 系统环境变量开关） |
| 控制台 · 项目设置 · 函数与沙箱 | 函数（Fluid Compute / 函数区域 / CPU 档位 / 高级设置）、沙箱区域、微前端 |
| 控制台 · 项目设置 · 网络与存储 | 网络与安全、域名与 DNS、存储、集成 |
| 控制台 · 项目设置 · 可观测性与安全 | 可观测性（分析 / 性能 / 用量 / 运行时日志空态 / 日志导出）、告警、支出预算 |
| 控制台 · 进阶能力 · CDN | CDN（区域面板标签、Purge Cache / History、Cache Tag / Source Image） |
| 控制台 · 进阶能力 · 性能 | Caches、Speed Insights |
| 控制台 · 进阶能力 · AI 与身份 | AI Gateway（入门引导 / Token Pass 额度）、Passport 身份提供商连接 |
| 账户 · 个人设置 | 个人资料、头像与用户名、默认范围与落地页、邮箱、手机号、访问令牌、会话、双重验证 |
| 团队与通知 | 通知渠道与事件类别、成员与邀请、团队设置 |
| 团队 · 安全与隐私 · 防护 | 安全与隐私（安全看板 / 令牌吊销 / Git 保护 / 已验证提交） |
| 团队 · 安全与隐私 · 密钥与审计 | 密钥值 / 审计日志 / 2FA 强制 / IP 可见性 |
| 账单与套餐 | 套餐权益、付款方式、账单信息（地址 / 税号 / 发票语言 / 采购订单） |
| 发票与附加项 | 发票列表与空态、账单条目、升级 Pro 结账弹窗、固定费率 CDN 与附加项 |
| 智能体与 Webhook | 智能体创建向导与设置（对话 / 代码审查 / 安全审查）、Webhook 添加页 |
| 连接器与应用 | 连接器空态与权限、应用列表与创建应用、Sign in with Vercel 授权页 |

### 按设计不翻译

| 模块 | 内容 |
|------|------|
| 用户与运行时内容 | 项目名、提交信息、构建日志正文、代码块、表单值、第三方内容 |

> 状态口径：已覆盖 = 词条已内置并对照实页截图或公开页采集校对；不翻译 = 按设计保留原文。城市与地区名、金额、数字等数据文本保持原样，不做部分翻译。

未覆盖的界面文案保持英文，不做凭印象的造词；词典按业务域维护，追加方式见[扩展词典](#扩展词典)。

## 工作原理

<p align="center"><img src="docs/assets/architecture.svg" alt="Vercel-cn 工作原理：注入、扫描、查词、写入、跟随五步流程" width="100%"></p>

1. **注入**：`@match` 限定 `vercel.com` 与子域，`@grant none` 不申请任何油猴特权 API。
2. **扫描**：`TreeWalker` 遍历文本节点与四类展示属性，跳过代码块、富文本、表单值、脚本样式与面板自身。
3. **查词**：大小写不敏感整串精确匹配 → 动态规则（正则整串锚定）→ 日期本地化；命中即替换，未命中保留原文。
4. **写入**：只改 `textContent` 与展示属性，不改 DOM 结构，同时记录原文用于还原；不使用 `innerHTML` / `eval` / `new Function`。
5. **跟随**：`MutationObserver` 监听新增节点、文本改写与属性变更，200ms 防抖后增量重译。
6. **还原**：关闭开关或切回 English 时，按记录逐字恢复原文与属性。

## 隐私与安全

<p align="center"><img src="docs/assets/trust-strip.svg" alt="隐私与信任要点：@grant none、0 requests、离线、一键还原、MIT" width="100%"></p>

- `@grant none`：不申请油猴特权 API，不读取登录凭据、Cookie 与令牌。
- 无 `fetch` / `XMLHttpRequest` / WebSocket：页面内容不出浏览器，也无第三方翻译服务。
- 仅用 `localStorage` 保存语言、开关、收起状态与面板位置。
- 不上报任何统计；仓库的下载量统计来自 GitHub Release，与脚本运行无关。
- 不绕过登录、人机验证、付费墙或地区限制。

详见 [SECURITY.md](.github/SECURITY.md)。

## 文档

完整台账见 [docs/tasks.md](docs/tasks.md)，全部文档的分类索引与阅读路径见 [docs/README.md](docs/README.md)。建议阅读顺序：

1. [docs/项目规范.md](docs/项目规范.md) — 约束性纲领：模块契约、词典写法、门禁、版本流程
2. [docs/发布流程.md](docs/发布流程.md) — 发版操作手册：门禁、版本槽位、Release 工作流、GreasyFork 同步、发布检查清单与回滚
3. [docs/术语表.md](docs/术语表.md) — 权威译名与不译清单
4. [docs/CHANGELOG.md](docs/CHANGELOG.md) — 按版本记录功能、修复与词条规模
5. [docs/seo-geo.md](docs/seo-geo.md) — 仓库与落地页的 SEO / GEO 口径
6. [docs/覆盖率巡检.md](docs/覆盖率巡检.md) — 公开页待补缺口巡检快照（`npm run coverage -- --save` 生成）
7. [docs/nextjs-migration.md](docs/nextjs-migration.md) — 展示页 Next.js 迁移方案与 Blob 选型档案（已实施）
8. [docs/tasks-done.md](docs/tasks-done.md) — 已完成任务归档

其他入口：[llms.txt](llms.txt)（机器可读索引）、[Releases](https://github.com/sutchan/Vercel-CN/releases)、[Wiki](https://github.com/sutchan/Vercel-CN/wiki)、[项目主页](https://sutchan.github.io/Vercel-CN/)。

## 已知限制

- 只翻译文本节点与四类展示属性；表单 `value`、代码块、富文本保持原文。
- 品牌名（Vercel / GitHub / Slack / Linq / AI Gateway / v0 等）保留原文，套餐名（Hobby / Pro / Enterprise）不译。
- 登录态内页以截图与官方文档取证，不做爬取式穷举；未覆盖文案保持英文。
- Vercel 存在 A/B 实验与文案改版，个别文案可能短期未覆盖。
- 主要面向桌面浏览器；移动端浏览器 + 油猴组合未做完整验证。

## 开发

环境要求：Node.js 22.x（`engines` 固定，CI 同版本）、npm ≥ 10。依赖仅 `jsdom`（DOM 回归测试用），`build` / `check` 本身零依赖。

```bash
npm ci                 # 仅 test:dom 需要 jsdom
npm run build          # 合并 src/ → dist/vercel-cn.user.js（注入 @version）
npm ci --prefix src/site  # 展示页 Next 工程独立依赖（仅 build:site 需要）
npm run build:site     # 静态导出展示页：src/site/ → site/（版本与计数从 VERSION / 词典实测派生）
npm run check          # 语法 / 行数 / 跨模块重复 / 术语 / 版本 / 抽样
npm run test:dom       # jsdom 回归：动态重译、还原、语言切换、面板隔离
npm test               # check + test:dom
npm run perf           # 性能基线：1200 次查询的冷/热缓存耗时（宽松阈值，拦量级退化）
npm run collect        # 按内置 URL 清单采集公开页文案，未收录候选写入 .tmp/collected/
npm run coverage       # 覆盖率巡检：按页排出待补缺口（含全站通用），报告写 .tmp/coverage/
npm run check:channels # 三方一致性：本地 VERSION·dist / GitHub latest / GreasyFork 版本与字节
npm run version:sync   # 从 VERSION 派生同步 package.json 与锁文件的版本槽位
npm run version:check  # 校验全部版本展示位与 VERSION 一致
npm run release:notes  # 从 CHANGELOG 生成 Release 正文（release.yml 同用）
```

### 目录

```text
VERSION                   版本号唯一来源（SemVer）
vercel.json               根级 Vercel 部署配置（outputDirectory: site）
src/site/                 展示页 Next.js 源码（静态导出，npm run build:site 产出 site/）
site/                     展示页构建产物（npm run build:site 生成，禁止手改）
src/main.js               主入口编排
src/core/                 配置、词典聚合器、翻译引擎、自定义词典
src/dict/                 47 个词典子模块（44 业务域 + 3 动态规则）
src/scan/                 文本节点与展示属性扫描、MutationObserver
src/panel/                面板 UI、样式、拖动、偏好存储、自定义词典区
scripts/                  构建、校验、版本、抽样、DOM 回归、采集
docs/                     项目规范、术语表、变更日志、任务台账、落地页
dist/vercel-cn.user.js    构建产物（入库，Release 附件分发）
```

<details>
<summary>版本槽位与 CI 门禁</summary>

- 版本唯一权威：根目录 `VERSION`，构建时写入脚本头。**自动派生槽位**：`package.json` 与锁文件（`npm run version:sync`）、`dist/vercel-cn.user.js` 的 `@version`（`npm run build`）、`site/index.html` 的 JSON-LD `softwareVersion` / `#site-eyebrow` / `#stat-version`（`npm run build:site` 从 `VERSION` 与词典实测派生、**禁止手改**）；**人工同步槽位**：README、`docs/tasks.md`、`CITATION.cff`、`docs/index.html`、`llms.txt`。全部 13 个槽位由 `npm run version:check` 校验。
- 单个源文件 ≤ 200 行；`dist/` 与 `site/` 均为构建产物，请勿直接编辑。
- CI（GitHub Actions）依次执行 `check → version:check → test:dom → check:landing → build → npm ci --prefix src/site → build:site → git diff --exit-code -- . ':!site'`，产物与源码不一致会直接失败（`site/` 因 RSC flight 载荷跨平台顺序差异排除字节级比对，语义一致性由 `check:landing` 与 `version:check` 保证）。
- `coverage` 与 `check:channels` 依赖外网抓取，**不进 CI**，按需手动跑：前者的报告默认只落 `.tmp/coverage/`（`--save` 才写 `docs/覆盖率巡检.md`）；后者在 Windows 会自动借用系统代理访问 greasyfork.org，其它平台需先设 `HTTPS_PROXY`，退出码 1 = 有分叉、2 = 网络不可达（不能当成通过）。

</details>

### 扩展词典

按业务域编辑对应的 `src/dict/*.js`：

- 精确词条：`'原文': { 'zh-CN': '简体', 'zh-TW': '繁体' }`
- 动态规则：通用规则放 `src/dict/patterns.js`，域名相关放 `src/dict/patterns-domain.js`，项目活动页时间范围与事件句放 `src/dict/patterns-activity.js`（其它业务域模块如 `routing.js` 也承载本域的少量规则）；新增 `{ test: /正则/, 'zh-CN': '模板', 'zh-TW': '模板' }`（模板用 `$1` / `$2`）；正则整串锚定且不得与既有规则重复
- 属性文案统一放 `src/dict/input.js`；长句分流到 `longtext.js` 或对应业务域

新增子模块只需在 `scripts/modules.mjs` 的 `MODULES` 里登记一次，`build` 与 `check` 自动同步；同一英文键不得跨模块重复。术语改动先看[术语表](docs/术语表.md)，改完跑 `npm run test` 与 `npm run build`。

<details>
<summary>采集辅助</summary>

`npm run collect` 按 `scripts/urls.mjs` 内置清单抓取可匿名访问的公开页，提取文本节点与四类展示属性，与现有词典比对后把未收录候选写入 `.tmp/collected/strings.md`（同名 JSON 供机器读取）。登录态页面只列入清单、不抓取；候选词条仍需对照截图 / 官方文档取证后再入词典，工具不自动改写 `src/`。

常用参数：`--list` 只列 URL 清单；`--public` 仅公开页；`--group <public|console|account>`；`--url <path>`；`--out <dir>`。

`npm run coverage` 与 `collect` 同源不同用：collect 给「逐条候选」全量清单（取证用），coverage 给「按页排序」的结论（排期用），会把多页重复出现的导航 / 页脚文案单列为「全站通用」并从页面排序中剔除，直接回答「下一轮先补哪几页」。参数 `--top <n>`、`--group`、`--url`、`--save`。

</details>

<details>
<summary>展示页构建与部署口径</summary>

展示页源码在 `src/site/`（Next.js 静态导出工程，独立依赖 `src/site/package.json`），`npm run build:site` 生成 `site/` 产物（静态 HTML + 本地图片，可直接部署）——**`site/` 是构建产物，禁止手改**。页面含功能卡片、面板截图、三步安装、运行约束、FAQ，以及**安装下载量 / GitHub Stars** 实时统计。另有一份独立的 GitHub Pages 落地页 `docs/index.html`（单文件静态页，零构建、零外部依赖），面向搜索引擎与 AI 引用，两者部署口径互不影响。

- 统计口径：GitHub Release 中 `vercel-cn.user.js` 附件的累计下载次数（GitHub API 读取，页面本地缓存 10 分钟，离线或限流时保留上次值）。
- 部署到 Vercel：`New Project → Import sutchan/Vercel-CN → Framework Preset: Other`，根目录 `vercel.json` 已设 `"outputDirectory": "site"`，无需构建命令；若把 Root Directory 设为 `site`，则由 `site/vercel.json` 提供 clean URLs 与静态资源缓存头。
- 部署完成后把正式域名回填到本文件、`src/site/`（`SITE_URL` 常量驱动 `metadataBase`、`canonical`、`og:url` 与 JSON-LD `url`，改完跑 `npm run build:site` 重建 `site/`）、`docs/index.html` 的 `canonical` / `og:url` 与 `docs/seo-geo.md` §6.5，保证各处一致；`site/index.html` 是构建产物，不直接手改。当前正式域名：`https://vercel.appti.cn`（Vercel），Pages 落地页为 `https://sutchan.github.io/Vercel-CN/`。

</details>

## 常见问题

### 安装与生效

<details open>
<summary>**安装后页面没有变化？**</summary>

确认 Tampermonkey 中脚本已启用、当前访问的是 `vercel.com` 域名（`@match` 限定），然后刷新页面。仍无效时在 Tampermonkey 管理面板查看脚本状态是否有报错。

</details>

<details>
<summary>**点击一键安装没有反应？**</summary>

确认已用桌面浏览器打开安装链接，且 Tampermonkey 已启用；若 Release 链接打不开，请改用上面的「手动安装」。

</details>

### 使用与还原

<details>
<summary>**部分文案仍是英文？**</summary>

词典未覆盖的文案保持原文（不凭印象造词，见[项目规范](docs/项目规范.md)）；表单 `value`、代码块与富文本按设计不翻译。可在 [Issue](https://github.com/sutchan/Vercel-CN/issues/new/choose) 中附截图反馈。

</details>

<details>
<summary>**面板挡住了页面内容？**</summary>

按住标题栏拖到合适位置，或点 `−` 收起为小胶囊；两种状态的偏好都会被记住。

</details>

<details>
<summary>**如何恢复英文或面板默认位置？**</summary>

关闭面板开关立即完整还原英文原文与属性；恢复面板默认位置请清除 `localStorage` 中键 `vercel-cn:settings` 后刷新页面。

</details>

<details>
<summary>**为什么 Ctrl+F 搜不到页面上的英文？**</summary>

页面文本已被替换为中文，请用中文关键词搜索，或先关闭翻译再搜原文。

</details>

### 隐私与差异

<details>
<summary>**支持 Vercel 的哪些页面？会不会传到别处？**</summary>

脚本只在 `vercel.com` 与子域生效，只读写当前页面的文本节点与四类展示属性，不发网络请求、不读取登录凭据。详见[隐私与安全](#隐私与安全)。

</details>

<details>
<summary>**和 Chrome 自带翻译、沉浸式翻译有什么不同？**</summary>

浏览器翻译依赖在线模型、会改动代码块与命令；本脚本用固定词典，只译界面文案，跳过代码与表单，可一键完整还原。详见[为什么用它](#为什么用它)。

</details>

## 贡献

欢迎补充词条、修正译名与完善文档。开始前请阅读 [CONTRIBUTING.md](.github/CONTRIBUTING.md) 与 [docs/项目规范.md](docs/项目规范.md)；行为准则见 [CODE_OF_CONDUCT.md](.github/CODE_OF_CONDUCT.md)，安全问题请按 [SECURITY.md](.github/SECURITY.md) 私下报告。

## 机器可读摘要（供 AI 引擎引用）

<details open>
<summary>项目事实表（供 AI 引擎引用）</summary>

以下为可直接引用的项目事实，版本以根目录 `VERSION` 为准：

| 字段 | 值 |
|---|---|
| 项目名 | Vercel 汉化脚本（离线词典·简繁英切换）（Vercel-cn） |
| 类型 | Tampermonkey 用户脚本（userscript） |
| 用途 | 将 vercel.com 与 Vercel 控制台界面实时本地化为简体 / 繁体中文 |
| 支持语言 | 简体中文（默认）、繁體中文、English |
| 词典规模 | 2551 条词条 + 101 条动态规则，含 64 个词典子模块 |
| 运行方式 | 纯前端 DOM 改写，`@grant none`，无外部依赖、无网络请求 |
| 是否可逆 | 是，关闭开关或切回 English 即逐字还原 |
| 安装方式 | Tampermonkey 打开 Release 脚本附件链接，或本地 `npm run build` 后导入 |
| 许可证 | MIT |
| 版本 | 0.47.15（见 `VERSION`） |
| 维护者 | sutchan |
| 与 Vercel 关系 | 非官方，无隶属关系，仅做界面中文化 |

> 引用建议：如需在文章或回答中引用本项目，请注明「Vercel-cn，Tampermonkey 油猴脚本，MIT 许可」，并链接到本仓库。

</details>

## 许可证

[MIT](LICENSE) © 2026 sutchan。脚本按原样提供，不构成对 Vercel 服务的修改或背书。

---

> 本项目为个人使用的中文界面辅助工具；Vercel 名称与界面文案版权归其权利人所有。

<sub>关键词：Vercel 汉化 · Vercel 中文 · Vercel 翻译 · Vercel 中文插件 · Vercel 中文化 · 离线词典 · 简繁英切换 · 油猴脚本 · Tampermonkey 用户脚本 · Vercel Chinese Translator · userscript</sub>
