/**
 * 打包脚本：按依赖顺序合并 src/ 模块，生成单文件油猴脚本 dist/vercel-cn.user.js
 * path: scripts/build.mjs
 * version: 0.45.10
 *
 * 版本号从根目录 VERSION 读取（唯一权威来源），注入脚本头 @version。
 * 体积优化：按行剥离源码注释与空行（保留用户脚本头），不改变任何运行时代码。
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { MODULES } from './modules.mjs';
import { readVersionFile } from './version.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// 模块顺序统一维护在 scripts/modules.mjs

// 生成脚本头（@version 来自根目录 VERSION）
function header(version) {
  return `// ==UserScript==
// @name         Vercel 中文翻译
// @namespace    https://github.com/vercel-cn/vercel-cn
// @homepageURL  https://github.com/sutchan/Vercel-cn
// @downloadURL  https://github.com/sutchan/Vercel-cn/releases/latest/download/vercel-cn.user.js
// @updateURL    https://github.com/sutchan/Vercel-cn/releases/latest/download/vercel-cn.user.js
// @version      ${version}
// @description  将 vercel.com 的英文界面实时翻译为中文（支持简体/繁体/英文切换，可开关）
// @author       sutchan
// @license      MIT
// @match        https://vercel.com/*
// @match        https://*.vercel.com/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==

/* ============================================================
 * 本文件由 scripts/build.mjs 自动生成，请勿直接编辑。
 * 源码位于 src/ 目录，修改后运行 npm run build 重新生成。
 * ============================================================ */

`;
}

// 按行剥离注释与空行：整行 //、/*、*、*/ 均为注释；运行时代码不含行首注释。
// 先把源文件的 CRLF / CR 归一为 LF，保证产物换行符与源文件风格无关：
// 部分 src/ 文件在 Windows 检出时为 CRLF，若原样拼接会让 dist 出现混合换行，
// 进而在 core.autocrlf=true 的本地与 CI(Linux, LF) 之间产生整文件 diff 漂移。
function compact(source) {
  return source
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .filter((line) => {
      const s = line.trim();
      return s && !s.startsWith('//') && !s.startsWith('/*') && !s.startsWith('*');
    })
    .join('\n');
}

async function main() {
  const version = await readVersionFile();

  let bundle = header(version);
  for (const mod of MODULES) {
    bundle += compact(await readFile(join(root, 'src', mod + '.js'), 'utf8'));
    bundle += '\n';
  }

  const outDir = join(root, 'dist');
  await mkdir(outDir, { recursive: true });
  const outFile = join(outDir, 'vercel-cn.user.js');
  await writeFile(outFile, bundle, 'utf8');
  console.log(`[build] 已生成 dist/vercel-cn.user.js (v${version})`);
}

main().catch((e) => {
  console.error('[build] 失败:', e.message);
  process.exit(1);
});
