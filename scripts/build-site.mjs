/**
 * 展示页构建与导出：Next 静态导出 src/site/out → site/
 * path: scripts/build-site.mjs
 * version: 0.45.28
 *
 * 保留 site/vercel.json（Vercel 静态资源缓存头），清除旧 index.html 与 assets 后同步导出产物。
 * 对全部导出 HTML / RSC 载荷统一后处理：抹去 Next 注入的 generator meta 与构建 ID 注释
 * （避免展示页一致性门禁误判），并把 http://localhost:3000 绝对地址归一为相对路径；
 * 处理完断言导出目录内不残留 localhost:3000，残留即失败退出，防止线上 404 / 分享卡片指向本机。
 * 末尾按 SITE_URL 生成 robots.txt 与 sitemap.xml（域名单点在 src/site/lib/site-constants.mjs）。
 */
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { SITE_URL } from '../src/site/lib/site-constants.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const siteSrc = join(root, 'src', 'site');
const outDir = join(siteSrc, 'out');
const destDir = join(root, 'site');

const nextBin = join(siteSrc, 'node_modules', 'next', 'dist', 'bin', 'next');
const build = spawnSync(process.execPath, [nextBin, 'build'], { cwd: siteSrc, stdio: 'inherit' });
if (build.status !== 0) {
  console.error('[build-site] Next 构建失败');
  process.exit(build.status || 1);
}

if (!existsSync(join(outDir, 'index.html'))) {
  console.error('[build-site] 未找到静态导出 index.html');
  process.exit(1);
}

// 兼容旧链接：补齐 404.html（Next 15 在 Windows 静态导出该路由时存在 EPERM 问题）
const fallback404 = join(siteSrc, '.next', 'server', 'pages', '404.html');
if (!existsSync(join(outDir, '404.html')) && existsSync(fallback404)) {
  cpSync(fallback404, join(outDir, '404.html'));
}

// 仅清理旧导出涉及的条目，保留 site/vercel.json
if (!existsSync(destDir)) mkdirSync(destDir, { recursive: true });
for (const name of readdirSync(destDir)) {
  if (name === 'vercel.json') continue;
  rmSync(join(destDir, name), { recursive: true, force: true });
}
for (const name of readdirSync(outDir)) {
  if (name === 'vercel.json') continue;
  cpSync(join(outDir, name), join(destDir, name), { recursive: true });
}

const htmlPath = join(destDir, 'index.html');
const LOCALHOST = 'http://localhost:3000/';

// Next 异步 chunk 与 GA4 外链在 head 中的相对顺序不稳定，按固定顺序重排（只固定 head 内的 chunk 顺序；
// RSC flight 载荷的 self.__next_f.push 分段在 Windows 下不稳定，site/ 因此不承诺字节级可复现）
function reorderChunks(html) {
  const headEnd = html.indexOf('</head>');
  if (headEnd < 0) return html;
  let head = html.slice(0, headEnd);
  const scriptRe = /<script (?:src="\/_next\/static\/chunks\/[^"]+" async=""|async="" src="https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=[^"]+")><\/script>/g;
  const tags = [...head.matchAll(scriptRe)].map((m) => m[0]);
  head = head.replace(scriptRe, '');
  const priority = (tag) => {
    if (tag.includes('/webpack-')) return 0;
    if (tag.includes('/main-app-')) return 2;
    if (tag.includes('/app/page-')) return 3;
    return 1;
  };
  const chunks = tags.filter((t) => t.includes('/_next/static/chunks/')).sort((a, b) => priority(a) - priority(b) || a.localeCompare(b));
  const ga = tags.filter((t) => t.includes('googletagmanager'));
  head = head.replace('<title>', [...chunks, ...ga].join('') + '<title>');
  return head + html.slice(headEnd);
}

// 统一后处理：除 index.html 外，404.html 与 RSC 载荷 index.txt 同样会带上 Next 构建 ID 注释，
// 且未设 metadataBase 时 OG 图会被解析成 http://localhost:3000/…（线上 404 页与分享卡片会指向本机地址）。
function normalizeExport(file, text) {
  const next = text
    .replace(/^<!DOCTYPE html><!--[^>]*-->/i, '<!DOCTYPE html>')
    .replace(/<meta name="generator" content="Next\.js[^"]*"\s*\/?>\s*/g, '')
    .replaceAll(LOCALHOST + 'assets/', 'assets/')
    .replaceAll(LOCALHOST, '/');
  return file === htmlPath ? reorderChunks(next) : next;
}

function listExported(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) listExported(full, out);
    else out.push(full);
  }
  return out;
}

let htmlBytes = 0;
const leftovers = [];
for (const file of listExported(destDir)) {
  if (!/\.(html|txt)$/i.test(file)) continue;
  const raw = readFileSync(file, 'utf8');
  const next = normalizeExport(file, raw);
  if (next !== raw) writeFileSync(file, next);
  if (file === htmlPath) htmlBytes = next.length;
  if (next.includes('localhost:3000')) leftovers.push(file.slice(root.length + 1));
}

if (leftovers.length) {
  console.error(`[build-site] 导出产物仍含 localhost:3000：${leftovers.join(', ')}`);
  process.exit(1);
}

// 抓取入口：robots.txt 声明站点地图，sitemap.xml 只列首页（展示页是单页）
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
writeFileSync(join(destDir, 'robots.txt'), robots);
writeFileSync(join(destDir, 'sitemap.xml'), sitemap);

console.log(`[build-site] 已导出 site/（${htmlBytes} 字节 HTML，robots.txt + sitemap.xml 指向 ${SITE_URL}）`);
