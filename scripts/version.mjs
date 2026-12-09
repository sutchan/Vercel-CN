/**
 * 版本号统一来源工具：根目录 VERSION 为唯一 SemVer 来源
 * path: scripts/version.mjs
 * version: 0.45.2
 *
 * 下游槽位由 VERSION 派生：package.json、package-lock.json、构建产物 @version、README/tasks 当前版本、CITATION.cff、两个展示页版本号。
 * check 会校验全部受管槽位一致；sync 只负责可安全自动改写的 package.json 与锁文件，
 * README/tasks/CITATION/展示页属人工维护槽位，由发布流程同步。历史 CHANGELOG 与归档任务不回填版本。
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const VERSION_FILE = join(root, 'VERSION');
const PKG_FILE = join(root, 'package.json');
const LOCK_FILE = join(root, 'package-lock.json');
const BUNDLE_FILE = join(root, 'dist', 'vercel-cn.user.js');

const SEMVER_RE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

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
  const readme = await readFile(join(root, 'README.md'), 'utf8');
  const tasks = await readFile(join(root, 'docs', 'tasks.md'), 'utf8');
  const citation = await readFile(join(root, 'CITATION.cff'), 'utf8').catch(() => '');
  const sitePage = await readFile(join(root, 'site', 'index.html'), 'utf8').catch(() => '');
  const docsPage = await readFile(join(root, 'docs', 'index.html'), 'utf8').catch(() => '');
  const readmeMatch = readme.match(/当前版本 \*\*(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?)\*\*/);
  const tasksMatch = tasks.match(/当前版本：(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?)/);
  const citationMatch = citation.match(/^version:\s*["']?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?)/m);
  const pageVersionRe = /"softwareVersion":\s*"(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?)"/;
  const siteMatch = sitePage.match(pageVersionRe);
  const docsMatch = docsPage.match(pageVersionRe);

  return {
    version,
    slots: [
      ['package.json', pkg.version],
      ['package-lock.json', lock.version],
      ['package-lock.json#packages[""]', lock.packages?.['']?.version],
      ['dist/vercel-cn.user.js', bundleMatch?.[1]],
      ['README.md', readmeMatch?.[1]],
      ['docs/tasks.md', tasksMatch?.[1]],
      ['CITATION.cff', citationMatch?.[1]],
      ['site/index.html', siteMatch?.[1]],
      ['docs/index.html', docsMatch?.[1]],
    ],
  };
}

async function checkVersionConsistency() {
  const { version, slots } = await collectVersionSlots();
  const errors = [];
  for (const [name, actual] of slots) {
    if (actual !== version) {
      errors.push(`${name} 版本 ${actual || '(缺失)'} 与 VERSION ${version} 不一致`);
    }
  }
  return errors;
}

const command = process.argv[2];
if (command === 'sync') {
  syncVersion()
    .then((version) => console.log(`[version] 已同步下游版本槽位：v${version}`))
    .catch((e) => {
      console.error('[version] 失败:', e.message);
      process.exit(1);
    });
} else if (command === 'check') {
  checkVersionConsistency()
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

export { readVersionFile, syncVersion, checkVersionConsistency, collectVersionSlots };
