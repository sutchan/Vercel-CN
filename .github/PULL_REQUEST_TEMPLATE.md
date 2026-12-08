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
- [ ] 新增 / 修改词条有 `scripts/samples.mjs` 用例
- [ ] 未手改 `dist/`，`npm run build` 产物已提交且无漂移
- [ ] 译名符合 `docs/术语表.md`，未触发 `glossary` 禁用写法
- [ ] 已同步 README / `docs/tasks.md` / `docs/项目规范.md`（如有需要）
- [ ] 涉及对外元信息时，已更新 `docs/seo-geo.md` §6.5 与 `llms.txt` / `CITATION.cff`
- [ ] 未引入网络请求、外部依赖或特权 API
