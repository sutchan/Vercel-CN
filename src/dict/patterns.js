/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：动态规则
 * path: src/dict/patterns.js
 * version: 0.45.2
 *
 * 规则模板用 $1/$2 占位；顺序：具体短语 → 相对时间 → 纯时长 → 倒计时。
 * 相对时间必须带 ago，避免把 "0s" 这类纯时长误译成 "0 秒前"。
 * 绝对日期（Nov 3, 19:00 / Dec 3, 2026）由 translator 的日期本地化处理。
 */
((ns) => {
  'use strict';

  ns.dictionary.add(null, [
    // ── 固定短语 ──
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

    // ── 构建 / 部署 / 刷新耗时（须先于纯时长规则） ──
    {
      test: /^Deployed in (\d+)m\s*(\d+)s$/i,
      'zh-CN': '部署耗时 $1 分 $2 秒',
      'zh-TW': '部署耗時 $1 分 $2 秒',
    },
    { test: /^Deployed in (\d+)\s*(?:s|secs?|seconds?)$/i, 'zh-CN': '部署耗时 $1 秒', 'zh-TW': '部署耗時 $1 秒' },
    {
      test: /^Deployed in (\d+)\s*(?:m|mins?|minutes?)$/i,
      'zh-CN': '部署耗时 $1 分钟',
      'zh-TW': '部署耗時 $1 分鐘',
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
      test: /^Built in (\d+)\s*(?:m|mins?|minutes?)$/i,
      'zh-CN': '构建耗时 $1 分钟',
      'zh-TW': '構建耗時 $1 分鐘',
    },
    {
      test: /^Updated (\d+)\s*(?:s|secs?|seconds?) ago$/i,
      'zh-CN': '更新于 $1 秒前',
      'zh-TW': '更新於 $1 秒前',
    },
    {
      test: /^Updated (\d+)\s*(?:m|mins?|minutes?) ago$/i,
      'zh-CN': '更新于 $1 分钟前',
      'zh-TW': '更新於 $1 分鐘前',
    },
    {
      test: /^Updated (\d+)\s*(?:h|hrs?|hours?) ago$/i,
      'zh-CN': '更新于 $1 小时前',
      'zh-TW': '更新於 $1 小時前',
    },
    {
      test: /^Updated (\d+)\s*(?:d|days?) ago$/i,
      'zh-CN': '更新于 $1 天前',
      'zh-TW': '更新於 $1 天前',
    },

    // ── 相对时间（必须带 ago） ──
    {
      test: /^(\d+)\s*(?:s|secs?|seconds?) ago$/i,
      'zh-CN': '$1 秒前',
      'zh-TW': '$1 秒前',
    },
    {
      test: /^(\d+)\s*(?:m|mins?|minutes?) ago$/i,
      'zh-CN': '$1 分钟前',
      'zh-TW': '$1 分鐘前',
    },
    {
      test: /^(\d+)\s*(?:h|hrs?|hours?) ago$/i,
      'zh-CN': '$1 小时前',
      'zh-TW': '$1 小時前',
    },
    {
      test: /^(\d+)\s*(?:d|days?) ago$/i,
      'zh-CN': '$1 天前',
      'zh-TW': '$1 天前',
    },
    {
      test: /^(\d+)\s*(?:w|weeks?) ago$/i,
      'zh-CN': '$1 周前',
      'zh-TW': '$1 週前',
    },
    {
      test: /^(\d+)\s*(?:mo|mos|months?) ago$/i,
      'zh-CN': '$1 个月前',
      'zh-TW': '$1 個月前',
    },
    {
      test: /^(\d+)\s*(?:y|yrs?|years?) ago$/i,
      'zh-CN': '$1 年前',
      'zh-TW': '$1 年前',
    },

    // ── 纯时长（无 ago，用于 CPU / 请求耗时） ──
    {
      test: /^(\d+)\s*(?:s|secs?|seconds?)$/i,
      'zh-CN': '$1 秒',
      'zh-TW': '$1 秒',
    },
    {
      test: /^(\d+)\s*(?:m|mins?|minutes?)$/i,
      'zh-CN': '$1 分钟',
      'zh-TW': '$1 分鐘',
    },
    {
      test: /^(\d+)\s*(?:h|hrs?|hours?)$/i,
      'zh-CN': '$1 小时',
      'zh-TW': '$1 小時',
    },
    {
      test: /^(\d+)m\s*(\d+)s$/i,
      'zh-CN': '$1 分 $2 秒',
      'zh-TW': '$1 分 $2 秒',
    },

    // ── 模板卡片描述（如 "Get started with Astro in seconds."） ──
    {
      test: /^Get started with (.+) in seconds\.$/,
      'zh-CN': '数秒内上手 $1。',
      'zh-TW': '數秒內上手 $1。',
    },
    {
      test: /^Get started with (.+) with zero configuration\.$/,
      'zh-CN': '零配置上手 $1。',
      'zh-TW': '零設定上手 $1。',
    },
    {
      test: /^Deploy (.+) applications? with zero configuration\.$/,
      'zh-CN': '零配置部署 $1 应用。',
      'zh-TW': '零設定部署 $1 應用程式。',
    },

    // ── 模板卡片标题（如 "Astro Boilerplate"） ──
    {
      test: /^(.+) Boilerplate$/,
      'zh-CN': '$1 样板',
      'zh-TW': '$1 樣板',
    },

    // ── 时间范围选择器（如 "Last 12 hours" / "Last 7 days" / "Last day"） ──
    { test: /^Last (\d+) hours?$/i, 'zh-CN': '最近 $1 小时', 'zh-TW': '最近 $1 小時' },
    { test: /^Last (\d+) days?$/i, 'zh-CN': '最近 $1 天', 'zh-TW': '最近 $1 天' },
    { test: /^Last (\d+) minutes?$/i, 'zh-CN': '最近 $1 分钟', 'zh-TW': '最近 $1 分鐘' },
    { test: /^Last hour$/i, 'zh-CN': '最近 1 小时', 'zh-TW': '最近 1 小時' },
    { test: /^Last day$/i, 'zh-CN': '最近 1 天', 'zh-TW': '最近 1 天' },

    // ── 资源徽标计数（如 "All (37)" / "Image (5)" / "PAGE (9)"） ──
    { test: /^All \((\d+)\)$/i, 'zh-CN': '全部（$1）', 'zh-TW': '全部（$1）' },
    { test: /^HTML \((\d+)\)$/i, 'zh-CN': 'HTML（$1）', 'zh-TW': 'HTML（$1）' },
    { test: /^JS \((\d+)\)$/i, 'zh-CN': 'JS（$1）', 'zh-TW': 'JS（$1）' },
    { test: /^CSS \((\d+)\)$/i, 'zh-CN': 'CSS（$1）', 'zh-TW': 'CSS（$1）' },
    { test: /^Image \((\d+)\)$/i, 'zh-CN': '图片（$1）', 'zh-TW': '圖片（$1）' },
    { test: /^Misc \((\d+)\)$/i, 'zh-CN': '其他（$1）', 'zh-TW': '其他（$1）' },
    { test: /^PAGE \((\d+)\)$/i, 'zh-CN': '页面（$1）', 'zh-TW': '頁面（$1）' },
    { test: /^API \((\d+)\)$/i, 'zh-CN': 'API（$1）', 'zh-TW': 'API（$1）' },
    { test: /^Meta \((\d+)\)$/i, 'zh-CN': '元数据（$1）', 'zh-TW': '中繼資料（$1）' },
    { test: /^(\d+) Recommendations?$/i, 'zh-CN': '$1 条建议', 'zh-TW': '$1 項建議' },
    { test: /^(\d+) online$/i, 'zh-CN': '$1 个在线', 'zh-TW': '$1 個線上' },
    { test: /^(\d+) warning lines?$/i, 'zh-CN': '$1 条警告日志', 'zh-TW': '$1 條警告日誌' },

    { test: /^(\d+)\s+high priority issues? remaining$/i, 'zh-CN': '剩余 $1 个高优先级问题', 'zh-TW': '剩餘 $1 個高優先級問題' },

    // ── 倒计时 / 到期 ──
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
  ]);
})((window.VercelCN = window.VercelCN || {}));
