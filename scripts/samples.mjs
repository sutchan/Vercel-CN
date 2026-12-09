/**
 * 翻译抽样用例聚合器：对 check.mjs 保持 SAMPLES 契约不变
 * path: scripts/samples.mjs
 * version: 0.45.2
 *
 * 用例按业务域拆分到 samples-core / samples-pages / samples-domain / samples-routing / samples-speed-insights，各自 ≤200 行。
 */
import { SAMPLES_CORE } from './samples-core.mjs';
import { SAMPLES_PAGES } from './samples-pages.mjs';
import { SAMPLES_DOMAIN } from './samples-domain.mjs';
import { SAMPLES_ROUTING } from './samples-routing.mjs';
import { SAMPLES_SPEED_INSIGHTS } from './samples-speed-insights.mjs';

export const SAMPLES = [...SAMPLES_CORE, ...SAMPLES_PAGES, ...SAMPLES_DOMAIN, ...SAMPLES_ROUTING, ...SAMPLES_SPEED_INSIGHTS];
