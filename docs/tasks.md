# Vercel 中文翻译油猴脚本 — 任务清单

> 本文件是项目**唯一任务源（SSOT）**，只维护未完成任务、进度汇总与 backlog。
> 已完成任务按阶段与版本归档于 [`docs/tasks-done.md`](./tasks-done.md)，两文档不重复维护同一条目。
> 项目约束与契约见 [`docs/项目规范.md`](./项目规范.md)；版本号唯一权威为根目录 `VERSION`。
> 数据口径：词条数 / 规则数取自 `npm run check` 实测值（2027-01-01 核对）。
> 本文件最近整理：2027-01-02（T-175 双落地页去重：`docs/` 镜像的 canonical / og:url / JSON-LD `url` / robots / sitemap 全部改指主站 `SITE_URL`，`check:landing` 增两条断言，规范 V1.70；T-174 渠道巡检镜像宽限：`--ci` 对「GitHub 已发同版本、仅 GreasyFork 落后且发布 < 24 h」放行并挂 `::warning::`，超时才失败，规范 V1.69；T-173 性能基线进 CI：`npm run perf` 用 `vm` 跑 1200 次查询工作集，冷 39.4 ms / 热 30.0 ms / 索引约 2 ms，阈值刻意留两个数量级；T-172 自定义词典限额改按 UTF-8 字节（旧口径用字符数把 512 KB 放宽到约 1.5 MB）、待补模板空译导入给出「先填空再导入」提示，v0.47.4 全链路同步；T-171 渠道巡检真跑通：Actions 被 Cloudflare 挡成 403，GreasyFork 侧改由 `update.greasyfork.org` 脚本文本兜底；实测版本一直同步，唯一差异是托管副本比仓库产物大 244 B，字节口径改为有条件比对，失败差异挂注解，规范升 V1.67；T-170 渠道巡检转无人值守（不升版）：`check:channels` 在本机恒 exit 2、`check.yml` 里也没有，等于从未真正执行过，现由 `.github/workflows/channels.yml` 每次推送与每日 09:00 在 Actions 跑 `--ci`（本地领先＝已提交未发布只告警；两渠道已跟上却仍不一致、`namespace` 漂移才判失败；站点不可达降级告警），`cmpVersion` 加 7 组 `--self-test` 并在 `check.yml` 常跑，规范升 V1.66；T-169 展示页补 robots.txt / sitemap.xml 抓取入口，v0.47.2；T-168 展示页回填正式域名 `https://vercel.appti.cn`：`SITE_URL` 单点驱动 metadataBase / canonical / og:url / JSON-LD url，v0.47.2；T-167 未命中原文收集与待补模板导出：面板 `待补` 导出本页漏译模板，覆盖率缺口转向用户侧自助，v0.47.0；T-166 自定义词典 MVP 交付：P2「用户自定义词典」立项并落地 `core/user-dict.js` + `panel/panel-dict.js`，面板内本地 JSON 导入 / 导出 / 清空，查询顺序改为「用户 > 内置 > 日期 > 规则」，v0.46.0 全链路同步；T-165 公开页词典覆盖率回补第二轮：新建 `dict/coverage-round2.js` 承接 `/pricing` 与 `/security` 的 41 条简繁词条，`scripts/samples-coverage-round2.mjs` 补 36 条回归用例，v0.45.29 全链路同步；T-164 站点产物与工具链修复（不升版）：导出产物残留 `localhost:3000` 与构建 ID 注释（`404.html` / `index.txt`）清除、社交预览图改仓库绝对地址、`version.mjs` 缺命令不再静默 exit 0、`landing-check` 旧仓名报错文案与 `extract` 空文档防护；T-163 更新链路脚本审查修复（不升版）：`scripts/ci-loop/config.mjs` 的 `VERSION` 由硬编码改为读取根目录 `VERSION`，`version:check` 增「脚本内禁止硬编码 `const VERSION`」守卫，`.gitattributes` 钉 `dist/vercel-cn.user.js text eol=lf` 且 `channels-check` 本地字节按 LF 归一；T-162 补齐项目设置通用页 `/settings/general` 内联元素拆分与文案变化导致的 10 条漏译，新增 `dict/project-general.js` 与 `samples-project-general.mjs`，v0.45.28 全链路同步；T-161 文档体系梳理（不升版）：新增 `docs/README.md` 文档总索引并在 README / 规范 §2 / `llms.txt` 三处互指，全量校准 README、PROMPT、规范、发布流程、seo-geo、nextjs-migration 与社区文件口径，`scripts/glossary.mjs` 术语门禁由 5 条扩至 30 条；T-160 首轮公开页词典覆盖率回补，v0.45.27 全链路同步；T-159 补齐部署保护页文案新变体与内联链接拆分片段，v0.45.26 全链路同步；T-158 补齐沙箱区域页新版文案变体与回归用例，v0.45.25 全链路同步；T-157 补齐项目设置项目成员页词条与回归用例，v0.45.24 全链路同步；T-156 补齐项目设置 Tracing 页词条与回归用例，v0.45.23 全链路同步；T-155 补齐项目活动页动态规则与回归用例，v0.45.22 全链路同步；T-129 展示页 Next.js 静态导出迁移实施完成并归档；T-154 补齐项目设置 Git 页词条，v0.45.21 全链路同步；T-153 补 Tips「网站分析」引导卡漏译长句，v0.45.20；编号 T-151 已在阶段一百零六被 README 关键词任务占用，历史未单列）。

## 1. 项目概览

- **目标**：为 <https://vercel.com/> 提供实时界面中文化的 Tampermonkey（油猴）脚本。
- **语言**：简体中文（默认）→ 繁体中文 → 英文。
- **交付形态**：单文件 `dist/vercel-cn.user.js`，`@grant none`，离线、零外部依赖。
- **翻译来源**：内置词典 + 日期本地化。词典由 69 个词典子模块组成（58 个业务域 + 9 个动态规则模块），共 2547 词条 / 99 规则。
- 当前版本：0.47.17（与 `VERSION` 一致，由 `version:check` 校验）。

## 2. 当前任务

进行中：0 项；待办：0 项（`T-01 ~ T-173` 均已归档；`T-151` 为历史重号，未单列）。下一轮候选与未立项事项统一在第 4 节按优先级评估，评估后仍不满足立项条件的保持原状态，不虚报完成。

## 3. 进度汇总

T-01 ~ T-190 均已实施并归档（`T-151` 为历史重号，未单列），累计 2710 词条 / 102 规则。逐条验收说明与所属版本见 [`docs/tasks-done.md`](./tasks-done.md)；下表按阶段合并，仅保留收尾规模与版本区间。

| 任务区间 | 版本区间 | 阶段主题 | 收尾规模（词条 / 规则） |
|---------|---------|---------|----------------------|
| T-01 ~ T-10 | 0.1.x | 项目骨架：配置、词典、翻译引擎、DOM 扫描、控制面板、打包与校验脚本、README | — |
| T-11 ~ T-16 | 0.2.0 | 词典按业务域拆分为 4 个子模块；扩充导航 / 账号 / 项目 / 部署 / 域名词条与动态规则 | 217 / 12 |
| T-17 ~ T-26 | 0.3.0 | 扩至 8 个子模块：新增账单、函数、可观测性、集成；校验增加跨模块重复检测 | 552 / 24 |
| T-27 ~ T-33 | 0.4.0 | 抓取 22 个公开路由补词，新增站点 / 产品 / 控制台子模块，扩至 11 个 | 904 / 37 |
| T-34 ~ T-39 | 0.5.0 | 用量页纯时长误译修正；日期本地化下沉到引擎 | 934 / 32 |
| T-40 ~ T-46 | 0.6.0 ~ 0.7.0 | 账户设置页补词；规范 V1.0 与文档索引；控制面板 UI 改版 | 999 / 32 |
| T-47 ~ T-50 | 0.8.0 ~ 0.8.1 | 公开页长句抽取与整段翻译；控制台 Create New 菜单 | 1063 / 32 |
| T-51 ~ T-57 | 0.9.0 ~ 0.10.1 | 模板库卡片与模板规则、新建项目页；属性通道（placeholder / title / aria-label / alt）翻译 | 1080 / 36 |
| T-58 ~ T-62 | 0.11.0 ~ 0.11.3 | 智能体、账户、Webhook 补词；术语统一、术语表与门禁建立 | 1135 / 36 |
| T-63 ~ T-69 | 0.12.0 ~ 0.15.1 | 面板拖动与收起；部署详情页；添加域名弹窗；连接器页；全项目审查修复与文档审校 | 1163 / 49 |
| T-70 ~ T-85 | 0.16.0 ~ 0.27.0 | 通知、团队、套餐付款、团队构建、团队成员、智能体设置、连接器权限、日志导出、安全隐私、应用与 CI 设置、Token Pass、项目设置等页面成批覆盖 | 1450 / 50 |
| T-86 ~ T-95 | 0.28.0 ~ 0.29.0 | 版本号统一来源与同步校验；部署设置、二维码、运行时日志等页面；字符串采集工具 | 1498 / 51 |
| T-96 ~ T-113 | 0.29.1 ~ 0.35.0 | Tips 卡片、构建日志、SEO/GEO 文档、引导页与多张控制台设置页；升级结账弹窗与构建状态 | 1701 / 57 |
| T-114 ~ T-127 | 0.36.0 ~ 0.45.1 | Drives、活动、高级设置、Web Analytics 及文档页、域名筛选、删除确认、展示页与双主题切换 | 1861 / 64 |
| T-128 ~ T-137 | 0.45.2 ~ 0.45.9 | 域名详情抽屉与 select 选项翻译、源码子目录重构、账户 / 路由 / 时间范围 / Speed Insights / 认证 / 授权应用 / 发票设置 | 1913 / 70 |
| T-138 ~ T-143 | 0.45.10 ~ 0.45.14（另有 Unreleased 治理批次） | 账单条目、发票空态、邀请、域名列表、CDN 弹窗；社区健康文件迁移与仓库治理 | 1931 / 71 |
| T-144 | 0.45.15 | 代码审查修复：翻译缓存键大小写、构建压缩误删风险、门禁正则绕过、面板宽度与数值校验 | 1931 / 71 |
| T-145 | 0.45.16 | 首页 Tips 分析与集成引导卡；新建 `dict/analytics.js` 承接分析卡文案 | 1936 / 71 |
| T-146 | 0.45.17 | 部署列表页更多操作菜单（创建部署 / Git 设置）、保留期提示长句、查看最近删除按钮 | 1940 / 71 |
| T-147 | 0.45.18 | 环境变量页；新建 `dict/env.js` 承接说明、页签、筛选器、空态与系统变量开关 | 1952 / 71 |
| T-148 | 不升版（治理） | 发布链路自动化：`release.yml` 标签触发发布、`release-notes.mjs` 生成正文、`docs/发布流程.md` 检查清单与 GreasyFork 同步 | 1952 / 71 |
| T-149 | 不升版（治理） | GreasyFork 上架（脚本 610969）并配置源代码自动同步；README 与发布流程补入口、统计口径与 webhook 说明 | 1952 / 71 |
| T-150 | 0.45.19 | 全仓审查收口：仓库 URL 统一为 `Vercel-CN`（90 处，含 github.io 死链）、新增 `check:landing` 展示页一致性校验并入 CI、`version:check` 补进两道工作流、Skew Protection 译名统一「版本偏移保护」 | 1952 / 71 |
| T-152 | 不升版（治理） | 巡检自动化：新增 `coverage.mjs`（公开页待补缺口按页排序，含全站通用剥离）与 `channels-check.mjs`（GitHub / GreasyFork / 本地三方版本与字节校验，Windows 自动借用系统代理、退出码区分不一致与不可达） | 1952 / 71 |
| T-153 | 0.45.20 | Tips「网站分析」引导卡漏译长句 `Collect insights on user behavior and site performance with page view metrics.` 补入 `dict/analytics.js`（简中 / 繁中）与 2 条回归用例；全链路版本与计数槽位同步 | 1953 / 71 |
| T-154 | 0.45.21 | 项目设置 Git 页补词：新增 `dict/git.js`（第 33 个子模块）承接已连接仓库 / 自动代码与安全审查 / Git 提交状态 / LFS / 部署钩子 21 条词条，`dict/input.js` 补占位 `My Example Hook`；全链路版本与计数槽位同步 | 1975 / 71 |
| T-129 | 0.45.21（实施） | 展示页迁移 Next.js：`src/site/` App Router 静态导出工程与独立依赖，`npm run build:site` 产出 `site/`，保留 `docs/index.html` 与 Release 下载量口径，本轮不接入 Blob | 1975 / 71 |
| T-155 | 0.45.22 | 项目活动页动态规则：新增 `dict/patterns-activity.js`（第 34 个词典子模块，第 3 个动态规则模块）覆盖时间范围、别名分配与部署事件 7 条规则，`scripts/samples-activity.mjs` 补 10 条回归用例；`layout.jsx` 规则数改实测派生；全链路版本与计数槽位同步 | 1975 / 78 |
| T-156 | 0.45.23 | 项目设置 Tracing 页补词：新增 `dict/tracing.js`（第 35 个词典子模块、第 32 个业务域模块）承接采样与收集说明、空态、按环境或路径前缀设置采样率、添加采样规则 4 条简繁词条，`scripts/samples-tracing.mjs` 补 8 条回归用例；全链路版本与计数槽位同步 | 1979 / 78 |
| T-157 | 0.45.24 | 项目设置项目成员页补词：新增 `dict/project-members.js`（第 36 个词典子模块、第 33 个业务域模块）承接页面说明、分配项目角色区块、表单标签与 `Project Viewer` 10 条简繁词条（含链接拆分片段），`dict/input.js` 补占位，`scripts/samples-project-members.mjs` 补 18 条回归用例；全链路版本与计数槽位同步 | 1990 / 78 |
| T-158 | 0.45.25 | 沙箱区域页新版文案补词：`product.js` 原「沙箱区域」段迁至 `dict/sandbox-regions.js`（第 37 个词典子模块、第 34 个业务域模块）并补 `Sandboxes can only use ...` / `Follower regions` / `Failover regions ...` 等 8 条简繁词条与链接拆分片段，`scripts/samples-sandbox-regions.mjs` 补 20 条回归用例；全链路版本与计数槽位同步 | 1998 / 78 |
| T-159 | 0.45.26 | 部署保护页补词：新建 `dict/deployment-protection.js`（第 38 个词典子模块、第 35 个业务域模块）承接 3 处文案新变体与内联链接 / 代码元素拆分片段共 21 条简繁词条，`scripts/samples-deployment-protection.mjs` 补 29 条回归用例；全链路版本与计数槽位同步 | 2019 / 78 |
| T-160 | 0.45.27 | 首轮公开页词典覆盖率回补：依据 `npm run collect -- --public` 与 `docs/覆盖率巡检.md` 缺口排序，按规范 §9 公开页抓取口径筛选 522 条可译候选，新建 7 个 `coverage-*` 业务域词典子模块（第 39~45 个）补入 359 条简繁词条，`scripts/samples-coverage.mjs` 补 140 条回归用例；全链路版本与计数槽位同步 | 2378 / 78 |
| T-190 | 0.47.17 | 客户案例页补词：新增 `dict/patterns-story.js`（`Read <客户名> story` 规则）、`dict/coverage-customers.js`（文案 6 / 分类 6 / 故事标题 8 / 证言 3）；`no-translate` 增 `LOGO_ALT` 驼峰 alt 判定与 44 个客户品牌，logo 不再算缺口；`/customers` 待补 93 → 1~2（证言随机轮换）；`samples-customers.mjs`；规模 2710 / 102 / 69，产物 419135 B | 2710 / 102 |
| T-189 | 0.47.16 | 公开页扩容与营销页补词：`scripts/urls.mjs` 新增 12 个实测 200 的公开页（/ai /agent /v0 /customers /blog /frameworks /docs/cli /docs/rest-api /docs/storage /domains /deployments /contact/sales）；新增 `dict/coverage-ai.js`（53 条）、`dict/coverage-agent2.js`（73 条）、`dict/coverage-agent3.js`（弯引号变体）；`no-translate` 补演示噪声（时间戳 / commit 哈希 / 频道名 / 文件名 / 状态码）与客户 logo 品牌；`/ai` `/agent` 待补归零；新增 `samples-ai.mjs`；规模 2685 / 101 / 67 | 2685 / 101 |
| T-188 | 0.47.15 | `patterns-card` 补小写起始规则（`Open fal`）+ 新增 `samples-integrations3`；`patterns-quota` 加 `$X trial credit`；新增 `coverage-docs3` 回补 4 条；13 页待补归零，可译串覆盖率 1856/1856 = 100%（剔除 508 条不译），产物 390472 B | 2551 / 101 |
| T-187 | 0.47.15 | 采集比对键统一：`scripts/extract.mjs` 改用 `toKey()`，`/integrations` 待补 99 → 1（其中 98 条是已收录整句被误判的假缺口）；`no-translate` 扩充集成产品名、`Open <产品名>` 与 `$X trial credit` 计为规则已覆盖、新增四条半句启发，判定顺序改为专用类别先行 | 2551 / 101 |
| T-186 | 0.47.14 | 覆盖率口径修正：新增 `scripts/text-key.mjs`（统一归一，`coverage`/`dict-store` 共用），`coverage` 接入不译分类并把分母剔除，输出逐页覆盖率；修正后 13 页可译串覆盖率 94.2%（1855/1969，剔除 398 条不译），`/` `/pricing` `/enterprise` `/security` 归零；`docs/覆盖率巡检.md` 重生成；规模 2547 / 99 / 63，产物 389515 B | 2547 / 99 |
| T-185 | 0.47.13 | 采集待补全站归零：`patterns-quota` 增 `$X/mo` 规则、`patterns-thumb` 放开介词 `on`（真实模板名 `Express on Bun`）、`no-translate` 补齐规则覆盖判定并修 `BARE_DOMAIN` 回溯缺陷 + URL 路径判定；补 2 条词条；13 页待补全部为 0；规模 2547 / 99 / 63，产物 389515 B | 2547 / 99 |
| T-184 | 0.47.12 | 采集报告分层与全称月份日期：新增 `scripts/no-translate.mjs`（七类不译判定：品牌 / SQL / 字段名 / 域名 / 作者行 / 句中片段 / 规则已覆盖）并在 `collect` 报告拆「待补候选 / 已知不译」两段，`/enterprise` `/docs` `/new` 待补归零；新增 `dict/patterns-date-full.js`（12 条全称月份日期规则，补内置本地化只认缩写的缺口）；补 3 条词条；`samples-date-full.mjs` 8 组用例；规模 2545 / 98 / 63，产物 388883 B | 2545 / 98 |
| T-183 | 0.47.11 | 首页营销文案回补：新增 `dict/coverage-home2.js`（10 条：首屏标语、智能体专区、客户数片段、产品演示台词）；跨段拼接片段（`Mintlify powers documentation for over 20,000` 等）按口径不收；`samples-home2.mjs` 13 组用例；规模 2542 / 86 / 62，产物 387377 B | 2542 / 86 |
| T-182 | 0.47.10 | 更新日志页 AI Gateway 句式规则化：新增 `dict/patterns-gateway.js`（3 条规则覆盖 `X now available on AI Gateway` / `on Y in AI Gateway` / `in public beta on AI Gateway.`，具体优先排序 + 可选系动词组）与 `dict/coverage-changelog.js`（6 条单发条目）；`samples-changelog.mjs` 12 组用例（含无主语、缺句号两条边界）；规模 2532 / 86 / 61，产物 385161 B | 2532 / 86 |
| T-181 | 0.47.9 | 登录 / 注册 / 新建项目 / 联系页覆盖率回补：`dict/coverage-auth.js`（11 条：登录方式后缀、条款名、注册与建项流程片段）、`dict/coverage-contact.js`（3 条：`More ways to connect` 与两条 `Vercel Status:` 整串）；页脚状态条放弃正则前缀切分（分组不递归翻译），改整串词条；`check` 拦下 8 条跨模块重复并在写入前剔除；`samples-auth.mjs` 18 组用例；规模 2526 / 83 / 59，产物 383637 B | 2526 / 83 |
| T-180 | 0.47.8 | 企业方案页与模板库覆盖率回补：`/enterprise` 58 条候选新增 `dict/coverage-enterprise2.js`（11 条：企业能力分组、SLA、描述片段），`/templates` 48 条候选新增 `dict/coverage-templates.js`（4 条整句）与 `dict/patterns-thumb.js`（`<模板名> thumbnail` 一条规则覆盖全部缩略图 alt，前缀排除冠词与介词以免整句误译）；`samples-enterprise-templates.mjs` 22 组用例；规模 2513 / 83 / 57，产物 382007 B | 2513 / 83 |
| T-179 | 0.47.7 | 定价页覆盖率回补第三轮：`/pricing` 84 条候选，新增 `dict/coverage-pricing-3.js`（21 条：6 条额度说明、9 条内联拆片段、6 条长句）与 `dict/patterns-quota.js`（`Up to N` / `Starting at $X per 1K|1M` 两条额度与起价规则，数字与货币原样保留）；译文 `$$1` 被 `String.replace` 解析成「字面 $ + 1」导致金额退化为 $1，改用 `$$$1` 后修复；`samples-pricing3.mjs` 30 组用例；规模 2498 / 82 / 54，产物 378902 B | 2498 / 82 |
| T-178 | 0.47.6 | 安全页覆盖率回补：`/security` 待补 73/242，新增 `dict/coverage-security2.js`（14 条：4 个风险等级、3 个入口、8 条 FAQ 片段）与 `dict/patterns-cert.js`（`^([A-Z0-9][A-Z0-9 ]{0,24}?) certification$`，覆盖 6 个认证徽标）；首版规则把 `We finished the certification` 误译成「We finished the 认证」，被抽样用例拦下后收紧为全大写认证名；`samples-security2.mjs` 25 组用例；规模 2477 / 80 / 52，产物 374851 B | 2477 / 80 |
| T-177 | 0.47.5 | 文档首页覆盖率回补：`/docs` 待补 64/265 且被全部子页复用，新增 `dict/coverage-docs2.js`（15 条：6 条导航与 aria-label、5 条 AI 分组描述、4 条基础设施描述），剔除 27 条 SDK/框架/社媒名、日期与更新日志标题；`samples-docs2.mjs` 27 组用例；待补降到 44（剩余皆为产品名）；规模 2460 / 79 / 50，产物 370883 B | 2460 / 79 |
| T-176 | 0.47.4 | 集成市场页覆盖率回补第二轮：`npm run coverage` 显示 `/integrations` 待补 111/214（缺口最大页），`collect` 出 110 条候选，剔除 78 条产品名 / 品牌缩写 / 拆碎单词后新增 `dict/coverage-integrations2.js`（20 条：3 条 aria-label、8 个分类词、4 条整句描述）与 `dict/patterns-card.js`（`^Open ([A-Z][\w .+-]{0,39})$` 一条规则覆盖 26 个卡片 aria-label，整句不误译）；`samples-integrations2.mjs` 24 组用例；规模 2445 / 79 / 49，产物 367995 B | 2445 / 79 |
| T-175 | 不升版（治理） | 双落地页去重：`docs/index.html`（Pages 镜像）canonical / og:url / JSON-LD `url` 统一指向主站 `SITE_URL`，`docs/robots.txt` 与 `docs/sitemap.xml` 改指主站不再自指；`check:landing` 增两条断言；规范 V1.70 | 2429 / 78 |
| T-174 | 不升版（治理） | 渠道巡检镜像宽限：`--ci` 对「GitHub 已发同版本、仅 GreasyFork 落后且发布 < 24 h」放行（exit 0 + `⚠`），超时才失败并给手动同步出口；`channels.yml` 把放行时的 `⚠` 挂 `::warning::`；规范 V1.69、发布流程 §5.3 | 2429 / 78 |
| T-173 | 不升版（治理） | 性能基线进 CI：新增 `scripts/perf.mjs`（`npm run perf`），`vm` 沙箱加载核心模块并跑 1200 次查询工作集，测索引构建 / 冷缓存 / 热缓存，实测冷 39.4 ms（0.033 ms/次）、热 30.0 ms、索引约 2 ms；阈值冷 ≤ 6000 ms、热 ≤ 1500 ms，只拦量级退化；`check.yml` 增一步，规范 §9 / §10.3 与 README 命令同步 | 2429 / 78 |
| T-172 | 0.47.3 | 自定义词典限额改按 UTF-8 字节 + 空译模板提示：`src/core/user-dict.js` 的 512 KB 判断由 `String.length`（UTF-16 字符数，中文实际放宽到约 1.5 MB）改为 `TextEncoder` 统计 UTF-8 字节（无该 API 退回字符数），暴露 `userDict.byteLen()`；待补模板（译文本空）导入的报错由「没有可用词条」改为「译文还是空的：先填 zh-CN 或 zh-TW 再导入」；`scripts/dom-test.mjs` 补 3 组断言；全链路版本与计数槽位同步 | 2429 / 78 |
| T-171 | 0.47.2 | 渠道巡检真跑通（纯工具链治理，不升版）：把 `check:channels` 搬进 CI 后发现 Actions 也被 Cloudflare 挡（`610969.json` HTTP 403，换浏览器 UA 无效），新增 `getText` / `parseUserJs` 在 JSON 被拦时改拉 `update.greasyfork.org` 脚本文本解析 `@version` / `@namespace`；实测结论是 **GreasyFork 版本一直同步**，唯一差异是托管副本 365886 B ≠ 仓库产物 365642 B（+244 B，GreasyFork 改写文件），故字节口径收紧为「统计 JSON 可用时才比」，更新地址路径只比版本与 `namespace`；workflow 在 exit 1 时把差异逐条挂成 `::error::` 注解，`--json` 增 `forkVia`，`--self-test` 增 `parseUserJs` 样例；规范升 V1.67 | 2429 / 78 |
| T-170 | 0.47.2 | 渠道巡检转无人值守（纯工具链治理，不升版）：`check:channels` 需公网、本机恒 exit 2、`check.yml` 里也没有，等于从未真正执行过；`scripts/channels-check.mjs` 新增 `--ci`（本地版本同时领先两渠道＝已提交未发布只告警，两渠道已跟上却仍不一致或 `namespace` 漂移才判失败）与 `--self-test`（`cmpVersion` 7 组不触网用例），新增 `.github/workflows/channels.yml` 每次推送与每日 09:00 巡检（exit 2 降级告警），`check.yml` 增 `--self-test` 一步；规范升 V1.66，`发布流程.md` §4.E / §5 同步 | 2429 / 78 |
| T-169 | 0.47.2 | 展示页抓取入口：`scripts/build-site.mjs` 末尾按 `SITE_URL` 生成 `site/robots.txt`（`Allow: /` + `Sitemap:` 声明）与 `site/sitemap.xml`（单页只列首页），`docs/` 补 Pages 版同名文件（指向 `https://sutchan.github.io/Vercel-CN/`）；动机是 0.47.1 已有 canonical / OG / JSON-LD，但两个可索引页面此前都没有抓取入口与站点地图 | 2429 / 78 |
| T-168 | 0.47.1 | 展示页回填正式域名：从仓库 About 的 homepage 取到线上域名 `https://vercel.appti.cn`（实测 HTTP 200、已在服务 0.47.x 产物），新增 `SITE_URL` 常量，`layout.jsx` 加 `metadataBase` / `alternates.canonical` / `openGraph.url` / JSON-LD `url`，导出实测 `og:url` ×2、`canonical` ×1、域名 ×6、`localhost:3000` 0 处；README / `llms.txt` / `seo-geo.md` §6.5 同步，规范 §14 改为「`SITE_URL` 单点维护」，升 V1.64 | 2429 / 78 |
| T-167 | 0.47.0 | 未命中原文收集与待补模板导出：新增 `src/core/miss-log.js`（仅内存、300 条上限、只收含字母原文、同原文去重），`core/translator.js` 规则也未命中时记入，面板「自定义词典」行加 `待补` 按钮导出 `vercel-cn-todo.json`（译文留空，填后走同一行导入）；动机是 `npm run coverage` 显示剩余 815 条以待补词价值低的类别为主，改由用户自助采集自己常看的页面；`scripts/dom-test.mjs` 补 8 条断言；规范升 V1.63 | 2429 / 78 |
| T-166 | 0.46.0 | 自定义词典 MVP（P2 立项落地）：拍板存储格式 `{"v":1,"entries":{"原文":{"zh-CN","zh-TW"}}}` 与独立键 `vercel-cn:user-dict`、合并规则「用户 > 内置 > 日期 > 规则」、还原沿用 scanner 原文快照；新增 `src/core/user-dict.js`（校验 / 合并 / 小写索引 / 导出 / 清空，限额 2000 条 / 512 KB / 单条原文 200 字符）与 `src/panel/panel-dict.js`（面板一行 + 导入导出清空 + 3 秒提示），`core/translator.js` 前置用户词条查询，`scripts/dom-test.mjs` 补 9 条断言；规范升 V1.62 | 2429 / 78 |
| T-165 | 0.45.29 | 公开页词典覆盖率回补第二轮：按 `npm run coverage` 缺口排序，用 `npm run collect -- --url /pricing` / `--url /security` 取逐条候选取证，排除价格数字、`Up to N` 额度与认证名后新建 `dict/coverage-round2.js`（第 47 个词典子模块、第 44 个业务域模块）承接 41 条简繁词条（定价页套餐对比 / 计费项 / FAQ 问句 / 内联拆片段，安全页标题句与 FAQ），`scripts/samples-coverage-round2.mjs` 补 36 条回归用例（含简繁术语一致性：應用程式 / 快取 / 遞迴 / 智慧代理，`A new era of building. A new era of risk.` 沿用 `coverage-security` 既有译文）；`docs/覆盖率巡检.md` 重新生成（13 页待补 815 条，`/pricing` 99/448、`/security` 79/242）；全链路版本与计数槽位同步 | 2429 / 78 |
| T-164 | 不升版（治理） | 站点产物与工具链修复：`src/site/app/layout.jsx` 的 OG / Twitter 图改为 `site-constants.mjs` 新增的 `SOCIAL_IMAGE_URL` 绝对地址（未设 metadataBase 时 Next 会把社交预览图解析成 `http://localhost:3000/assets/social-preview.png`）；`scripts/build-site.mjs` 后处理从只覆盖 `index.html` 扩到全部导出 HTML / RSC 载荷，404.html 与 index.txt 的 localhost 与构建 ID 注释一并清除，并新增「导出目录不得残留 localhost:3000」断言；`scripts/landing-check.mjs` 旧仓名报错文案改正（原文写着现名 `Vercel-CN`）；`scripts/version.mjs` 缺命令 / 未知命令改为打印用法并 exit 2（原先静默 exit 0）；`scripts/extract.mjs` 无 body 文档防护；`release.yml` 的字节比对改为与 `check.yml` 同口径排除 `site/`（RSC 载荷不可字节复现，原先打标签发布会因 `site/` 抖动误判失败） | 2388 / 78 |
| T-163 | 不升版（治理） | 更新链路脚本审查修复：`scripts/ci-loop/config.mjs` 的 `VERSION` 由硬编码 `'0.45.27'` 改为读取根目录 `VERSION`（巡检 `stopped.json` / `latest.md` 与 API `User-Agent` 曾停在旧版），`version:check` 增「`scripts/` 内禁止硬编码 `const VERSION`」机械守卫；`.gitattributes` 把 `dist/vercel-cn.user.js` 钉为 `text eol=lf`、`channels-check` 本地字节按 LF 归一后统计，修掉 Windows CRLF 检出下与 Release 附件差 5326 B 的「产物字节不一致」假红；`docs/发布流程.md` 自检路径改正为 `E:\Github\vercel-cn`；规范升 V1.59 | 2388 / 78 |
| T-162 | 0.45.28 | 项目设置通用页补词：依据用户登录态截图（`/sut/rust-fancyzones/settings/general`）新增 `dict/project-general.js`（第 46 个词典子模块、第 43 个业务域模块）承接 10 条简繁词条（工具栏下拉拆分片段、工具栏提示长句合并片段、底部链接片段、自定义域名后缀标题 / 说明合并句 / 优先说明 / 价格片段、数据偏好弯引号开关与团队层级禁用前缀），`scripts/samples-project-general.mjs` 补 20 条回归用例；全链路版本与计数槽位同步 | 2388 / 78 |
| T-161 | 不升版（治理） | 文档体系梳理：新增 `docs/README.md` 文档总索引（分类索引 + 阅读路径 + 与 `docs/index.html` 落地页职责区分），README / 规范 §2 / `llms.txt` 三处互指；适用于现行实现的文档全量校准（`src/site/` 源码与 `site/` 产物口径、CI 步骤、13 个版本槽位归属、抽样用例归属、仓库现名 `sutchan/Vercel-CN`、示例版本占位化）；`scripts/glossary.mjs` 术语机械门禁由 5 条扩至 30 条并在 `docs/术语表.md` 写明覆盖范围；规范升 V1.57 | 2378 / 78 |

## 4. 待办与优先级评估（2027-01-01）

优先级口径：**P1** 价值明确、仅缺执行条件（素材 / 权限）；**P2** 需拍板或等待观测窗口；**P3** 暂缓（与现有交付契约冲突或收益未验证）。

| 事项 | 优先级 | 状态 | 阻塞原因与下一步 |
|------|-------|------|----------------|
| GitHub 仓库 About 需人工更新为 2547 条词条 / 99 条规则 | P1 | 待人工操作 | 2027-01-01 经 API 复核，线上 About 仍为「内置离线词典 1952 条 / 规则 71 条」，与 0.47.2 的 2429 / 78 差 477 条；About 是仓库页人工设置，改仓库内文档不同步。内置浏览器实测无法完成（github.com 在该浏览器连根页都加载不出、快照持续失败），且需登录态，`gh` 未安装。两条可行路径：① 你在 GitHub 仓库页 30 秒手改（文案见 §4 下方）；② 给我一个有 `repo` 权限的 PAT，我用 API 改 |
| 控制台其他内页补词（项目设置 / 集成详情 / 团队成员） | P1 | 待素材 | 需登录态截图；规范 §9 要求截图优先取证，无截图不得凭印象补词 |
| 登录态团队设置页（成员 / 角色 / 权限）补词 | P1 | 待素材 | 同上 |
| 公开页词典覆盖率回补（后续轮次） | P1 | 已收敛（不再排期） | 三轮（T-160 / T-165 / 2027-01-01 复核）后剩余 815 条，`/integrations` 110 条待补实测构成为第三方产品名（`Sentry` / `Supabase` / `Neon`…）、`Open <产品名>` aria-label、被内联元素切成的单字片段（`the` / `to` / `with`）与 3 条整句；单字片段入词典会误伤正文，产品名不进词典，可整段落词条已基本清零。产品决定：维护侧停止按页扫缺口，改由面板 `待补` 把漏译交给用户自助（T-167），确有整句再单条补 |
| SEO/GEO 效果复盘 | P2 | 等待观测窗口 | 需发布后 7–30 天数据，按 `docs/seo-geo.md` §6.3 / §6.4 采集流量与 AI 引用探针结果 |
| 用户自定义词典（离线导入 / 导出） | P2 | 已交付 MVP（T-166，v0.46.0） | 三项待决已拍板：格式 `{"v":1,"entries":…}` + 独立键 `vercel-cn:user-dict`、合并「用户 > 内置 > 日期 > 规则」、还原沿用 scanner 原文快照。后续若要扩到「按页面 / 按域启用」或「规则型自定义（正则）」再单独立项，避免把单文件体积与调试面一次推高 |
| 词典在线更新 | P3 | 决定不做（契约红线） | 与规范 §3「单文件、离线、无外部依赖、无网络请求」冲突。产品决定：维持离线，缺口用「发版补词 + 自定义词典」两条腿解决，不在单文件脚本里加联网更新通道 |
| 外部翻译 API 兜底 | P3 | 决定不做（契约红线） | 同上；未命中即外发原文涉隐私与离线可用性，且与「零网络请求」这一对外卖点直接矛盾。产品决定：未命中保持英文，用户可按自定义词典自补，不引入 API 依赖 |

**About 待人工更新的现成文案**（复制到仓库页 About 描述框即可）：

> Vercel 汉化脚本（离线词典·简繁英切换）：内置离线词典 2547 条 / 规则 99 条，零网络请求、可一键还原，不翻项目名、提交信息、构建日志与代码，支持导入本地自定义词典。Vercel Chinese Translator — offline-dictionary userscript localizing the Vercel dashboard to Simplified/Traditional Chinese, no network requests, fully reversible.

Website 字段保持 `https://vercel.appti.cn` 不变（与 `SITE_URL` 同口径）。

## 5. 任务流转

1. 新需求先在此登记：分配递增编号 `T-xx`，写清验收口径与涉及页面。
2. 实现完成且 `npm run check`、`npm run test:dom` 通过后，把条目**移出**本文件、按阶段追加到 `docs/tasks-done.md`（保留编号与版本），并更新第 3 节汇总。
3. 涉及能力或契约变化时同步 README 与 `docs/项目规范.md`；涉及术语调整时同步 `docs/术语表.md` 与 `scripts/glossary.mjs`。
4. 版本按 `docs/项目规范.md` §10 流程发布：只改 `VERSION`，由脚本派生其余槽位并校验；本文件的当前版本槽位随发布人工同步。
