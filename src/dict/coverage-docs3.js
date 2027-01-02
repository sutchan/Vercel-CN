/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：Analytics 额度与定价文档回补
 * path: src/dict/coverage-docs3.js
 * version: 0.47.15
 *
 * 取证来源：npm run collect -- --url /docs/analytics/limits-and-pricing
 * 该页正文被大量行内链接切成半句（`... collection continues for a`），按口径归为 fragment 不入词条；
 * 这里只收能独立成句、或独立成词的少量文案。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    'On this page': { 'zh-CN': '本页内容', 'zh-TW': '本頁內容' },
    'N/A': { 'zh-CN': '不适用', 'zh-TW': '不適用' },
    'Pro trial ends': { 'zh-CN': 'Pro 试用结束', 'zh-TW': 'Pro 試用結束' },
    'Vercel charges Pro teams for collected events based on usage, subject to the Pro monthly usage credit.': {
      'zh-CN': 'Vercel 按用量向 Pro 团队收取已采集事件的费用，并计入 Pro 的每月用量额度。',
      'zh-TW': 'Vercel 按用量向 Pro 團隊收取已採集事件的費用，並計入 Pro 的每月用量額度。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
