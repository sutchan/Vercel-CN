/**
 * 双渠道版本一致性校验：GitHub Release / GreasyFork / 本地产物三方对齐
 * path: scripts/channels-check.mjs
 * version: 0.47.2
 *
 * 背景：一键安装与油猴自动更新都走 releases/latest，GreasyFork 走自己的同步链，
 * 两条链彼此独立。2026-12-09 发到 v0.45.6 后连续 12 个版本只提交未打标签，
 * latest 一直停在 v0.45.6，而 GreasyFork 有更新——两渠道分叉且无人发现。
 *
 * 校验项：版本号（三方一致）、产物字节数（三方一致，本地按 LF 归一后统计）、GreasyFork namespace 指向本仓库。
 * 用法：npm run check:channels ｜ npm run check:channels -- --json ｜ npm run check:channels -- --ci ｜ npm run check:channels -- --self-test
 * 退出码：0 一致｜1 不一致（需发版或补同步）｜2 网络不可达（无法判定，别当成一致）
 *
 * `--ci` 供 `.github/workflows/channels.yml` 每日巡检使用：本地版本领先两个渠道属「已提交未发布」的正常中间态
 * （先改 VERSION 提交、后打标签），此时只告警不判失败；GitHub 已发同一版本、只有 GreasyFork 落后且发布不足
 * FORK_GRACE_HOURS（24 h）时也按「镜像同步周期」告警放行；两个渠道都跟上后仍不一致才判失败。
 * 手动执行仍是不带 --ci 的严格比对，供发布后验证与日常巡检，见 docs/发布流程.md §4.E。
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
// GreasyFork 靠「源代码同步」周期性拉取 raw main，发布后短时间版本滞后属正常；超过该宽限才算真该人工同步
const FORK_GRACE_HOURS = 24;
const FORK_UPDATE_URL = `https://update.greasyfork.org/scripts/${SCRIPT_ID}/Vercel%20%E4%B8%AD%E6%96%87%E7%BF%BB%E8%AF%91.user.js`;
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

const UA = {
  // greasyfork.org 前置 Cloudflare：默认 UA（node / 自定义）容易被判为自动化并返回 403，用真实浏览器 UA
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
  Accept: 'application/json, text/plain, */*',
  'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
};

/** 版本比较：只比较 x.y.z 的数字段，缺失段按 0 处理；不可解析一律视为最小 */
function cmpVersion(a, b) {
  const parse = (v) => String(v || '').trim().replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const [x, y] = [parse(a), parse(b)];
  for (let i = 0; i < Math.max(x.length, y.length); i += 1) {
    const d = (x[i] || 0) - (y[i] || 0);
    if (d) return d > 0 ? 1 : -1;
  }
  return 0;
}

async function getJson(url, label) {
  let res;
  try {
    res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(20000) });
  } catch (e) {
    throw new Error(`${label} 连接失败：${e.cause?.code || e.name || e.message}`);
  }
  if (!res.ok) throw new Error(`${label} HTTP ${res.status}`);
  try {
    return await res.json();
  } catch {
    throw new Error(`${label} 返回非 JSON（可能被 Cloudflare 挑战页拦截）`);
  }
}

async function getText(url, label) {
  let res;
  try {
    res = await fetch(url, { headers: { ...UA, Accept: 'text/plain, */*' }, signal: AbortSignal.timeout(30000) });
  } catch (e) {
    throw new Error(`${label} 连接失败：${e.cause?.code || e.name || e.message}`);
  }
  if (!res.ok) throw new Error(`${label} HTTP ${res.status}`);
  const text = await res.text();
  if (!text.includes('@version')) throw new Error(`${label} 返回内容不含 @version（疑似挑战页）`);
  return text;
}

/** 从 GreasyFork 托管的油猴脚本文本取 @version / @namespace，字节数按 LF 归一后统计 */
function parseUserJs(text, label) {
  const v = (/^[^\S\r\n]*\/\/[^\S\r\n]*@version[^\S\r\n]+(\S+)/m.exec(text) || [])[1];
  const ns = (/^[^\S\r\n]*\/\/[^\S\r\n]*@namespace[^\S\r\n]+(\S+)/m.exec(text) || [])[1];
  if (!v) throw new Error(`${label} 未解析到 @version`);
  return { version: v, namespace: ns || '', size: Buffer.byteLength(text.replace(/\r\n?/g, '\n'), 'utf8') };
}

/**
 * GreasyFork 侧数据：优先统计 JSON（含 code_size / namespace），
 * 机房 IP 被 Cloudflare 挡（403）时退到 update.greasyfork.org 的脚本文本——那是脚本管理器真正拉取的地址，
 * 从文件头的 @version / @namespace 得到版本与归属判据。两条都失败才算「不可达」。
 *
 * 注意：更新地址返回的字节数**不参与比对**。实测 0.47.2 时托管副本比仓库产物大 244 B（GreasyFork 会改写
 * 同步过去的文件），因此该路径只比版本与 namespace，字节口径仅在统计 JSON 可用时生效。
 */
async function fetchFork() {
  const notes = [];
  try {
    const j = await getJson(`https://greasyfork.org/scripts/${SCRIPT_ID}.json`, 'GreasyFork 统计 JSON');
    return {
      version: j.version || '',
      size: typeof j.code_size === 'number' ? j.code_size : null,
      namespace: j.namespace || '',
      via: '统计 JSON',
    };
  } catch (e) {
    notes.push(e.message);
  }
  try {
    const p = parseUserJs(await getText(FORK_UPDATE_URL, 'GreasyFork 更新地址'), 'GreasyFork 更新地址');
    return { version: p.version, namespace: p.namespace, size: null, observed: p.size, via: '更新地址' };
  } catch (e) {
    notes.push(e.message);
  }
  throw new Error(notes.join('；'));
}

async function main() {
  const wantJson = process.argv.includes('--json');
  const ci = process.argv.includes('--ci');

  // 自检不触网：check.yml 每轮跑它，保证 --ci 的「本地领先」判定口径没被改坏
  if (process.argv.includes('--self-test')) {
    const cases = [
      ['0.47.2', '0.47.2', 0],
      ['v0.47.2', '0.47.2', 0],
      ['0.47.10', '0.47.9', 1],
      ['0.48.0', '0.47.9', 1],
      ['0.47.2', '0.48.0', -1],
      ['0.47.2', '', 1],
      ['1.0.0', '1.0.1', -1],
    ];
    const bad = cases.filter(([a, b, want]) => cmpVersion(a, b) !== want);
    if (bad.length) {
      for (const [a, b, want] of bad) console.error(`✗ cmpVersion(${a}, ${b}) = ${cmpVersion(a, b)}，期望 ${want}`);
      process.exit(1);
    }
    const sample = ['// ==UserScript==', '// @name         测试', '// @version      1.2.3', '// @namespace    https://github.com/x/y', '// ==/UserScript=='].join('\r\n');
    const parsed = parseUserJs(sample, '样例');
    const wantSize = Buffer.byteLength(sample.replace(/\r\n?/g, '\n'), 'utf8');
    const okParsed =
      parsed.version === '1.2.3' && parsed.namespace === 'https://github.com/x/y' && parsed.size === wantSize;
    if (!okParsed) {
      console.error(`✗ parseUserJs 样例不符：${JSON.stringify(parsed)}，期望 version=1.2.3 / size=${wantSize}`);
      process.exit(1);
    }
    console.log(`✓ cmpVersion 自检通过：${cases.length} 组；parseUserJs 样例通过（${wantSize} B，CRLF 归一到 LF）`);
    return;
  }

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
    release = await getJson(`https://api.github.com/repos/${REPO}/releases/latest`, 'GitHub API');
  } catch (e) {
    console.error(`✗ 渠道查询失败：${e.message}`);
    console.error('  网络不可达 / 被拦截时无法判定一致性，不能当成一致处理。国内网络可先设代理：');
    console.error('  $env:HTTPS_PROXY="http://<host>:<port>"; npm run check:channels');
    process.exit(2);
  }
  try {
    fork = await fetchFork();
  } catch (e) {
    console.error(`✗ 渠道查询失败：${e.message}`);
    console.error('  GreasyFork 被 Cloudflare 拦截（Actions 的机房 IP 常返回 403）时同样无法判定，不能当成一致处理。');
    process.exit(2);
  }

  const asset = (release.assets || []).find((a) => a.name === ASSET);
  const ghTag = (release.tag_name || '').replace(/^v/, '');
  const ghSize = asset ? asset.size : null;
  const gfVersion = fork.version || '';
  const gfSize = typeof fork.size === 'number' ? fork.size : null;
  const gfNamespace = fork.namespace || '';
  const sizeVia = gfSize == null ? `未比（${fork.via}，托管副本改写字节：${fork.observed ?? '—'} B）` : '';

  const rows = [
    { item: '版本号', local: version, github: ghTag, fork: gfVersion },
    { item: '产物字节', local: localSize, github: ghSize, fork: gfSize },
  ];

  const problems = [];
  for (const r of rows) {
    if (r.github !== r.local) problems.push(`GitHub ${r.item} ${r.github ?? '(缺失)'} ≠ 本地 ${r.local}`);
    // GreasyFork 侧字节数只在拿到时比对（JSON 被拦后走的更新地址可能不带字节口径）
    if (r.fork != null && r.fork !== r.local) {
      problems.push(`GreasyFork ${r.item} ${r.fork} ≠ 本地 ${r.local}`);
    }
  }
  if (!asset) problems.push(`GitHub Release ${release.tag_name} 缺附件 ${ASSET}（latest 下载会是 404）`);
  if (gfNamespace !== `https://github.com/${REPO}`) {
    problems.push(`GreasyFork namespace 为 ${gfNamespace || '(空)'}，应指向 https://github.com/${REPO}`);
  }

  if (wantJson) {
    console.log(
      JSON.stringify(
        { version, localSize, ghTag, ghSize, gfVersion, gfSize, gfNamespace, forkVia: fork.via, problems },
        null,
        2
      )
    );
    process.exit(problems.length ? 1 : 0);
  }

  // CI 巡检模式：本地版本领先两个渠道＝「已提交未发布」的合法中间态，只告警不判失败
  const pad = (v) => String(v ?? '(缺失)');
  const printTable = () => {
    console.log('渠道          版本号                 产物字节');
    console.log(`本地          ${pad(version).padEnd(22)} ${pad(localSize)}`);
    console.log(`GitHub        ${pad(ghTag).padEnd(22)} ${pad(ghSize)}`);
    console.log(`GreasyFork    ${pad(gfVersion).padEnd(22)} ${pad(gfSize)}${sizeVia ? `  ${sizeVia}` : ''}`);
    console.log('');
  };

  if (ci) {
    // namespace 指向错误与「本地领先」无关，任何时候都判失败
    if (gfNamespace !== `https://github.com/${REPO}`) {
      printTable();
      console.error('✗', `GreasyFork namespace 为 ${gfNamespace || '(空)'}，应指向 https://github.com/${REPO}`);
      process.exit(1);
    }
    if (cmpVersion(version, ghTag) > 0 && cmpVersion(version, gfVersion) > 0) {
      printTable();
      console.log(`⚠ 本地 v${version} 领先 GitHub v${pad(ghTag)} / GreasyFork v${pad(gfVersion)}：已提交未发布，本次不判失败`);
      console.log('  发布后重跑 npm run check:channels 做严格比对（见 docs/发布流程.md §4.E）');
      process.exit(0);
    }
    // GitHub 已发同一版本、只有 GreasyFork 落后：镜像靠「源代码同步」周期性拉取，发布后短时间滞后属正常
    const forkLagOnly =
      ghTag === version &&
      cmpVersion(gfVersion, version) < 0 &&
      problems.length === 1 &&
      problems[0].startsWith('GreasyFork 版本号');
    if (forkLagOnly) {
      const publishedAt = Date.parse(release.published_at || release.created_at || '');
      const hours = Number.isFinite(publishedAt) ? (Date.now() - publishedAt) / 36e5 : Infinity;
      printTable();
      if (hours <= FORK_GRACE_HOURS) {
        console.log(
          `⚠ GreasyFork 仍为 v${pad(gfVersion)}：GitHub 已于 ${hours.toFixed(1)} h 前发布 v${version}，` +
            `镜像宽限 ${FORK_GRACE_HOURS} h 内不判失败（自动同步周期）`
        );
        process.exit(0);
      }
      console.error(`✗ GreasyFork 仍为 v${pad(gfVersion)}：GitHub 发布 v${version} 已 ${hours.toFixed(1)} h，超出 ${FORK_GRACE_HOURS} h 宽限`);
      console.error('  到 GreasyFork 脚本页手动「更新设置并立即同步」，或按 docs/发布流程.md §5.2 上传产物');
      process.exit(1);
    }
    if (!problems.length) {
      printTable();
      console.log(`✓ 双渠道一致：v${version} · ${localSize} B · GreasyFork namespace 指向本仓库`);
      return;
    }
    printTable();
    for (const p of problems) console.error('✗', p);
    console.error(`✗ 双渠道不一致 ${problems.length} 处：GitHub 走标签触发 release.yml，GreasyFork 见 docs/发布流程.md §5`);
    process.exit(1);
  }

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