/**
 * 翻译抽样用例（第 16 部分：客户案例页）
 * path: scripts/samples-customers.mjs
 * version: 0.47.17
 *
 * 由 scripts/samples.mjs 聚合导出；覆盖 dict/coverage-customers 的页面文案与故事标题，
 * 以及 dict/patterns-story 的 `Read <客户名> story` 规则与「整句不误译」边界。
 * 取证来源：npm run collect -- --url /customers。
 */
export const SAMPLES_CUSTOMERS = [
  ['Customer stories', 'zh-CN', '客户案例'],
  ['Customer stories', 'zh-TW', '客戶案例'],
  ['Trusted by leading teams', 'zh-TW', '深受領先團隊信賴'],
  ['View all stories', 'zh-CN', '查看全部案例'],
  ['Finance & Insurance', 'zh-CN', '金融与保险'],
  ['How Notion Workers run untrusted code at scale with Vercel Sandbox', 'zh-CN', 'Notion Workers 如何用 Vercel Sandbox 大规模运行不受信任的代码'],
  ['How Stripe built a game-changing app in a single flight with v0', 'zh-TW', 'Stripe 如何用 v0 在一次航班裡做出顛覆性應用'],
  // `Read <客户名> story` 规则
  ['Read Avalara story', 'zh-CN', '阅读 Avalara 案例'],
  ['Read The Weather Company story', 'zh-TW', '閱讀 The Weather Company 案例'],
  // 边界：非品牌主语不得被规则改写
  ['Read this story', 'zh-CN', null],
  ['Read a story about Vercel', 'zh-CN', null],
];
