/**
 * 双渠道版本一致性校验：GitHub Release / GreasyFork / 本地产物三方对齐
 * path: scripts/channels-check.mjs
 * version: 0.45.28
 *
 * 背景：一键安装与油猴自动更新都走 releases/latest，GreasyFork 走自己的同步链，
 * 两条链彼此独立。2026-12-09 发到 v0.45.6 后连续 12 个版本只提交未打标签，
 * latest 一直停在 v0.45.6，而 GreasyFork 有更新——两渠道分叉且无人发现。
 *
 * 校验项：版本号（三方一致）、产物字节数（三方一致，本地按 LF 归一后统计）、GreasyFork namespace 指向本仓库。
 * 用法：npm run check:channels ｜ npm run check:channels -- --json
 * 退出码：0 一致｜1 不一致（需发版或补同步）｜2 网络不可达（无法判定，别当成一致）
 *
 * 需要外网，**不进 CI**：任一站点抖动都会让门禁随机失败。
 * 定位是发布后验证与日常巡检，见 docs/发布流程.md §4.E。
 */
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const REPO = 'sutchan/Vercel-CN';
const SCRIPT_ID = '610969';
const ASSET = 'vercel-cn.user.js';
const SELF = fileURLToPath(import.meta.url);

/**
 * Node 的 fetch 不读系统代理，而本机（以及不少国内网络）只有系统代理能到 greasyfork.org。
 * Windows 下从注册表取 ProxyServer，带上 --use-env-proxy 重跑一次自己；
 * 取不到代理就直连，直连失败由下面的 exit 2 明确报「不可达」。
 */
function reexecWithSystemProxy() {
  if (process.env.VCN_CHANNELS_RETRY || process.env.HTTPS_PROXY || process.platform !== 'win32') return;
  let proxy = '';
  try {
    const out = execFileSync(
      'reg',
      ['query', 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings', '/v', 'ProxyServer'],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
    );
    const enabled = execFileSync(
      'reg',
      ['query', 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings', '/v', 'ProxyEnable'],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
    );
    if (/ProxyEnable\s+REG_DWORD\s+0x1/i.test(enabled)) {
      proxy = (/ProxyServer\s+REG_SZ\s+(\S+)/i.exec(out) || [])[1] || '';
    }
  } catch {
    return; // 读注册表失败就直连，不外抛
  }
  if (!proxy) return;
  if (!/^[a-z]+:\/\//i.test(proxy)) proxy = `http://${proxy}`;
  const child = spawnSync(
    process.execPath,
    ['--use-env-proxy', '--disable-warning=UNDICI-EHPA', SELF, ...process.argv.slice(2)],
    { stdio: 'inherit', env: { ...process.env, VCN_CHANNELS_RETRY: '1', HTTPS_PROXY: proxy, HTTP_PROXY: proxy } }
  );
  process.exit(child.status ?? 2);
}

reexecWithSystemProxy();

const UA = { 'User-Agent': 'vercel-cn-channels-check', Accept: 'application/json' };

async function getJson(url) {
  const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function main() {
  const wantJson = process.argv.includes('--json');
  const version = (await readFile(join(root, 'VERSION'), 'utf8')).trim();

  // 本地字节数按 LF 归一统计：受 core.autocrlf 影响的检出会把这份文件写成 CRLF，
  // 直接用文件系统大小比对会与仓库内（LF）的 Release 附件差出 N 个换行字节，恒报「产物字节不一致」。
  let localSize;
  try {
    const text = await readFile(join(root, 'dist', ASSET), 'utf8');
    localSize = Buffer.byteLength(text.replace(/\r\n?/g, '\n'), 'utf8');
  } catch {
    console.error(`✗ 找不到 dist/${ASSET}，先跑 npm run build`);
    process.exit(2);
  }

  let release;
  let fork;
  try {
    [release, fork] = await Promise.all([
      getJson(`https://api.github.com/repos/${REPO}/releases/latest`),
      getJson(`https://greasyfork.org/scripts/${SCRIPT_ID}.json`),
    ]);
  } catch (e) {
    console.error(`✗ 渠道查询失败：${e.message}`);
    console.error('  网络不可达时无法判定一致性，不能当成一致处理。国内网络可先设代理：');
    console.error('  $env:HTTPS_PROXY="http://<host>:<port>"; npm run check:channels');
    process.exit(2);
  }

  const asset = (release.assets || []).find((a) => a.name === ASSET);
  const ghTag = (release.tag_name || '').replace(/^v/, '');
  const ghSize = asset ? asset.size : null;
  const gfVersion = fork.version || '';
  const gfSize = typeof fork.code_size === 'number' ? fork.code_size : null;
  const gfNamespace = fork.namespace || '';

  const rows = [
    { item: '版本号', local: version, github: ghTag, fork: gfVersion },
    { item: '产物字节', local: localSize, github: ghSize, fork: gfSize },
  ];

  const problems = [];
  for (const r of rows) {
    if (r.github !== r.local) problems.push(`GitHub ${r.item} ${r.github ?? '(缺失)'} ≠ 本地 ${r.local}`);
    if (r.fork !== r.local) problems.push(`GreasyFork ${r.item} ${r.fork ?? '(缺失)'} ≠ 本地 ${r.local}`);
  }
  if (!asset) problems.push(`GitHub Release ${release.tag_name} 缺附件 ${ASSET}（latest 下载会是 404）`);
  if (gfNamespace !== `https://github.com/${REPO}`) {
    problems.push(`GreasyFork namespace 为 ${gfNamespace || '(空)'}，应指向 https://github.com/${REPO}`);
  }

  if (wantJson) {
    console.log(JSON.stringify({ version, localSize, ghTag, ghSize, gfVersion, gfSize, gfNamespace, problems }, null, 2));
    process.exit(problems.length ? 1 : 0);
  }

  const pad = (v) => String(v ?? '(缺失)');
  console.log('渠道          版本号                 产物字节');
  console.log(`本地          ${pad(version).padEnd(22)} ${pad(localSize)}`);
  console.log(`GitHub        ${pad(ghTag).padEnd(22)} ${pad(ghSize)}`);
  console.log(`GreasyFork    ${pad(gfVersion).padEnd(22)} ${pad(gfSize)}`);
  console.log('');

  if (problems.length) {
    for (const p of problems) console.error('✗', p);
    console.error(`✗ 双渠道不一致 ${problems.length} 处：GitHub 走标签触发 release.yml，GreasyFork 见 docs/发布流程.md §5`);
    process.exit(1);
  }
  console.log(`✓ 双渠道一致：v${version} · ${localSize} B · GreasyFork namespace 指向本仓库`);
}

main().catch((e) => {
  console.error('[channels-check] 失败:', e.message);
  process.exit(2);
});