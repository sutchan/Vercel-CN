/**
 * 展示页构建期事实：从根 VERSION 与词典实测派生，避免双写槽位漂移
 * path: src/site/lib/site-facts.mjs
 * version: 0.45.20
 *
 * 仅用于 Next 静态导出构建期，不进入油猴脚本打包清单（scripts/modules.mjs）。
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { loadDictionary } from '../../../scripts/dict-store.mjs';
import { MODULES } from '../../../scripts/modules.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '../../..');

export async function getSiteFacts() {
  const version = (await readFile(join(root, 'VERSION'), 'utf8')).trim();
  const dict = await loadDictionary();
  return {
    version,
    entries: Object.keys(dict.entries || {}).length,
    patterns: (dict.patterns || []).length,
    modules: MODULES.filter((name) => name.startsWith('dict/')).length,
  };
}
