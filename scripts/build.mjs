/**
 * 打包脚本：按依赖顺序合并 src/ 模块，生成单文件油猴脚本 dist/vercel-cn.user.js
 * path: scripts/build.mjs
 * version: 0.1.0
 *
 * 版本号从 package.json 读取（唯一权威来源），注入脚本头 @version。
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// 模块按依赖顺序合并（配置 → 词典聚合器 → 词典子模块 → 引擎 → 扫描 → 面板 → 入口）
const MODULES = [
  'src/config.js',
  'src/dictionary.js',
  'src/dict-nav.js',
  'src/dict-project.js',
  'src/dict-deploy.js',
  'src/dict-common.js',
  'src/dict-billing.js',
  'src/dict-functions.js',
  'src/dict-observe.js',
  'src/dict-integrations.js',
  'src/dict-site.js',
  'src/dict-product.js',
  'src/dict-console.js',
  'src/dict-input.js',
  'src/dict-agent.js',
  'src/dict-account.js',
  'src/dict-longtext.js',
  'src/dict-security.js',
  'src/dict-docs.js',
  'src/dict-patterns.js',
  'src/translator.js',
  'src/scanner.js',
  'src/panel-store.js',
  'src/panel-move.js',
  'src/panel.js',
  'src/main.js',
];

// 生成脚本头（@version 来自 package.json）
function header(version) {
  return `// ==UserScript==
// @name         Vercel 中文翻译
// @namespace    https://github.com/vercel-cn/vercel-cn
// @version      ${version}
// @description  将 vercel.com 的英文界面实时翻译为中文（支持简体/繁体/英文切换，可开关）
// @author       Vercel CN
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

async function main() {
  const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
  const version = pkg.version;

  let bundle = header(version);
  for (const mod of MODULES) {
    bundle += await readFile(join(root, mod), 'utf8');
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
