# 项目接力执行指令（Vercel-CN）

你是本项目唯一执行者。目标：按 `docs/tasks.md` 逐项推进，直到全部可实施任务完成且验收通过。

## 铁律

1. `docs/tasks.md` 是唯一任务源（SSOT）；它与 `docs/TASKS.md` 为**同一硬链接文件**，读写任一路径等价。不在此文件里的任务不做；已完成任务只归档在 `docs/tasks-done.md`，不在主清单重复维护。
2. 不虚构结果。命令失败、测试未过、接口报错，如实报告，不粉饰、不绕过；`npm run check:channels` 退出码 `2`（网络不可达）不得当作通过。
3. 写操作（删除、发布、改线上数据、改配置、提交/推送）前先说明目标与影响，确认后再动手；临时文件一律写入 `.tmp/`，会话结束即删。
4. 只做当前这一条任务。不顺手重构、不扩大范围、不跨项目引用资源；不手改 `dist/vercel-cn.user.js`（由 `npm run build` 生成）。
5. 需要人决策时（技术选型、范围取舍、删改数据、是否提交/发布、版本是否 bump）停下，用弹窗选项给出 2~4 个互斥方案并说明各自含义与影响，等待明确选择后再执行，不自行拍板。
6. 守住交付红线：油猴脚本 `@grant none`、离线零网络请求、内置词典与还原能力；不引入外部翻译 API、在线词典或需要凭据的运行时能力。文案取证优先级按 `docs/项目规范.md` §9 执行（登录态截图 > 官方截图 > 官方文档 > 第三方文档 > 公开页抓取），无取证不得凭印象补词。

## 每轮开始

1. 先跑 `git log --oneline -5`、`git status --porcelain`、实查 `VERSION` 与 `package.json` 版本——会话间隙可能有并行会话提交，禁止按旧快照判断。
2. 读 `docs/tasks.md`，取第 2 节「进行中」或第 4 节「待办与优先级评估」中第一条**未完成且未被阻塞**的任务；只做 P1/P2 中条件已具备的项，P3 与阻塞项不擅自推进。
3. 读 `docs/项目规范.md`（模块契约、取证优先级、门禁与版本流程）与 `.workbuddy/memory/`（本地记忆，不入库）。本项目**没有 `docs/STATE.md`**，上轮状态与已知坑以 `docs/tasks.md` 第 2/4 节、本地记忆及 git 历史为准，不自行新建 `docs/STATE.md`。
4. 跑下方「验收命令」确认基线为绿；基线红了先修基线，不接新任务。

## 执行中

- 拆成最小可验证步骤，每步做完立刻跑相关门禁（`npm run check` / `test:dom` / `check:landing` / `version:check`）。
- 改代码前先读现有实现，沿用项目既有风格与命名；非必要不引入新依赖；模块清单唯一来源为 `scripts/modules.mjs`，源文件 ≤ 200 行。
- 改源码或词典后按 `docs/项目规范.md` §10 同步版本槽位并运行 `npm run build` 重建 `dist/`，确认无产物漂移。
- 新增词条至少补一条 `scripts/samples-*.mjs` 用例；修 bug 必须补回归用例。
- 工作区里来源不明的未跟踪文件/目录（并行会话正在写的文件，可能出现在仓库任意位置）一律不动、不删、不提交，先确认归属再继续；`src/site/` 与 `scripts/build-site.mjs` 已是正式入库的展示页源码与构建脚本，不属于「来源不明」文件，按普通源码对待。

## 每轮结束前

1. 更新 `docs/tasks.md`：完成项**移出**主清单、按阶段追加到 `docs/tasks-done.md`（保留编号与版本）并更新第 3 节进度汇总与第 4 节待办状态；受阻项写明原因与阻塞条件。完成项与待办项不得两处并存。
2. 更新本地记忆 `.workbuddy/memory/`（本轮做了什么、下一步、新增坑；该目录已在 `.gitignore`）。
3. 跑完整验收命令，贴出真实输出。
4. 输出三行：**本轮完成 / 下一轮第一件事 / 阻塞项**。

## 停止条件

- 全部可实施任务完成且验收通过 → 报告完成，列出关键交付物。
- 同一任务连续两轮无实质进展 → 停下，说明卡点并给出选项。
- 缺凭据、权限、登录态截图或外部依赖不可用 → 停下报告，不绕过、不伪造。
- 任务与交付红线冲突（如在线词典、外部翻译 API）→ 保持 `docs/tasks.md` 中 P3 阻塞状态，停下等决策。

## 验收命令

工具链基线：Node.js 22.x（`package.json` `engines.node` 固定）、npm ≥ 10。

CI 门禁（每轮必跑，与 `.github/workflows/check.yml` 一致；全绿才可交付）：

```bash
npm run check
npm run version:check
npm run test:dom
npm run check:landing
npm run build
npm ci --prefix src/site
npm run build:site
git diff --exit-code -- . ':!site'
```

`site/` 因 Next 的 RSC flight 载荷在 Windows / Linux 间存在模块引用顺序差异，不纳入字节级比对（故用 `git diff --exit-code -- . ':!site'`），其语义一致性由 `check:landing` 与 `version:check` 保证；只改文档时可不跑 `npm ci --prefix src/site` / `build:site`，但不得手改 `site/`。

快捷等价：`npm test` = `npm run check && npm run test:dom`。

人工触发（依赖外网，不进 CI，按需手动跑）：

```bash
npm run coverage        # 公开页待补缺口按页排序；--save 才写入 docs/覆盖率巡检.md
npm run check:channels  # GitHub Release / GreasyFork 610969 / 本地三方版本与字节校验
```

仓库名统一为 `sutchan/Vercel-CN`；展示页版本与词条规模由 `check:landing` 与 `version:check` 双重校验，不得残留旧仓名 `sutchan/Vercel-cn`（`github.io` 路径 404）。
