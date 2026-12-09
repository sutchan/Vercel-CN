/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：账单条目（Billing Items）
 * path: src/dict/billing-items.js
 * version: 0.45.10
 *
 * 覆盖账单条目页：个人 / 团队分组标题、查看账单设置按钮、v0 定价页说明句。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 页面与分组标题 ──
    'Billing Items': { 'zh-CN': '账单条目', 'zh-TW': '帳單項目' },
    'Personal': { 'zh-CN': '个人', 'zh-TW': '個人' },
    'Teams': { 'zh-CN': '团队', 'zh-TW': '團隊' },

    // ── 操作按钮 ──
    'View Billing Settings': { 'zh-CN': '查看账单设置', 'zh-TW': '檢視帳單設定' },

    // ── 套餐卡片说明 ──
    "Learn more by visiting v0's pricing page.": {
      'zh-CN': '了解更多，请访问 v0 的定价页面。',
      'zh-TW': '進一步瞭解，請造訪 v0 的定價頁面。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
