/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：客户案例页覆盖率回补
 * path: src/dict/coverage-customers.js
 * version: 0.47.17
 *
 * 取证来源：npm run collect -- --url /customers（2027-01-02，新增公开页）
 * 该页大半是客户 logo（品牌名与无空格驼峰 alt），走 no-translate 的 brand 分类；
 * 本文件只收页面自身的标题、分类标签与客户故事标题（`Read <客户名> story` 由 patterns-story 处理）。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // 页面文案
    'Customer stories': { 'zh-CN': '客户案例', 'zh-TW': '客戶案例' },
    'Trusted by leading teams': { 'zh-CN': '深受领先团队信赖', 'zh-TW': '深受領先團隊信賴' },
    'View all stories': { 'zh-CN': '查看全部案例', 'zh-TW': '查看全部案例' },
    'Read story': { 'zh-CN': '阅读案例', 'zh-TW': '閱讀案例' },
    'Next customer story': { 'zh-CN': '下一个客户案例', 'zh-TW': '下一個客戶案例' },
    'Previous customer story': { 'zh-CN': '上一个客户案例', 'zh-TW': '上一個客戶案例' },

    // 行业分类标签
    'Agency': { 'zh-CN': '代理商', 'zh-TW': '代理商' },
    'Business Services, AI': { 'zh-CN': '商业服务、AI', 'zh-TW': '商業服務、AI' },
    'Ecommerce, Software': { 'zh-CN': '电商、软件', 'zh-TW': '電商、軟體' },
    'Finance & Insurance': { 'zh-CN': '金融与保险', 'zh-TW': '金融與保險' },
    'Healthcare': { 'zh-CN': '医疗健康', 'zh-TW': '醫療健康' },
    'Software': { 'zh-CN': '软件', 'zh-TW': '軟體' },

    // 客户故事标题
    'How Avalara turns pipe dreams into patent-pending with v0': {
      'zh-CN': 'Avalara 如何用 v0 把异想天开变成待批专利',
      'zh-TW': 'Avalara 如何用 v0 把異想天開變成待批專利',
    },
    'How Code and Theory cut time-to-prototype 75% with v0': {
      'zh-CN': 'Code and Theory 如何用 v0 把原型周期缩短 75%',
      'zh-TW': 'Code and Theory 如何用 v0 把原型週期縮短 75%',
    },
    'How Notion Workers run untrusted code at scale with Vercel Sandbox': {
      'zh-CN': 'Notion Workers 如何用 Vercel Sandbox 大规模运行不受信任的代码',
      'zh-TW': 'Notion Workers 如何用 Vercel Sandbox 大規模執行不受信任的程式碼',
    },
    'How OpenEvidence scales medical search for 650K doctors': {
      'zh-CN': 'OpenEvidence 如何为 65 万名医生扩展医学搜索',
      'zh-TW': 'OpenEvidence 如何為 65 萬名醫生擴展醫學搜尋',
    },
    'How Sensay went from zero to product in six weeks': {
      'zh-CN': 'Sensay 如何在六周内从零做到产品',
      'zh-TW': 'Sensay 如何在六週內從零做到產品',
    },
    'How Stably ships AI testing agents in hours, not weeks': {
      'zh-CN': 'Stably 如何用几小时而非几周交付 AI 测试智能体',
      'zh-TW': 'Stably 如何用幾小時而非幾週交付 AI 測試智慧代理',
    },
    'How Stripe built a game-changing app in a single flight with v0': {
      'zh-CN': 'Stripe 如何用 v0 在一次航班里做出颠覆性应用',
      'zh-TW': 'Stripe 如何用 v0 在一次航班裡做出顛覆性應用',
    },
    'Shopify and Vercel are rebuilding Hydrogen for faster storefronts': {
      'zh-CN': 'Shopify 与 Vercel 正在重构 Hydrogen，让店面更快',
      'zh-TW': 'Shopify 與 Vercel 正在重構 Hydrogen，讓店面更快',
    },
    "We're a tiny team, so we want to spend our effort in the right ways. It's really nice to lean on Vercel and trust that we can add hundreds of times more traffic.": {
      'zh-CN': '我们团队很小，所以希望把精力用在正确的地方。能依靠 Vercel，并相信可以承载数百倍的流量，真是太好了。',
      'zh-TW': '我們團隊很小，所以希望把精力用在正確的地方。能依靠 Vercel，並相信可以承載數百倍的流量，真是太好了。',
    },
    'We’re a tiny team, so we want to spend our effort in the right ways. It’s really nice to lean on Vercel and trust that we can add hundreds of times more traffic.': {
      'zh-CN': '我们团队很小，所以希望把精力用在正确的地方。能依靠 Vercel，并相信可以承载数百倍的流量，真是太好了。',
      'zh-TW': '我們團隊很小，所以希望把精力用在正確的地方。能依靠 Vercel，並相信可以承載數百倍的流量，真是太好了。',
    },
    'Lead Developer': { 'zh-CN': '首席开发者', 'zh-TW': '首席開發者' },
    "We're so bored because nothing's happening—we're just watching the sales go up.": {
      'zh-CN': '我们闲得发慌，因为什么都没发生——只能看着销售额往上走。',
      'zh-TW': '我們閒得發慌，因為什麼都沒發生——只能看著銷售額往上走。',
    },
    'We’re so bored because nothing’s happening—we’re just watching the sales go up.': {
      'zh-CN': '我们闲得发慌，因为什么都没发生——只能看着销售额往上走。',
      'zh-TW': '我們閒得發慌，因為什麼都沒發生——只能看著銷售額往上走。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
