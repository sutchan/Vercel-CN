# 文档总索引

> 本文件是**仓库内部文档索引**：按用途列出仓库中的全部文档、各自职责与推荐阅读路径，供维护者、贡献者与协作方快速定位。
> 它与 [`docs/index.html`](./index.html) **职责不同**：后者是面向搜索引擎与公众的 GitHub Pages **公开落地页**（含 title / canonical / OG / JSON-LD 与安装入口），不是文档目录；不要在本文件堆砌 SEO 关键词，也不要把文档表格搬进落地页。
>
> 版本与词典规模的唯一口径：版本见仓库根目录 [`VERSION`](../VERSION)，词条数 / 规则数 / 子模块数以 `npm run check` 实测为准（本次索引复核时：**0.47.2 / 2429 条词条 / 78 条动态规则 / 47 个词典子模块：44 业务域 + 3 动态规则**）。历史快照与归档中的旧数字不代表当前规模。

## 1. 规范与门禁

| 文档 | 职责 |
|---|---|
| [`docs/README.md`](./README.md)（本文） | 全部文档的分类索引、阅读路径、与公开落地页的职责区分；新增 / 改名 / 删除文档时同步更新 |
| [`docs/项目规范.md`](./项目规范.md) | **约束性纲领**（V1.57）：模块契约、目录树与依赖顺序、词典写法、取证优先级、术语门禁、CI 门禁、版本槽位与发布流程约束 |
| [`docs/术语表.md`](./术语表.md) | **权威译名口径**：核心术语简繁对照、不译清单、繁体用词约定；文末写明 `scripts/glossary.mjs` 机械门禁 30 条规则与人工约定边界 |
| [`PROMPT.md`](../PROMPT.md) | 接力执行指令：AI 协作会话每轮的开始 / 执行 / 收尾规程、`docs/tasks.md` 唯一任务源铁律与验收命令 |

配套代码级口径：[`scripts/modules.mjs`](../scripts/modules.mjs)（模块清单唯一来源）、[`scripts/glossary.mjs`](../scripts/glossary.mjs)（术语机械门禁）、[`scripts/version.mjs`](../scripts/version.mjs)（13 个受管版本槽位）、[`.github/workflows/check.yml`](../.github/workflows/check.yml)（CI 门禁）、[`.github/workflows/channels.yml`](../.github/workflows/channels.yml)（每日渠道巡检）。

## 2. 任务与进度

| 文档 | 职责 |
|---|---|
| [`docs/tasks.md`](./tasks.md) | **唯一任务源（SSOT）**：未完成任务、进度汇总与 backlog；与本地 `docs/TASKS.md` 是同一硬链接（同 inode），两路径等价，编辑须原位改写、禁止删除重建 |
| [`docs/tasks-done.md`](./tasks-done.md) | 已完成任务归档：按阶段与版本保留任务编号、改动说明与门禁规模；不与主清单重复维护 |
| [`docs/CHANGELOG.md`](./CHANGELOG.md) | 按版本记录功能、修复与词条规模，遵循 Keep a Changelog；Release 正文由它生成 |

## 3. 发布与巡检

| 文档 | 职责 |
|---|---|
| [`docs/发布流程.md`](./发布流程.md) | **发版操作手册**：门禁顺序、自动派生与人工同步槽位、打标签与 `release.yml`、GreasyFork 同步、发布检查清单与回滚 |
| [`docs/覆盖率巡检.md`](./覆盖率巡检.md) | 公开页待补缺口巡检快照，由 `npm run coverage -- --save` 生成（**禁止手改**）；按页排序回答「下一轮先补哪几页」 |

## 4. 方案档案（历史快照）

| 文档 | 职责 |
|---|---|
| [`docs/nextjs-migration.md`](./nextjs-migration.md) | 展示页从单文件 HTML 迁移到 Next.js 静态导出的方案与 Blob 选型分析档案；T-129 已实施，**当前实施状态以该文 §8 为准** |
| [`docs/seo-geo.md`](./seo-geo.md) | 仓库页 SEO / GEO 方案、关键词矩阵、各位置口径与效果评估；§2 / §6.5 的优化前后数字为 2026-12-07 历史快照，当前口径以 `VERSION` 与 `npm run check` 为准 |

## 5. 社区与协作

| 文档 | 职责 |
|---|---|
| [`README.md`](../README.md) | 项目门面：功能、安装、覆盖范围、工作原理、安全边界、开发命令、目录结构、FAQ 与机器可读事实表 |
| [`.github/CONTRIBUTING.md`](../.github/CONTRIBUTING.md) | 对外贡献指南：环境准备、词条取证与新增步骤、提交前自检与 PR 清单 |
| [`.github/CODE_OF_CONDUCT.md`](../.github/CODE_OF_CONDUCT.md) | 行为准则与举报路径 |
| [`.github/SECURITY.md`](../.github/SECURITY.md) | 安全边界、支持范围（随发布人工核对）与私下报告漏洞方式 |
| [`.github/PULL_REQUEST_TEMPLATE.md`](../.github/PULL_REQUEST_TEMPLATE.md) | PR 自检模板（门禁、版本槽位、术语表、发布流程同步） |
| [`.github/ISSUE_TEMPLATE/`](../.github/ISSUE_TEMPLATE/bug_report.yml) | 缺陷报告与词条建议表单（含模板选择配置 `config.yml`） |
| [`docs/assets/`](./assets/banner.svg) | 对外图片资产：横幅、安装按钮、面板截图与 1280×640 社交预览图 |

## 6. 机器可读与公开落地页

| 文档 | 职责 |
|---|---|
| [`llms.txt`](../llms.txt) | 机器可读索引：关键事实与核心文档链接，供 AI 引擎引用 |
| [`CITATION.cff`](../CITATION.cff) | 标准引用元数据（`version` 纳入 `version:check`，`date-released` 随发布人工维护） |
| [`docs/index.html`](./index.html) | **GitHub Pages 公开落地页**（单文件静态页）：title / canonical / OG / JSON-LD、FAQ 与安装入口；与 `src/site/` → `site/` 的 Vercel 展示页是两套独立部署口径，均不承担「文档索引」职责 |

## 推荐阅读路径

- **新用户**：[`README.md`](../README.md) → [`docs/index.html`](./index.html)（或线上项目主页）→ [`docs/术语表.md`](./术语表.md)（了解译名口径）→ [`docs/CHANGELOG.md`](./CHANGELOG.md)（确认当前版本与覆盖进展）
- **贡献者**：[`.github/CONTRIBUTING.md`](../.github/CONTRIBUTING.md) → [`docs/项目规范.md`](./项目规范.md)（§6 词典写法、§7 规则顺序、§9 取证优先级、§13 验收清单）→ [`docs/术语表.md`](./术语表.md) → [`docs/tasks.md`](./tasks.md)（领任务）→ [`PROMPT.md`](../PROMPT.md)（协作执行规程）
- **发布者**：[`docs/发布流程.md`](./发布流程.md) → [`docs/项目规范.md`](./项目规范.md) §10（版本槽位与升版粒度）→ [`docs/tasks.md`](./tasks.md) / [`docs/tasks-done.md`](./tasks-done.md) → [`docs/CHANGELOG.md`](./CHANGELOG.md) → [`docs/seo-geo.md`](./seo-geo.md) §6.5（对外元信息变化留档）

## 维护约定

1. 新增、改名或删除任一文档时，同步更新本索引与 [`llms.txt`](../llms.txt) 的 Docs 段；对应用例、规则或版本槽位按 [`docs/项目规范.md`](./项目规范.md) §13 验收清单核对。
2. `docs/tasks.md` 与本地 `docs/TASKS.md` 为同一硬链接，只做原位编辑；改完用 `stat` 核对两路径 inode 相同。
3. `site/` 与 `dist/` 均为构建产物（`npm run build:site` / `npm run build` 生成），禁止手改；`docs/index.html` 是独立静态落地页，本文件不替代它，也不改动它。
