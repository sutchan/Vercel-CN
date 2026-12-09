/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：域名去向与 DNS 动态规则
 * path: src/dict/patterns-domain.js
 * version: 0.45.10
 *
 * 由 dict-patterns.js 拆出的域名相关规则（Add N Domains / 30x 重定向 / DNS 记录入口）。
 * 规则模板用 $1/$2 占位；与 dict-patterns.js 同为增量注册，顺序在后者之后。
 */
((ns) => {
  'use strict';

  ns.dictionary.add(null, [
    // ── 域名去向（如 "Add 0 Domains" / "307 Temporary Redirect"） ──
    { test: /^Add (\d+) Domains?$/i, 'zh-CN': '添加 $1 个域名', 'zh-TW': '新增 $1 個網域' },
    { test: /^(\d{3}) Temporary Redirect$/i, 'zh-CN': '$1 临时重定向', 'zh-TW': '$1 暫時重新導向' },
    { test: /^(\d{3}) Permanent Redirect$/i, 'zh-CN': '$1 永久重定向', 'zh-TW': '$1 永久重新導向' },
    {
      test: /^View DNS Records & More for (\S+?)( →)?$/,
      'zh-CN': '查看 $1 的 DNS 记录与更多信息$2',
      'zh-TW': '檢視 $1 的 DNS 記錄與更多資訊$2',
    },

    // ── 账单条目团队卡片（团队名占位） ──
    {
      test: /^Visit (.+?)'s billing settings for details\.$/,
      'zh-CN': '前往 $1 的账单设置查看详情。',
      'zh-TW': '前往 $1 的帳單設定檢視詳情。',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
