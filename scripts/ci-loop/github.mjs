/**
 * GitHub Actions REST 客户端：查询指定 SHA 的 check run、失败 job/step 与日志片段
 * path: scripts/ci-loop/github.mjs
 * version: 0.45.27
 */
import { fetchWithRetry, BLOCKER_CODES, ExternalBlocker } from './config.mjs';

const GH_ACCEPT = 'application/vnd.github+json';

function headers(config) {
  return {
    Accept: GH_ACCEPT,
    Authorization: `Bearer ${config.credentials.githubToken}`,
    'X-GitHub-Api-Version': '2022-11-28',
  };
}

/** 查询当前 HEAD SHA 对应的 check workflow run（未创建则返回 null） */
export async function findCheckRun(config, sha) {
  const url = `${config.githubApiBase}/repos/${config.owner}/${config.repo}/actions/runs?head_sha=${encodeURIComponent(sha)}&per_page=30`;
  const res = await fetchWithRetry(url, {
    headers: headers(config),
    retries: config.maxApiRetries,
    baseMs: config.apiRetryBaseMs,
    timeoutMs: config.apiTimeoutMs,
    label: 'GitHub Actions runs',
  });
  const data = await res.json();
  const run = (data.workflow_runs || []).find((r) => r.name === config.workflow);
  if (!run) return null;
  return {
    id: run.id,
    name: run.name,
    status: run.status,
    conclusion: run.conclusion,
    htmlUrl: run.html_url,
    headSha: run.head_sha,
    createdAt: run.created_at,
    updatedAt: run.updated_at,
    event: run.event,
  };
}

/** 拉取 run 的全部 job（含 steps）并筛选失败项 */
export async function getRunJobs(config, runId) {
  const url = `${config.githubApiBase}/repos/${config.owner}/${config.repo}/actions/runs/${runId}/jobs?per_page=100`;
  const res = await fetchWithRetry(url, {
    headers: headers(config),
    retries: config.maxApiRetries,
    baseMs: config.apiRetryBaseMs,
    timeoutMs: config.apiTimeoutMs,
    label: 'GitHub Actions jobs',
  });
  const data = await res.json();
  const jobs = data.jobs || [];
  const BAD = new Set(['failure', 'timed_out', 'cancelled']);
  const failedJobs = jobs.filter((j) => BAD.has(j.conclusion)).map((j) => ({
    id: j.id,
    name: j.name,
    conclusion: j.conclusion,
    htmlUrl: j.html_url,
    startedAt: j.started_at,
    completedAt: j.completed_at,
  }));
  const failedSteps = jobs
    .filter((j) => BAD.has(j.conclusion))
    .flatMap((j) => (j.steps || [])
      .filter((s) => BAD.has(s.conclusion))
      .map((s) => ({ job: j.name, number: s.number, name: s.name, conclusion: s.conclusion })));
  return { jobs, failedJobs, failedSteps };
}

/** 拉取失败 job 的纯文本日志，截取含错误行的片段 */
export async function getJobLogs(config, jobId) {
  const url = `${config.githubApiBase}/repos/${config.owner}/${config.repo}/actions/jobs/${jobId}/logs`;
  const res = await fetchWithRetry(url, {
    headers: { ...headers(config), Accept: 'text/plain' },
    retries: config.maxApiRetries,
    baseMs: config.apiRetryBaseMs,
    timeoutMs: config.apiTimeoutMs,
    label: 'GitHub Actions logs',
  });
  return res.text();
}

/** 从日志中优先抽取错误行及其上下文，控制片段长度 */
export function extractLogExcerpt(text, maxLines = 60) {
  const lines = String(text || '').split(/\r?\n/);
  const hit = lines.map((line, i) => ({ line, i }))
    .filter(({ line }) => /error|failed|✗|fatal|ERESOLVE|npm ERR|AssertionError|not equal|mismatch/i.test(line));
  const picked = new Set();
  for (const { i } of hit.slice(-12)) {
    for (let j = Math.max(0, i - 2); j <= Math.min(lines.length - 1, i + 2); j++) picked.add(j);
  }
  if (picked.size === 0) {
    for (let i = Math.max(0, lines.length - maxLines); i < lines.length; i++) picked.add(i);
  }
  const indices = [...picked].sort((a, b) => a - b).slice(-maxLines);
  return indices.map((i) => lines[i]).join('\n').trim();
}

/** 基于失败步骤名与日志关键词给出中文根因提示与是否需要用户拍板 */
export function hintFromFailure(failedSteps, excerpt) {
  const text = `${failedSteps.map((s) => s.name).join(' ')}\n${excerpt}`;
  const rules = [
    // 依赖冲突属需用户拍板的决策，优先于步骤名启发式判定
    [/ERESOLVE|npm ci|peer dep/i, '依赖锁文件冲突，涉及升级依赖，需用户拍板，禁止自动修正。', true],
    [/version:check|版本槽位/i, '版本槽位与 VERSION 不一致；请核对 13 个受管槽位与构建产物，勿修改 VERSION。', false],
    [/git diff --exit-code|产物漂移/i, '构建产物与入库文件不一致；请运行 npm run build / build:site 后核对差异。', false],
    [/check:landing/i, '落地页版本或词条计数/仓库链接不一致，请核对 landing-check 的输出。', false],
    [/test:dom|samples-|AssertionError/i, 'DOM 回归或翻译用例未通过，按失败用例修正源码或词典并补回归。', false],
    [/npm run check\b/i, '源码门禁失败（语法/行数/术语/重复词条），按 check 输出定位。', false],
    [/build:site|next build/i, '展示页构建失败，请查看 Next 构建错误片段。', false],
  ];
  for (const [re, hint, needsDecision] of rules) {
    if (re.test(text)) return { rootCauseHint: hint, needsDecision };
  }
  return {
    rootCauseHint: '请依据 log_excerpt 与失败步骤定位根因；若涉及依赖升级或破坏性变更须停下等待用户拍板。',
    needsDecision: false,
  };
}

/** 采集完整的 GitHub 失败诊断；若无失败 run 返回 null */
export async function diagnoseGithub(config, sha) {
  const run = await findCheckRun(config, sha);
  if (!run || run.status !== 'completed' || run.conclusion === 'success') return null;
  const { failedJobs, failedSteps } = await getRunJobs(config, run.id);
  const chunks = [];
  for (const job of failedJobs.slice(0, 3)) {
    const log = await getJobLogs(config, job.id).catch((e) => `[日志获取失败] ${e.message}`);
    chunks.push(`### job: ${job.name}\n${extractLogExcerpt(log)}`);
  }
  const logExcerpt = chunks.join('\n\n').slice(0, 12000);
  const { rootCauseHint, needsDecision } = hintFromFailure(failedSteps, logExcerpt);
  const stepNames = failedSteps.map((s) => s.name).join(' / ') || failedJobs.map((j) => j.name).join(' / ') || '未知步骤';
  const reason = `GitHub Actions「${config.workflow}」失败：${stepNames}`;
  const signature = `github:${run.conclusion}:${stepNames}:${rootCauseHint}`;
  return {
    source: 'github',
    runId: run.id,
    htmlUrl: run.htmlUrl,
    failedJobs,
    failedSteps,
    logExcerpt,
    rootCauseHint,
    needsDecision,
    reason,
    signature,
  };
}

/** 归一化 GitHub 401 等外部阻塞错误，保持原始错误码并给出中文提示 */
export function normalizeGithubError(error) {
  if (error instanceof ExternalBlocker && error.code === BLOCKER_CODES.AUTH_INVALID) {
    return new ExternalBlocker(BLOCKER_CODES.AUTH_INVALID, 'GITHUB_TOKEN 失效或权限不足（401），请更新凭据后重试', error.details);
  }
  return error;
}
