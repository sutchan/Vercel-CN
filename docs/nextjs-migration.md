# Next.js 展示页迁移方案与 Blob 存储选型分析

> 状态：**历史方案（T-129 已实施，2026-12-25）**。本文是迁移前的现状盘点、选型分析与逐项映射档案，**当前实施状态以 §8 为准**；现行实现见 `src/site/`，产物见 `site/`（`npm run build:site` 生成，禁止手改），工程口径见 `docs/项目规范.md` §14。
> 基线：v0.45.2，1863 词条 / 65 规则（24 个词典子模块），为本文撰写时的快照；当前规模以仓库根目录 `VERSION` 与 `npm run check` 实测为准。

## 1. 现状盘点

### 1.1 展示页（Vercel 静态站）
- 唯一来源：`site/index.html`，单文件内联 CSS + 原生 JS（IIFE），零外部框架与运行时依赖。
- 已实现能力：
  - CSS 变量双主题（深色默认 / `[data-theme="light"]` 浅色），跟随系统、手动选择持久化到 localStorage（键 `vercel-cn:theme`），head 内联防闪烁脚本。
  - 统计卡片：客户端 `fetch` GitHub API（仓库 + Releases），计算附件 `vercel-cn.user.js` 累计下载量、Stars、最新版本；localStorage 缓存 10 分钟（键 `vercel-cn:site-stats`），离线回退上次值。
  - SEO：`title` / `description` / `keywords` / OG / Twitter Card / canonical，两段 JSON-LD（`SoftwareApplication` + `FAQPage`）。
  - 区块：导航、Hero、统计、功能卡片、截图、三步安装、运行约束、FAQ、页脚；响应式断点 `960px`。
- 部署：根 `vercel.json` 设 `"outputDirectory": "site"`，`cleanUrls`；`site/vercel.json` 配静态资源长缓存头。

### 1.2 另一个静态页（GitHub Pages 落地页）
- `docs/index.html`：GitHub Pages 落地页，`canonical` 指向 `https://sutchan.github.io/Vercel-CN/`，承载完整 meta / OG / JSON-LD。**与 Vercel 展示页是两套部署口径，本次迁移默认不动它。**

### 1.3 素材与产物体积（不含 node_modules / .git）
| 项 | 路径 | 体积 | 说明 |
|---|---|---|---|
| 面板截图（展开） | `site/assets/panel.png` | 6.5 KB | Hero 与截图区复用 |
| 面板截图（收起） | `site/assets/panel-collapsed.png` | 2.3 KB | 截图区 |
| 社交预览图 | `site/assets/social-preview.png` | 61 KB | OG 分享图 |
| 油猴脚本产物 | `dist/vercel-cn.user.js` | 281 KB | Release 附件分发，非展示页资产 |

### 1.4 门禁与工程边界
- `scripts/check.mjs` / `dom-test.mjs` / `build.mjs` 只校验 `src/` 词典与 `dist/` 产物，**不扫描 `site/` 展示页**。
- 根 `package.json` 唯一直接依赖是开发期 `jsdom`；无 `next` / `react`。
- Node v22.23.2 / npm 10.9.8。

## 2. 推荐选型（历史方案，T-129 已按此实施，当前实施状态以 §8 为准）

> 下表为迁移前给出的推荐与理由，保留原文作为决策依据；四项推荐均已落地，落地结果见 §8。

| 决策点 | 推荐 | 理由 |
|---|---|---|
| 渲染形态 | **静态导出**（`output: 'export'`） | 项目核心是离线油猴脚本，展示页当前零后端、零外部依赖；静态导出构建后仍是纯静态 HTML/JS，部署到 Vercel 无需服务端运行时，与现状最贴近，也不引入 Blob / 服务端接口依赖。 |
| 路由范式 | **App Router**（`app/` 目录） | Next 14+ 默认范式，Server / Client Component 分工清晰，静态导出兼容良好。 |
| 迁移范围 | **仅 `site/` 展示页** | `docs/index.html` 是 GitHub Pages 落地页，部署与 canonical 口径独立，保留现有静态 HTML，避免双页面迁移造成口径混乱。 |
| Blob 交付深度 | **本轮仅出选型分析** | Blob 接入需要 Vercel 环境与凭证；本机沙箱常缺完整工具链，先给判定结论与建议路径，实际迁移待确认后执行。 |

> 若后续希望服务端拉取 GitHub API（减少客户端请求、改善首屏与 SEO），可再评估 SSR / ISR；那会引入服务端运行时，属于另一档方案，不在本次推荐内。

## 3. 目标目录结构（App Router 静态导出）

展示页 Next 源码落在 `src/site/`，与油猴脚本打包源分区；`site/` 保留为静态导出产物目录（部署口径不变）。`src/site/` **不进入** `scripts/modules.mjs` 的打包清单，`build.mjs` / `check.mjs` 只处理脚本模块，天然隔离，避免 Next / React 代码被拼进 `dist/vercel-cn.user.js`。

```
src/site/                     # Next 展示页源码（App Router，独立依赖）
├── app/
│   ├── layout.jsx            # 全局 metadata、字体栈、JSON-LD 骨架、防闪烁内联脚本
│   ├── page.jsx              # 首页，组合下列区块组件
│   ├── globals.css            # 现有 CSS 变量 + 深色/浅色双主题 + 响应式
│   └── components/
│       ├── SiteNav.jsx        # 'use client'：导航 + 主题切换按钮
│       ├── Hero.jsx           # 标题 / 导语 / 主副 CTA
│       ├── Stats.jsx          # 'use client'：GitHub API 取数 + localStorage 缓存
│       ├── Features.jsx       # 功能卡片（静态内容）
│       ├── Shots.jsx          # 截图区（静态内容）
│       ├── InstallSteps.jsx   # 三步安装（静态内容）
│       ├── Specs.jsx           # 运行约束表（静态内容）
│       ├── Faq.jsx            # FAQ（原生 details/summary）
│       └── SiteFooter.jsx     # 页脚链接
├── public/
│   └── assets/               # 现 site/assets 三张图迁入源码 public
├── next.config.js             # output: 'export'；images.unoptimized = true；导出目录指向 ../site
└── package.json               # next / react / react-dom（独立子包依赖，不进根脚本清单）

site/                         # Next 静态导出产物目录（Vercel 部署口径不变）
├── index.html
├── assets/
└── vercel.json
```

组件分工原则：
- **Server Component（默认）**：纯静态文案区块（Hero 文案、Features、Shots、InstallSteps、Specs、Faq、Footer）。
- **Client Component（`'use client'`）**：涉及浏览器 API / 交互的部分——主题切换（`SiteNav`）、统计取数与缓存（`Stats`）。

## 4. 现状到 Next 的逐项映射

| 现有实现（`site/index.html`） | Next 迁移落点 | 注意事项 |
|---|---|---|
| `:root` / `[data-theme="light"]` CSS 变量 | `app/globals.css` 原样搬迁 | 变量名与取值不变，保证深色/浅色配色一致 |
| head 内联防闪烁脚本（读 localStorage / 系统偏好写 `data-theme`） | `layout.jsx` 的 `<head>` 内联 `<script>` | 必须在首屏渲染前执行，避免深浅色闪烁；localStorage 键 `vercel-cn:theme` 不变 |
| 主题切换按钮 `#site-theme-toggle`（日月图标、aria-label、图标显隐） | `SiteNav.jsx`（Client） | ID 前缀保留 `site-*`；`aria-label` 随主题切换文案保留 |
| 统计 IIFE（fetch 仓库 + Releases、算下载量/Stars/版本、10 分钟缓存、离线回退） | `Stats.jsx`（Client）`useEffect` | 取数口径与缓存键 `vercel-cn:site-stats` 不变；静态导出下仍是客户端请求，无服务端兜底 |
| 两段 JSON-LD（SoftwareApplication / FAQPage） | `layout.jsx` / `page.jsx` 直出 `<script type="application/ld+json">` | `softwareVersion`、`description`、`featureList` 等字段与现网一致 |
| SEO meta（title/description/OG/Twitter/canonical） | `layout.jsx` 导出 `metadata` | 域名回填口径与 `docs/seo-geo.md` §6.5 保持三处一致 |
| `<img>` 三张截图 / 社交预览 | `public/assets/` + 普通 `<img>` | 静态导出关闭 Next Image Optimization（`images.unoptimized`）；不引入远程图 |
| 安装 / 仓库 / 许可 / Releases 链接 | 组件内 `<a>` | 安装链接仍指向 `releases/latest/download/vercel-cn.user.js`，下载量口径不变 |
| `@media (max-width:960px)` 响应式 | `globals.css` 原样保留 | 移动端导航链接折叠、主题按钮保留 |

## 5. 与现有工程、门禁、规范的衔接

> 本节为迁移前的评估（历史方案，T-129 已实施，**当前实施状态以 §8 为准**）。其中「CI：可新增一条可选 job」等表述是当时的备选，实际做法是把 `build:site` 直接并入 `check.yml` 的 `check` job。

- **根门禁不变**：`check` / `test:dom` / `build` 仍只处理 `scripts/modules.mjs` 清单内的脚本模块与 `dist/` 产物；门禁按清单精确加载 `src/<mod>.js`，不递归扫描 `src/site/`，Next 构建在 `src/site/` 独立脚本（`next build` 静态导出到 `site/`）。
- **依赖隔离**：`next` / `react` / `react-dom` 只登记在 `src/site/` 子包 `package.json`，不进根脚本 `package.json` 与 `package-lock.json`，避免污染油猴脚本的零依赖产物清单。
- **CI**：可新增一条可选 job 跑 `site/` 的 Next 构建；现有词典/产物门禁保持不变。本机仅跑轻量门禁，编译验证以 CI 为准。
- **规范 §14 需同步改写**：展示页来源从「`site/index.html` 单文件、零外部依赖」改为「Next App Router 静态导出工程（`src/site/`，产物输出到 `site/`）」；元素 ID 前缀 `site-*` / `cta-*` / `faq-*` 约定保留；不得移除 Hero、功能、截图、安装、统计、FAQ 任一区块。
- **版本槽位**：现网展示页静态写当前版本号；迁移后可由构建期读取根 `VERSION` 注入，避免双写漂移。
- **回滚策略**：现 `site/index.html` 保留至 Next 工程在 CI 构建通过、页面渲染与统计/主题验证完成后，再行替换；替换前不删除旧文件。

## 6. 风险与约束

- **静态导出不支持**：`rewrites` / `redirects` / 动态路由参数 / 服务端 Image Optimization / ISR 增量再生成本方案内不需要；现有 `site/vercel.json` 的静态资源长缓存头，在纯静态导出下需改为 Vercel 对静态资源的默认缓存，或在 `next.config.js` 评估可支持的等价配置。
- **依赖安装**：`next` / `react` / `react-dom` 需联网安装；本机沙箱可能无法完整构建，编译以 CI 为准。
- **双页面口径**：`docs/index.html`（GitHub Pages）与 `site/`（Vercel）部署域名、canonical 各自独立，迁移时不得互相覆盖。
- **离线与零依赖底线**：展示页不应在运行时强依赖外部服务；统计接口失败时保留缓存值的现有兜底逻辑必须保留。

## 7. Blob 存储选型分析

### 7.1 项目数据分类与适配判定

| 数据类别 | 现状落点 | 规模 / 特征 | 适合 Blob？ | 判定理由与建议 |
|---|---|---|---|---|
| 界面截图素材（panel / panel-collapsed / social-preview） | git 内 `site/assets/` | 共约 70 KB，二进制 PNG | **暂不需要，留 git** | 体积极小，随版本追溯更简单；待截图套数增多、分辨率提高或素材频繁替换时，再评估迁 Blob。 |
| 油猴脚本产物 `dist/vercel-cn.user.js` | Release 附件 | 281 KB，分发载体 | **不适合** | 安装口径要求 latest Release 附件下载计数；Blob 链接不计入 GitHub Release 下载量，会破坏现有统计口径。 |
| 词典词条 / 规则（`src/dict/*.js`） | git 源码 | 1863 词条 / 65 规则，文本 | **不适合** | 需版本 diff、CI 校验、编译进脚本，是核心源码资产，必须留 git。 |
| 运行时统计缓存（下载量 / Stars / 版本） | 客户端 localStorage，10 分钟 | 小体积、低频读、可重建 | **不需要 Blob** | 属会话/短期缓存，对象存储不适合高频读写；现状 localStorage 已足够。若改服务端缓存，应选 KV / 内存，而非 Blob。 |
| 文档 / 台账（CHANGELOG、术语表、tasks、README） | git 文本 | 需版本追溯与评审 | **不适合** | 文本资产走 git，便于 diff、评审与回溯。 |
| 发布说明 / 版本快照 | GitHub Release body | 文本、随版本 | **不适合** | 由 Release 管理，不进对象存储。 |
| 未来扩容素材：多套深浅色/多版本截图、演示 GIF/视频、高清社交图、图片素材库 | 待产生 | 二进制、体积较大、不进 git | **适合（前瞻）** | 二进制大文件、运行时可读取/替换、无需逐行 diff，是 Blob 典型场景。 |
| 未来用户贡献产物：导出的自定义词典文件、打包素材、演示附件 | 待产生 | 运行时上传/生成的文件 | **适合（前瞻）** | 运行时写入对象存储、按 key 读取，避免污染仓库。 |

### 7.2 适合用 Blob 的数据（归纳）
- **二进制大文件**：截图/演示视频/GIF/高清社交预览图，以及后续扩容的素材库。
- **运行时产物**：由页面或脚本动态生成、上传的文件（如导出包、贡献者附件）。
- **不希望进 git 的资源**：体量大、更新频繁、不需要文本级版本追溯的静态资产。

### 7.3 不适合、应留 git 的数据（归纳）
- **源码与词典**：`src/`、`scripts/`、配置、术语表、文档——需要 diff、CI 校验、版本回溯。
- **分发产物**：`dist/vercel-cn.user.js`——走 GitHub Release，保证下载量口径。
- **高频计数 / 会话缓存**：用内存、localStorage 或 KV；Blob 是对象存储，不承担计数与短生命周期缓存。
- **凭据 / 密钥**：任何认证信息绝不明文存入 Blob。

### 7.4 若后续接入 Blob 的建议路径
- **容器与路径**：按用途分前缀，如 `assets/screenshots/`、`assets/og/`、`contributions/`；文件名带版本或哈希，便于缓存失效。
- **引用方式**：静态导出页面可在构建期把 Blob 公开 URL 注入组件，或运行时按 key 读取；素材 URL 不写死进 git。
- **缓存与失效**：图片类配长缓存 + 哈希文件名；替换素材时更新 key，避免旧缓存。
- **口径隔离**：安装脚本与下载量统计仍走 GitHub Release，不与 Blob 资源混用；Blob 仅承载展示素材与运行时产物。
- **凭证边界**：上传/写 Blob 只在服务端或受控 CI 执行，前端不暴露写凭证。

## 8. 决策状态与实施结果（已实施；当前状态以本节为准）

已确认（2026-12-08）：
- 展示页以 Next.js 源码形式承接，源码落点 `src/site/`，与脚本打包源隔离。
- 路由范式：App Router（`app/` 目录）。

已拍板（2026-12-25，见 `docs/tasks.md` §4 T-129）：
1. 渲染形态：**静态导出**（`output: 'export'`）；统计继续客户端取数 + localStorage 缓存兜底，不引入服务端运行时。
2. 迁移范围：**仅 `site/` 展示页**；`docs/index.html`（GitHub Pages）保持独立静态落地页不动。
3. Blob 深度：**仅保留本文件的选型分析，本轮不接入**；现有 70 KB 素材留 git，分发物继续走 GitHub Release 保住下载量口径。

实施结果（2026-12-25，T-129 已归档至 `docs/tasks-done.md` 阶段一百一十一）：`src/site/` 已建成 Next 15 App Router 静态导出工程，`npm run build:site` 产出 `site/`，构建期从根 `VERSION` 与词典实测派生版本 / 计数槽位；规范 §14 / §9 已改写，CI 补 `npm ci --prefix src/site` 与 `npm run build:site`。`docs/index.html` 仍为 GitHub Pages 独立落地页，本轮未接入 Blob。
