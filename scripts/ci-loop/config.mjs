/**
 * CI 循环配置、环境变量 / .env 读取与带重试的 HTTP 客户端
 * path: scripts/ci-loop/config.mjs
 * version: 0.45.28
 */
import { readFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, resolve } from 'node:path';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

const SEMVER_RE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

/** 版本唯一权威是根目录 VERSION：此处只读取，绝不硬编码，否则升版后巡检报告与 UA 会停在旧版本 */
function readRootVersion() {
  try {
    const raw = readFileSync(join(ROOT, 'VERSION'), 'utf8').trim();
    return SEMVER_RE.test(raw) ? raw : 'unknown';
  } catch {
    return 'unknown';
  }
}

export const VERSION = readRootVersion();
const DEFAULT_CONFIG_FILE = join(ROOT, 'scripts', 'ci-loop.config.json');

// 外部阻塞分类：均须写 stopped.json 并停止，不伪造结果
export const BLOCKER_CODES = Object.freeze({
  CREDENTIALS_MISSING: 'CREDENTIALS_MISSING',
  AUTH_INVALID: 'AUTH_INVALID',
  FORBIDDEN: 'FORBIDDEN',
  RATE_LIMIT: 'RATE_LIMIT',
  NETWORK: 'NETWORK',
  PROJECT_NOT_LINKED: 'PROJECT_NOT_LINKED',
  PUSH_REJECTED: 'PUSH_REJECTED',
  CONFIG_INVALID: 'CONFIG_INVALID',
});

/** 外部阻塞错误：携带机器可读的 code 与中文原因，供 state 层记录 */
export class ExternalBlocker extends Error {
  constructor(code, reason, details = {}) {
    super(reason);
    this.name = 'ExternalBlocker';
    this.code = code;
    this.reason = reason;
    this.details = details;
  }
}

/** 解析 .env 文本：忽略空行与 # 注释，支持 KEY=VALUE 及成对引号 */
function parseEnvFile(text) {
  const result = {};
  for (const rawLine of String(text || '').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) result[key] = value;
  }
  return result;
}

/** 读取 .env 与 .env.local（均 gitignored）；优先级：process.env > .env.local > .env */
async function loadEnv(root = ROOT) {
  const readOptional = async (name) => readFile(join(root, name), 'utf8').catch(() => '');
  const base = parseEnvFile(await readOptional('.env'));
  const local = parseEnvFile(await readOptional('.env.local'));
  return { ...base, ...local, ...process.env };
}

/** 将环境变量或配置值解析为正整数，非法值回退默认值 */
function toPositiveInt(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
}

/** 加载配置并合并环境覆盖；CI_LOOP_REPORTS_DIR / CI_LOOP_*_API_BASE 便于本地 mock 验证 */
export async function loadConfig(configFile = DEFAULT_CONFIG_FILE) {
  const env = await loadEnv();
  const json = JSON.parse(await readFile(configFile, 'utf8'));
  const reportsDir = resolve(ROOT, env.CI_LOOP_REPORTS_DIR || json.reportsDir || 'reports/ci-loop');
  const pathOf = (name) => join(reportsDir, name);
  // webhook 默认允许，实际发送以 CI_LOOP_WEBHOOK_URL 非空为前提；CI_LOOP_WEBHOOK_ENABLED=0 可显式关闭
  const webhookEnabled = env.CI_LOOP_WEBHOOK_ENABLED !== undefined
    ? env.CI_LOOP_WEBHOOK_ENABLED !== '0'
    : Boolean(json.notify?.webhookEnabled);
  return {
    ...json,
    notify: { ...json.notify, webhookEnabled },
    enabled: env.CI_LOOP_ENABLED !== '0',
    githubApiBase: (env.CI_LOOP_GITHUB_API_BASE || json.githubApiBase).replace(/\/$/, ''),
    vercelApiBase: (env.CI_LOOP_VERCEL_API_BASE || json.vercelApiBase).replace(/\/$/, ''),
    reportsDir,
    pollIntervalMs: toPositiveInt(env.CI_LOOP_POLL_INTERVAL_MS, json.pollIntervalMs),
    timeoutMs: toPositiveInt(env.CI_LOOP_TIMEOUT_MS, json.timeoutMs),
    deploymentGraceMs: toPositiveInt(env.CI_LOOP_DEPLOYMENT_GRACE_MS, json.deploymentGraceMs),
    maxFixRounds: toPositiveInt(env.CI_LOOP_MAX_FIX_ROUNDS, json.maxFixRounds),
    maxApiRetries: toPositiveInt(env.CI_LOOP_MAX_API_RETRIES, json.maxApiRetries),
    apiRetryBaseMs: toPositiveInt(env.CI_LOOP_API_RETRY_BASE_MS, json.apiRetryBaseMs),
    apiTimeoutMs: toPositiveInt(env.CI_LOOP_API_TIMEOUT_MS, json.apiTimeoutMs),
    identicalFailureStopCount: toPositiveInt(env.CI_LOOP_IDENTICAL_FAILURE_STOP_COUNT, json.identicalFailureStopCount),
    paths: {
      active: pathOf('active.json'),
      stopped: pathOf('stopped.json'),
      green: pathOf('green.json'),
      events: pathOf('events.ndjson'),
      latest: pathOf('latest.md'),
      daemonLog: pathOf(json.notify?.daemonLog || 'daemon.log'),
      runDir: (sha) => join(reportsDir, sha),
    },
    credentials: {
      githubToken: env.GITHUB_TOKEN || '',
      vercelToken: env.VERCEL_TOKEN || '',
      vercelProjectId: env.VERCEL_PROJECT_ID || '',
      vercelTeamId: env.VERCEL_TEAM_ID || '',
      deployHookUrl: env.VERCEL_DEPLOY_HOOK_URL || '',
      webhookUrl: env.CI_LOOP_WEBHOOK_URL || '',
    },
    env,
  };
}

/** 校验必需外部凭据；缺失即外部阻塞，不尝试匿名访问 */
export function checkCredentials(config) {
  const c = config.credentials;
  const blockers = [];
  if (!c.githubToken) blockers.push('缺少 GITHUB_TOKEN（无法读取 GitHub Actions 运行状态与日志）');
  if (!c.vercelToken) blockers.push('缺少 VERCEL_TOKEN（无法读取 Vercel 部署状态与日志）');
  if (!c.vercelProjectId) blockers.push('缺少 VERCEL_PROJECT_ID（Vercel 项目未关联）');
  return blockers;
}

/** 校验配置字段，避免空配置导致无限轮询 */
export function validateConfig(config) {
  const errors = [];
  if (!config.owner || !config.repo) errors.push('配置缺少 owner / repo');
  if (!config.workflow) errors.push('配置缺少 workflow');
  if (config.maxFixRounds < 1) errors.push('maxFixRounds 必须 >= 1');
  if (config.timeoutMs < config.pollIntervalMs) errors.push('timeoutMs 必须大于 pollIntervalMs');
  return errors;
}

/** 异步等待；供 HTTP 退避重试与轮询主循环共用 */
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** 将 HTTP 状态码映射为外部阻塞码；5xx 与网络错误按 maxApiRetries 退避重试 */
function classifyHttpError(status, headers = {}) {
  if (status === 401) return BLOCKER_CODES.AUTH_INVALID;
  if (status === 403) return headers['x-ratelimit-remaining'] === '0' ? BLOCKER_CODES.RATE_LIMIT : BLOCKER_CODES.FORBIDDEN;
  if (status === 429) return BLOCKER_CODES.RATE_LIMIT;
  return null;
}

/** 原生 fetch 封装：超时、网络错误与 5xx 最多重试 2 次并指数退避 */
export async function fetchWithRetry(url, options = {}) {
  const {
    method = 'GET',
    headers = {},
    body,
    retries = 2,
    baseMs = 1000,
    timeoutMs = 20000,
    label = 'API',
  } = options;
  const finalHeaders = { 'User-Agent': `vercel-cn-ci-loop/${VERSION}`, ...headers };
  let lastError = null;
  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, { method, headers: finalHeaders, body, signal: controller.signal });
      clearTimeout(timer);
      if (response.ok) return response;
      const code = classifyHttpError(response.status, Object.fromEntries(response.headers.entries()));
      const detail = (await response.text().catch(() => '')).slice(0, 300);
      const reason = `${label} 返回 HTTP ${response.status}${detail ? `：${detail}` : ''}`;
      if (code) throw new ExternalBlocker(code, reason, { status: response.status, url });
      if (response.status < 500) throw new ExternalBlocker(BLOCKER_CODES.FORBIDDEN, reason, { status: response.status, url });
      lastError = new ExternalBlocker(BLOCKER_CODES.NETWORK, reason, { status: response.status, url });
      // 5xx 属服务端临时故障，按退避重试
    } catch (e) {
      clearTimeout(timer);
      if (e instanceof ExternalBlocker && e.code !== BLOCKER_CODES.NETWORK) throw e;
      lastError = e instanceof ExternalBlocker
        ? e
        : new ExternalBlocker(BLOCKER_CODES.NETWORK, `${label} 网络不可达或超时：${e.message}`, { url });
    }
    if (attempt < retries) await sleep(baseMs * 2 ** attempt);
  }
  throw lastError;
}

/** 统一相对路径（用于报告中的人类可读引用） */
export function relPath(absPath) {
  return relative(ROOT, resolve(absPath)).replace(/\\/g, '/');
}
