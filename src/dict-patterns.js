/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：动态规则
 * path: src/dict-patterns.js
 * version: 0.4.0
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
    { test: /^today$/i, 'zh-CN': '今天', 'zh-TW': '今天' },
    { test: /^yesterday$/i, 'zh-CN': '昨天', 'zh-TW': '昨天' },
    {
      test: /^Loading status(?:…|\.\.\.)$/i,
      'zh-CN': '正在加载状态…',
      'zh-TW': '正在載入狀態…',
    },
    {
      test: /^Deployed in (\d+)m\s*(\d+)s$/i,
      'zh-CN': '部署耗时 $1 分 $2 秒',
      'zh-TW': '部署耗時 $1 分 $2 秒',
    },
    {
      test: /^Deployed in (\d+)\s*(?:s|secs?|seconds?)$/i,
      'zh-CN': '部署耗时 $1 秒',
      'zh-TW': '部署耗時 $1 秒',
    },
    {
      test: /^Deployed in (\d+)\s*(?:m|mins?|minutes?)$/i,
      'zh-CN': '部署耗时 $1 分钟',
      'zh-TW': '部署耗時 $1 分鐘',
    },
    {
      test: /^Built in (\d+)\s*(?:m|mins?|minutes?)$/i,
      'zh-CN': '构建耗时 $1 分钟',
      'zh-TW': '構建耗時 $1 分鐘',
    },
    {
      test: /^Built in (\d+)m\s*(\d+)s$/i,
      'zh-CN': '构建耗时 $1 分 $2 秒',
      'zh-TW': '構建耗時 $1 分 $2 秒',
    },
    {
      test: /^Built in (\d+)\s*(?:s|secs?|seconds?)$/i,
      'zh-CN': '构建耗时 $1 秒',
      'zh-TW': '構建耗時 $1 秒',
    },
    {
      test: /^(\d+)m\s*(\d+)s$/i,
      'zh-CN': '$1 分 $2 秒',
      'zh-TW': '$1 分 $2 秒',
    },
    {
      test: /^(\d+)\s*(?:days?|d)\s+remaining$/i,
      'zh-CN': '剩余 $1 天',
      'zh-TW': '剩餘 $1 天',
    },
    {
      test: /^(\d+)\s*(?:hours?|h)\s+remaining$/i,
      'zh-CN': '剩余 $1 小时',
      'zh-TW': '剩餘 $1 小時',
    },
    {
      test: /^Expires in (\d+)\s*(?:days?|d)$/i,
      'zh-CN': '$1 天后到期',
      'zh-TW': '$1 天後到期',
    },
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

    // ── 绝对日期（日志 / 部署列表的 "Dec 3, 2026"） ──
    { test: /^Jan (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年1月$1日', 'zh-TW': '$2年1月$1日' },
    { test: /^Feb (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年2月$1日', 'zh-TW': '$2年2月$1日' },
    { test: /^Mar (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年3月$1日', 'zh-TW': '$2年3月$1日' },
    { test: /^Apr (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年4月$1日', 'zh-TW': '$2年4月$1日' },
    { test: /^May (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年5月$1日', 'zh-TW': '$2年5月$1日' },
    { test: /^Jun (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年6月$1日', 'zh-TW': '$2年6月$1日' },
    { test: /^Jul (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年7月$1日', 'zh-TW': '$2年7月$1日' },
    { test: /^Aug (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年8月$1日', 'zh-TW': '$2年8月$1日' },
    { test: /^Sep (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年9月$1日', 'zh-TW': '$2年9月$1日' },
    { test: /^Oct (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年10月$1日', 'zh-TW': '$2年10月$1日' },
    { test: /^Nov (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年11月$1日', 'zh-TW': '$2年11月$1日' },
    { test: /^Dec (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年12月$1日', 'zh-TW': '$2年12月$1日' },
  ]);
})((window.VercelCN = window.VercelCN || {}));
