/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：动态规则
 * path: src/dict-patterns.js
 * version: 0.2.0
 *
 * 规则模板用 $1/$2 占位；顺序：具体 → 宽泛，避免宽泛规则抢先匹配。
 */
((ns) => {
  'use strict';

  ns.dictionary.add(null, [
    { test: /^just now$/i, 'zh-CN': '刚刚', 'zh-TW': '剛剛' },
    { test: /^less than a minute ago$/i, 'zh-CN': '不到一分钟前', 'zh-TW': '不到一分鐘前' },
    { test: /^a minute ago$/i, 'zh-CN': '一分钟前', 'zh-TW': '一分鐘前' },
    { test: /^an hour ago$/i, 'zh-CN': '一小时前', 'zh-TW': '一小時前' },
    { test: /^a day ago$/i, 'zh-CN': '一天前', 'zh-TW': '一天前' },
    {
      test: /^(\d+)\s*(?:s|secs?|seconds?)(?:\s+ago)?$/i,
      'zh-CN': '$1 秒前',
      'zh-TW': '$1 秒前',
    },
    {
      test: /^(\d+)\s*(?:m|mins?|minutes?)(?:\s+ago)?$/i,
      'zh-CN': '$1 分钟前',
      'zh-TW': '$1 分鐘前',
    },
    {
      test: /^(\d+)\s*(?:h|hrs?|hours?)(?:\s+ago)?$/i,
      'zh-CN': '$1 小时前',
      'zh-TW': '$1 小時前',
    },
    {
      test: /^(\d+)\s*(?:d|days?)(?:\s+ago)?$/i,
      'zh-CN': '$1 天前',
      'zh-TW': '$1 天前',
    },
    {
      test: /^(\d+)\s*(?:w|weeks?)(?:\s+ago)?$/i,
      'zh-CN': '$1 周前',
      'zh-TW': '$1 週前',
    },
    {
      test: /^(\d+)\s*(?:mo|mos|months?)(?:\s+ago)?$/i,
      'zh-CN': '$1 个月前',
      'zh-TW': '$1 個月前',
    },
    {
      test: /^(\d+)\s*(?:y|yrs?|years?)(?:\s+ago)?$/i,
      'zh-CN': '$1 年前',
      'zh-TW': '$1 年前',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
