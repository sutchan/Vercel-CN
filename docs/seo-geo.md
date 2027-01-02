# 仓库页 SEO / GEO 优化方案（Vercel-cn）

> 适用范围：`https://github.com/sutchan/Vercel-CN` 仓库页与其对外可索引内容（README、Releases、Wiki、GitHub Pages 落地页）。
> 更新时间：2027-01-01（文档口径复核；线上配置与采集仍以 2026-12-07 为准，未重新抓取）｜ 对应版本：0.29.3（**历史基线快照**，仅代表本文撰写时的对照状态）。
>
> **本文定位**：§2 / §6.5 的「优化前 / 优化后」对照与文中出现的词条数、标题数是 2026-12-07 撰写时的快照，不代表当前规模；**当前口径一律以仓库根目录 `VERSION` 与 `npm run check` 实测为准（本次复核时 0.47.2 / 2429 条词条 / 78 条动态规则）**。本文为文档改动，不升版本号。

## 1. 目标与定位

本项目是「把 Vercel 控制台界面本地化为中文」的 Tampermonkey 油猴脚本。搜索与生成式引擎里的真实需求集中在三类：

1. **找工具**：Vercel 有没有中文版 / 汉化插件 / 油猴脚本；
2. **找装法**：怎么安装、为什么装了没反应、怎么还原英文；
3. **找差异**：和浏览器整页翻译、沉浸式翻译相比有什么不同。

因此仓库页承担的不是「源码展示」，而是**工具落地页**：用最短路径让用户确认「这就是我要的中文方案」，并在 README 里一次性回答安装、范围、可逆性与安全边界。

## 2. 优化前基线（可核验）

| 项目 | 优化前状态 | 核验方式 |
|---|---|---|
| 页面标题（title） | `GitHub - sutchan/Vercel-CN: Tampermonkey userscript for translating vercel.com to Chinese · GitHub` | 抓取页面 `<title>` |
| About 描述 | `Tampermonkey userscript for translating vercel.com to Chinese`（纯英文，无中文关键词） | 页面 About 区 |
| Topics | 空（页面无 topic 标签） | 页面 About 区无可点击 topic |
| Website 字段 | 空 | About 区无外链 |
| 社交预览图 | 未设置（沿用账号头像 / 默认卡片） | 仓库 Settings → Social preview 为空 |
| README 结构 | 有特性 / 安装 / 使用 / 覆盖范围 / FAQ，但无目录、无「这是什么」定义段、无对比表、无机器可读事实表 | 历史 README |
| LICENSE | 有（MIT） | 仓库根 `LICENSE` |
| CONTRIBUTING | 缺失 | 仓库根无该文件 |
| CODE_OF_CONDUCT | 缺失 | 仓库根无该文件 |
| SECURITY | 缺失 | 仓库根无该文件 |
| Issue / PR 模板 | 缺失 | `.github/` 仅 `workflows/` |
| 引用信息（CITATION） | 缺失 | 仓库根无 `CITATION.cff` |
| `llms.txt` | 缺失 | 仓库根无该文件 |
| Releases | 仅 1 个旧版本 `v0.6.0`，说明为默认 Full Changelog | Releases 页 |
| Wiki | 未启用（`has_wiki=false`） | 仓库 API 字段 |
| Stars / Forks | 1 / 0 | 仓库 API |

## 3. 关键词与检索意图矩阵

| 检索意图 | 典型查询（中 / 英） | 承载位置 |
|---|---|---|
| 工具获取 | Vercel 中文、Vercel 汉化、Vercel 中文插件 / Vercel Chinese, Vercel localization | 仓库名 `Vercel-cn`、About 描述、Topics、README H1 |
| 安装教程 | Vercel 油猴脚本、Tampermonkey Vercel 翻译 / Vercel userscript | README「安装」、Wiki「安装与使用」 |
| 生效范围 | Vercel 控制台 中文、vercel.com 中文界面 | About、README「覆盖范围」、FAQ |
| 差异对比 | Vercel 浏览器翻译、整页翻译 代码块 | README「为什么用它」对比表 |
| 可逆性 / 安全 | 油猴脚本 还原英文、是否联网 | FAQ、SECURITY.md、事实表 |
| 开发 / 贡献 | Vercel 翻译 词典、userscript 词典扩展 | README「开发与贡献」、CONTRIBUTING |
| 引用 / 二次传播 | Vercel-cn 是什么 | README 事实表、`llms.txt`、`CITATION.cff`、Pages 的 JSON-LD |

关键词选择原则：只覆盖**真实会被搜的说法**（中文口语「汉化 / 中文版 / 油猴脚本」+ 英文 technical terms），不做同义词堆砌；同一关键词只在 2–3 个高权重位置出现（标题、About、Topics、README 首段）。

## 4. 各位置的具体方案

### 4.1 仓库名称

保留仓库名 **`Vercel-CN`**，不改名（原方案写作 `Vercel-cn`；T-150 已按 `github.io` 与 raw 路径的大小写实际可用性统一为现名 `sutchan/Vercel-CN`，旧写法会 404）。理由：

- 名称已含核心关键词 `Vercel`，后缀 `CN` 对应「中文」语义，URL 与安装链接（`raw.githubusercontent.com/sutchan/Vercel-CN/main/dist/vercel-cn.user.js`）稳定；
- 改名会让所有外链、Wiki、Issue 引用与已有 fork 指向旧路径（GitHub 虽重定向，但历史外链权重与锚文本会丢失）；
- 关键词缺口（汉化、油猴脚本、界面翻译）由 About 描述与 Topics 补齐，比塞进仓库名更可控。

### 4.2 About 描述（≤ 350 字符）

采用双语、前置中文关键词、后置英文术语：

```
把 vercel.com 界面实时翻译成简体/繁体中文的 Tampermonkey 油猴脚本 · 2551 条离线词典与 101 条动态规则，零请求、可一键还原 | Userscript that localizes the Vercel dashboard into Simplified/Traditional Chinese, offline dictionary, fully reversible.
```

要点：中文在前（覆盖中文检索与 AI 摘要），英文在后（覆盖英文检索与 GitHub 自身分类），包含三个具体事实（词典条数、零请求、可逆）以便被引用。

> 口径维护：上面的条数按复核时的 `npm run check` 实测值（2551 条词条 / 101 条规则）书写。**GitHub 仓库 About 是线上人工设置，改仓库文档不会同步生效**，需在仓库页 About 区手动更新；本次未更新，已登记为 `docs/tasks.md` §4 的待办「GitHub 仓库 About 需人工更新为 2429 条词条 / 78 规则」。

### 4.3 Topics（选择 15 个）

`vercel` `vercel-cn` `chinese` `chinese-translation` `localization` `i18n` `tampermonkey` `userscript` `browser-userscript` `translation` `dashboard` `web-ui` `javascript` `developer-tools` `zh-cn`

规则：全小写、连字符；优先高频且语义明确的；不加入 `awesome`、`hack` 等无关热词。

### 4.4 Website 字段

指向 GitHub Pages 落地页 `https://sutchan.github.io/Vercel-CN/`。理由：About 区的外链是少数可被搜索引擎抓取的「站外入口」，落地页可承载完整的 title / description / OG / JSON-LD，而仓库页本身无法自定义 meta。

### 4.5 README 结构（SEO 与 GEO 的共同载体）

| 区块 | 作用 |
|---|---|
| 一句话定义 + 英文摘要 | 首 200 字内给出「是什么、给谁、解决什么」，便于摘要与 AI 引用 |
| 目录 | 提升长文可导航性，GitHub 侧边栏锚点可被搜索命中 |
| 这是什么 / 为什么用它（对比表） | 覆盖「中文版 / 对比浏览器翻译」意图 |
| 核心功能 / 覆盖范围 | 覆盖长尾查询（具体页面名、部署详情、构建日志等） |
| 安装 / 使用 / 效果示例 | 覆盖「怎么装」意图，安装链接前置 |
| 常见问题（Q&A 加粗问句） | 结构化问答，AI 引擎抽取概率高 |
| 机器可读摘要（事实表） | 给出可引用的确定性事实：词条数、版本、许可、网络请求、可逆性 |
| 开发与贡献 / 相关链接 | 覆盖开发者意图，链接 Releases / Wiki / Issues |

### 4.6 GEO（生成式引擎优化）专项

生成式引擎倾向引用**定义明确、事实可核、结构清晰**的页面，因此：

1. **定义句前置**：README 第一段即「把 vercel.com 的英文界面实时替换成简体/繁体中文的 Tampermonkey 油猴脚本」，不含修辞；
2. **事实表**：列出项目名、类型、作用域、词典规模、网络请求、可逆性、许可证、版本、维护者、与 Vercel 的关系（非官方），每条都可被独立引用；
3. **FAQ 用问句 + 直答**：问题写成用户真实提问（「Vercel 界面怎么显示中文？」），答案首句给结论；
4. **`llms.txt`**：仓库根提供机器可读索引（关键事实 + 核心文档链接），符合 llms.txt 约定；
5. **`CITATION.cff`**：给出标准引用字段，便于学术 / 文章引用时保持事实一致；
6. **JSON-LD**：Pages 落地页内嵌 `SoftwareApplication` 与 `FAQPage` 结构化数据，声明版本、许可证、下载地址、作者与功能列表；
7. **口径一致性**：README、About、llms.txt、Pages、Wiki 的版本 / 词条数 / 许可必须同源（`VERSION` 与 `docs/CHANGELOG.md`），避免 AI 引用到互相矛盾的旧数字；
8. **可核验锚点**：所有关键事实附仓库内路径（如 `VERSION`、`dist/vercel-cn.user.js`），方便引擎回溯。

### 4.7 Wiki 规划

启用 Wiki，建立 5 个页面（内容与 README 不重复，偏向「查阅型」）：

| 页面 | 内容 |
|---|---|
| Home | 一段定义 + 导航（安装 / FAQ / 术语 / 开发） |
| 安装与使用 | 一键安装、手动安装、面板操作、还原方式 |
| 常见问题 | 按现象分类的排查步骤（无变化 / 部分英文 / 面板遮挡 / 搜不到英文） |
| 术语表速查 | 核心术语中英对照与不译清单摘要（指向 `docs/术语表.md`） |
| 开发与门禁 | 本地命令、CI 流程、词条新增步骤（指向 `CONTRIBUTING.md`） |

### 4.8 Release 说明

> 以下为 2026-12-07 撰写时的**历史方案**（当时最新 Release 只有 `v0.6.0`，说明为默认 Full Changelog，与当时的 `0.29.2` 脱节）。发布链路此后已自动化：Release 由 `.github/workflows/release.yml` 在打 `v*` 标签时创建，正文由 `scripts/release-notes.mjs` 从 `docs/CHANGELOG.md` 抽取；操作规程见 [`docs/发布流程.md`](./发布流程.md)，各版本实际内容见 [`docs/CHANGELOG.md`](./CHANGELOG.md)。

方案（已按此落地，沿用至今）：

- 为当前版本建 Release，标题 `vX.Y.Z`（该方案当时写的是 `v0.29.2`），正文按「新增 / 修正 / 词典规模 / 产物校验」四段写，并在末尾附安装链接与完整 Changelog 链接；
- 历史版本不回填（避免与 tag 不一致），仅在 README「相关链接」指向 Releases 页；
- 后续每次升版沿用同一模板，保证 Release 正文可被搜索与 AI 抽取。

### 4.9 页面标题与元信息

GitHub 仓库页的 `<title>` 由「仓库名 + About 描述」拼成，无法单独自定义，因此**描述即 meta description**；`og:image` 由 Social preview 决定。可完整控制 meta 的只有 Pages 落地页：

- `title`：`Vercel 中文翻译 · Tampermonkey 油猴脚本（Vercel-cn）`
- `description`：含「Vercel 中文 / 汉化 / 油猴脚本 / 离线词典 / 零请求」等关键词，控制在 155 字内
- `canonical` + `og:url` 指向 Pages 首页
- `og:image` 使用 1280×640 社交预览图

## 5. 实施清单

| 文件 / 位置 | 动作 |
|---|---|
| `README.md` | 重构为「定义 → 目录 → 对比 → 功能 → 安装 → 使用 → 示例 → 覆盖 → FAQ → 事实表 → 开发 → 链接」 |
| `.github/CONTRIBUTING.md` | 新增贡献指南（环境、词条流程、门禁、提交规范） |
| `.github/CODE_OF_CONDUCT.md` | 新增行为准则（Contributor Covenant 2.1 改编） |
| `.github/SECURITY.md` | 新增安全策略与私下报告路径 |
| `CITATION.cff` | 新增引用信息 |
| `llms.txt` | 新增机器可读索引 |
| `.github/ISSUE_TEMPLATE/*` | 新增缺陷 / 词条模板与 config |
| `.github/PULL_REQUEST_TEMPLATE.md` | 新增 PR 自检清单 |
| `docs/index.html` | 新增 Pages 落地页（meta / OG / JSON-LD / FAQ） |
| `docs/assets/social-preview.png` | 新增 1280×640 社交预览图 |
| `docs/seo-geo.md` | 本方案文档 |
| GitHub 仓库设置 | About 描述、Topics、Website、Social preview（人工在仓库页操作，口径变更见下方备注） |
| Releases | 发布结构化正文的 Release（历史动作：为当时的 `v0.29.2` 建首个结构化说明；此后实际发布记录见 `docs/CHANGELOG.md` 与 `/releases`） |
| Wiki | 启用并创建 5 个页面 |

## 6. 效果评估（可验证）

### 6.1 静态检查（本地即可复现）

```bash
# 关键文件齐备
ls README.md .github/CONTRIBUTING.md .github/CODE_OF_CONDUCT.md .github/SECURITY.md CITATION.cff llms.txt docs/index.html docs/assets/social-preview.png

# README 结构完整性（应全部命中）
grep -c '^## ' README.md
grep -n '这是什么\|为什么用它\|常见问题\|机器可读摘要' README.md

# 元信息与结构化数据
grep -o '<title>.*</title>' docs/index.html
grep -o '"@type": "[^"]*"' docs/index.html
grep -c '<meta ' docs/index.html

# 社交预览图尺寸（应为 1280×640）
file docs/assets/social-preview.png   # macOS/Linux
```

### 6.2 仓库页可见度（优化后逐项核对）

| 检查点 | 通过标准 | 核验入口 |
|---|---|---|
| 页面标题含中文关键词 | 浏览器标签页显示含「中文翻译」 | 打开仓库页看 tab 标题 |
| About 描述 | 中英双语，含 3 个可引用事实 | 仓库页 About 区 |
| Topics | 15 个标签全部可点击显示 | About 区 topic 行 |
| Website | 指向 Pages 落地页 | About 区外链 |
| Social preview | 图片为自制 1280×640 卡片 | Settings → Social preview 预览 |
| Wiki | 5 个页面可访问 | `/wiki` |
| Releases | 最新 Release 正文非默认 Full Changelog（历史核验口径为「最新 Release 为 v0.29.2」，当前版本号以 `/releases/latest` 与 `npm run check:channels` 为准） | `/releases` |

### 6.3 流量与排名（需 7–30 天观察窗口）

- **GitHub Insights → Traffic**：对比优化前 14 天与优化后 14 天的 `Views`、`Unique visitors`、`Clones`、`Referring sites`；
- **GitHub 站内搜索**：分别搜 `vercel 中文`、`vercel 汉化`、`tampermonkey vercel`、`vercel chinese`，记录本仓库出现的名次（前 10 记为命中）；
- **外部搜索**（可选，需 Search Console 或手动抽查）：Google / Bing 搜 `site:github.com sutchan vercel 中文`，记录是否出现富摘要（描述即摘要）；
- **落地页**（若启用 Pages）：Search Console 提交 `https://sutchan.github.io/Vercel-CN/`，观察「已编入索引」与查询词。

### 6.4 生成式引擎引用探针

在以下引擎分别提问，记录「是否提到本项目、是否给出正确事实、引用来源」：ChatGPT、Perplexity、Gemini、豆包。

测试问题集（固定不变，便于前后对比）：

1. Vercel 有中文界面吗？有什么办法把 Vercel 控制台换成中文？
2. 有没有把 Vercel 汉化的 Tampermonkey 油猴脚本？
3. Vercel-cn 是什么项目？它会不会把我的数据发到第三方？
4. 油猴脚本翻译 Vercel 时，代码块和构建日志会被翻译吗？

判定口径：答案中出现项目名并通过链接指向仓库 / Pages 记 1 分；事实正确（离线、词条数以 `VERSION` / `docs/CHANGELOG.md` 当前口径为准、可还原、MIT）各记 0.5 分；给出错误事实（如「需要联网」「会翻译代码」）扣 1 分。

### 6.5 基线对照记录表

| 指标 | 优化前 | 优化后 | 采集日期 |
|---|---|---|---|
| 页面 title | 纯英文描述 | 中英双语描述（`GitHub - sutchan/Vercel-CN: 把 vercel.com 界面… · GitHub`） | 2026-12-07 |
| About 描述 | 纯英文 | 中英双语，中文关键词前置（2026-12-07 快照为「中文翻译 / 油猴脚本 / 1529 条离线词典」） | 2026-12-07（其中 1529 条的口径已按 0.45.19 复核关闭；2027-01-01 复核线上仍为「1952 条 / 71 条」，与 0.47.2 的 2429 条 / 78 条不一致，见 `docs/tasks.md` §4 待办） |
| Topics 数量 | 0 | 15 | 2026-12-07 |
| Website 字段 | 空 | `https://vercel.appti.cn`（Vercel 生产站点，2027-01-01 实测 HTTP 200；GitHub Pages 落地页为 `https://sutchan.github.io/Vercel-CN/`，两者并存） | 2026-12-07 记录；2027-01-01 复核 |
| Social preview | 默认 | 自制 1280×640 卡片（Settings 预览已生效） | 2026-12-07 |
| README 二级标题数 | 11 | 14（2026-12-07 快照，另有 5 个三级标题；当前计数以 `grep -c '^## ' README.md` 实测为准） | 2026-12-07 |
| 治理文件数量 | 1（LICENSE） | 6（+CONTRIBUTING/CoC/SECURITY/CITATION/llms.txt） | 2026-12-07 |
| Releases 数 | 1（v0.6.0） | 2（v0.6.0 + v0.29.2 结构化正文） | 2026-12-07 |
| Wiki 页面数 | 0（未启用） | 5（Home / 安装与使用 / 常见问题 / 术语速查 / 开发与门禁） | 2026-12-07 |
| Pages 落地页 | 未启用 | 已启用（`main` / `docs`），HTTP 200，title/canonical/OG/JSON-LD 齐全 | 2026-12-07 |
| 14 天 Views / Clones | 待采集 | 待采集（需 7–30 天观察窗口） | — |

## 7. 风险与边界

- **不堆砌关键词**：Topics 与描述只放真实语义，重复堆词会被 GitHub 与搜索引擎降权；
- **不改仓库名**：改名收益小于外链与安装链接的稳定性损失；
- **不虚构事实**：词条数、版本、许可必须与 `VERSION` / `docs/CHANGELOG.md` 一致，AI 引用错误事实的代价高于不引用；
- **不承诺排名**：SEO 是概率工程，评估以「可见度指标 + 引用探针」为准，不以单一关键词排名作结论。
