/**
 * 词典加载工具：在隔离沙箱中加载 src/ 词典，供采集工具比对已收录词条
 * path: scripts/dict-store.mjs
 * version: 0.44.0
 *
 * 与 check.mjs 同一套加载方式：不触 DOM，main 入口不加载。
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';
import { MODULES } from './modules.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

/**
 * 加载全部词典子模块，返回词典聚合器实例。
 * @returns {Promise<{ entries: Record<string, object>, patterns: Array<object> }>}
 */
export async function loadDictionary() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const name of MODULES) {
    if (name === 'main') continue;
    const code = await readFile(join(root, 'src', name + '.js'), 'utf8');
    vm.runInContext(code, sandbox, { filename: name + '.js' });
  }
  return sandbox.window.VercelCN.dictionary;
}

/**
 * 返回词典已收录原文的小写集合（大小写不敏感比对）。
 * @returns {Promise<Set<string>>}
 */
export async function loadDictionaryKeySet() {
  const dict = await loadDictionary();
  return new Set(Object.keys(dict.entries || {}).map((k) => k.toLowerCase()));
}
