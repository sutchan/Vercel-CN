/**
 * 翻译抽样用例聚合器：对 check.mjs 保持 SAMPLES 契约不变
 * path: scripts/samples.mjs
 * version: 0.45.0
 *
 * 用例按业务域拆分到 samples-core.mjs 与 samples-pages.mjs，各自 ≤200 行。
 */
import { SAMPLES_CORE } from './samples-core.mjs';
import { SAMPLES_PAGES } from './samples-pages.mjs';

export const SAMPLES = [...SAMPLES_CORE, ...SAMPLES_PAGES];
