/**
 * 单次轮询与失败处理：双链路判定、上限/决策/重复失败停止条件
 * path: scripts/ci-loop/poll.mjs
 * version: 0.45.27
 */
import { BLOCKER_CODES, relPath } from './config.mjs';
import { writeActive, appendEvent, writeLatest, recordStop, recordGreen, nowIso } from './state.mjs';
import { writeFailureReport } from './report.mjs';
import { findCheckRun, diagnoseGithub, normalizeGithubError } from './github.mjs';
import { findDeployment, diagnoseVercel, isDeploymentReady } from './vercel.mjs';
import { headSha, codeFingerprint } from './git.mjs';

/** 单次轮询：GitHub check run 与 Vercel deployment 均成功才判全绿 */
export async function pollOnce(config, activeArg = null) {
  const active = activeArg || await writeActive(config, { status: 'monitoring' });
  const sha = active.sha || await headSha();
  const round = active.round || 0;
  const elapsedMs = Date.now() - Date.parse(active.startedAt || nowIso());
  if (elapsedMs > config.timeoutMs) {
    return recordStop(config, { sha, round, reason: `总时长超过 ${config.timeoutMs / 60000} 分钟上限`, category: 'timeout' });
  }
  let run = null;
  let dep = null;
  try {
    [run, dep] = await Promise.all([findCheckRun(config, sha), findDeployment(config, sha)]);
  } catch (raw) {
    const e = normalizeGithubError(raw);
    return recordStop(config, {
      sha,
      round,
      reason: `外部 API 阻塞：${e.reason || e.message}`,
      blockers: [e.code || BLOCKER_CODES.NETWORK, e.message.slice(0, 300)],
      category: 'external',
    });
  }
  const githubOk = run && run.status === 'completed' && run.conclusion === 'success';
  const vercelOk = isDeploymentReady(dep);
  if (githubOk && vercelOk) {
    return recordGreen(config, {
      sha,
      round,
      github: { id: run.id, htmlUrl: run.htmlUrl },
      vercel: { id: dep.id, url: dep.url },
    });
  }

  let failures = [];
  try {
    if (run && run.status === 'completed' && !githubOk) {
      const f = await diagnoseGithub(config, sha);
      if (f) failures.push(f);
    }
    if (dep && ['ERROR', 'CANCELED'].includes(dep.state)) {
      const f = await diagnoseVercel(config, sha);
      if (f) failures.push(f);
    }
  } catch (e) {
    return recordStop(config, {
      sha,
      round,
      reason: `失败诊断时外部 API 阻塞：${e.reason || e.message}`,
      blockers: [e.code || BLOCKER_CODES.NETWORK],
      category: 'external',
    });
  }
  if (failures.length) return handleFailure(config, active, sha, failures);

  // GitHub 已绿但迟迟无对应 Vercel 部署 → 项目未关联，判外部阻塞
  if (githubOk && !dep && elapsedMs > config.deploymentGraceMs) {
    return recordStop(config, {
      sha,
      round,
      reason: `GitHub 已通过但 ${config.deploymentGraceMs / 60000} 分钟内未找到对应 commit 的 Vercel 部署（项目未关联 Git 或部署未触发）`,
      blockers: [BLOCKER_CODES.PROJECT_NOT_LINKED],
      category: 'external',
    });
  }
  const next = await writeActive(config, { status: 'monitoring', sha, round });
  await writeLatest(config, next, `轮询中：GitHub=${run ? `${run.status}/${run.conclusion}` : 'pending'}，Vercel=${dep ? dep.state : 'pending'}`);
  return { status: 'monitoring', sha, round, github: run ? `${run.status}/${run.conclusion}` : 'pending', vercel: dep ? dep.state : 'pending' };
}

/** 失败处理：写诊断报告 → 检查 3 轮上限 / 用户决策 / 重复失败 → 进入 fixing 等待修正代理 */
async function handleFailure(config, active, sha, failures) {
  const round = (active.round || 0) + 1;
  const reason = failures.map((f) => f.reason).join('；');
  const signature = failures.map((f) => f.signature).join(' + ');
  const { files } = await writeFailureReport(config, { sha, round, failures, reason });
  await appendEvent(config, { round, sha, event: 'failure', result: 'fail', reason, files });

  if (round > config.maxFixRounds) {
    return recordStop(config, { sha, round: active.round || 0, reason: `已达到 ${config.maxFixRounds} 次自动修正上限，停止`, blockers: [reason], category: 'limit' });
  }
  if (failures.some((f) => f.needsDecision)) {
    return recordStop(config, { sha, round, reason: '失败涉及依赖升级/破坏性变更，需用户拍板，停止自动修正', blockers: [reason], category: 'decision' });
  }
  const fingerprint = await codeFingerprint();
  const repeated = active.lastFailure?.signature === signature && active.lastFailure?.fingerprint === fingerprint;
  const consecutive = repeated ? (active.consecutiveIdenticalFailures || 0) + 1 : 1;
  if (consecutive >= config.identicalFailureStopCount) {
    return recordStop(config, { sha, round, reason: `连续 ${consecutive} 次相同失败原因且无代码改动，停止`, blockers: [reason], category: 'duplicate' });
  }
  const next = await writeActive(config, {
    status: 'fixing',
    sha,
    round,
    lastFailure: { signature, fingerprint },
    consecutiveIdenticalFailures: consecutive,
  });
  await writeLatest(config, next, `第 ${round} 轮等待修正代理读取 ${relPath(config.paths.runDir(sha))}/failure.json`);
  return { status: 'fixing', sha, round, reason, failureFile: files[0], summaryFile: files[1] };
}
