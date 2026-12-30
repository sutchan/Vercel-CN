## 变更类型

- [ ] 词条补充（`feat`）
- [ ] 缺陷修复（`fix`）
- [ ] 文档 / 仓库元信息（`docs`）
- [ ] 重构（`refactor`）

## 动机与取证

<!-- 哪一页、哪句文案、截图或官方文档出处；修 bug 请附复现步骤 -->

## 改动说明

<!-- 涉及模块、词条数 / 规则数变化、版本是否升级 -->

## 自检

- [ ] `npm run test` 通过（check + test:dom）
- [ ] `npm run version:check` 通过（13 个版本槽位一致）
- [ ] `npm run check:landing` 通过（两个落地页版本号 / 词典规模 / 仓库现名一致）
- [ ] 新增 / 修改词条有 `scripts/samples-*.mjs` 用例（由 `scripts/samples.mjs` 聚合）
- [ ] 未手改 `dist/` 与 `site/`，`npm run build`（必要时 `npm run build:site`）产物已提交且无漂移
- [ ] 术语改动已先改 `docs/术语表.md`，未触发 `scripts/glossary.mjs` 禁用写法（含本次新增的繁简用词规则）
- [ ] 已同步 README / `docs/tasks.md` / `docs/项目规范.md`（如有需要）
- [ ] 涉及发布或对外元信息时，已核对 `docs/发布流程.md` 检查清单，并更新 `docs/seo-geo.md` §6.5 与 `llms.txt` / `CITATION.cff`
- [ ] 未引入网络请求、外部依赖或特权 API
