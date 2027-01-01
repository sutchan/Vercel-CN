# CI 循环验证机制

本地提交后自动触发 GitHub Actions 与 Vercel 部署，并持续轮询直到两条链路全绿；失败时生成结构化诊断报告供 CodeBuddy 自动化代理修复，达到上限或外部阻塞时明确停机。本机制**不自动打标签、不发 Release、不升产品版本、不改 CI workflow 或 git hooks**。

## 1. 架构与文件职责

| 文件 | 职责 |
| --- | --- |
| `scripts/ci-loop.config.json` | 触发条件、轮询间隔、超时、重试上限、通知开关与安全边界常量 |
| `scripts/ci-loop.mjs` | CLI 入口：`start` / `poll` / `status` |
| `scripts/ci-loop/config.mjs` | 配置加载、`.env` / `.env.local` 读取、凭据校验、带退避重试的原生 `fetch` |
| `scripts/ci-loop/state.mjs` | `active.json` / `stopped.json` / `green.json` / `events.ndjson` / `latest.md` 读写与 webhook 通知 |
| `scripts/ci-loop/report.mjs` | `<sha>/failure.json` 与 `<sha>/summary.md` 诊断报告读写 |
| `scripts/ci-loop/git.mjs` | git 只读查询、代码指纹与普通 fast-forward 推送封装 |
| `scripts/ci-loop/github.mjs` | GitHub Actions REST 查询、失败 job/step 与日志片段提取、中文根因提示 |
| `scripts/ci-loop/vercel.mjs` | Vercel REST 部署查询、事件/构建日志提取、显式部署钩子 |
| `scripts/ci-loop/poll.mjs` | 单次轮询、全绿判定与失败处理（上限/决策/重复失败停止条件） |
| `scripts/ci-loop/orchestrate.mjs` | `start` 编排与 `status` 机读输出 |
| `.githooks/post-commit` | 提交后触发脚本（Windows Git Bash 兼容，后台不阻塞 shell） |

所有新增源码文件 ≤ 200 行，仅使用 Node 22 原生 `fetch` 与标准库，**零新增 npm 依赖**。报告目录 `reports/ci-loop/` 已在 `.gitignore` 中，不污染工作区。

## 2. 触发条件与推送

钩子安装命令（由主理人确认后执行，本机制不自动执行）：

```bash
git config core.hooksPath .githooks
```

在 `main` 分支提交后，`.githooks/post-commit` 做以下过滤，任一命中即直接退出：

- merge / rebase / cherry-pick 进行中（`MERGE_HEAD`、`rebase-merge`、`rebase-apply`、`CHERRY_PICK_HEAD`）
- 环境变量 `CI_LOOP_ENABLED=0`
- 提交信息包含 `[ci-loop skip]`
- 当前分支不是 `main`

通过后后台启动 `node scripts/ci-loop.mjs start`，日志追加到 `reports/ci-loop/daemon.log`。编排层随后：

1. 校验本地工作区干净（有未提交改动 → 写 `stopped.json` 并停止）；
2. 执行普通 `git push origin main`（**禁止 force push**，被拒视为远端分支非快进漂移并停止）；
3. 若配置 `VERCEL_DEPLOY_HOOK_URL`，额外显式 POST 一次部署钩子（地址不写入日志与报告）；
4. 进入持续轮询，直到全绿、失败停机或 60 分钟超时。

## 3. 凭据配置

凭据从环境变量或仓库根目录 `.env` / `.env.local`（均 gitignored）读取，优先级 `process.env > .env.local > .env`：

```dotenv
GITHUB_TOKEN=ghp_xxx            # GitHub Actions runs / jobs / logs 读取权限
VERCEL_TOKEN=xxx                # Vercel deployments / events 读取权限
VERCEL_PROJECT_ID=prj_xxx       # Vercel 项目 ID，可通过 vercel.json 或控制台确认
VERCEL_TEAM_ID=team_xxx         # 可选：团队项目需填写
VERCEL_DEPLOY_HOOK_URL=https://api.vercel.com/v1/integrations/deploy/...  # 可选
CI_LOOP_WEBHOOK_URL=https://... # 可选：通知回调；非空即自动启用 webhook
CI_LOOP_WEBHOOK_ENABLED=0       # 可选：显式关闭 webhook（即使已设置 URL）
```

缺任一必需凭据时立即写 `stopped.json`（`category: external`，`blockers` 列明缺失项）并停止，不匿名访问、不伪造结果。401 / 403 / 429 / 网络不可达 / 项目未关联均按外部阻塞停机。

## 4. 监控、失败诊断与重试上限

- 默认每 **30 秒**（`pollIntervalMs`）查询当前 HEAD SHA 的 GitHub `check` workflow run（`GET /repos/{owner}/{repo}/actions/runs?head_sha=...`）与 Vercel 同 commit 部署（`GET /v2/deployments?projectId=...`）。`scripts/ci-loop/vercel.mjs` 中的 `getDeployment`（`GET /v13/deployments/{id}`）为保留工具函数，轮询流程不调用，仅供人工复核单个部署状态。
- **仅当** GitHub `conclusion === 'success'` 且 Vercel `state === 'READY'` 时写 `green.json`；GitHub 已绿但 `deploymentGraceMs`（默认 10 分钟）内无对应部署，判 `PROJECT_NOT_LINKED` 外部阻塞。
- 失败时采集 GitHub `/actions/runs/{id}/jobs` 与 `/actions/jobs/{id}/logs`、Vercel `/v2/deployments/{id}/events`（回退 `build-logs`），写入：
  - `reports/ci-loop/<sha>/failure.json`：含 `source`（`github` | `vercel`）、`failedJobs`、`failedSteps`、`log_excerpt`、`root_cause_hint`、`failures[]`（双链路均失败时逐条保留）、`fixRoundFile`；
  - `reports/ci-loop/<sha>/summary.md`：人类可读诊断与代理协议。
- 每个循环最多 **3 次自动修正**（`maxFixRounds: 3`）；轮次、起始时间与失败指纹在修复周期内的后续提交间继承，跨提交累计生效。
- API 网络错误与 5xx 最多重试 **2 次**并指数退避；401/403/429 不重试，直接停机。

## 5. 停止条件

写 `reports/ci-loop/stopped.json` 并结束，**绝不继续改代码**：

| category | 触发条件 |
| --- | --- |
| `limit` | 达到 3 次自动修正上限 |
| `duplicate` | 连续 2 次相同失败签名且工作区代码指纹未变化 |
| `timeout` | 总时长超过 60 分钟 |
| `external` | 缺凭据 / token 失效 / 403 / 额度用尽 / 网络不可达 / Vercel 项目未关联 / 远端分支漂移导致非快进推送 |
| `decision` | 依赖升级、破坏性变更等需要用户拍板的决策 |
| `local` | 工作区有未提交改动 / 非 main 分支 |

永不自动执行：打 `v*` 标签、发 Release、改 `.git/hooks`、改 `.github/workflows/*`、升级依赖、修改 `VERSION` 或版本展示槽位。

## 6. 日志、状态与通知

- `reports/ci-loop/active.json`：`status`（`pending|monitoring|fixing|green|stopped`）、`round`、`sha`、`startedAt`、`updatedAt`、`blockers`、`lastFailure`。
- `reports/ci-loop/events.ndjson`：append-only，每行含 `timestamp` / `round` / `sha` / `event` / `result` / `reason` / `files`。
- `reports/ci-loop/latest.md`：人类可读滚动摘要。
- `reports/ci-loop/<sha>/fix-round-N.md`：由修正代理写入具体改动与理由，编排层不代写。
- `reports/ci-loop/daemon.log`：后台进程输出（`*.log` 已 gitignored）。
- 可选 `CI_LOOP_WEBHOOK_URL`：只要非空即在状态变更时 POST JSON 通知（默认启用，地址不入库、不写死）；可用 `CI_LOOP_WEBHOOK_ENABLED=0` 显式关闭。

## 7. 手工命令

```bash
node scripts/ci-loop.mjs status   # 机读 JSON：状态、轮次、failureFile、summaryFile、fixRoundFile、nextAction
node scripts/ci-loop.mjs poll     # 单次轮询（不阻塞），输出 JSON 结果
node scripts/ci-loop.mjs start    # 推送 origin main 并持续监控（通常由 post-commit 后台触发）
CI_LOOP_ENABLED=0 git commit -m "feat: xxx [ci-loop skip]"  # 单次跳过
```

`status` 输出示例（失败待修时）：

```json
{
  "status": "fixing",
  "sha": "abc123...",
  "round": 1,
  "failureFile": "reports/ci-loop/abc123.../failure.json",
  "summaryFile": "reports/ci-loop/abc123.../summary.md",
  "fixRoundFile": "reports/ci-loop/abc123.../fix-round-1.md",
  "nextAction": "read_failure_report"
}
```

## 8. CodeBuddy 自动化代理衔接协议

1. 定时或事件触发读取 `node scripts/ci-loop.mjs status`（stdout 为纯 JSON）。
2. 若 `status === "fixing"` 或 `nextAction === "read_failure_report"`：按 `failureFile` 读取失败诊断，结合 `summaryFile` 与 `failure.root_cause_hint` 定位；若 `failure.source === "vercel"` 以 `failures[]` 中对应条目为准。
3. 若 `failure.needsDecision === true` 或 `status === "stopped"`：读取 `stopped.json` 的 `category` / `blockers` / `reason`，向用户报告并等待决策，不得自行绕过。
4. 仅修改必要源码；绝不改 `VERSION`、版本槽位、`package.json` 依赖、`.github/workflows/*`、`.githooks/*` 或 `dist/vercel-cn.user.js`（产物只能由 `npm run build` 生成）。
5. 在 `fixRoundFile` 写明改动文件与理由，运行本地门禁后提交到 `main`；post-commit 自动触发下一轮并继承轮次。
6. 全绿后 `status` 返回 `green` 与 `greenFile`，流程结束。

## 9. 本地验证 override（仅测试用途）

`scripts/ci-loop/config.mjs` 的 `loadConfig` 支持以下 13 项环境变量覆盖，可在命令行临时设置，便于用本地 mock HTTP server 或 `.tmp/` 目录验证停止分支；不得写入 `.env` 指向非官方地址。

| 环境变量 | 作用 |
| --- | --- |
| `CI_LOOP_ENABLED` | `0` 禁用整个机制（含 post-commit 与 CLI） |
| `CI_LOOP_REPORTS_DIR` | 报告输出目录（默认 `reports/ci-loop`） |
| `CI_LOOP_GITHUB_API_BASE` | GitHub REST 基地址 |
| `CI_LOOP_VERCEL_API_BASE` | Vercel REST 基地址 |
| `CI_LOOP_POLL_INTERVAL_MS` | 轮询间隔（默认 30000） |
| `CI_LOOP_TIMEOUT_MS` | 总时长上限（默认 3600000） |
| `CI_LOOP_DEPLOYMENT_GRACE_MS` | GitHub 已绿后等待 Vercel 部署的宽限期（默认 600000） |
| `CI_LOOP_MAX_FIX_ROUNDS` | 自动修正轮次上限（默认 3） |
| `CI_LOOP_MAX_API_RETRIES` | API 网络错误/5xx 重试次数（默认 2） |
| `CI_LOOP_API_RETRY_BASE_MS` | 退避重试基数（默认 1000） |
| `CI_LOOP_API_TIMEOUT_MS` | 单次 API 请求超时（默认 20000） |
| `CI_LOOP_IDENTICAL_FAILURE_STOP_COUNT` | 相同失败且无代码改动的停机阈值（默认 2） |
| `CI_LOOP_WEBHOOK_ENABLED` | `0` 显式关闭 webhook（默认启用，实际发送以 `CI_LOOP_WEBHOOK_URL` 非空为前提） |
