/**
 * 展示页构建与导出：Next 静态导出 src/site/out → site/
 * path: scripts/build-site.mjs
 * version: 0.45.20
 *
 * 保留 site/vercel.json（Vercel 静态资源缓存头），清除旧 index.html 与 assets 后同步导出产物。
 * 抹去 Next 自动注入的 generator meta（内含 Next 版本号，避免展示页一致性门禁误判）。
 */
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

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
for (const name of readdirSync(destDir)) {
  if (name === 'vercel.json') continue;
  rmSync(join(destDir, name), { recursive: true, force: true });
}
for (const name of readdirSync(outDir)) {
  if (name === 'vercel.json') continue;
  cpSync(join(outDir, name), join(destDir, name), { recursive: true });
}

const htmlPath = join(destDir, 'index.html');
let html = readFileSync(htmlPath, 'utf8')
  .replace(/^<!DOCTYPE html><!--[^>]*-->/i, '<!DOCTYPE html>')
  .replace(/<meta name="generator" content="Next\.js[^"]*"\s*\/?>\s*/g, '')
  .replaceAll('http://localhost:3000/assets/', 'assets/');

// Next 异步 chunk 与 GA4 外链在 head 中的相对顺序不稳定，固定 GA4 于 gtag 初始化脚本前
const gaTag = html.match(/<script async="" src="https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=[^"]+"><\/script>/)?.[0];
if (gaTag) {
  html = html.replace(gaTag + '\s*', '');
  html = html.replace('<script>window.dataLayer', gaTag + '<script>window.dataLayer');
}
writeFileSync(htmlPath, html);

console.log(`[build-site] 已导出 site/（${html.length} 字节 HTML）`);
