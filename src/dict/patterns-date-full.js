/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：动态规则 · 全称月份日期
 * path: src/dict/patterns-date-full.js
 * version: 0.47.12
 *
 * `src/core/translator.js` 内置的日期本地化只认三字母缩写（`Dec 23, 2026`）与
 * 「全称月份 + 年份」（`December 2026`）；文档页与博客列表里还有
 * `December 16, 2026` 这种「全称月份 + 日 + 年」，内置逻辑漏掉，故由规则补。
 * 只写全称，不写缩写——缩写已由引擎处理，重复会让缩写串走两条不同译文。
 * 边界：不带年份（`December 16`）或带时间（`December 16, 2026 at 3:00 PM`）都不命中。
 */
((ns) => {
  'use strict';

  ns.dictionary.add(null, [
    { test: /^January (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年1月$1日', 'zh-TW': '$2年1月$1日' },
    { test: /^February (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年2月$1日', 'zh-TW': '$2年2月$1日' },
    { test: /^March (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年3月$1日', 'zh-TW': '$2年3月$1日' },
    { test: /^April (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年4月$1日', 'zh-TW': '$2年4月$1日' },
    { test: /^May (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年5月$1日', 'zh-TW': '$2年5月$1日' },
    { test: /^June (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年6月$1日', 'zh-TW': '$2年6月$1日' },
    { test: /^July (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年7月$1日', 'zh-TW': '$2年7月$1日' },
    { test: /^August (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年8月$1日', 'zh-TW': '$2年8月$1日' },
    { test: /^September (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年9月$1日', 'zh-TW': '$2年9月$1日' },
    { test: /^October (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年10月$1日', 'zh-TW': '$2年10月$1日' },
    { test: /^November (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年11月$1日', 'zh-TW': '$2年11月$1日' },
    { test: /^December (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年12月$1日', 'zh-TW': '$2年12月$1日' },
  ]);
})((window.VercelCN = window.VercelCN || {}));
