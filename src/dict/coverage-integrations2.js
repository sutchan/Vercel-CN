/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：集成市场页覆盖率回补 · 第二轮
 * path: src/dict/coverage-integrations2.js
 * version: 0.47.4
 *
 * 取证来源：https://vercel.com/integrations 公开页抓取（npm run collect -- --url /integrations，2027-01-02），
 * 110 条待补候选里只有界面文案入词；集成产品名（Clerk / Neon / Sentry / Postgres…）、
 * 品牌名（CMS / NoSQL / AWS）、以及被内联元素拆碎的单词片段（the / to / with / build, …）一律不收。
 * `Open <产品名>` 这类卡片 aria-label 由 dict/patterns.js 的动态规则统一处理，不在本文件逐条列举。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 分区标题与无障碍标签 ──
    'About external integrations': { 'zh-CN': '关于第三方集成', 'zh-TW': '關於第三方整合' },
    'About native integrations': { 'zh-CN': '关于原生集成', 'zh-TW': '關於原生整合' },
    'About recently added': { 'zh-CN': '关于最近新增', 'zh-TW': '關於最近新增' },

    // ── 分类与筛选 ──
    'Agents': { 'zh-CN': '智能体', 'zh-TW': '智慧代理' },
    'Platforms': { 'zh-CN': '平台', 'zh-TW': '平台' },
    'platform': { 'zh-CN': '平台', 'zh-TW': '平台' },
    'fullstack': { 'zh-CN': '全栈', 'zh-TW': '全端' },
    'marketing': { 'zh-CN': '营销', 'zh-TW': '行銷' },
    'transactional': { 'zh-CN': '事务型', 'zh-TW': '事務型' },
    'secure': { 'zh-CN': '安全', 'zh-TW': '安全' },
    'cold': { 'zh-CN': '冷', 'zh-TW': '冷' },
    'zero': { 'zh-CN': '零', 'zh-TW': '零' },

    // ── 集成卡片描述（整句收录，不拆半句） ──
    'The serverless backend for analytics': { 'zh-CN': '面向分析场景的无服务器后端', 'zh-TW': '面向分析場景的無伺服器後端' },
    'Drop-in authentication and subscription billing that scales with you.': {
      'zh-CN': '可随业务扩展的即插即用身份认证与订阅计费。',
      'zh-TW': '可隨業務擴展的即插即用身分驗證與訂閱計費。',
    },
    'PostgreSQL re-engineered for B2B apps': {
      'zh-CN': '面向 B2B 应用重新设计的 PostgreSQL',
      'zh-TW': '面向 B2B 應用程式重新設計的 PostgreSQL',
    },
    'DevCycle Flags on Vercel Global Config': {
      'zh-CN': '基于 Vercel 全局配置的 DevCycle 特性开关',
      'zh-TW': '基於 Vercel 全域設定的 DevCycle 功能開關',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
