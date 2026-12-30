# 贡献指南（Contributing）

感谢你愿意改进「Vercel 汉化脚本（离线词典·简繁英切换）」油猴脚本。本项目是单人维护的小型前端项目，规则不复杂，但**词典质量与可回滚性**是硬约束，请先读完本文件再提 PR。

## 先看这几份文档

| 文档 | 用途 |
|---|---|
| [docs/README.md](../docs/README.md) | 文档总索引：按用途分类、推荐阅读路径、与 GitHub Pages 落地页的职责区分 |
| [docs/项目规范.md](../docs/项目规范.md) | 模块契约、词典写法、质量门禁、版本流程（约束性纲领） |
| [docs/术语表.md](../docs/术语表.md) | 权威译名口径、不译清单、繁体用词约定 |
| [docs/CHANGELOG.md](../docs/CHANGELOG.md) | 历史版本与词条规模 |
| [docs/tasks.md](../docs/tasks.md) | 唯一任务源（待办 / backlog） |
| [docs/seo-geo.md](../docs/seo-geo.md) | 仓库页 SEO/GEO 方案与评估口径；改 About / Topics / Wiki / Release 文案前先看这里 |

## 环境准备

- Node.js 22.x（CI 使用同一版本）
- npm ≥ 10
- `npm ci` 只为 DOM 回归测试安装 `jsdom`；`build` / `check` 本身零依赖

```bash
git clone https://github.com/sutchan/Vercel-CN.git
cd Vercel-cn
npm ci
npm run test      # check + test:dom
npm run build     # 重新生成 dist/vercel-cn.user.js
```

## 可以贡献什么

- **词条补充**：Vercel 界面出现未翻译文案（附截图与页面路径）
- **术语修正**：现有译名不符合 [术语表](../docs/术语表.md)
- **缺陷修复**：翻译错位、还原不完整、面板交互问题
- **工程改进**：构建、校验、DOM 测试、采集工具

不接受：凭印象造词、机翻批量灌入、改动 `dist/` 产物、重写为浏览器扩展形态的 PR（形态变更需先开 issue 讨论）。

## 新增词条的步骤

1. 按业务域选择 `src/dict/*.js`，不要新建无归属模块（确实需要新域名时，在 `scripts/modules.mjs` 的 `MODULES` 登记一次）。
2. 精确词条格式：

```js
'Original text': { 'zh-CN': '简体译文', 'zh-TW': '繁體譯文' }
```

3. 动态文案放 `src/dict/patterns.js`（通用规则）、`src/dict/patterns-domain.js`（域名去向与 DNS 规则）、`src/dict/patterns-activity.js`（项目活动页时间范围与事件句），其它业务域模块（如 `src/dict/routing.js`）也可以承载本域的少量规则；模板用 `$1`、`$2` 引用捕获组，且 `RegExp` 不得与既有规则重复。
4. 展示属性（`placeholder` / `title` / `aria-label` / `alt`）统一放 `src/dict/input.js`。
5. **取证**：登录态页面截图 > 官方文档截图 > 官方文档正文 > 第三方文档 > 公开页面抓取；无法取证不要入词典。
6. 在对应的 `scripts/samples-*.mjs`（按业务域分文件，由 `scripts/samples.mjs` 聚合为 `SAMPLES`）为新增词条补一条断言；修 bug 必须补回归用例。
7. 单个源文件不得超过 200 行。

## 提交前自检

```bash
npm run test      # check + test:dom 必须全绿
npm run build     # 产物与 VERSION 对齐
git diff --exit-code dist/  # 确认产物漂移已提交
```

- 版本号只在根目录 `VERSION` 修改；`npm run version:sync` 仅派生 package.json 与锁文件，`npm run build` 派生 `dist/`，`npm run build:site` 派生 `site/` 的版本与计数槽位（均为构建产物，禁止手改）；README、`docs/tasks.md`、`CITATION.cff`、`docs/index.html`、`llms.txt` 为人工同步槽位，用 `npm run version:check` 校验全部 13 个槽位一致；纯文档改动不升版。
- 行为或能力变化需同步 README 与 `docs/项目规范.md`；术语调整同步 `docs/术语表.md` 与 `scripts/glossary.mjs`。
- 新需求先在 `docs/tasks.md` 登记编号（`T-xx`），完成后移入 `docs/tasks-done.md`。

## 提交与分支

- 分支策略：`main` 直推（单人维护）；如需讨论可先提 issue。
- 提交信息：`type: 中文摘要`，`type ∈ {feat, fix, docs, refactor}`。
- 一个提交只做一类变更；正文列要点、词条数、规则数与版本（如 `feat: 部署设置推荐项 8 条（v0.28.0）`）。

## PR 清单

- [ ] 说明动机：哪一页、哪句文案、截图或文档出处
- [ ] 改动局限在对应 `src/dict/*.js` / 模板文件，未手改 `dist/`
- [ ] `npm run test` 通过；新增用例覆盖改动
- [ ] 术语符合 `docs/术语表.md`，未触发 `glossary` 禁用写法
- [ ] 文档（README / tasks / 项目规范）已同步
- [ ] 未引入网络请求、外部依赖或权限变更

## 安全与隐私

脚本只改写当前页面文本，不采集数据。发现可能的隐私或安全问题，请按 [SECURITY.md](SECURITY.md) 私下报告，不要在公开 issue 中贴出敏感信息。

## 许可

提交即表示你同意以 [MIT](../LICENSE) 许可贡献你的改动。
