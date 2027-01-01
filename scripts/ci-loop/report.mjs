/**
 * 失败诊断报告：failure.json 与 summary.md 读写（供 CodeBuddy 代理消费）
 * path: scripts/ci-loop/report.mjs
 * version: 0.45.27
 */
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { relPath } from './config.mjs';
import { nowIso } from './state.mjs';

const writeJson = async (file, data) => {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
};

const readJsonOrNull = async (file) => {
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch (e) {
    if (e.code === 'ENOENT') return null;
    throw e;
  }
};

/** 将单条失败诊断归一为报告字段（含 log_excerpt / root_cause_hint） */
function slimmer(f) {
  return {
    source: f.source,
    reason: f.reason,
    failedJobs: f.failedJobs || [],
    failedSteps: f.failedSteps || [],
    log_excerpt: f.logExcerpt || '',
    root_cause_hint: f.rootCauseHint || '',
    needsDecision: Boolean(f.needsDecision),
    signature: f.signature || '',
  };
}

/** 生成供代理阅读的 Markdown 摘要 */
function buildMarkdown(sha, round, reason, report, failures) {
  return [
    `# CI 失败诊断（SHA ${sha} · 第 ${round} 轮）`,
    '',
    `- 主要原因：${reason}`,
    `- 根因提示：${report.root_cause_hint}`,
    `- 修正记录：\`${report.fixRoundFile}\`（请修正代理写入具体改动与理由）`,
    '',
    ...failures.flatMap((f, i) => [
      `## ${i + 1}. ${f.source}`,
      '',
      `- 原因：${f.reason}`,
      `- 失败 job：${(f.failedJobs || []).map((j) => j.name).join('、') || '无'}`,
      `- 失败 step：${(f.failedSteps || []).map((s) => s.name).join('、') || '无'}`,
      `- 根因提示：${f.rootCauseHint || '无'}`,
      '',
      '### log_excerpt',
      '',
      '```text',
      (f.logExcerpt || '(空)').slice(0, 6000),
      '```',
      '',
    ]),
    '## 修正代理协议',
    '',
    '1. 读取 `failure.json` 与本文，按 `root_cause_hint` 定位并仅修改必要源码。',
    '2. 在 `fix-round-N.md` 写明改动文件与理由，提交到 main 触发下一轮。',
    '3. 若涉及依赖升级、破坏性变更、版本 bump、发版或改 CI/hooks，立即停止并等待用户拍板。',
  ].join('\n') + '\n';
}

/** 写 <sha>/failure.json 与 summary.md；source 取主失败链路（github|vercel） */
export async function writeFailureReport(config, { sha, round, failures, reason }) {
  const dir = config.paths.runDir(sha);
  await mkdir(dir, { recursive: true });
  const primary = failures[0] || { source: 'github' };
  const report = {
    timestamp: nowIso(),
    sha,
    round,
    source: primary.source,
    reason,
    signature: failures.map((f) => f.signature).join(' + '),
    failedJobs: primary.failedJobs || [],
    failedSteps: primary.failedSteps || [],
    log_excerpt: primary.logExcerpt || '',
    root_cause_hint: primary.rootCauseHint || '',
    needsDecision: failures.some((f) => f.needsDecision),
    failures: failures.map(slimmer),
    fixRoundFile: `${sha}/fix-round-${round}.md`,
  };
  await writeJson(`${dir}/failure.json`, report);
  await writeFile(`${dir}/summary.md`, buildMarkdown(sha, round, reason, report, failures), 'utf8');
  return {
    report,
    files: [`${relPath(dir)}/failure.json`, `${relPath(dir)}/summary.md`],
  };
}

export async function readFailureReport(config, sha) {
  return sha ? readJsonOrNull(`${config.paths.runDir(sha)}/failure.json`) : null;
}
