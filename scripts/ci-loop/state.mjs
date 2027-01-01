/**
 * CI 循环状态机：active / stopped / green / events.ndjson / latest.md / webhook
 * path: scripts/ci-loop/state.mjs
 * version: 0.45.27
 */
import { mkdir, readFile, writeFile, appendFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { relPath, VERSION } from './config.mjs';

export const nowIso = () => new Date().toISOString();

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

export async function ensureReports(config) {
  await mkdir(config.reportsDir, { recursive: true });
}

export async function readActive(config) {
  return readJsonOrNull(config.paths.active);
}

/** 写入当前状态；patch 提供需更新的字段，过滤 undefined 避免覆盖既有 sha/round，并刷新 updatedAt */
export async function writeActive(config, patch = {}) {
  const prev = (await readActive(config)) || {};
  const defined = Object.fromEntries(Object.entries(patch || {}).filter(([, value]) => value !== undefined));
  const ts = nowIso();
  const next = {
    status: 'pending',
    round: 0,
    sha: '',
    startedAt: ts,
    updatedAt: ts,
    blockers: [],
    lastFailure: null,
    consecutiveIdenticalFailures: 0,
    ...prev,
    ...defined,
    updatedAt: ts,
  };
  await writeJson(config.paths.active, next);
  return next;
}

/** 追加一条 NDJSON 事件；字段 timestamp/round/sha/event/result/reason/files */
export async function appendEvent(config, entry) {
  await ensureReports(config);
  const record = {
    timestamp: nowIso(),
    round: entry.round ?? 0,
    sha: entry.sha ?? '',
    event: entry.event ?? 'unknown',
    result: entry.result ?? 'ok',
    reason: entry.reason ?? '',
    files: Array.isArray(entry.files) ? entry.files : [],
  };
  await appendFile(config.paths.events, `${JSON.stringify(record)}\n`, 'utf8');
  return record;
}

export async function readEvents(config) {
  const text = await readFile(config.paths.events, 'utf8').catch(() => '');
  return text.split(/\r?\n/).filter(Boolean).map((line) => {
    try {
      return JSON.parse(line);
    } catch {
      return { event: 'corrupt', result: 'warn', reason: line.slice(0, 200) };
    }
  });
}

/** 生成人类可读滚动摘要 latest.md */
export async function writeLatest(config, active, note = '') {
  const events = (await readEvents(config)).slice(-12).reverse();
  const lines = [
    '# CI 循环验证滚动摘要',
    '',
    `- 版本：${VERSION}`,
    `- 状态：**${active?.status || 'idle'}**`,
    `- SHA：\`${active?.sha || '-'}\``,
    `- 当前轮次：${active?.round ?? 0} / ${config.maxFixRounds}`,
    `- 开始时间：${active?.startedAt || '-'}`,
    `- 更新时间：${active?.updatedAt || '-'}`,
    `- 阻塞项：${active?.blockers?.length ? active.blockers.join('；') : '无'}`,
  ];
  if (note) lines.push(`- 最新说明：${note}`);
  if (active?.sha) {
    lines.push(`- 失败报告：\`${relPath(config.paths.runDir(active.sha))}/failure.json\``);
    lines.push(`- 修正记录：\`${relPath(config.paths.runDir(active.sha))}/fix-round-${active.round || 1}.md\`（由修正代理写入）`);
  }
  lines.push('', '## 最近事件', '');
  for (const e of events) {
    lines.push(`- ${e.timestamp} · round ${e.round} · ${e.event} · ${e.result}${e.reason ? ` · ${e.reason}` : ''}`);
  }
  await writeFile(config.paths.latest, `${lines.join('\n')}\n`, 'utf8');
}

/** 写入 stopped.json 并同步 active / events / latest；绝不继续改代码 */
export async function recordStop(config, { sha, round, reason, blockers = [], category = 'external', details = {} }) {
  const prev = (await readActive(config)) || {};
  const finalSha = sha ?? prev.sha ?? '';
  const finalRound = round ?? prev.round ?? 0;
  const active = await writeActive(config, { status: 'stopped', sha: finalSha, round: finalRound, blockers });
  const payload = {
    status: 'stopped',
    timestamp: nowIso(),
    sha: finalSha,
    round: finalRound,
    category,
    reason,
    blockers,
    details,
    version: VERSION,
  };
  await writeJson(config.paths.stopped, payload);
  await appendEvent(config, { round: finalRound, sha: finalSha, event: 'stopped', result: 'stop', reason, files: [relPath(config.paths.stopped)] });
  await writeLatest(config, active, reason);
  await notifyWebhook(config, { event: 'stopped', ...payload });
  return payload;
}

/** 全绿时写 green.json 并同步状态 */
export async function recordGreen(config, { sha, round, github, vercel }) {
  const active = await writeActive(config, { status: 'green', sha, round, blockers: [] });
  const payload = {
    status: 'green',
    timestamp: nowIso(),
    sha,
    round,
    github,
    vercel,
    version: VERSION,
  };
  await writeJson(config.paths.green, payload);
  await appendEvent(config, { round, sha, event: 'green', result: 'ok', reason: 'GitHub Actions 与 Vercel 全部成功', files: [relPath(config.paths.green)] });
  await writeLatest(config, active, 'GitHub Actions check 与 Vercel 部署全绿');
  await notifyWebhook(config, { event: 'green', ...payload });
  return payload;
}

/** 可选 webhook 通知：POST JSON；未配置则跳过，失败不影响状态机 */
export async function notifyWebhook(config, payload) {
  const url = config.credentials.webhookUrl;
  if (!url || !config.notify?.webhookEnabled) return false;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
