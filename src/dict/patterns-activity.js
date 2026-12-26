/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：项目活动页动态规则
 * path: src/dict/patterns-activity.js
 * version: 0.45.22
 *
 * 覆盖 Activity 页时间范围选项（Last Day / Last N Months）与部署 / 别名分配事件句。
 * 与 dict-patterns.js、dict-patterns-domain.js 同为增量注册，顺序在后者之后。
 */
((ns) => {
  'use strict';

  ns.dictionary.add(null, [
    // ── 时间范围选择器（与 "Last N hours / days / minutes" 互补） ──
    { test: /^Last Day$/i, 'zh-CN': '最近 1 天', 'zh-TW': '最近 1 天' },
    { test: /^Last Month$/i, 'zh-CN': '最近 1 个月', 'zh-TW': '最近 1 個月' },
    { test: /^Last (\d+) Months?$/i, 'zh-CN': '最近 $1 个月', 'zh-TW': '最近 $1 個月' },

    // ── 别名分配事件（如 "sutchan assigned 4 aliases to github-xxx.vercel.app"） ──
    {
      test: /^(.+?) assigned (\d+) alias(?:es)? to (\S+)$/i,
      'zh-CN': '$1 将 $2 个别名分配给 $3',
      'zh-TW': '$1 將 $2 個別名指派給 $3',
    },

    // ── 部署事件（如 "You deployed github-on from sutchan/GitHub_CN 3d9f19f (main) to Production"） ──
    {
      test: /^You deployed (.+?) from (\S+) ([0-9a-f]{7,40}) \((.+?)\) to Production$/i,
      'zh-CN': '你部署了 $1（来自 $2 $3，$4 分支）到生产',
      'zh-TW': '你部署了 $1（來自 $2 $3，$4 分支）到正式',
    },
    {
      test: /^You deployed (.+?) from (\S+) ([0-9a-f]{7,40}) \((.+?)\) to Preview$/i,
      'zh-CN': '你部署了 $1（来自 $2 $3，$4 分支）到预览',
      'zh-TW': '你部署了 $1（來自 $2 $3，$4 分支）到預覽',
    },
    {
      test: /^You deployed (.+?) from (\S+) ([0-9a-f]{7,40}) \((.+?)\) to\s*$/i,
      'zh-CN': '你部署了 $1（来自 $2 $3，$4 分支）到',
      'zh-TW': '你部署了 $1（來自 $2 $3，$4 分支）到',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
