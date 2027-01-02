/**
 * 展示页一致性校验：docs/index.html（GitHub Pages）与 site/index.html（Vercel）
 * path: scripts/landing-check.mjs
 * version: 0.45.28
 *
 * 两个落地页是同源的两个实现，版本号与词典规模都是手写槽位，最容易漂移。
 * 本脚本以 VERSION 与 src/ 词典实测值为唯一口径，校验：
 * 1) 两页内出现的每个 x.y.z 版本号都等于 VERSION；
 * 2) 两页内「词条 / 动态规则 / 子模块」类数字都等于实测值，且两页彼此一致；
 * 3) 两页的仓库链接都用现名 sutchan/Vercel-CN（旧名 github.io 会 404）；
 * 4) 两页的 canonical / og:url 都指向主站 SITE_URL，Pages 侧的 robots.txt 与 sitemap.xml 也不得自指
 *    （docs/ 是 site/ 的镜像，各自 canonical 指向自己会被判重复内容）。
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { loadDictionary } from './dict-store.mjs';
import { MODULES } from './modules.mjs';
import { SITE_URL } from '../src/site/lib/site-constants.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const PAGES = ['docs/index.html', 'site/index.html'];
const bare = (u) => (u || '').replace(/\/+$/, '');

// 词条 / 规则 / 子模块在同一页里可能换着说法出现，逐类收集并按类比对
const COUNT_RULES = [
  { re: /(\d+)\s*条\s*(?:离线)?(?:词条|词典)/g, kind: 'entries', label: '词条' },
  { re: /(\d+)\s*条动态规则/g, kind: 'patterns', label: '动态规则' },
  { re: /(\d+)\s*个词典子模块/g, kind: 'modules', label: '词典子模块' },
  { re: /id="stat-entries">(\d+)</g, kind: 'entries', label: '首屏词条统计' },
  { re: /动态规则\s*(\d+)\s*条/g, kind: 'patterns', label: '首屏规则统计' },
];

async function main() {
  const version = (await readFile(join(root, 'VERSION'), 'utf8')).trim();
  const dict = await loadDictionary();
  const actual = {
    entries: Object.keys(dict.entries || {}).length,
    patterns: (dict.patterns || []).length,
    modules: MODULES.filter((name) => name.startsWith('dict/')).length,
  };

  let errors = 0;
  const fail = (msg) => {
    console.error('✗', msg);
    errors++;
  };

  for (const page of PAGES) {
    const raw = await readFile(join(root, page), 'utf8');
    // SVG path 里的坐标串（如 "1.5 1.5"）会被小数点串联误判成版本号，先整体剔除图标
    const html = raw.replace(/<svg[\s\S]*?<\/svg>/g, '');
    const lineOf = (pos) => html.slice(0, pos).split('\n').length;

    // 1) 版本号（排除前后紧贴数字或小数点的坐标片段）
    for (const m of html.matchAll(/(?<![\d.])(\d+\.\d+\.\d+)(?![\d.])/g)) {
      if (m[1] !== version) {
        fail(`${page}:${lineOf(m.index)} 版本号 ${m[1]} ≠ VERSION ${version}`);
      }
    }

    // 2) 词典规模
    for (const rule of COUNT_RULES) {
      for (const m of html.matchAll(rule.re)) {
        const found = Number(m[1]);
        if (found !== actual[rule.kind]) {
          fail(`${page}:${lineOf(m.index)} ${rule.label}写作 ${found}，实测 ${actual[rule.kind]}`);
        }
      }
    }

    // 3) 仓库链接现名
    if (/sutchan\/Vercel-cn|sutchan\.github\.io\/Vercel-cn/.test(html)) {
      fail(`${page} 仍含旧仓名 sutchan/Vercel-cn（github.io 路径会 404）`);
    }
    if (!html.includes('sutchan/Vercel-CN')) {
      fail(`${page} 未出现 sutchan/Vercel-CN 仓库链接`);
    }

    // 4) 主站口径
    const canon = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    const ogUrl = html.match(/<meta property="og:url" content="([^"]+)"/)?.[1];
    if (bare(canon) !== bare(SITE_URL)) fail(`${page} canonical 为 ${canon || '(缺)'}，应统一为 ${SITE_URL}`);
    if (bare(ogUrl) !== bare(SITE_URL)) fail(`${page} og:url 为 ${ogUrl || '(缺)'}，应统一为 ${SITE_URL}`);
  }

  // docs/ 是镜像：抓取声明一律指主站，避免两套 URL 抢同一份内容
  for (const file of ['docs/robots.txt', 'docs/sitemap.xml']) {
    const raw = await readFile(join(root, file), 'utf8');
    if (!raw.includes(SITE_URL)) fail(`${file} 未指向主站 ${SITE_URL}`);
    if (/sutchan\.github\.io/.test(raw)) fail(`${file} 仍自指 GitHub Pages 地址（与主站 canonical 冲突）`);
  }

  if (errors) {
    console.error(`✗ 展示页一致性校验失败：${errors} 处`);
    process.exit(1);
  }
  console.log(
    `✓ 展示页一致：v${version} · ${actual.entries} 词条 / ${actual.patterns} 规则 / ${actual.modules} 子模块`
  );
}

main().catch((e) => {
  console.error('✗', e.message);
  process.exit(1);
});