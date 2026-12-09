/**
 * 打包脚本：按依赖顺序合并 src/ 模块，生成单文件油猴脚本 dist/vercel-cn.user.js
 * path: scripts/build.mjs
 * version: 0.45.15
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

// 按行剥离整行注释与空行，行内内容（含行尾注释）一律保留。
// 不能只看行首字符：模板字符串可跨行，行首位于模板内部时即使以 // 或 * 开头
// 也是运行时代码，按注释删除会直接破坏产物；块注释体则用跨行状态识别。
// 同时把 CRLF / CR 归一为 LF：部分源文件在 Windows 检出为 CRLF，原样拼接会让
// 产物出现混合换行，进而在 core.autocrlf=true 的本地与 CI(Linux, LF) 之间产生整文件 diff 漂移。
function compact(source) {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let inBlock = false;
  let inTemplate = false;
  for (const line of lines) {
    if (inBlock) {
      if (line.includes('*/')) inBlock = false;
      continue;
    }
    if (inTemplate) {
      out.push(line);
      inTemplate = toggleTemplate(line, true);
      continue;
    }
    const s = line.trim();
    if (!s) continue;
    if (s.startsWith('//')) continue;
    if (s.startsWith('/*')) {
      if (!s.includes('*/')) inBlock = true;
      continue;
    }
    out.push(line);
    inTemplate = toggleTemplate(line, false);
  }
  return out.join('\n');
}

// 统计未转义反引号，返回本行结束后是否仍位于模板字符串内
function toggleTemplate(line, inside) {
  let escaped = false;
  for (const ch of line) {
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === '\\') {
      escaped = true;
      continue;
    }
    if (ch === '`') inside = !inside;
  }
  return inside;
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
