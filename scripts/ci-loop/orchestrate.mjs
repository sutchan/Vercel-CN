/**
 * CI 循环编排入口：start 推送并持续监控，status 提供机读状态
 * path: scripts/ci-loop/orchestrate.mjs
 * version: 0.45.27
 */
import { checkCredentials, validateConfig, relPath } from './config.mjs';
import { readActive, writeActive, appendEvent, writeLatest, recordStop, nowIso } from './state.mjs';
import { readFailureReport } from './report.mjs';
import { headSha, currentBranch, isCleanWorktree, pushBranch } from './git.mjs';
import { triggerDeployHook } from './vercel.mjs';
import { pollOnce } from './poll.mjs';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** start：校验环境 → 推送 origin main → 显式部署钩子 → 持续轮询 */
export async function startLoop(config, shaArg = '') {
  await appendEvent(config, { event: 'start', result: 'ok', reason: 'CI 循环启动' });
  const errors = validateConfig(config);
  if (errors.length) {
    return recordStop(config, { reason: `配置无效：${errors.join('；')}`, category: 'external', blockers: errors });
  }
  const blockers = checkCredentials(config);
  if (blockers.length) {
    return recordStop(config, {
      reason: '缺少外部凭据，无法监控 GitHub Actions / Vercel（外部阻塞）',
      blockers,
      category: 'external',
    });
  }
  let sha = shaArg;
  try {
    const branch = await currentBranch();
    if (branch !== config.branch) {
      return recordStop(config, {
        sha: sha || await headSha(),
        reason: `当前分支 ${branch || '(detached)'} 非 ${config.branch}，不触发 CI 循环`,
        category: 'local',
      });
    }
    sha = sha || await headSha();
    if (config.trigger?.requireCleanWorktree && !(await isCleanWorktree())) {
      return recordStop(config, { sha, reason: '工作区存在未提交改动，禁止推送', category: 'local' });
    }
  } catch (e) {
    return recordStop(config, { sha, reason: `本地 git 检查失败：${e.message}`, category: 'local' });
  }

  // 同一修复周期内保留累计轮次与起始时间，确保 maxFixRounds 与 60 分钟总时长跨提交生效
  const prev = await readActive(config);
  const continuing = prev && ['pending', 'monitoring', 'fixing'].includes(prev.status);
  const round = continuing ? prev.round : 0;
  if (round >= config.maxFixRounds) {
    return recordStop(config, { sha, round, reason: `已达到 ${config.maxFixRounds} 次自动修正上限，停止`, category: 'limit' });
  }
  const active = await writeActive(config, {
    status: 'pending',
    sha,
    round,
    startedAt: continuing ? prev.startedAt : nowIso(),
    blockers: [],
    lastFailure: continuing ? prev.lastFailure : null,
    consecutiveIdenticalFailures: continuing ? prev.consecutiveIdenticalFailures : 0,
  });
  await writeLatest(config, active, '准备推送 origin main');

  try {
    // 普通 fast-forward 推送，禁止 force push；被拒即判远端分支漂移
    await pushBranch(config.branch);
    await appendEvent(config, { round, sha, event: 'push', result: 'ok', reason: `已推送 origin ${config.branch}` });
    if (await triggerDeployHook(config)) {
      await appendEvent(config, { round, sha, event: 'deploy-hook', result: 'ok', reason: '已显式调用 Vercel 部署钩子' });
    }
  } catch (e) {
    return recordStop(config, {
      sha,
      round,
      reason: '推送 origin main 被拒或部署钩子失败（疑似远端分支漂移/非快进，禁止 force push）',
      blockers: [e.message.slice(0, 300)],
      category: 'external',
    });
  }

  await writeActive(config, { status: 'monitoring' });
  const startedMs = Date.now();
  while (Date.now() - startedMs < config.timeoutMs) {
    const outcome = await pollOnce(config, await readActive(config));
    if (['green', 'stopped', 'fixing'].includes(outcome.status)) return outcome;
    await sleep(config.pollIntervalMs);
  }
  return recordStop(config, { sha, round: (await readActive(config))?.round || 0, reason: `总时长超过 ${config.timeoutMs / 60000} 分钟上限`, category: 'timeout' });
}

/** status：机读输出，指明代理应读取哪一份 failure.json */
export async function statusOutput(config) {
  const active = await readActive(config);
  const sha = active?.sha || '';
  const failure = await readFailureReport(config, sha);
  const status = active?.status || 'idle';
  const nextAction = status === 'fixing' || (status === 'stopped' && failure)
    ? 'read_failure_report'
    : status === 'stopped'
      ? 'check_blockers'
      : status === 'green'
        ? 'done'
        : 'await_git_commit';
  return {
    status,
    sha,
    round: active?.round ?? 0,
    startedAt: active?.startedAt || null,
    updatedAt: active?.updatedAt || null,
    blockers: active?.blockers || [],
    failureFile: failure ? `${relPath(config.paths.runDir(sha))}/failure.json` : null,
    summaryFile: failure ? `${relPath(config.paths.runDir(sha))}/summary.md` : null,
    fixRoundFile: sha ? `${relPath(config.paths.runDir(sha))}/fix-round-${active?.round || 1}.md` : null,
    stoppedFile: status === 'stopped' ? relPath(config.paths.stopped) : null,
    greenFile: status === 'green' ? relPath(config.paths.green) : null,
    failure: failure ? { source: failure.source, reason: failure.reason, rootCauseHint: failure.root_cause_hint } : null,
    nextAction,
    config: { pollIntervalMs: config.pollIntervalMs, timeoutMs: config.timeoutMs, maxFixRounds: config.maxFixRounds },
  };
}
