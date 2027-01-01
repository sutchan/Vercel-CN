/**
 * 版本号统一来源工具：根目录 VERSION 为唯一 SemVer 来源
 * path: scripts/version.mjs
 * version: 0.45.28
 *
 * 下游槽位由 VERSION 派生：package.json、package-lock.json、构建产物 @version、README/tasks 当前版本、
 * README 事实表、CITATION.cff、两个落地页的 JSON-LD softwareVersion 与事实表、展示页 eyebrow / stat-version 版本位。
 * check 会校验全部受管槽位一致，并禁止 scripts/ 下硬编码 `const VERSION = 'x.y.z'`（曾导致巡检报告停在旧版本）；
 * sync 只负责可安全自动改写的 package.json 与锁文件，
 * README/tasks/CITATION/展示页属人工维护槽位，由发布流程同步。历史 CHANGELOG、范围表述（如 0.45.x）与归档任务不纳入精确槽位、不回填版本。
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const VERSION_FILE = join(root, 'VERSION');
const PKG_FILE = join(root, 'package.json');
const LOCK_FILE = join(root, 'package-lock.json');
const BUNDLE_FILE = join(root, 'dist', 'vercel-cn.user.js');

const SEMVER_RE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

// 槽位取值统一片段：三段数字 + 可选预发布 / 构建元数据。
// 尾部 (?![\d.]) 是边界断言：避免 0.45.140、0.45.14.1 之类串被截断成合法 SemVer 而误判通过。
const SEMVER_PART = String.raw`\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?`;
const SEMVER_CAPTURE = String.raw`(${SEMVER_PART})(?![\d.])`;

// 每个槽位正则都锚定到具体展示结构（表格行 / 元素 id / JSON-LD 字段），
// 不扫描整文件，避免误命中 CHANGELOG 历史条目、SVG path 数字串或「0.45.x」范围表述。
const README_CURRENT_RE = new RegExp(String.raw`当前版本 \*\*${SEMVER_CAPTURE}\*\*`);
const README_FACT_RE = new RegExp(String.raw`^\s*\|\s*版本\s*\|\s*${SEMVER_CAPTURE}`, 'm');
const TASKS_CURRENT_RE = new RegExp(String.raw`当前版本：${SEMVER_CAPTURE}`);
const CITATION_RE = new RegExp(String.raw`^version:\s*["']?${SEMVER_CAPTURE}`, 'm');
const JSONLD_VERSION_RE = new RegExp(String.raw`"softwareVersion":\s*"${SEMVER_CAPTURE}"`);
const DOCS_FACT_RE = new RegExp(String.raw`<th[^>]*>\s*版本\s*</th>\s*<td[^>]*>\s*${SEMVER_CAPTURE}`);
const SITE_EYEBROW_RE = new RegExp(String.raw`id="site-eyebrow"[^>]*>(?:<[^>]+>)*[^<]*?\bv?${SEMVER_CAPTURE}`);
const SITE_STAT_RE = new RegExp(String.raw`id="stat-version"[^>]*>(?:<[^>]+>)*[^<]*?\bv?${SEMVER_CAPTURE}`);

async function readVersionFile() {
  const raw = await readFile(VERSION_FILE, 'utf8');
  const version = raw.trim();
  if (!SEMVER_RE.test(version)) {
    throw new Error(`VERSION 不是合法 SemVer：${version || '(空)'}`);
  }
  return version;
}

async function readJson(file) {
  return JSON.parse(await readFile(file, 'utf8'));
}

async function writeJson(file, data) {
  await writeFile(file, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

async function syncVersion() {
  const version = await readVersionFile();

  const pkg = await readJson(PKG_FILE);
  pkg.version = version;
  await writeJson(PKG_FILE, pkg);

  const lock = await readJson(LOCK_FILE);
  lock.version = version;
  lock.packages = lock.packages || {};
  lock.packages[''] = lock.packages[''] || {};
  lock.packages[''].version = version;
  await writeJson(LOCK_FILE, lock);

  return version;
}

async function collectVersionSlots() {
  const version = await readVersionFile();
  const pkg = await readJson(PKG_FILE);
  const lock = await readJson(LOCK_FILE);
  const bundle = await readFile(BUNDLE_FILE, 'utf8').catch(() => '');
  const bundleMatch = bundle.match(/^\/\/ @version\s+(\S+)/m);
  const readme = await readFile(join(root, 'README.md'), 'utf8').catch(() => '');
  const tasks = await readFile(join(root, 'docs', 'tasks.md'), 'utf8').catch(() => '');
  const citation = await readFile(join(root, 'CITATION.cff'), 'utf8').catch(() => '');
  const sitePage = await readFile(join(root, 'site', 'index.html'), 'utf8').catch(() => '');
  const docsPage = await readFile(join(root, 'docs', 'index.html'), 'utf8').catch(() => '');

  const readmeCurrentMatch = readme.match(README_CURRENT_RE);
  const readmeFactMatch = readme.match(README_FACT_RE);
  const tasksMatch = tasks.match(TASKS_CURRENT_RE);
  const citationMatch = citation.match(CITATION_RE);
  const siteMatch = sitePage.match(JSONLD_VERSION_RE);
  const siteEyebrowMatch = sitePage.match(SITE_EYEBROW_RE);
  const siteStatMatch = sitePage.match(SITE_STAT_RE);
  const docsMatch = docsPage.match(JSONLD_VERSION_RE);
  const docsFactMatch = docsPage.match(DOCS_FACT_RE);

  return {
    version,
    slots: [
      ['package.json#version', pkg.version],
      ['package-lock.json#version', lock.version],
      ['package-lock.json#packages[""]', lock.packages?.['']?.version],
      ['dist/vercel-cn.user.js#@version', bundleMatch?.[1]],
      ['README.md#当前版本', readmeCurrentMatch?.[1]],
      ['README.md#事实表版本', readmeFactMatch?.[1]],
      ['docs/tasks.md#当前版本', tasksMatch?.[1]],
      ['CITATION.cff#version', citationMatch?.[1]],
      ['site/index.html#JSON-LD softwareVersion', siteMatch?.[1]],
      ['site/index.html#eyebrow 版本', siteEyebrowMatch?.[1]],
      ['site/index.html#stat-version 版本', siteStatMatch?.[1]],
      ['docs/index.html#JSON-LD softwareVersion', docsMatch?.[1]],
      ['docs/index.html#事实表版本', docsFactMatch?.[1]],
    ],
  };
}

async function checkVersionConsistency() {
  const { version, slots } = await collectVersionSlots();
  const errors = [];
  for (const [name, actual] of slots) {
    if (actual !== version) {
      errors.push(`${name} = ${actual || '(缺失)'} 与 VERSION ${version} 不一致`);
    }
  }
  for (const error of await scanHardcodedVersionConstants()) errors.push(error);
  return errors;
}

// 硬编码版本常量守卫：scripts/ci-loop/config.mjs 曾写死 `VERSION = '0.45.27'`，
// 升版到 0.45.28 后巡检报告 stopped.json / latest.md 与 API User-Agent 一直停在旧版本，
// 且槽位校验扫不到 scripts/，无人发现。这里改为「脚本内不得出现字面量版本常量」。
const HARDCODED_VERSION_RE = /^\s*(?:export\s+)?const\s+VERSION\s*=\s*['"`]\d+\.\d+\.\d+/m;

async function listScriptFiles(dir) {
  const out = [];
  let entries = [];
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await listScriptFiles(full)));
    else if (entry.name.endsWith('.mjs')) out.push(full);
  }
  return out;
}

async function scanHardcodedVersionConstants() {
  const errors = [];
  for (const file of await listScriptFiles(join(root, 'scripts'))) {
    const code = await readFile(file, 'utf8').catch(() => '');
    if (HARDCODED_VERSION_RE.test(code)) {
      const rel = file.slice(root.length + 1).replace(/\\/g, '/');
      errors.push(`${rel} 硬编码版本常量：应 import/read 根目录 VERSION，不写字面量`);
    }
  }
  return errors;
}

const USAGE = '用法：node scripts/version.mjs <sync|check>（sync 同步 package.json 与锁文件，check 校验全部受管槽位）';

function runCli(command) {
  if (command === 'sync') {
    return syncVersion()
      .then((version) => console.log(`[version] 已同步下游版本槽位：v${version}`))
      .catch((e) => {
        console.error('[version] 失败:', e.message);
        process.exit(1);
      });
  }
  if (command === 'check') {
    return checkVersionConsistency()
      .then((errors) => {
        if (errors.length > 0) {
          errors.forEach((e) => console.error(`✗ ${e}`));
          process.exit(1);
        }
        console.log('✓ 版本槽位一致');
      })
      .catch((e) => {
        console.error('[version] 失败:', e.message);
        process.exit(1);
      });
  }
  // 缺命令或命令拼错时不能静默成功：退出码 0 会让「忘记带 check/sync」的调用被当成已校验
  console.error(`[version] 未知命令：${command || '(空)'}`);
  console.error(USAGE);
  process.exit(2);
  return undefined;
}

// 只在直接执行时走 CLI：check.mjs 等模块会 import 本文件，导入时不能读 argv 更不能 exit
const invokedDirectly = Boolean(process.argv[1]) && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invokedDirectly) runCli(process.argv[2]);

export { readVersionFile, syncVersion, checkVersionConsistency, collectVersionSlots, runCli };
