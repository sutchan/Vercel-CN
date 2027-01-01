/**
 * CI 循环 JSON 文件读写：writeJson / readJsonOrNull 的单一来源
 * path: scripts/ci-loop/json.mjs
 * version: 0.45.28
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

/** 写入格式化 JSON，自动创建父目录，末尾统一补换行 */
export async function writeJson(file, data) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

/** 读取 JSON；文件不存在返回 null，格式损坏等其余错误原样上抛 */
export async function readJsonOrNull(file) {
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch (e) {
    if (e.code === 'ENOENT') return null;
    throw e;
  }
}
