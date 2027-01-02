/**
 * 词典键归一：采集工具比对「是否已收录」时用的统一口径
 * path: scripts/text-key.mjs
 *
 * 页面上的句子常带尾随标点与多余空白（`companies on Vercel.`、`Serverless,`、
 * `Loading status…`），词典键按原文录入。若两边口径不一致，已收录的整句会被
 * 误报成缺口（覆盖率被低估）。
 * 归一规则：小写 → 折叠空白 → 去掉尾随的空白与标点。
 * `coverage` 与 `dict-store`（`collect` 也走它）必须用同一份实现，改口径只改这里。
 */

const TRAILING = /[\s,.;:!?…—–-]+$/u;

/**
 * @param {string} text
 * @returns {string}
 */
export function toKey(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(TRAILING, '')
    .trim();
}
