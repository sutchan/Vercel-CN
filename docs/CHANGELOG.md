# 变更日志（CHANGELOG）

本项目遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 风格，版本号遵循语义化版本。
版本唯一权威是根目录 `VERSION`；`package.json`、锁文件、构建产物 `@version` 与当前文档版本均由其派生并通过校验对齐。

升版粒度约定（详见[项目规范](./项目规范.md) §10）：

- 新增页面或整批覆盖 → minor（如 0.14.0）
- 零星词条补充、术语修正、缺陷修复 → patch（如 0.15.1）
- 纯文档改动 → 不升版

词条数 / 规则数为该版本发布时 `npm run check` 实测值。

## [0.47.2] - 2027-01-01

### 展示页补抓取入口：robots.txt 与 sitemap.xml

- `scripts/build-site.mjs` 末尾按 `SITE_URL` 生成 `site/robots.txt`（`Allow: /` + `Sitemap:` 声明）与 `site/sitemap.xml`（单页站点，仅列首页，`changefreq=weekly` / `priority=1.0`）；域名继续单点取自 `src/site/lib/site-constants.mjs`，换域名无需改脚本
- `docs/`（GitHub Pages 落地页）补同口径的 `robots.txt` 与 `sitemap.xml`，指向 `https://sutchan.github.io/Vercel-CN/`
- 动机：0.47.1 已把正式域名写进 canonical / OG / JSON-LD，但两个可索引页面此前都没有抓取入口与站点地图，搜索引擎只能靠外链发现
- **版本**：抓取入口补充 → patch，`VERSION` 0.47.1 → 0.47.2；词条规模不变（2429 条 / 78 规则 / 47 子模块）

## [0.47.1] - 2027-01-01

### 展示页回填正式域名与社交元信息

- **正式域名** `https://vercel.appti.cn`（Vercel 生产站点，与仓库 About 的 homepage 同口径，2027-01-01 实测 HTTP 200、已在服务 0.47.x 产物）回填到 `src/site/lib/site-constants.mjs` 的新常量 `SITE_URL`
- `src/site/app/layout.jsx`：加 `metadataBase: new URL(SITE_URL)`（这是 T-164「社交预览图被解析成 localhost」的根因收敛）、`alternates.canonical`、`openGraph.url` 与 JSON-LD `SoftwareApplication.url`，全部指向正式域名；`featureList` 补「支持导入本地自定义词典与导出本页待补模板」
- 导出结果实测：`site/index.html` 含 `og:url` ×2、`rel="canonical"` ×1、正式域名 ×6，`localhost:3000` 0 处；`build-site` 的「不得残留 localhost」断言保持通过
- **文档**：README 部署段落写明当前正式域名与 `SITE_URL` 驱动关系；`llms.txt` 展示页条目给出在线地址；`docs/seo-geo.md` §6.5 的 Website 字段与 About 复核记录刷新（线上 About 仍为「1952 条 / 71 条」）；`docs/项目规范.md` 升 V1.64（§14 待人工项中「site 域名」关闭，新增 `SITE_URL` 单点口径）
- **版本**：metadata 与文档修正 → patch，`VERSION` 0.47.0 → 0.47.1；词条规模不变（2429 条 / 78 规则 / 47 子模块）

## [0.47.0] - 2027-01-01

### 未命中原文收集与待补模板导出

- **新增模块** `src/core/miss-log.js`：记录本页「词典未命中」的原文（首次出现顺序、同原文只记一次），仅存内存、随页面刷新清空、不落盘、不发请求；上限 300 条，只收含字母且长度 ≤ 200 的片段（纯数字 / 纯符号 / 单字符不收集）
- **接线**：`src/core/translator.js` 在规则也未命中时 `missLog.add(src)`；`scripts/modules.mjs` 在 `core/user-dict` 之后登记
- **面板**：「自定义词典」一行增加 `待补` 按钮，导出 `vercel-cn-todo.json`——`{"v":1,"entries":{"原文":{"zh-CN":"","zh-TW":""}}}`，译文留空，填好后直接走同一行的 `导入`；无待补时提示「本页没有待补文案」
- **为什么做**：公开页剩余待补 815 条以价格数字、额度、第三方名与拆句为主（T-165 结论），维护侧边际收益已很低；把「你常看的页面漏了什么」交给用户自助采集，比继续堆词条更有效，且完全不触碰单文件离线契约
- **回归**：`scripts/dom-test.mjs` 新增未命中段——落库 1 条、`a` / `12345` / 超长串被过滤、同原文不重复、模板结构与空译占位、`list()` 与 `count()` 一致、`clear()` 归零
- **文档**：README「功能」行与「自定义词典」小节补 `待补` 说明（含内存态与 300 条上限）；规范升 V1.63（§3 新增未命中收集口径、§4 目录树补文件）
- **版本**：新增用户可见能力 → minor，`VERSION` 0.46.0 → 0.47.0；词条规模不变（2429 条 / 78 规则 / 47 子模块）

## [0.46.0] - 2027-01-01

### 自定义词典（离线导入 / 导出）

- **新增能力**：面板底部新增「自定义词典 · N 条」一行与 `导入` / `导出` / `清空` 三个按钮，用户可用本地 JSON 补自己需要的译文，不必等上游发版
- **新模块**：`src/core/user-dict.js`（localStorage 读回、JSON 校验与合并、用户词条小写索引、导出、清空）与 `src/panel/panel-dict.js`（面板一行 UI、`FileReader` 导入、`Blob` 导出、`confirm` 清空、3 秒提示）；`scripts/modules.mjs` 按 `core/dictionary` 与 `panel/panel-move` 之后登记
- **查询顺序**：`src/core/translator.js` 改为「用户词条 > 内置词条 > 日期本地化 > 动态规则」，用户词条覆盖内置但不改动内置数据；导入后 `clearCache()` 并按当前状态重译整页
- **格式与限额**（已写进规范 §3）：`{"v":1,"entries":{"原文":{"zh-CN":"…","zh-TW":"…"}}}`，独立键 `vercel-cn:user-dict`；总条数 ≤ 2000、落盘 ≤ 512 KB、单条原文 ≤ 200 字符；非法条目跳过并计数，不中断导入
- **还原不受影响**：还原依赖 scanner 记录的页面原文快照，用户词条命中的节点同样能逐字还原（`test:dom` 已断言）
- **回归**：`scripts/dom-test.mjs` 新增自定义词典段——用户词条覆盖内置、繁体命中、关闭还原、导出往返一致、非法 JSON / 缺 `entries` / 空文件被拒且不影响已有词条、清空后回退内置译文
- **文档**：README 增「功能」行与「自定义词典（本地导入 / 导出）」小节（含格式示例与限额）、目录树补两个新模块；`docs/index.html` 事实表补一行；`llms.txt` 关键事实补一条；规范升 V1.62
- **版本**：新增用户可见能力 → minor，`VERSION` 0.45.29 → 0.46.0；词条规模不变（2429 条 / 78 规则 / 47 子模块）

## [0.45.29] - 2027-01-01

### 公开页词典覆盖率回补第二轮

- **新增 `src/dict/coverage-round2.js`**（第 47 个词典子模块、第 44 个业务域模块）承接 41 条简繁词条：定价页套餐对比句与计费项（`Flat Rate CDN` 说明长句、`Included in Flat Rate CDN`、`Vercel Container Registry Image Storage`、`Blob Advanced Operations`、`Scale your app,` / `control your costs` 内联拆片段、`About DeepSeek peak hours`）、FAQ 问句（`How does Vercel calculate usage?`、`Do you offer custom invoicing?`），以及安全页标题句与 FAQ 问句（`AI and agents are creating new ways in ...`、`Does Vercel use subprocessors?`、`Is Vercel TISAX Compliant?`、`flagged a vulnerability:`、`recursion protection`）
- **取证口径**：先用 `npm run coverage` 按「专属待补」排序，再用 `npm run collect -- --url /pricing` / `--url /security` 取逐条入选候选原文；价格数字、`Up to N` 额度、第三方认证名与被内联元素切断的半句一律不收（规范 §9）
- **术语一致性**：`應用程式` / `快取` / `遞迴` / `智慧代理` 按 `docs/术语表.md` 与 `scripts/glossary.mjs` 机械门禁书写；`A new era of building. A new era of risk.` 已由 `coverage-security` 收录，本轮复用既有译文不重复落词条（`check` 的跨模块重复检测拦截过一次重复）
- **抽样用例**：新增 `scripts/samples-coverage-round2.mjs`（36 条，18 组简繁），覆盖长句整段、内联拆片段、aria-label 展示属性与简繁术语一致性，由 `scripts/samples.mjs` 聚合后对 `check` 暴露
- **覆盖率巡检重生成**：`docs/覆盖率巡检.md` 更新为 2027-01-01 实测，13 页待补 815 条（全站通用 24 条），`/pricing` 99/448、`/security` 79/242、`/integrations` 103/214
- **全链路版本与计数同步**：`VERSION` 0.45.28 → 0.45.29，`version:sync` 派生 `package.json` / 锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README / `llms.txt` / `CITATION.cff` / 两个落地页 / `docs/项目规范.md` / `docs/tasks.md` 槽位同步为 2429 条 / 78 规则 / 47 个词典子模块（44 业务域 + 3 动态规则）
- 本次发布同时带上 `[Unreleased]` 中尚未随版本发出的治理修复：T-164（导出产物 localhost 与构建 ID 注释、社交预览图绝对地址、`version:check` 缺命令退出码、`landing-check` / `extract` 防护、`release.yml` 排除 `site/`）与 T-163（`ci-loop` 版本硬编码、硬编码守卫、产物 LF 归一）；`dist/` 与 `site/` 已按这些修复后的脚本重新生成

## [0.47.3] - 2027-01-02

### 自定义词典限额改按 UTF-8 字节，空译模板给出明确提示

- **修复落盘限额口径**：`src/core/user-dict.js` 的 512 KB 判断原先用 `String.length`（UTF-16 字符数），中文每字 3 字节，实际把限额放宽到约 1.5 MB，既与「落盘 ≤ 512 KB」的说明不符，也更容易撞 `localStorage` 配额。现改用 `TextEncoder` 统计 UTF-8 字节（无该 API 时退回字符数），并对外暴露同一口径的 `userDict.byteLen()`
- **修复「待补」模板导入的死胡同**：面板导出的待补模板译文是空串，用户填之前导入，原先只报笼统的「没有可用词条」，看不出该做什么。现改为「译文还是空的：先填 zh-CN 或 zh-TW 再导入」，把 `skipped` 计入提示
- **回归用例**：`scripts/dom-test.mjs` 补 3 组断言（空模板提示文案、汉字 3 字节、字节统计边界），汇总行标出「空模板提示 / UTF-8 字节限额」
- **不影响内置词典与站点**：只动 `user-dict` 与测试，词条规模不变（2429 条 / 78 规则 / 47 子模块）

## [0.47.4] - 2027-01-02

### 集成市场页覆盖率回补第二轮

- **新增 `src/dict/coverage-integrations2.js`**（第 49 个词典子模块、第 45 个业务域模块）：`npm run coverage` 显示 `/integrations` 专属待补 111 / 214，是当前缺口最大的一页。`npm run collect -- --url /integrations` 采出 110 条候选，剔除 78 条集成产品名（Clerk / Neon / Sentry / Supabase / Postgres…）、品牌缩写（CMS / NoSQL / AWS）与被内联元素拆碎的单词（`the` / `to` / `with` / `build,` / `starts.`）后，收录 20 条：3 个分区 aria-label（`About external integrations` / `About native integrations` / `About recently added`）、8 个分类词（`Agents` / `Platforms` / `fullstack` / `marketing` / `transactional` / `secure` / `cold` / `zero`）、4 条整句卡片描述（`The serverless backend for analytics`、`Drop-in authentication and subscription billing that scales with you.`、`PostgreSQL re-engineered for B2B apps`、`DevCycle Flags on Vercel Global Config`）
- **新增 `src/dict/patterns-card.js`**（第 4 个动态规则模块）：`^Open ([A-Z][\w .+-]{0,39})$` → `打开 $1` / `開啟 $1`。集成市场每张卡都有 `Open <产品名>` 的 aria-label（26 个不同产品名），逐条列举既啰嗦又跟不上新产品；边界收紧为「首字母大写 + 无句末标点 + 长度受限」，`Open the dashboard to view logs.` 这类整句不命中，也不会与既有 `Open Source` 词条冲突
- **抽样用例**：新增 `scripts/samples-integrations2.mjs`（24 组），覆盖三条 aria-label、分类词简繁、四条长句、`Open AWS` / `Open Prisma Postgres` / `Open Vercel Web Analytics` 命中，以及两条边界（整句不误译、不与既有词条冲突）
- **规模与产物**：`VERSION` 0.47.3 → 0.47.4，`version:sync` 派生 `package.json` / 锁文件，`build` 重建 `dist/vercel-cn.user.js`（366070 → 367995 B），`build:site` 重导出 `site/`；词条 2429 → **2445**，规则 78 → **79**，子模块 47 → **49**（45 业务域 + 4 动态规则）
- **文档同步**：README（当前版本行、特性图 alt、事实表）、`llms.txt`、`CITATION.cff`、`docs/index.html` 与 `site/` 两页事实表、`docs/seo-geo.md` 口径行、`docs/tasks.md`（新增 T-176、累计数与 About 现成文案）全部对齐到 2445 / 79 / 49
- **顺手修**：`docs/tasks.md` 的 T-172 行版本列在此前的批量替换中被误改成 0.47.4，已改回 0.47.3（规范 §15 记的已知坑，再次命中）
## [0.47.5] - 2027-01-02

### 文档首页覆盖率回补

- **判据**：`/docs` 待补 64 / 265，且这些导航标签与卡片描述被 `/docs` 全部子页复用（`/docs/analytics/limits-and-pricing` 的待补清单与首页高度重合），补一次覆盖整片文档区
- **新增 `src/dict/coverage-docs2.js`**（15 条）：分组导航与无障碍标签（`Build with AI`、`Fundamentals`、`Vercel Documentation`、`Vercel docs`、`Vercel for Platforms`、`install Vercel CLI`），AI 分组卡片描述 5 条（`Build AI agents, integrate language models, and deploy AI-powered apps.`、`Build AI apps with streaming, tool calling, and structured output.`、`Build durable backend agents with the open-source eve framework.`、`Build durable, observable apps and agents with the Workflow SDK.`、`Build MCP servers that let agents call your APIs and tools.`），基础设施分组卡片描述 4 条（缓存 / 认证与防火墙 / 预览与生产的 URL 保护 / 无 CAPTCHA 防机器人）
- **不收**：SDK 与产品名（Workflow SDK、Flags SDK、Queues SDK、Vercel Blob、Vercel Drop、Vercel MCP、Vercel SDK、Delivery Network、Token Pass、Drives、MCP、Chat SDK、REST API）、语言/框架名（Nuxt、SvelteKit、Nitro、FastAPI、Tanstack Start、Turborepo）、社媒名（LinkedIn、YouTube、Instagram）、日期（`Dec 23, 2026` 由 translator 的日期本地化处理）与更新日志标题 5 条
- **回归**：新增 `scripts/samples-docs2.mjs`（27 组），校验简繁术语（建置 / 智慧代理 / 串流 / 快取 / 身分驗證 / 伺服器 / 合規）与四条整句译文
- **规模与产物**：2460 条词条 / 79 规则 / 50 子模块（46 业务域 + 4 动态规则），`dist/vercel-cn.user.js` 367995 → 370883 B；`/docs` 待补从 64 降到 44，剩余全为产品名与更新日志标题（按设计不译）
- **版本全链路**：`VERSION` 0.47.4 → 0.47.5，`version:sync` 派生 `package.json` / 锁文件，`build` / `build:site` 重建；README / `llms.txt` / `CITATION.cff` / 两页事实表 / `docs/seo-geo.md` / `docs/tasks.md` 全部对齐
## [0.47.6] - 2027-01-02

### 安全页覆盖率回补，认证徽标改规则

- **判据**：`/security` 待补 73 / 242；其中 `High` / `Critical` 这类风险等级是安全评审表格里成列出现的界面文案，`X certification` 徽标 alt 有 6 个，都是「补一次管一片」的类型
- **新增 `src/dict/coverage-security2.js`**（14 条）：风险等级与状态（`High` / `Critical` / `Bot` / `abnormal`）、区块入口（`Vercel Security Review`、`subprocessors page`、`Build a customer portal with sign-in and payments`）、FAQ 问句 1 条与 FAQ 答句 7 条（页面把 `<a>` 内联在句中导致抓取被切成前后两段，逐段独立成立才收）
- **新增 `src/dict/patterns-cert.js`**：`^([A-Z0-9][A-Z0-9 ]{0,24}?) certification$` → `$1 认证` / `$1 認證`，一次覆盖 SOC 2 / ISO 27001 / ISO 42001 / PCI DSS / HIPAA / GDPR / DPF 六个徽标；认证名限定为「全大写字母与数字」，`We finished the certification` 这类整句不命中
- **发现并修掉的规则缺陷**：首版规则写成 `^([A-Za-z][\w .+-]{0,30}) certification$`，抽样用例 `We finished the certification` 直接被译成「We finished the 认证」——放宽到任意英文单词开头就会把整句误判成认证名。规则收紧后该用例回到 `null`（不译）
- **不收**：认证与合规名（SOC 2、ISO 27001、ISO 42001、PCI DSS、HIPAA、GDPR、DPF、OWASP Top 10、OIDC Federation、S3）、厂商名（Datadog、Splunk、Socket、Arcjet、Snyk、Wiz、Panther）、SDK / 框架名、示例域名与文件名（`churn.ipynb`、`churn.vercel.app`、`SYN3TM.`）
- **规模与产物**：2477 条词条 / 80 规则 / 52 子模块（48 业务域 + 4 动态规则），`dist/vercel-cn.user.js` 370883 → 374851 B
- **版本全链路**：`VERSION` 0.47.5 → 0.47.6，`version:sync` / `build` / `build:site` 重建，README / `llms.txt` / `CITATION.cff` / 两页事实表 / `docs/seo-geo.md` / `docs/tasks.md` 全部对齐
## [0.47.7] - 2027-01-02

### 定价页覆盖率回补第三轮，额度与起价改规则

- **判据**：`/pricing` 仍是最大缺口（84 条候选），其中 `Up to 10 / 250 / 3 / 40 / 75` 与 `Starting at $X per 1K/1M` 这类额度句成列出现，价格一变就要改词条，属规则而非词条的活
- **新增 `src/dict/coverage-pricing-3.js`**（21 条）：额度说明（`$20 of included usage credit`、`Plus $20/mo`、`then $250 for unlimited overrides`、`improved function defaults`、`flat-rate CDN pricing docs`、`OWASP Core Ruleset (managed)`）、内联拆片段 9 条（`in our documentation`、`Learn more about usage in our`、`to learn more.` 等）、长句 6 条（缓存与函数用量、Fluid compute、自助扩容、支出可观测、Token Pass 计费）
- **新增 `src/dict/patterns-quota.js`**：`^Up to ([\d,]+)$` → `最多 $1`；`^Starting at \$([\d.]+) per (1[KMB])$` → `每 $2 起价 $X`，数字与货币原样保留
- **发现并修掉的模板缺陷**：译文写成 `每 $2 起价 $$1`，`String.replace` 把 `$$` 当字面 `$`、紧跟的 `1` 当普通字符，金额直接退化成「$1」。正确写法是 `$$$1`（`$$` → 字面 `$`，`$1` → 分组一）；两条抽样用例同时红才暴露，已写进规则文件头注释
- **不收**：模型名（DeepSeek V4.1 Flash、GLM 5.3 / 5.4、Kimi 3.1、Ergo 1.0）、SDK / 产品名、6 个认证与合规名、文档锚点路径与纯价格碎片（`$5/mo`、`here`、`up to`、`if all spent off-peak or $`）
- **规模与产物**：2498 条词条 / 82 规则 / 54 子模块（48 业务域 + 6 动态规则），`dist/vercel-cn.user.js` 374851 → 378902 B
- **版本全链路**：`VERSION` 0.47.6 → 0.47.7，`version:sync` / `build` / `build:site` 重建，README / `llms.txt` / `CITATION.cff` / 两页事实表 / `docs/seo-geo.md` / `docs/tasks.md` 全部对齐
## [0.47.8] - 2027-01-02

### 企业方案页与模板库覆盖率回补

- **企业方案页（58 条候选）**：新增 `src/dict/coverage-enterprise2.js`（11 条）——企业版能力分组标题（`Enterprise Governance` / `Enterprise Performance` / `Enterprise Support` / `Enterprise-grade compliance`）、`24/7/365 SLA response times`、描述片段（`built into every deployment`、`Enterprise control,`、`guardrails`、`inherited`）、`How can we help?` 与 `Software Engineering Manager`。客户 logo 名、产品名、SQL 关键字与字段名（`GROUP BY` / `SUM` / `WHERE` / `MAX` / `AVG` / `source_path`）、示例域名与真实人名一律不收
- **模板库（48 条候选）**：其中 42 条是模板名与 `<模板名> thumbnail` 的 alt——模板名是产品名不译，只译后缀。新增 `src/dict/coverage-templates.js`（4 条整句描述：Slack 知识助手、eve 聊天应用、eve 编码智能体、多租户 Next.js 模板）
- **新增 `src/dict/patterns-thumb.js`**：一条规则覆盖全部缩略图 alt，模板新增时无需再补词条
- **规则边界被抽样用例逼着收紧**：首版要求「首字母大写」，`eve Web Chat thumbnail`（小写开头）直接漏掉；改成无条件匹配又会把 `open the thumbnail` 译成「open the 缩略图」。最终口径是「前缀不含 the/a/an/of/to/in/on/at/for/and/with」——既能覆盖 `eve …` / `Hume AI - …` 这类名字，也不命中普通句子
- **规模与产物**：2513 条词条 / 83 规则 / 57 子模块（50 业务域 + 7 动态规则），`dist/vercel-cn.user.js` 378902 → 382007 B
- **版本全链路**：`VERSION` 0.47.7 → 0.47.8，`version:sync` / `build` / `build:site` 重建，README / `llms.txt` / `CITATION.cff` / 两页事实表 / `docs/seo-geo.md` / `docs/tasks.md` 全部对齐
## [0.47.9] - 2027-01-02

### 登录 / 注册 / 新建项目 / 联系页回补

- **三个流程页（`/login` 6 + `/signup` 18 + `/new` 4 条候选）**：新增 `src/dict/coverage-auth.js`（11 条）——登录方式后缀（`with Passkey` / `with SAML SSO` / `Continue with ChatGPT`）、`Vercel logo`、`Vercel Terms of Service`、注册页片段（`is just a sign-up away.` / `continuing with a sign-up method` / `from design to live` / `to two patent-pending products`）、`continuing with a Git provider`
- **联系页（23 条候选）**：21 条是产品名与社媒品牌名（AWS / BigQuery / Instagram / LinkedIn / YouTube / Nuxt / SvelteKit / Turborepo / Nitro / FastAPI / 各 SDK / `Is Agentic`），按口径不译；新增 `src/dict/coverage-contact.js` 只补 `More ways to connect` 与页脚状态条
- **页脚状态条**：`Vercel Status: Loading status...` / `Vercel Status: All systems operational` 是「服务名 + 状态」拼成的 aria-label，状态文案本身在 `common.js` 有词条但整串命中不了。先试了 `^Vercel Status: (.+)$` 规则切前缀——规则替换不会对分组递归翻译，`$1` 仍是英文，**方案作废**；改回两条整串词条（`patterns-status.js` 已删除）
- **去重收获**：联系页四条渠道简介、新建项目页三条说明此前已在 `coverage-integrations.js` / `console.js` / `nav.js` 收录，`check` 的跨模块重复检测直接拦下，避免了 8 条冗余词条
- **规模与产物**：2526 条词条 / 83 规则 / 59 子模块（52 业务域 + 7 动态规则），`dist/vercel-cn.user.js` 382007 → 383637 B
- **门禁**：`check` / `glossary` / `version:check` / `test:dom` / `check:landing`（v0.47.9）全绿
## [0.47.10] - 2027-01-02

### 更新日志页：AI Gateway 上线公告句式规则化

- **`/changelog` 41 条候选**：其中 34 条是产品名（AWS / Nuxt / SvelteKit / Turborepo / 各 SDK / `Is Agentic`）、作者人名与职位、采集噪声串，按口径不译；剩 7 条是同一句式的不断复用
- **新增 `src/dict/patterns-gateway.js`（3 条规则）**：`X now available on AI Gateway` / `X now available on Y in AI Gateway` / `X now available in public beta on AI Gateway.` 三条从具体到宽泛排列——带句号的那条必须排最前，否则句尾句号会被吞；`(?: (?:is|are))?` 可选组负责吃掉系动词，避免译出「Auto Routing is 现已…」
- **新增 `src/dict/coverage-changelog.js`（6 条）**：`Vercel Drives are now accessible without a Sandbox`、`MCP Observability now shows response sizes`、`Member of Technical Staff`、`Software Engineer`、`Search results`、`system`
- **边界用例**：`Now available on AI Gateway`（无主语）与「少一个句号的 public beta 句」都不命中——后者 ` now available` 只出现一次，落不到任何一条规则，宁可不译
- **规模与产物**：2532 条词条 / 86 规则 / 61 子模块（53 业务域 + 8 动态规则），`dist/vercel-cn.user.js` 383637 → 385161 B
- **门禁**：`check` / `glossary` / `version:check` / `test:dom` / `check:landing`（v0.47.10）全绿
## [0.47.11] - 2027-01-02

### 首页营销文案回补

- **首页 27 条候选**：新增 `src/dict/coverage-home2.js`（10 条）——首屏标语（`Drop to deploy` / `To ship apps and agents` / `For coding agents to ship apps and agents automated by agents.` / `to deploy in their native language, with Vercel's API, CLI, MCP, and Skills.` / `in Sandboxed VMs, with durable backends, powered by 400+ models.`）、智能体专区（`Build agents and run them on Vercel's agent stack.` / `Build agents on infrastructure that thinks like them` / `who autonomously investigate errors, plan fixes, and open PRs.`）、客户数片段 `companies on Vercel.`、产品演示台词一条
- **跨段拼接的片段一律不收**：`Mintlify powers documentation for over 20,000`、`Notion powers millions`、`Zapier serves over 100 million` 都是被 `<span>` 把数字切开的半句，硬译会拼出「20,000 家公司运行在」这种断句
- **术语门禁拦下 4 条**：zh-TW 里「智能體」必须写作「智慧代理」，繁体侧统一后再过检
- **规模与产物**：2542 条词条 / 86 规则 / 62 子模块（54 业务域 + 8 动态规则），`dist/vercel-cn.user.js` 385161 → 387377 B
- **门禁**：`check` / `glossary` / `version:check` / `test:dom` / `check:landing`（v0.47.11）全绿
## [0.47.12] - 2027-01-02

### 采集报告分层：待补候选从每页 40+ 条收敛到 0

- **问题**：`npm run collect` 每轮都把品牌名、SQL 关键字、示例域名、作者人名、句中片段混进「待补候选」，`/enterprise` 46 条、`/docs` 47 条里真正需要判断的只有个位数，导致每轮都在重复复核同一批不该译的串
- **新增 `scripts/no-translate.mjs`**：把口径写成可执行判定——品牌 / 产品 / SDK 名（含 logo 的 aria-label）、全大写 SQL 关键字、全小写字段名、示例域名、作者行（`Name, Name, and 1 other`）、句中片段，另加「规则或本地化已覆盖」一类
- **`scripts/collect.mjs`** 报告拆成两段：`待补候选`（需人工判断）与 `已知不译（附归类与来源）`；摘要与 CLI 输出同步显示两个数字
- **实测收敛**：`/enterprise` 46 → 0、`/docs` 47 → 0、`/new` 1 → 0、`/login` 0、`/contact` 0、`/changelog` 17 → 3、`/` 27 → 5、`/signup` 13 → 4；剩余待补集中在 `/pricing` 34、`/security` 29、`/templates` 23，下一轮再分类
- **补掉一个真实缺口**：`December 16, 2026` 这类「全称月份 + 日 + 年」内置日期本地化不认（只认三字母缩写），新增 `src/dict/patterns-date-full.js` 12 条规则；缩写仍归引擎，规则只写全称，避免同一串走出两种译文
- **补 3 条词条**：`Continue with Claude`、`By`、`Features`
- **规模与产物**：2545 条词条 / 98 规则 / 63 子模块（54 业务域 + 9 动态规则），`dist/vercel-cn.user.js` 387377 → 388883 B
- **门禁**：`check` / `glossary` / `version:check` / `test:dom` / `check:landing`（v0.47.12）全绿
## [0.47.13] - 2027-01-02

### 采集待补全站归零：补两条规则、放开一处缩略图口径

- **`/pricing` 34 条待补**：`Up to N` / `Starting at $X per 1K/1M` 早已有规则，是 `collect` 的「已覆盖」判定漏了它们；新增 `$X/mo` 月价规则（模板 `$$$1/月`，`$$` 是字面 `$`）
- **`/security` 29 条待补**：`<认证名> certification` 这类徽标 alt 早由 `patterns-cert` 覆盖（同样补进判定）；公司 logo alt 与合规缩写（`ISO 27001` / `OWASP Top 10` / `OIDC Federation` / `SOC 2 Type 2`）归 brand；补 1 条真实整句（Snowflake 流失分析那段）
- **`/templates` 23 条待补**：`<模板名> thumbnail` 由 `patterns-thumb` 覆盖；但 `Express on Bun thumbnail`、`Hono on Bun thumbnail` 暴露了规则口径问题——模板名本身含介词 `on`，被负向断言挡住。**放开 `on`**（`open the thumbnail` 仍靠 `the` 挡住），并补两条抽样用例
- **`BARE_DOMAIN` 有回溯缺陷**：`(\.[a-z0-9-]+)+` 至少吃一段导致 `dataprivacyframework.gov` 判不出来，改 `*` 并补 URL 路径判定（`vercel.com/docs/plans/...#monthly-credit`）
- **补 1 条词条**：`with Email →`
- **结果**：13 页采集待补全部归零（`/pricing` `/security` `/templates` `/docs` `/enterprise` `/new` `/login` `/contact` `/signup` `/changelog` `/` 等），剩余只有「已知不译」清单
- **规模与产物**：2547 条词条 / 99 规则 / 63 子模块，`dist/vercel-cn.user.js` 388883 → 389515 B
- **门禁**：`check` / `glossary` / `version:check` / `test:dom` / `check:landing`（v0.47.13）全绿
## [0.47.14] - 2027-01-02

### 覆盖率口径修正：把「不该译」从分母里剔除，并统一比对口径

- **两个数字长期偏低的原因**：① `coverage` 的分母把品牌名、SQL 关键字、示例域名、句中片段都算成缺口；② 采集文本与词典键的归一化不一致——页面上的 `companies on Vercel.` 会被归成 `companies on vercel`，而词典键是带句号的原文，两边永远对不上，已收录的整句照样报缺口
- **新增 `scripts/text-key.mjs`**：小写 → 折叠空白 → 去尾标点，`coverage` 与 `dict-store`（`collect` 也走它）共用同一份实现，避免口径漂移
- **`coverage` 接入不译分类**：品牌 / SQL / 字段名 / 域名 / 句中片段 / 规则已覆盖的分母剔除，逐页与整体输出「覆盖率」
- **修正后的真实数字**：13 页巡检，待补 114 条，**可译串覆盖率 1855/1969 = 94.2%**（剔除不译 398 条）；`/` `/pricing` `/enterprise` `/security` `/login` `/contact` `/new` 等页面缺口归零
- **剩余集中两页**：`/integrations` 76/214 = 62.2%（集成目录，多为 `PostgreSQL` `Prisma` 这类产品名，需按口径分类）、`/docs/analytics/limits-and-pricing` 38/326 = 87.1%（含真实整句片段）
- `docs/覆盖率巡检.md` 用新口径重新生成
- **门禁**：`check` / `version:check` / `test:dom` / `check:landing`（v0.47.14）全绿
## [0.47.15] - 2027-01-02

### 覆盖率口径二次修正：比对键统一 + 半句识别，全站可译串达标 100%

- **`collect` 与 `coverage` 终于同口径**：`scripts/extract.mjs` 的比对键改用 `toKey()`（此前只做小写、不去尾标点），`/integrations` 的待补从 99 条掉到 1 条——其中 98 条是「已收录整句被误判为缺口」的假缺口
- **不译判定的结构性扩充**（`scripts/no-translate.mjs`，只影响采集/覆盖率报告，不改运行时）：
  - 集成目录的 40 余个产品名进 `brand`（`PostgreSQL` `Prisma` `Neon` `Clerk` `Sentry` `Together AI`…）
  - `Open <产品名>` 与 `$X trial credit` 计入「规则已覆盖」，与 `patterns-card` / `patterns-quota` 保持同一份口径
  - 新增四条半句启发：全小写碎片、结尾悬空在虚词上、小写开头的多词串、以品牌名收尾——文档正文被行内链接切开的半句不会再被当成待补词条
- **新增小写起始的卡片规则**：`Open fal` 这类产品名本身小写的卡片此前退回英文，`patterns-card` 补第二条规则（负向断言挡住 `Open the dashboard to view logs.` 与 `Open menu`）
- **文档页回补 4 条**：`On this page` → 「本页内容」、`N/A`、`Pro trial ends`、`Vercel charges Pro teams for collected events…` 整句
- **巡检结果**：13 页待补 0，可译串覆盖率 **1856/1856 = 100%**（剔除不译 508 条）；`/integrations` 与 `/docs/analytics/limits-and-pricing` 双双归零
- **规模**：2551 词条 / 101 规则 / 64 子模块，产物 390472 B
- **门禁**：`check` / `version:check` / `test:dom` / `check:landing` / `perf` / `glossary` 全绿；`check:channels` 因本机到 GreasyFork 超时无法判定（环境限制，与代码无关）
## [0.47.16] - 2027-01-02

### 公开页扩容：巡检从 13 页扩到 25 页，AI / 智能体营销页补词归零

- **`scripts/urls.mjs` 新增 12 个公开页**（均实测 HTTP 200 可匿名抓取）：`/ai` `/agent` `/v0` `/customers` `/blog` `/frameworks` `/docs/cli` `/docs/rest-api` `/docs/storage` `/domains` `/deployments` `/contact/sales`
- **新增三个词条子模块**：
  - `dict/coverage-ai.js`：AI 产品页 53 条（首屏标语、四段式能力、场景描述、按钮、无障碍标签、客户证言署名、首屏插画 alt）
  - `dict/coverage-agent2.js`：智能体产品页 73 条（首屏、能力细节、演示对话、操作按钮、完整 FAQ）
  - `dict/coverage-agent3.js`：页面用排版弯引号（`I’ll`），直引号键收录后仍会漏，补弯引号变体
- **`no-translate` 补演示噪声分类**：时间戳（`6:51 PM`）、commit 哈希、频道名（`# eng-alerts`）、状态码（`5xx`）、文件名与目录（`agent.ts` / `schedules/`）、演示人名，以及客户 logo 的 aria-label 品牌
- **结果**：`/ai` 与 `/agent` 待补全部归零（`/ai` 163 条已收录、`/agent` 177 条）；其余新增页缺口已进入报告，按页分批推进
- **规模**：2685 词条 / 101 规则 / 67 子模块（58 业务域 + 9 动态规则），产物 414203 B
- **门禁**：`check` / `version:check` / `test:dom` / `check:landing` / `perf` / `glossary` 全绿
## [0.47.17] - 2027-01-02

### 客户案例页补词：logo 品牌统一分类，故事标题与页面文案归零

- **新增规则 `dict/patterns-story.js`**：客户案例卡的 aria-label 是 `Read <客户名> story`，客户会持续新增，只译句式（`阅读 <客户名> 案例`），并用负向断言挡住 `Read this story` / `Read a story about Vercel`
- **客户 logo 不再算缺口**：`no-translate` 新增 `LOGO_ALT` 判定（无空格驼峰 alt，如 `AceSouthern`、`CanadianNationalRailway`），并把 44 个客户品牌的 aria-label 并入 `brand`
- **新增 `dict/coverage-customers.js`**：页面文案（客户案例 / 深受领先团队信赖 / 查看全部案例 / 上下一个案例）、6 个行业分类标签、8 条客户故事标题、3 条客户证言（直引号与排版弯引号两种写法都收）
- **该页的固有限制**：证言按访问随机轮换，无法静态收敛到 0；本轮抽到 3 条已收录，剩余 1–2 条属随机未覆盖内容，报告里如实保留，不做口径规避
- **结果**：`/customers` 待补从 93 条降到 1–2 条（logo 与规则覆盖全部归零）
- **规模**：2710 词条 / 102 规则 / 69 子模块，产物 419135 B
- **门禁**：`check` / `version:check` / `test:dom` / `check:landing` / `perf` / `glossary` 全绿
## [Unreleased]

### 性能基线进 CI（不升版，2027-01-02，T-173）

- **新增 `npm run perf`（`scripts/perf.mjs`）**：词典已 2429 条 / 78 规则 / 47 子模块，此前没有任何手段回答「这一轮补词后翻译变慢了吗」。脚本在 `vm` 沙箱加载核心模块（不挂 MutationObserver、不用 jsdom），拼 1200 次查询的工作集（抽样命中句与未命中长句 2:1），分别测索引构建、冷缓存、热缓存；`--json` 出机读结果
- **实测基线**：冷缓存约 39–43 ms（0.033 ms/次，命中 800）、热缓存约 30–34 ms（0.025 ms/次）、索引构建约 2 ms——现有规模下纯翻译链路不是瓶颈
- **阈值只拦量级退化**：冷缓存 ≤ 6000 ms、热缓存 ≤ 1500 ms（对应 1200 次查询），刻意留出两个数量级余量，只防「算法退化到 O(n²)」这类问题，不做毫秒级性能门禁，避免 CI 机器差异造成随机红
- **进 CI**：`check.yml` 在 `check:landing` 之后、`channels` 自检之前加一步 `npm run perf`；规范 §9 第 9 条与 §10.3 的 CI 顺序同步；README 开发命令补 `npm run perf`
- 只动治理脚本、workflow 与文档，`src/`、词典、`dist/`、`site/` 均未变，版本保持 0.47.3

### 渠道巡检真跑通：GreasyFork 403 回退与字节口径修正（不升版，2027-01-02，T-171）

- **验证前任一版都没真正跑过比对**：把 `check:channels` 搬进 CI 后发现 Actions 也被 Cloudflare 挡——`greasyfork.org/scripts/610969.json` 返回 **HTTP 403**（换浏览器 UA 无效），门禁每天只降级告警，等于仍没起作用
- **回退到更新地址取判据**：`scripts/channels-check.mjs` 新增 `getText` / `parseUserJs`，JSON 被拦时改拉 `update.greasyfork.org` 的脚本文本（脚本管理器真正下载的地址），从文件头解析 `@version` / `@namespace`；两条都失败才算「不可达」，报错信息带上各自原因（`通道 + HTTP 状态码 / 超时码 / 非 JSON`）
- **实测结论：GreasyFork 版本其实一直是同步的**：回退生效后首次比对只报 1 处差异——`GreasyFork 产物字节 365886 ≠ 本地 365642`（差 244 B），版本号并无落后。差异来源是 GreasyFork 会改写同步过去的文件，不是分叉信号
- **字节口径收紧为「有条件比对」**：更新地址路径不再参与字节比对（返回 `size: null` + `observed`），表格标注「未比（更新地址，托管副本改写字节：N B）」；统计 JSON 可用时仍做严格字节比对
- **诊断可读性**：workflow 在 exit 1 时把差异逐条挂成 `::error::` 注解，无需登录即可在 API / PR 界面看到谁落后；`--json` 增 `forkVia` 标明 GreasyFork 走了哪条通道；`--self-test` 增 `parseUserJs` 样例（CRLF 归一到 LF）
- 只动治理脚本与文档，`src/`、词典、`dist/`、`site/` 均未动，版本保持 0.47.2

### 渠道巡检转无人值守（不升版，2027-01-01，T-170）

- **问题**：`check:channels` 是唯一能发现「GitHub 与 GreasyFork 两条发布链分叉」的检查，但它需要公网、本机到不了 `greasyfork.org`（恒 exit 2），`check.yml` 里也没有这一步——结果是这项检查从未在任何地方真正执行过，2026-12-09 那次「连续 12 个版本只提交未打标签」的历史教训仍然只能靠人记得手动跑
- **修复（把门禁搬到有公网的地方）**：新增 `.github/workflows/channels.yml`，每次推送与每天 09:00（UTC+8）在 Actions 里跑 `check:channels -- --ci`，并支持 `workflow_dispatch` 手动触发。与 `check.yml` 分开的原因：需要外网，站点抖动不应把主门禁带红
- **`--ci` 模式区分「已提交未发布」与「真分叉」**：先改 `VERSION` 提交、后打标签是正常中间态，此时本地版本同时领先 GitHub 与 GreasyFork → 只输出告警、退出码 0；两渠道已跟上却仍不一致，或 GreasyFork `namespace` 不再指向本仓库 → 退出码 1；任一站点不可达（exit 2）在 workflow 里降级为 `::warning::`，不判失败
- **`--self-test` 防口径被改坏**：抽出 `cmpVersion`（只比 `x.y.z` 数字段、缺失段按 0、去 `v` 前缀）并加 7 组不触网用例，`check.yml` 增一步 `check:channels -- --self-test`，本机与 CI 均可跑
- **文档对齐**：规范 §9 门禁与人工触发段、§10.3 CI 顺序、§10.4 渠道约束升 **V1.66**；`docs/发布流程.md` §4.E 增「无人值守的三方巡检」、§5 说明本机 exit 2 时以 CI 结论为准
- 只有治理脚本、workflow 与文档变化，`src/`、词典、`dist/`、`site/` 均未动，版本保持 0.47.2

### 站点产物与工具链修复（不升版，2027-01-01，T-164）

- **修复导出产物残留 `localhost:3000`**：`scripts/build-site.mjs` 的后处理只作用于 `index.html`，`404.html` 与 RSC 载荷 `index.txt` 仍带 Next 构建 ID 注释与 `http://localhost:3000/assets/social-preview.png`（线上 404 页与分享卡片因此指向本机地址）。现改为遍历导出目录全部 HTML / TXT 统一处理，并在构建末尾断言目录内不残留 `localhost:3000`，残留即失败
- **修复社交预览图地址**：`src/site/app/layout.jsx` 的 OG / Twitter 图改为 `src/site/lib/site-constants.mjs` 新增的 `SOCIAL_IMAGE_URL`（`raw.githubusercontent.com` 仓库绝对地址，与 `docs/index.html` 同口径）。根因是静态导出未设 `metadataBase`，相对路径一经 Next 解析就变成 localhost；改绝对地址后不再依赖部署域名，`twitter:image` 也不再从 OG 派生
- **修复 `version:check` 静默成功**：`node scripts/version.mjs` 缺命令或命令拼错时原先直接走到文件末尾、`exit 0`，`npm run` 里漏写 `check` 会被当成已校验。现仅直接执行时解析命令，未知命令打印用法并 `exit 2`；同时把 CLI 收进 `runCli()`，`check.mjs` 导入本模块不再触发退出
- **修正两处诊断与防护**：`scripts/landing-check.mjs` 的旧仓名报错文案原写「仍含旧仓名 sutchan/Vercel-CN」（写成现名，自相矛盾）改为 `Vercel-cn`；`scripts/extract.mjs` 对无 `body` 的空文档 / 片段先返回空表，避免 `createTreeWalker(null)` 中断整轮采集
- **发布门禁与 `site/` 口径对齐**：`release.yml` 的 `git diff --exit-code` 原未排除 `site/`，而 `check.yml` 已声明 Next 静态导出（RSC flight 载荷分段在 Windows / Linux 间不稳定）无法字节级复现，打标签发布时会因 `site/` 抖动误判失败；现与 `check.yml` 同口径排除。同源口径写进规范 §14：`site/` 不承诺字节级可复现，语义一致性由 `check:landing` 与 `version:check` 保证
- 只有 `src/site/` 与治理脚本变化，油猴脚本源码与词典未动，`dist/` 无漂移，版本保持 0.45.28

### 更新链路脚本审查修复（不升版，2027-01-01，T-163）

- **修复 `scripts/ci-loop/config.mjs` 版本号硬编码**：`VERSION` 原为字面量 `'0.45.27'`，`VERSION` 升到 0.45.28 后 `reports/ci-loop/stopped.json` / `latest.md` 一直写旧版本，请求 GitHub / Vercel 的 `User-Agent` 也停在旧版，而槽位校验只扫仓库内的 13 个展示槽位、扫不到 `scripts/`，属静默漂移。现改为读取根目录 `VERSION`（非法或缺文件回退 `unknown`），并把「禁止脚本内硬编码 `const VERSION = 'x.y.z'`」做成 `version:check` 的机械守卫
- **修复 Windows 检出导致 `check:channels` 假红**：`dist/vercel-cn.user.js` 无 `.gitattributes` 属性，`core.autocrlf=true` 的本机会把它检出成 CRLF，本地字节 352480 B 与仓库内（LF）的 Release 附件 347154 B 差 5326 B，三方比对恒报「产物字节 ≠ 本地」。现把该产物钉为 `text eol=lf`，并让 `channels-check.mjs` 统计本地字节前先做 CRLF→LF 归一，已存在的 CRLF 旧克隆也不会误报
- **修正 `docs/发布流程.md` 的自检路径**：`cd E:\Github\Vercel-cn` 与实际仓库目录 `E:\Github\vercel-cn` 大小写不符，已改；§4.E 补一句「本地字节按 LF 归一统计」
- 只动治理脚本与文档，`src/`、词典、`dist/` 与 `site/` 均无变化，版本保持 0.45.28

### 巡检自动化（不升版，治理）

- **新增 `scripts/coverage.mjs`（`npm run coverage`）**：按 `scripts/urls.mjs` 的公开页清单抓取，剔除纯符号 / 数字 / 虚词并把同一文案在多页重复出现的情况单列为「全站通用」，再按「专属待补」降序输出 Top N，回答「下一轮先补哪几页」。与 `collect.mjs` 分工：collect 出逐条候选（取证用），coverage 出按页结论（排期用）。报告默认只写 `.tmp/coverage/coverage.md`，`--save` 才写 `docs/覆盖率巡检.md`；全部页面抓取失败时退出码 1，避免把网络异常误读成已覆盖。首跑实测：13 个公开页共 1233 条待补，`/pricing` 185/441 最缺口
- **新增 `scripts/channels-check.mjs`（`npm run check:channels`）**：一次比对本地 `VERSION` + `dist/vercel-cn.user.js` 字节数、GitHub `releases/latest` 的 `tag_name` 与附件字节、GreasyFork `610969.json` 的 `version` / `code_size`，并校验 GreasyFork `namespace` 指向 `sutchan/Vercel-CN`。退出码 0 一致 / 1 不一致 / 2 网络不可达（不得当成通过）。Node 的 `fetch` 不读系统代理，Windows 下脚本自动从注册表取 `ProxyServer` 并以 `--use-env-proxy` 自我重启——这是本机 greasyfork.org 直连超时、curl 与裸 fetch 均 `UND_ERR_CONNECT_TIMEOUT` 而 PowerShell 走系统代理能通的根因
- **两项都不进 CI**：依赖外网抓取，站点抖动会让每次 push 变成随机失败；定位是发布后验证与周期巡检（规范 §9「人工触发门禁」段、`docs/发布流程.md` §4.E / §5）
- 巡检快照入库：[`docs/覆盖率巡检.md`](./覆盖率巡检.md)（`npm run coverage -- --save` 生成，2026-12-20 首版），作为下一轮补词排期依据
- 版本保持 0.45.19：纯开发工具与文档改动，无词条 / 界面 / 产物变化

### 发布流程文档校准（不升版，2026-12-26）

- `docs/发布流程.md` §5.4 记录 GreasyFork webhook 实测结论：GitHub `ping` / `push` 投递与直接 POST 均返回 403（用户 ID 与代理已排除），该自动同步方式当前不可用，测试 webhook 已删除；改用管理页「更新设置并立即同步」或手动更新后以 `npm run check:channels` 回验。纯文档改动，版本保持 0.45.23

### 文档体系梳理（不升版，2026-12-26，T-161）

- 新增 `docs/README.md` 文档总索引：按「规范与门禁 / 任务与进度 / 发布与巡检 / 方案档案 / 社区与协作 / 机器可读与公开落地页」分类列出全部文档与职责，给出新用户 / 贡献者 / 发布者三条阅读路径，明确本文件与 GitHub Pages 公开落地页 `docs/index.html` 的职责区分；`README.md`、`docs/项目规范.md` §2 与 `llms.txt` 三处互指
- 全量校准现行实现口径：`README.md` 与 `PROMPT.md` 的 `src/site/` 源码 / `site/` 产物 / `build:site` 与 CI 门禁步骤；`docs/发布流程.md` 的单一 `check` job、示例版本占位化与派生 / 人工同步槽位划分；`docs/项目规范.md` 升 V1.57（§2 文档体系表补全、§7 规则顺序、§10.1 13 槽位精确归属、§10.3 CI 顺序、抽样用例归属 `scripts/samples-*.mjs`）；`docs/seo-geo.md` 与 `docs/nextjs-migration.md` 标注历史快照定位并统一仓库现名 `sutchan/Vercel-CN`；`.github/` 社区文件同步项目全名与自检项
- `scripts/glossary.mjs` 术语机械门禁由 5 条扩至 30 条（繁体 15 条 + 简体 15 条，逐条对应 `docs/术语表.md` 口径），繁「項目」条目义等同形合法用法不进机械门禁，覆盖范围与人工约定边界写入 `docs/术语表.md`；既有 2378 词条 / 78 规则实测零误伤
- `docs/tasks.md` §4 登记「GitHub 仓库 About 需人工更新为 2378 条词条 / 78 条规则」待办；T-161 已归档至 `docs/tasks-done.md` 阶段一百一十八
- 纯文档治理与术语门禁扩展，词条 / 界面 / 产物无变化，版本保持 0.45.27

## [0.45.28] - 2027-01-01

- 依据用户登录态截图（`/sut/rust-fancyzones/settings/general`）补齐项目设置通用页漏译：根因是 Vercel 将 `team`、`Chrome extension`、`toolbar in production`、`Vercel Toolbar`、`.vercel.app`、`Pro plan`、`per month`、`Team Settings` 渲染为独立文本节点或内联元素，导致 `nav.js` / `project-settings.js` 的整句词条失配；另有 `team-level custom domain suffix` 文案变化与 `project’s` 弯引号变体。因 `project-settings.js` 已 200 行满额，新建 `src/dict/project-general.js`（第 46 个词典子模块、第 43 个业务域模块）承接 10 条简繁词条：工具栏下拉拆分片段、工具栏提示长句合并片段、`Learn more about the`、自定义域名后缀标题 / 说明合并句 / 优先说明、`for $100`、弯引号开关标签与团队层级禁用前缀；旧词条保留以兼容旧页面
- `scripts/modules.mjs` 在 `dict/project-settings` 后登记 `dict/project-general`；`scripts/samples-project-general.mjs` 新增 20 条简中 / 繁中回归用例并接入 `scripts/samples.mjs`
- 全链路版本与计数同步：`VERSION` 0.45.27 → 0.45.28，`version:sync` 派生 `package.json` / 锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README / `llms.txt` / `CITATION.cff` / 两个落地页 / `docs/tasks.md` 槽位同步为 2388 条 / 78 规则 / 46 个词典子模块；`docs/项目规范.md` 升 V1.58（目录树补 `project-general.js` 与 `samples-project-general.mjs`）

## [0.45.27] - 2026-12-26

- 首轮公开页词典覆盖率回补（T-160）：依据 `npm run coverage` 与 `npm run collect -- --public` 的公开页抓取取证，按规范 §9「公开页面抓取」口径过滤价格 / 日期 / 品牌专有名词 / 代码资源名 / 人名 / 链接拆分残片，从 522 条可译候选中按页面分组补入 359 条简繁词条；新建 `src/dict/coverage-pricing-1.js`、`coverage-pricing-2.js`、`coverage-home.js`、`coverage-security.js`、`coverage-integrations.js`、`coverage-docs.js`、`coverage-enterprise.js`（第 39~45 个词典子模块、均为业务域模块）；`Loading status...` 繁中统一为既有「正在載入狀態…」口径
- `scripts/modules.mjs` 登记 7 个 `coverage-*` 模块；`scripts/samples-coverage.mjs` 新增 140 条简中 / 繁中回归用例并接入 `scripts/samples.mjs`；`docs/覆盖率巡检.md` 由 `npm run coverage -- --save` 重生成（待补 1233 → 841 条，全站通用 25 条）
- 全链路版本与计数同步：`VERSION` 0.45.26 → 0.45.27，`version:sync` 派生锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README / `llms.txt` / `CITATION.cff` / 两个落地页 / `docs/tasks.md` 槽位同步为 2378 条 / 78 规则 / 45 个词典子模块；`docs/项目规范.md` 升 V1.56

## [0.45.26] - 2026-12-26

- 依据用户登录态截图（`/sut/github-cn/settings/deployment-protection`）补齐部署保护页漏译：根因是 Vercel 将 `OIDC tokens` / `IP addresses` / `CORS preflight` / `x-vercel-protection-bypass` / `VERCEL_AUTOMATION_BYPASS_SECRET` / `pre-production domains` 渲染为内联链接或代码元素，导致文本节点被拆分、`deploy.js` 与 `project-settings.js` 中的整句词条失配；另有 3 处文案微调（`CI, or local tooling` → `CLI, or local testing`、URL 后加逗号、`Preview deployment` → `Preview Deployment`）。因两模块已 195 / 200 行满额，新建 `src/dict/deployment-protection.js`（第 38 个词典子模块、第 35 个业务域模块）承接新变体与链接拆分片段共 21 条简繁词条，旧词条保留以兼容旧页面
- `scripts/modules.mjs` 在 `dict/deploy` 后登记 `dict/deployment-protection`；`scripts/samples-deployment-protection.mjs` 新增 29 条简中 / 繁中回归用例并接入 `scripts/samples.mjs`
- 全链路版本与计数同步：`VERSION` 0.45.25 → 0.45.26，`version:sync` 派生锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README / `llms.txt` / `CITATION.cff` / 两个落地页 / `docs/tasks.md` 槽位同步为 2019 条 / 78 规则 / 38 个词典子模块；`docs/项目规范.md` 升 V1.55（目录树补 `deployment-protection.js` 与 `samples-deployment-protection.mjs`）

## [0.45.25] - 2026-12-26

- 依据用户登录态截图（`/sut/github-cn/settings/sandboxes`）补齐沙箱区域页 Vercel 文案更新后的漏译：将 `src/dict/product.js` 原「沙箱区域」段（7 条）迁至新建 `src/dict/sandbox-regions.js`（第 37 个词典子模块、第 34 个业务域模块，product.js 已 195 行接近上限），并补入新版 `Sandboxes can only use Snapshots and Drives ...`、`Follower regions`、`Failover regions are available ...`、`Upgrade to Pro.` 及 `Sandboxes can only use` / `and` / `from the same region...` 链接拆分片段共 8 条简繁词条；沿用「备用区域」口径并保留旧版词条兼容旧页面；区域名 `Washington, D.C., USA (East) – iad1` 按不译口径保留
- `scripts/modules.mjs` 在 `dict/product` 后登记 `dict/sandbox-regions`；`scripts/samples-sandbox-regions.mjs` 新增 20 条简中 / 繁中回归用例并接入 `scripts/samples.mjs`
- 全链路版本与计数同步：`VERSION` 0.45.24 → 0.45.25，`version:sync` 派生锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README / `llms.txt` / `CITATION.cff` / 两个落地页 / `docs/tasks.md` 槽位同步为 1998 条 / 78 规则 / 37 个词典子模块；`docs/项目规范.md` 升 V1.54（目录树补 `sandbox-regions.js` 与 `samples-sandbox-regions.mjs`）

## [0.45.24] - 2026-12-26

- 依据用户登录态截图（`/sut/github-cn/settings/project-members`）补齐项目设置 · 项目成员页漏译：新增 `src/dict/project-members.js`（第 36 个词典子模块、第 33 个业务域模块）承接页面说明、分配项目角色区块、表单标签与 `Project Viewer` 等 10 条简繁词条，并覆盖 `Team settings` / `Developer` / `Contributor` 链接拆分产生的文本片段；`src/dict/input.js` 补占位 `Add member, access group or email...`；术语对齐 `nav.js` / `console.js`（Viewer＝查看者／檢視者，Access Groups＝访问组／存取群組）
- `scripts/modules.mjs` 在 `dict/project-settings` 后登记 `dict/project-members`；`scripts/samples-project-members.mjs` 新增 18 条简中 / 繁中回归用例并接入 `scripts/samples.mjs`
- 全链路版本与计数同步：`VERSION` 0.45.23 → 0.45.24，`version:sync` 派生锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README / `llms.txt` / `CITATION.cff` / 两个落地页 / `docs/tasks.md` 槽位同步为 1990 条 / 78 规则 / 36 个词典子模块；`docs/项目规范.md` 升 V1.53（目录树补 `project-members.js` 与 `samples-project-members.mjs`）

## [0.45.23] - 2026-12-26

- 依据用户登录态截图（`/sut/github-cn/settings/tracing`）补齐项目设置 · Tracing 页漏译：新增 `src/dict/tracing.js`（第 35 个词典子模块、第 32 个业务域模块）承接 4 条简繁词条——`Configure how traces are sampled and collected for this project.`、`No sampling rules configured`、`Configure rules to set sampling rates by environment or path prefix.`、`Add Sampling Rule`；术语对齐 `src/dict/observe.js`（Traces＝追踪记录／追蹤紀錄，Sampling＝采样／取樣），因 `observe.js` 已 196 行接近 200 行上限故按业务域另立模块
- `scripts/modules.mjs` 在 `dict/observe` 后登记 `dict/tracing`；`scripts/samples-tracing.mjs` 新增 8 条简中 / 繁中回归用例并接入 `scripts/samples.mjs`，顺手修正其历史注释中写死的规则数 71
- 全链路版本与计数同步：`VERSION` 0.45.22 → 0.45.23，`version:sync` 派生锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README / `llms.txt` / `CITATION.cff` / 两个落地页 / `docs/tasks.md` 槽位同步为 1979 条 / 78 规则 / 35 个词典子模块；`docs/项目规范.md` 升 V1.52（目录树补 `tracing.js` 与 `samples-tracing.mjs`）

## [0.45.22] - 2026-12-25

- 依据用户登录态截图（`/sut/github-cn/settings/activity`）补齐项目活动页漏译：新增 `src/dict/patterns-activity.js`（第 3 个动态规则模块、第 34 个词典子模块）覆盖时间范围 `Last Day` / `Last Month` / `Last N Months`，别名分配 `assigned N alias(es) to <domain>` 与部署事件 `You deployed ... to Production / Preview / (截断)` 共 7 条动态规则，简中 / 繁中同步；`scripts/modules.mjs` 登记 `dict/patterns-activity`，`scripts/samples-activity.mjs` 新增 10 条回归用例并接入 `scripts/samples.mjs`
- 修复 `src/site/app/layout.jsx` 的 description 硬编码「71 条动态规则」，改为从 `getSiteFacts()` 的 `patterns` 实测值派生，避免后续规则数变动造成展示页漂移
- 全链路版本与计数同步：`VERSION` 0.45.21 → 0.45.22，`version:sync` 派生锁文件，`build` 重建 `dist/vercel-cn.user.js`，`build:site` 重导出 `site/`；README / `llms.txt` / `CITATION.cff` / 两个落地页 / `docs/tasks.md` 槽位同步为 1975 条 / 78 规则 / 34 个词典子模块；`docs/项目规范.md` 升 V1.51（目录树补 `patterns-activity.js` 与 `samples-activity.mjs`）

## [0.45.21] - 2026-12-25

- 依据用户登录态截图（项目设置 → Git）补齐漏译：新增 `src/dict/git.js` 承接 `Connected Git Repository`、自动代码与安全审查卡片、`Git Commits` 提交状态开关、`Git Large File Storage (LFS)` 说明、`Deploy Hooks` 空态与创建表单等 21 条词条；`src/dict/input.js` 补占位 `My Example Hook`
- `scripts/modules.mjs` 在 `dict/env` 后登记 `dict/git`（第 33 个词典子模块）；`scripts/samples-pages.mjs` 补 35 条简中 / 繁中抽样用例
- 全链路版本与计数同步：`VERSION` 0.45.20 → 0.45.21，`version:sync` 派生锁文件，`build` 重建 `dist/vercel-cn.user.js`；README / `llms.txt` / `CITATION.cff` / 两个落地页 / `docs/tasks.md` 槽位同步为 1975 条 / 71 规则 / 33 个词典子模块；`docs/项目规范.md` 升 V1.50（目录树补 `src/dict/git.js`）
- T-129 展示页迁移落地：按已拍板方案（静态导出 / 仅 `site/` / 不接入 Blob）在 `src/site/` 建立 Next 15 App Router 工程与独立依赖，`npm run build:site`（`scripts/build-site.mjs`）静态导出到 `site/` 并保留 `site/vercel.json`；构建期从 `VERSION` 与词典实测派生版本与计数槽位，保留全部语义化 ID、双主题、GA4、JSON-LD 与 Release 下载量口径；CI 补 `npm ci --prefix src/site` + `build:site`，`git diff --exit-code` 排除 `site/`（RSC flight 载荷跨平台顺序差异），规范 §14 / §9 同步改写，T-129 归档

## [0.45.20] - 2026-12-25

- 补齐首页 Tips「网站分析」引导卡漏译长句 `Collect insights on user behavior and site performance with page view metrics.`：`dict/analytics.js` 新增简中「通过页面浏览量指标，洞察用户行为与站点性能。」与繁中「透過頁面瀏覽量指標，洞察使用者行為與網站效能。」，术语对齐 `dict/observe.js`；`scripts/samples-pages.mjs` 补 2 条回归用例
- 全链路版本与计数同步：`VERSION` 0.45.19 → 0.45.20，`version:sync` + `build` 派生锁文件与产物，README / `llms.txt` / `CITATION.cff` / 两个落地页 / `docs/tasks.md` 槽位同步；最终规模 1953 条 / 71 规则 / 32 个词典子模块，门禁全绿

## [0.45.19] - 2026-12-16

### 全仓审查收口（仓库名 / 展示页 / 门禁）

- **仓库 URL 统一为 `sutchan/Vercel-CN`**：GitHub 侧仓库已改名，仓库内 URL 仍写 `Vercel-cn`，共 90 处、19 个文件（README、`llms.txt`、`CITATION.cff`、`package.json`、两个落地页、`.github/` 的 Issue 模板 / CONTRIBUTING / release 工作流回验地址、`docs/` 的发布流程与项目规范等）。其中 `https://sutchan.github.io/Vercel-cn/` 实测 **404**（Pages 路径随仓库名变更），改为 `Vercel-CN` 后 **200**；`github.com`、`raw`、`shields.io` 本来靠 301 兜底，现已无隐式重定向依赖。产物名 `vercel-cn.user.js`、包名 `vercel-cn` 与 `@namespace` 中的仓库路径不受影响
- **新增 `scripts/landing-check.mjs`（`npm run check:landing`）**：`docs/index.html` 与 `site/index.html` 是同源的两个落地页实现，版本号与词典规模均手写，此前靠人工双写。脚本以 `VERSION` 与 `src/` 实测值为唯一口径，校验两页内每个 `x.y.z` 都等于 `VERSION`、词条 / 动态规则 / 子模块数字都等于实测值、仓库链接使用现名；SVG path 的坐标串先整体剔除，避免 `1.5 1.5` 这类小数点串联被误判为版本号
- **门禁补位**：`check.yml` 与 `release.yml` 在 `check` / `test:dom` 之外补 `npm run version:check` 与 `npm run check:landing`。此前 9 个手工版本槽位与两个落地页的漂移只能靠发布流程人肉发现，CI 不会拦
- **Skew Protection 译名统一**：`dict/pricing.js` 的「冷启动预防与版本**偏差**保护」改为「版本**偏移**保护」，与术语表、`dict/functions.js`、`dict/product.js` 口径一致，简繁同步；`scripts/samples-pages.mjs` 对应用例同步更新
- 关闭 backlog「GitHub About 词典条数复核」：仓库 About 已更新为 1952 条 / 71 规则，与 `npm run check` 实测一致
- 词条 1952 / 规则 71 / 子模块 32 不变；本版为审查修复批次，无新增界面文案

### Listing 元信息优化（不升版）

- 脚本头本地化：基础 `@name` / `@description` 用中文承载「汉化 / 离线词典 / 简繁英切换 / 油猴」检索词，新增 `@name:en` / `@description:en` 英文兜底；补 `@compatible chrome/edge/firefox/safari` 与 `@supportURL`
- 修正 `@namespace`：由失效的 `github.com/vercel-cn/vercel-cn` 对齐为 `github.com/sutchan/Vercel-CN`；`@match`、`@grant none` 与词典规模不变，版本仍为 0.45.18
- README / 机器可读槽位对齐：首屏标语、banner alt、事实表项目名、`package.json` 描述、`llms.txt`、`CITATION.cff` 与 `site/`、`docs/` 落地页的 title / OG / JSON-LD 名称统一为「Vercel 汉化脚本（离线词典·简繁英切换）」，英文兜底 Vercel Chinese Translator；关键词补「离线词典 / 简繁英切换」

### 发布链路自动化（不升版）

- **已在 GreasyFork 上架**：脚本 `610969`（<https://greasyfork.org/zh-CN/scripts/610969>），v0.45.18 / 270.3 KB / MIT / 语言简体中文；「源代码同步」指向 `raw.githubusercontent.com/sutchan/Vercel-CN/main/dist/vercel-cn.user.js`，模式「自动」，实测同步成功（同版本提示「未发现更新」）
- README「安装」补 GreasyFork 入口，并注明其安装量计入 GreasyFork 自身统计、不并入 GitHub 下载量；`docs/发布流程.md` §5 按实测流程重写（同步源、手动更新入口 `/scripts/610969/versions/new`、CLI、webhook 地址 `https://api.greasyfork.org/zh-CN/users/1520546-sutcn/webhook` 与事件类型对应关系）

- 新增 `.github/workflows/release.yml`：推送 `v*` 标签即发布——先校验标签与 `VERSION` 完全一致，再重跑 `check` / `test:dom` / `build` / `git diff --exit-code`，从 CHANGELOG 抽正文建 Release 并上传 `dist/vercel-cn.user.js`（附件名固定 `vercel-cn.user.js`），最后回验 `releases/latest/download/...` 返回 200 且字节数与产物一致；附件需重传时用 `workflow_dispatch` 传同一标签，只 `--clobber` 附件、不动正文
- 新增 `scripts/release-notes.mjs`（`npm run release:notes`）：从 `docs/CHANGELOG.md` 抽取指定版本段落生成 Release 正文，与工作流同源，避免两处各写一份；缺小节或空小节直接失败
- 新增 `docs/发布流程.md`：分发渠道与统计口径、一次性准备、常规发版命令、发布检查清单（代码与门禁 / 版本槽位 / 文档 / 分发 / 发布后验证）、GreasyFork 同步三种方式与口径说明、回滚与故障处理；`docs/项目规范.md` 升 V1.46 并新增 §10.4「发布渠道与 GreasyFork 镜像」
- 明确 GreasyFork 只做镜像：站内安装由 GreasyFork 注入自己的更新地址，其安装量不回流 GitHub 附件下载量，对外统计仍以 Release 附件 `download_count` 为唯一口径
- 无功能与词条变化，版本仍为 0.45.18

### 文档与仓库治理（不升版）

- 仓库页 SEO/GEO：README 按「定义 → 与浏览器翻译对比 → 安装 → 使用 → 覆盖范围 → FAQ → 机器可读事实表」重构；新增 `CONTRIBUTING.md`、`CODE_OF_CONDUCT.md`、`SECURITY.md`、`CITATION.cff`、`llms.txt`、Issue / PR 模板、`docs/index.html` Pages 落地页（含 SoftwareApplication 与 FAQPage 结构化数据）、`docs/assets/social-preview.png`（1280×640）与 `docs/seo-geo.md`（基线、关键词矩阵、评估口径）
- 仓库设置上线：About 中英双语描述（230 字符）、15 个 Topics、Website 指向 Pages、社交预览上传、Wiki 启用并落 5 页、Pages 以 `main` / `docs` 启用、`v0.29.2` Release 结构化正文
- 文档全面同步（2026-12-08）：`docs/项目规范.md` 升 V1.27（文档体系补模板与 `docs/assets/`、新增对外元信息同步条款、版本槽位补 `CITATION.cff`、可见性表述与现状对齐、验收清单增加文档一致性项）；`llms.txt` 补 Pages / Wiki / Release 与方案文档入口；`CITATION.cff` 补 `date-released` 并把主页指向 Pages；README 相关链接补项目主页与 `llms.txt`；任务 T-98 / T-99 / T-100 归档
- 文档同步（2026-12-08）：展示页 `site/index.html` 与 Pages 落地页 `docs/index.html` 的词典规模、软件版本对齐到 0.45.0 / 1861 条 / 64 规则；`docs/tasks-done.md` 阶段八十一的规范版本更正为 V1.31
- 仓库治理（2026-12-09）：社区健康文件 `CONTRIBUTING.md` / `CODE_OF_CONDUCT.md` / `SECURITY.md` 经 `git mv` 迁入 `.github/`（保留历史），README、`llms.txt`、Issue 模板配置、`docs/seo-geo.md` 与 `.github/CONTRIBUTING.md` 内的相对链接同步修正
- 环境基线（2026-12-09）：`package.json` 的 `engines.node` 由 `>=20` 收紧为 `22.x`，消除 Vercel 构建的引擎警告；README「环境要求」同步为 Node.js 22.x
- 版本槽位（2026-12-09）：`version:check` 新增 `site/index.html` 与 `docs/index.html` 的 JSON-LD `"softwareVersion"` 槽位（只校验不改写）；展示页删除运行时用 GitHub Release `tag_name` 覆盖 `#stat-version` 的逻辑，改为只读构建期槽位，避免 Release 滞后于 `VERSION` 时页面显示失真版本号
- 仓库清洁（2026-12-09）：清理会话级产物 `.tmp/`（1.7 MB：调试截图、`collected/` 报告、Wiki 克隆与一次性脚本）与已弃用的定时任务目录 `.mimocode/`（`.cron-lock` 记录的进程已不存在）；`.workbuddy/`（AI 协作记忆）纳入 `.gitignore`，与 `node_modules/`、`.tmp/` 一并排除
- 规范：`docs/项目规范.md` 升 V1.41（版本槽位补两个落地页、工具链基线 Node 22.x / npm ≥ 10、不入库目录说明、展示页版本展示口径）
- 治理批次不含功能与词条变化；同批功能发布见 [0.29.3]

### 工具链健壮性（不升版）

- `scripts/build.mjs`：合并前归一化源文件 CRLF / CR 为 LF，产物换行符不再随检出平台漂移，消除本地（`core.autocrlf=true`）与 CI（Linux / LF）之间 `git diff --exit-code` 的 CRLF/LF 误报风险；产物内容不变（1931 词条 / 71 规则，版本不变）
- `scripts/check.mjs`：产物已存在但语法损坏时改为计入失败（此前被空 catch 静默跳过，仅产物缺失才跳过）；术语禁用写法扫描从词条扩展到动态规则模板
- `scripts/version.mjs`：`version:check` 与 `npm run check` 增加 `CITATION.cff` 版本槽位校验，覆盖规范 §10.1 声明的全部受管槽位
- `scripts/dom-test.mjs`：补齐 `title` / `aria-label` / `alt` 三类展示属性的翻译、还原与语言切换断言，四类属性通道均有回归覆盖
- `scripts/samples.mjs` / `docs/项目规范.md`：修正 ≤200 行上限适用范围的注释口径（仅约束 `src/` 词典子模块），同步工具链行为说明；规范升 V1.40
- 版本槽位门禁扩充（不升版）：`scripts/version.mjs` 的 `collectVersionSlots()` 由 9 个槽位扩到 13 个，新增 `README.md` 事实表版本行、`docs/index.html` 事实表版本行、`site/index.html` 的 Hero eyebrow 与 `#stat-version` 四个精确展示槽位；正则统一带 `(?![\d.])` 边界并锚定展示结构，缺失即报「(缺失)」失败；`.github/SECURITY.md` 支持范围的 `x` 通配范围表述（如 `0.45.x`，不绑定具体 PATCH）不纳入精确校验；`docs/项目规范.md` 升 V1.43

## [0.43.1] - 2026-12-08

- 缺陷修复：翻译查询前对源文本做内部空白归一化，将换行 / 制表 / 连续缩进空格折叠为单空格，兼容 React JSX 多行渲染带进文本节点的缩进空白；修复已收录的引导页标题与长句因内部空白不一致而整串不命中的问题；词条 / 规则数不变（1834 词条 / 60 规则），不改 DOM 结构、不影响原文还原

## [0.44.0] - 2026-12-08

展示页与安装下载量统计：

- 新增 `site/`：单文件展示页（深色 Vercel 风格、响应式、语义化 ID `site-*` / `cta-*` / `faq-*`），含功能卡片、面板截图、三步安装、运行约束、FAQ，以及安装下载量与 GitHub Stars 实时统计（GitHub API + 本地 10 分钟缓存，离线回退上次值）
- 统计口径统一为 GitHub Release 中 `vercel-cn.user.js` 附件的累计下载次数：安装链接（站点、README、Pages 落地页）全部改指 `releases/latest/download/vercel-cn.user.js`；脚本头新增 `@downloadURL` / `@updateURL` 指向同一地址，油猴自动更新也计入
- README 顶部新增安装下载量徽章（`github/downloads/.../total`，同口径）；新增「展示页与下载量」章节，写明 Vercel 部署方式（根 `vercel.json` 设 `outputDirectory: site`，或 Root Directory 指向 `site`）
- 新增根 `vercel.json` 与 `site/vercel.json`（clean URLs、静态资源长缓存）；展示页图片复用 `docs/assets` 副本
- CDN 观测页词条：路由顺序按钮、CDN 缓存、命中率、缓存未命中、绕过缓存、错误率 (5xx)、TTFB (p90) 指标与页说明、升级引导长句共 9 条静态词条；新增分钟 / 小时 / 天时间范围下拉 4 条动态规则
- 文档：`docs/项目规范.md` 升 V1.31（目录与展示页/统计口径条款）；README、`llms.txt`、`CITATION.cff`、`docs/index.html` 版本与链接同步；最终规模 1843 条 / 64 规则

## [0.45.0] - 2026-12-08

Caches 缓存管理页：

- `dict-observe` 补 ISR 缓存、缓存命中率 2 条指标短词；`dict-pricing` 补缓存顺序按钮、清除缓存 / 历史记录页签、缓存标签 / 原始图片 / 全部内容选项、清除按钮，以及层级说明、运行时空态、编程清除说明、清除提问与三类选项副标长句共 16 条静态词条
- 合并 `Purge Cache` / `Purge cache` 大小写重复键（引擎大小写不敏感查询，保留单键覆盖两种渲染）；`scripts/samples-pages.mjs` 补 18 条回归用例；最终规模 1861 条 / 64 规则

## [0.45.18] - 2026-12-15

项目设置 · 环境变量页：

- 新建 `dict/env.js`（第 32 个子模块，30 业务域 + 2 动态规则）承接该页：`Link Shared Variable`、`Store API keys, tokens, and config securely.`、详情链接 `Learn more about environment variables`、`Shared` 页签、筛选器 `All Editors` / `All Variables`、空态标题与说明、系统环境变量开关（`Enable access to` / `System Environment Variables` 分节点词条与整句词条并存）
- `dict/input.js` 补搜索占位 `Search variables...`；`All Types` / `Last Updated` 由既有 `All types`（`site.js`）与 `Last updated`（`common.js`）覆盖，未重复登记（查询大小写不敏感）
- `scripts/modules.mjs` 在 `dict/project-settings` 之后登记 `dict/env`；`scripts/samples-pages.mjs` 补 14 条回归用例；最终规模 1952 条 / 71 规则

## [0.45.17] - 2026-12-15

部署列表页（Deployments）：

- `dict/product.js` 补部署列表页更多操作菜单与空态按钮 3 条：`Create Deployment`、`Git Settings`、`View Recently Deleted`；与既有「最近删除的部署」词条同区块维护
- `dict/longtext.js` 补部署保留期提示长句 1 条：`Deployment Retention is enabled for this project — some deployments will be deleted after a set time period.`（末段「了解更多」链接为既有收录）
- `scripts/samples-pages.mjs` 补 5 条回归用例；最终规模 1940 条 / 71 规则

## [0.45.16] - 2026-12-15

首页 Tips 引导卡（分析 / 集成）：

- 新建 `dict/analytics.js`（第 31 个子模块，29 业务域 + 2 动态规则）承接分析引导卡：`Track Visitors and Page Views`、`See real-time traffic, top pages, and audience trends.`、`Enable Analytics` 共 3 条静态词条；`dict/observe.js` 已接近 200 行上限，Analytics 新文案改在新模块建档
- `dict/integrations.js` 补集成引导卡空态 2 条：`No Integrations Detected`、`Connect databases, auth, and more from the Marketplace.`；卡片标题「分析 / 集成」与按钮「浏览应用市场」既有收录
- `scripts/modules.mjs` 登记 `dict/analytics`（紧随 `dict/cdn`）；`scripts/samples-pages.mjs` 补 7 条回归用例；最终规模 1936 条 / 71 规则

## [0.45.15] - 2026-12-09

代码审查修复（功能与接口不变，词条 / 规则数不变：1931 / 71）：

- 缓存键串味（`src/core/translator.js`）：缓存键原为小写原文，但动态规则按原文大小写匹配，导致 `get started with …` 直接命中 `Get started with …` 的缓存译文，返回本不应翻译的文本；改为以保留大小写的规整原文作缓存键，词条查询仍走小写索引、大小写不敏感语义不变
- 构建压缩误删代码（`scripts/build.mjs`）：原实现按行首 `//` / `/*` / `*` 直接过滤，模板字符串跨行时会把行首为 `//` 或 `*` 的代码行当注释删除；改为跟踪块注释与模板字符串状态，只剔除真正的整行注释与空行，行尾注释与行内内容原样保留
- 门禁可被绕过（`scripts/check.mjs`）：禁用写法正则改为容忍空白变体（`new Function (` / `eval (` / `document.write (`），覆盖 `+=` 等复合赋值与 `outerHTML`；元素 ID 扫描支持双引号字面量；新增规则 `g` / `y` 标记拦截（`test` / `replace` 会保留 `lastIndex`，导致间歇性不命中）
- 回归断言：`scripts/samples.mjs` 新增缓存键大小写回归并在 `check.mjs` 接入；以旧缓存键实现回退验证时该断言可稳定报错
- 面板（`src/panel/panel.js`）：展开时宽度回落到样式表默认值，不再重复写死 `244px`；`src/panel/panel-store.js` 位置数值校验改用 `Number.isFinite`

## [0.45.14] - 2026-12-09

继续前往 CDN 弹窗：

- 新建 `dict/cdn.js` 子模块承接 CDN 引导弹窗：选择项目继续 / 部署 CDN 模板说明句、Find Project… 占位共 2 条静态词条
- 抽样用例补入 `scripts/samples-pages.mjs`（2 条）；词典子模块增至 30 个（28 业务域 + 2 动态规则）
- 最终规模 1931 条 / 71 规则

## [0.45.13] - 2026-12-09

域名列表页：

- 归入 `dict/domain.js` 补页说明句、Add to project 按钮、账户级域名废弃警告标题与说明、搜索占位、Third Party 标签共 6 条静态词条；`Buy` 既有收录
- 抽样用例补入 `scripts/samples-domain.mjs`（7 条）；最终规模 1929 条 / 71 规则

## [0.45.12] - 2026-12-09

邀请（Invites）页空态：

- 归入 `dict/account-danger.js` 补邀请标题、管理 Vercel 邀请说明、No Invites Yet 空态标题、团队与组织邀请说明句共 4 条静态词条
- 抽样用例补入 `scripts/samples-pages.mjs`（4 条）；最终规模 1923 条 / 71 规则

## [0.45.11] - 2026-12-09

发票列表空态：

- 归入 `dict/billing-invoice.js` 补 Hobby 套餐免费、无账单周期说明长句 1 条静态词条；`All Invoices` 下拉既有收录
- 抽样用例补入 `scripts/samples-pages.mjs`（3 条）；最终规模 1919 条 / 71 规则

## [0.45.10] - 2026-12-09

账单条目页（Billing Items）：

- 新建 `dict/billing-items.js` 子模块：个人 / 团队分组标题、查看账单设置按钮、v0 定价页说明句共 5 条静态词条
- 新增团队名占位动态规则 1 条（前往团队账单设置查看详情），归入 `dict/patterns-domain`
- 抽样用例补入 `scripts/samples-pages.mjs`（7 条）；词典子模块增至 29 个（27 业务域 + 2 动态规则）
- 最终规模 1918 条 / 71 规则

## [0.45.9] - 2026-12-09

账单信息页发票设置：

- `billing.js` 已满，新建 `dict/billing-invoice.js` 子模块承接发票表单：发票邮箱接收人、公司名称说明、发票语言与说明、采购订单说明、税号说明、254 / 64 字符数限制共 12 条静态词条
- 抽样用例补入 `scripts/samples-pages.mjs`（12 条）；词典子模块增至 28 个（26 业务域 + 2 动态规则）
- 性能与体积优化（非功能变更，规则命中结果对全部词典原文零偏差）：
  - 规则查询提速：`src/core/translator.js` 为 70 条动态规则建立首字符索引（字母 / `#` 数字 / `*` 通配），查询保序跳过不可能命中的规则；未命中路径基准 4 万次 333ms → 34ms（约 9.7×）
  - 缓存策略：翻译缓存满 5000 条时淘汰最早 20%（近似 LRU），替代整体清空，减少热缓存抖动
  - 构建期压缩：`scripts/build.mjs` 合并源码时按行剥离注释与空行（用户脚本头单独生成不受影响），产物由约 291 KB 降至约 271 KB（-7%）
  - 展示页 `site/index.html`：补齐 `:focus-visible` 键盘焦点样式、`prefers-reduced-motion` 减弱动画、跳转正文链接改用 `.visually-hidden` 类（移除内联样式）
  - 规范：`docs/项目规范.md` 同步 translator 契约（近似 LRU、规则索引、双索引失效）、构建压缩说明与质量门禁口径
- 最终规模 1913 条 / 70 规则

## [0.45.8] - 2026-12-09

Sign in with Vercel 授权应用列表：

- 归入 `dict/integrations.js` 应用管理区块补 6 条：`Sign in with Vercel` 标题、第三方应用登录说明、`Filter...` 搜索占位、`Owned by Vercel` / `Owned by Vercel MCP` 归属标识、`An MCP client`
- MCP 按不译缩写保留原文；抽样用例补入 `scripts/samples-core.mjs`（6 条）
- 最终规模 1901 条 / 70 规则

## [0.45.7] - 2026-12-09

账户登录方式 / 双重身份验证 / 团队认证：

- 沿用 `dict/account-danger.js` 子模块补 10 条：`Sign-in Methods` 标题与引导说明、两处 `More options`、双重验证说明 `Protects your account...`、`Authenticator App (TOTP)`、`Enrolled`、`Replace`、`Team Authentication` 与组织团队 / SAML 两段说明
- 新增通行密钥注册计数规则 `/^(\d+)\s+passkeys?\s+registered$/` → 「$1 个通行密钥已注册」（繁体「通行金鑰已註冊」）
- 抽样用例补入 `scripts/samples-pages.mjs`（11 条）；最终规模 1895 条 / 70 规则

## [0.45.6] - 2026-12-09

Speed Insights 接入引导页：

- 新增 `src/dict/speed-insights.js`：设备页签 `Desktop` / `Mobile`、引导说明、三步卡片（安装包 / SpeedInsights 组件 / 部署访问）、30 秒无数据排查长句、文档链接前缀、智能体自动接入两段长句共 11 条
- 与 Web Analytics 引导页关键词不同（`@vercel/speed-insights`、`<SpeedInsights/>`、`first events`），故独立子模块而非复用既有词条
- 抽样用例新增 `scripts/samples-speed-insights.mjs`（9 条），聚合器接入第 5 段
- 文档同步：1885 条 / 69 规则，26 个词典子模块（24 业务域 + 2 动态规则）

## [0.45.5] - 2026-12-09

缓存 / 观测页的时间范围选择器：

- 新增 3 条规则：`Last N hours` / `Last N days` / `Last N minutes` → 「最近 N 小时 / 天 / 分钟」（繁体同用词，小时用「小時」、分钟用「分鐘」），覆盖 Caches 页右上角 `Last 12 hours` 等选项
- 抽样用例补 3 条（`Last 12 hours` / `Last 7 days` / `Last 30 days`），校验规则重复检测通过（`Last hour` / `Last day` 已由既有规则覆盖，未重复添加）
- 词条数不变（1874），规则 66 → 69；文档与两个落地页同步

## [0.45.4] - 2026-12-09

路由规则（Routing Rules）页：

- 新增 `src/dict/routing.js` 子模块：页面说明长句（边缘执行的 CDN 路由规则、覆盖部署内规则）、路由顺序提示条与 `View Routing Order`、搜索占位、`Create Route` 按钮、`No Routing Rules` 空态标题与三段空态长句共 6 条词条
- 新增规则 `/^Routes usage: (\d+) of (\d+)$/` → 「路由用量：$1 / $2」
- 抽样用例新增 `scripts/samples-routing.mjs`（7 条），`scripts/samples.mjs` 聚合第 4 段
- 文档：README、`llms.txt`、`CITATION.cff`、`site/index.html`、`docs/index.html` 同步 1874 条 / 66 规则与 v0.45.4

## [0.45.3] - 2026-12-09

账户设置底部卡片：

- 新增 `dict/account-danger.js` 子模块承接账户偏好重置与删除个人账户词条；`Reset Tips`、`See onboarding tips you might have missed.`、`Resetting will make all onboarding tips re-appear.` 共 3 条入门提示重置文案，以及删除个人账户说明长句、`Delete Personal Account` 按钮共 2 条
- 抽样用例补入 `scripts/samples-pages.mjs`；最终规模 1868 条 / 65 规则

## [0.45.2] - 2026-12-08

域名详情抽屉与 `select` 选项翻译：

- 修复原生 `select` 下 `option` 文案不翻译：`SKIP_SELECTORS` 仍跳过 select 本体以免破坏表单，scanner 新增 option 例外通道（只改文本节点，不改 `value`、不写 DOM），`Production` / `307 Temporary Redirect` 等既有词条与规则随之生效
- 词条：`dict-domain` 补「DNS changes can take time to propagate globally.」与「Learn about DNS propagation」2 条；新增 `View DNS Records & More for <domain>` 动态规则（保留末尾箭头）
- 拆分：`dict-patterns.js` 超过 200 行，域名相关规则拆入新子模块 `dict-patterns-domain.js`（模块顺序在 `dict-patterns` 之后）；抽样用例新增 `scripts/samples-domain.mjs`（samples-pages 回归 200 行以内）
- 回归：`dom-test` 增加 select / option 断言（简体「生产」、还原「Production」、繁体「正式」），并在日志中标注 select 选项翻译
- 文档：`docs/项目规范.md` 升 V1.32（补充 select/option 口径与新模块目录）；README、`llms.txt`、`CITATION.cff`、`site/index.html`、`docs/index.html` 同步 1863 条 / 65 规则与 v0.45.2

## [0.45.1] - 2026-12-08

展示页深色 / 浅色主题切换：

- `site/index.html` 抽出 CSS 变量双主题：默认跟随系统 `prefers-color-scheme`，手动切换后持久化到 localStorage，未手动选择时系统主题变化实时跟随
- 导航新增日月切换按钮（`site-theme-toggle`，含 `aria-label` 与图标显隐）；head 内联防闪烁脚本在首屏渲染前写入 `data-theme`，避免深浅色闪烁；浅色下导航底、主按钮、幽灵按钮、卡片、代码块、标题渐变与 Hero 辉光全量适配
- 词典 / 规则数不变（1861 条 / 64 规则），油猴脚本本体行为无变化

## [0.43.0] - 2026-12-08

- 删除项目确认弹窗覆盖：永久删除说明、`delete my project` 确认提示共 2 条静态词条；新增输入项目名确认（`To confirm, type "<name>"`）与不可撤销警告（`Deleting <name> cannot be undone.`）2 条动态规则；1843 词条 / 64 规则
- 代码质量、安全与可维护性审计：
  - 面板重构：`panel.js` 改为全程 `createElement` 构建（移除 `innerHTML` 注入面），根节点加 `data-vc-skip` 与 `data-vc-role`，语义化 ID 统一 `vercel-cn-panel-*` 前缀（语言按钮 `vercel-cn-panel-lang-<code>`），ID 与样式常量拆到新模块 `panel-style.js`
  - 修复：面板自身文本此前会被扫描器翻译（页面上出现 `English` 等词条时会误改面板按钮），现由 `config.SKIP_SELECTORS` + `data-vc-skip` 双重隔离
  - 安全：词典注册改用逐键 `defineProperty`，屏蔽 `__proto__` / `constructor` 原型污染；`check.mjs` 新增禁用写法门禁（`innerHTML` / `insertAdjacentHTML` / `document.write` / `eval` / `new Function`）与元素 ID 前缀校验
  - 性能：翻译缓存设 5000 条上限；`clearCache()` 同步失效大小写索引；scanner 跳过选择器串惰性缓存、状态切换时清空待处理队列；`panel-move` 窗口 resize 落盘防抖 200ms
  - 稳健性：`main` 在 `body` 未就绪时延后重试；`scanner.start()/translateAll()/restoreAll()` 增加 `document.body` 守卫；拖动补 `pointercancel` 收尾
  - 拆分：抽样用例拆为 `samples-core.mjs` / `samples-pages.mjs`，`samples.mjs` 改为聚合器（275 条用例不变）
  - 测试：`dom-test` 覆盖面板语义化 ID、面板翻译隔离、收起与开关还原
  - 文档：`docs/项目规范.md` 升 V1.29（代码质量与安全基线、目录与门禁条目）；`docs/index.html` 补 `site-*` / `sec-*` / `faq-*` 语义化 ID

## [0.42.1] - 2026-12-08

- 域名列表筛选弹窗新增 `dict-domain` 子模块：任意域名搜索占位、Add Existing / Buy 按钮、Git Branch / Redirect To 标签、All Branches / All Domains 下拉共 7 条；另补仓库导入检测提示 `New repository detected` 1 条；环境与验证为既有词条，Git 与域名按术语口径处理；1832 词条 / 58 规则

## [0.42.0] - 2026-12-08

- 网站分析（Web Analytics）开始使用引导页整批覆盖 20 条：三步接入引导（安装包 / React 组件 / 部署访问站点）标题与说明、Vercel 智能体自动接入条、国家/地区与操作系统等维度页签、所选时段空态，以及自定义事件 / 功能开关两张卡片的空态标题与说明；接入长句按域分流 `dict-pricing`，智能体条归 `dict-agent`；1824 词条 / 58 规则

## [0.41.0] - 2026-12-08

- 启用网站分析（Enable Web Analytics）弹窗整批覆盖：选项、套餐内含说明、可查看历史记录、无自定义事件、数据采集上限，Hobby / Pro 套餐卡片标题与片段共 10 条静态词条，并新增事件额度动态规则（`N events/month included`）；1804 词条 / 58 规则

## [0.40.0] - 2026-12-08

- 文档站「Analytics 额度与定价」页整批覆盖 48 条：额度表表头与套餐标签（已含 / 额外事件、已含项目、报告窗口、自定义事件属性、指标、描述、计费、优化、常见问题等），计费与试用说明句，以及事件定义、用量共享、报告窗口等 FAQ 问答；1794 词条 / 57 规则

## [0.39.0] - 2026-12-08

- 网站分析（Web Analytics）页整批覆盖 14 条：跳出率指标，页面 / 路由 / 主机名 / 来源页签，示例数据标签与额度定价链接；实时流量、自定义事件、访客隐私三张引导卡片标题与说明；1746 词条 / 57 规则

## [0.38.0] - 2026-12-08

- 项目设置「高级」（Advanced）页整批覆盖 11 条：目录列表（Directory Listing）说明、版本偏移保护（Version Drift Protection）说明、批量重定向（Bulk Redirects）说明与升级 Pro 提示，以及已含重定向、额外重定向等标签与计数片段；1732 词条 / 57 规则

## [0.37.0] - 2026-12-08

- 项目「活动」（Activity）页整批覆盖 12 条：事件记录副标、全部时间下拉、按事件筛选按钮、用户搜索占位，以及重命名项目、别名分配、域名添加/删除、项目头像更换、创建项目、部署等事件片段；日期本地化支持月份全称分组标题（如 `December 2026` → `2026年12月`）；1721 词条 / 57 规则

## [0.36.0] - 2026-12-08

- Drives 产品页整批覆盖 8 条：页面说明与「Learn more about drives」链接、Get Started 标题、三条要点（跨会话持久化、每个 Drives 数 TB 存储、多沙箱挂载快照只读）、命令区标题与说明；Drives / Sandbox 品牌名与 TypeScript 代码块按边界保留原文；1709 词条 / 57 规则

## [0.35.0] - 2026-12-08

- 项目设置「网络」页 4 条：页面连接说明、Advanced Networking 标题、静态 IP 与 PrivateLink 出站说明、安全计算网络环境配置说明；AWS / PrivateLink 等品牌与缩写按边界保留原文
- 升级 Pro 结账弹窗新增 `dict-checkout` 子模块：升级说明、已含额度、国家/地区与街道地址、团队主要地址、税号与欧盟增值税号、费用表共 11 条静态词条，另有 5 条动态规则覆盖扣款续费长句（含三个金额变量）、CDN 请求档位行、席位计数与月费价签
- 部署详情页构建状态新增 `dict-build` 子模块：构建中状态、生产构建日志行、升级 Pro 更快构建卡片（说明文案、Read Docs、主按钮）共 5 条；合计 22 个词典子模块（21 业务域 + 1 动态规则），1701 词条 / 57 规则

## [0.34.0] - 2026-12-08

- 项目设置「安全」页整批覆盖 18 条：构建日志与源码保护标题与说明、Git Fork 保护标题与说明、OIDC 联邦后端访问标题与说明、颁发者模式与令牌字段（Claim / Kind / Issuer / Subject / Issued At / Not Before / Global）、最近删除的部署标题与空态；OpenID Connect / JSON Web Token / OIDC / SAML 等缩写按边界保留原文
- 顺带落地此前已登记但未提交的 `dict-pricing` 模块（定价页权益清单副标 12 条），补齐对应回归用例；词典子模块计数更正为 20（19 业务域 + 1 动态规则）；1681 词条 / 52 规则

## [0.33.1] - 2026-12-08

- 项目设置「微前端」空态页 4 条：配置说明、非微前端提示、新建分组引导、创建组按钮；1652 词条 / 52 规则

## [0.33.0] - 2026-12-08

- 项目设置「沙箱区域」页整批覆盖 7 条：沙箱区域标题、默认运行区域说明、快照与 Drives 同区域提示、主区域 / 备用区域标签、回退说明、Pro 与 Enterprise 套餐提示；城市节点码与 Drives 产品名按边界保留原文；1648 词条 / 52 规则

## [0.32.0] - 2026-12-08

- 项目设置「函数」页整批覆盖 17 条：Fluid Compute 说明与指标链接、函数区域（欧洲 / 北美 / 南美 / 亚太 / 非洲 / 中东）与选择说明、函数 CPU 利用率说明、当前规格提示、标准 / 性能两档副标、高级设置标题与说明、更改生效提示；vCPU / Memory / SSR 等规格与缩写按边界保留原文；1636 词条 / 52 规则

## [0.31.1] - 2026-12-08

- Passport 身份提供商连接页 6 条：创建连接按钮、登录说明、详情链接、连接选择说明、下拉占位、Enterprise 套餐提示；Passport 产品名按边界保留原文；1619 词条 / 52 规则

## [0.31.0] - 2026-12-08

- 项目设置「部署保护」页整批覆盖 32 条：Vercel 身份验证与登录开关、密码说明与开关、受信任来源与 IP、自动化绕过保护、可分享链接、保护例外、OPTIONS 允许列表、Sourcemaps；请求头 / 环境变量名 / CIDR / CORS 等标识按边界保留原文；1613 词条 / 52 规则

## [0.30.0] - 2026-12-08

- 项目设置「构建与部署」页整批覆盖 27 条：框架设置标题与说明、开发命令、覆盖开关、根目录说明与前后片段、忽略构建步骤说明与行为 / 自动下拉、Node 版本说明、构建机器说明与 Pro 提示、自定义机器与机器类型链接、按需并发说明与三选项副标、滚动发布与优先生产构建说明、部署检查说明、OIDC 策略拆分两句版长句、保留策略说明；命令示例占位与 Basic / Elastic / Turbo 档名按边界保留原文；1581 词条 / 52 规则

## [0.29.6] - 2026-12-08

- 部署成功结果页 9 条：生产部署标题、团队名与耗时前后片段、继续前往按钮、添加自定义域名说明、启用速度分析卡片标题与访客体验说明、智能体引导标题与提示词粘贴句，落 `dict-deploy`；团队名与 Claude Code / Codex / Cursor 按边界保留原文；1554 词条 / 52 规则

## [0.29.5] - 2026-12-08

- 新建项目部署中状态页 4 条：构建与输出设置折叠组标题、部署中状态标签、部署排队中状态标题、密码保护分享提示链接前片段（复用既有 Password Protection 链接词条），落 `dict-deploy`；提交信息、仓库名 / 分支 / 目录 / 框架名按边界保留原文；1545 词条 / 52 规则

## [0.29.4] - 2026-12-08

- 新建项目多服务导入页 12 条：导入来源、团队 / 目录 / 应用预设标签、单项目与多服务导入按钮、复制提示词、项目命名与多服务检测说明、卡片外层说明、底部空态提示与导航链接；可复制 prompt 正文与 vercel.json / bindings 代码块按边界保留原文；1541 词条 / 52 规则

## [0.29.3] - 2026-12-08

- AI Gateway 入门页复核：额度徽标 `$0.00 Credit`、免费额度说明（每月含 $5、仅限部分模型且受速率限制）、卡片验证说明（验证卡片但不扣费）共 3 条，落 `dict-functions`；示例 prompt 与请求代码块按边界保留原文；1529 词条 / 52 规则
- 同批文档同步：README 词条数与版本、`docs/index.html`、`llms.txt`、`CITATION.cff`、任务台账随版本对齐

## [0.29.2] - 2026-12-07

- 构建日志界面：日志搜索占位 Find in logs 1 条，警告计数标签规则（N warning lines）1 条；终端命令与输出按代码边界保留原文；1526 词条 / 52 规则

## [0.29.1] - 2026-12-07

- Tips 推荐弹窗卡片 27 条：智能体审查、速度分析、推送通知、Chrome 扩展、AI Gateway 额度、快速导航、Slack 集成、Claude Code、编码智能体插件、Vercel Flags、免费域名与固定费率 CDN 的标题、描述句与按钮；1525 词条 / 51 规则

## [0.29.0] - 2026-12-07

- 新增字符串采集工具：内置 Vercel 已知页面 URL 清单，抓取公开页文案并与现有词典比对，输出未收录候选报告；登录态页面仅列清单、不抓取，候选需人工取证后再入词典；1498 词条 / 51 规则

## [0.28.7] - 2026-12-07

- 团队切换弹窗 3 条：搜索占位、团队空态说明与创建团队协作说明；1498 词条 / 51 规则

## [0.28.6] - 2026-12-07

- 运行时日志空态 7 条：空态标题、说明、其他数据源与三类日志入口；1495 词条 / 51 规则

## [0.28.5] - 2026-12-07

- 推荐清单补充 Set Up Bot Management 1 条；1488 词条 / 51 规则

## [0.28.4] - 2026-12-07

- 修复部署设置底部更新提示在内联代码拆分时未翻译的问题，补充前后片段词条；1487 词条 / 51 规则

## [0.28.3] - 2026-12-07

- Vercel CI 设置方式选择 6 条：方式说明、智能体方式、手动方式与开始设置按钮；1485 词条 / 51 规则

## [0.28.2] - 2026-12-07

- 项目更多操作菜单 4 条：收藏、管理域名、导入目录与查看 Git 仓库；1479 词条 / 51 规则

## [0.28.1] - 2026-12-07

- 工具栏二维码弹窗 4 条：弹窗标题、扫码说明、生产部署工具栏访问说明与扩展安装按钮；1475 词条 / 51 规则

## [0.28.0] - 2026-12-07

- 部署设置与概览 21 条：推荐项标题与说明、生产构建优先、运行时设置、函数 CPU / 保护策略、推荐清单链接与活跃分支空态；新增 `online` 计数规则，1471 词条 / 51 规则
- 版本号改为根目录 `VERSION` 单一来源，补充 package.json、锁文件、产物与当前文档版本的同步及一致性校验。

## [0.27.0] - 2026-12-07

- 项目设置页 21 条：项目名称与头像、项目层级、工具栏下拉、预览后缀、数据偏好、项目转移、暂停与删除说明；新增 `dict-project-settings` 模块，1450 词条 / 50 规则

## [0.26.0] - 2026-12-07

- Token Pass 页面 12 条：付费额度说明、隐私留存、支持工具、更多模型提示、升级入口、Token 对比倍数与估算口径，1429 词条 / 50 规则

## [0.25.0] - 2026-12-07

- AI Gateway 入门引导页 18 条：入门标题、密钥创建与导出、付费 / 免费额度、首次请求、受支持模型列表与聊天模板说明，1417 词条 / 50 规则

## [0.24.2] - 2026-12-06

- CI 设置空态补 5 条：Vercel CI 入口、筛选器、仓库分析说明、仓库设置与手动设置入口，1399 词条 / 50 规则

## [0.24.1] - 2026-12-06

- 应用列表空态补 5 条：Apps 标题、团队授权说明、创建应用按钮、空态提示与搜索占位，1394 词条 / 50 规则

## [0.24.0] - 2026-12-06

- 安全与隐私设置页 65 条：安全看板、令牌吊销、Git 保护范围、已验证提交、密钥值、审计日志、身份配置、2FA 强制、IP 可见性与封禁规则；新增高优先级问题计数规则 1 条，1389 词条 / 50 规则

## [0.23.0] - 2026-12-06

- 日志导出空态 4 条：Drains 标题、数据转发说明、开始使用引导与首个日志导出升级提示，1324 词条 / 49 规则

## [0.22.0] - 2026-12-06

- 连接器权限页 8 条：Vercel Connect 说明、连接器权限、管理员角色与创建管理连接器选项，1320 词条 / 49 规则

## [0.21.0] - 2026-12-06

- 智能体设置页 13 条：对话开关、代码审查、安全审查、异常调查、Observability Plus 说明与用量账单提示，1312 词条 / 49 规则

## [0.20.0] - 2026-12-06

- 团队成员页 9 条：邀请成员表单、免费试用邀请提示、团队角色筛选、双重验证状态与日期排序，1299 词条 / 49 规则

## [0.19.1] - 2026-12-06

- 发票页空态补 3 条：`All Invoices`、`No Invoices` 与空态说明句，1290 词条 / 49 规则

## [0.19.0] - 2026-12-06

- 团队构建设置页 36 条：构建机器、按需并发构建、远程缓存、OIDC 策略与部署保留策略；合并 1 条大小写重复的并发构建权益词条，1287 词条 / 49 规则

## [0.18.1] - 2026-12-06

- 支出管理 / 预算空态补 4 条：预算说明片段、AI Gateway 预算与升级提示长句，1252 词条 / 49 规则

## [0.18.0] - 2026-12-06

- 套餐与付款设置页 37 条：升级权益清单、付款方式、AI Gateway 额度、固定费率 CDN 配额与附加项说明，1248 词条 / 49 规则

## [0.17.0] - 2026-12-06

- 团队设置页 23 条：团队名称 / URL / 头像 / ID 说明、预览部署后缀、Vercel 工具栏与数据偏好，含工具栏说明的链接拆分片段，1211 词条 / 49 规则

## [0.16.0] - 2026-12-06

- 通知设置页 25 条：`Web` / `Push` / `SMS` / `Mute` 渠道、团队、部署、域名、集成、安全等事件类别与说明长句，1188 词条 / 49 规则

## [0.15.1] - 2026-12-04

### 修复

- 动态更新失效：文本映射改为 `{ src, out }`，页面改写同一节点时丢弃旧映射并按新原文重译
- 属性映射按单属性记录，`MutationObserver` 新增 `attributes` 监听，元素根节点也纳入属性通道
- 保留原 `@namespace`，避免 Tampermonkey 更新时生成重复脚本；补 `@homepageURL`

### 变更

- 站点去重（T-175）：`docs/index.html`（GitHub Pages 镜像）的 canonical / og:url / JSON-LD `url` 统一指向主站 `https://vercel.appti.cn`，`docs/robots.txt` 与 `docs/sitemap.xml` 同步改指主站，不再自指 Pages 地址；`check:landing` 增「两页 canonical / og:url 均为 SITE_URL」「docs 抓取声明不得自指」两条断言（规范 V1.70）。

- 渠道巡检（T-174）：`check:channels -- --ci` 对「GitHub 已发同版本、GreasyFork 仅落后」按 24 h 镜像宽限放行（只挂 `::warning::`），超时才判失败，并给出手动同步出口；`channels.yml` 把放行时的 `⚠` 也挂成注释。起因是 v0.47.3 发布后 `channels` 变红，唯一差异为 `GreasyFork 版本号 0.47.2 ≠ 本地 0.47.3`。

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
