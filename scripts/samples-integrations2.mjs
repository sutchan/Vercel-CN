/**
 * 翻译抽样用例（第 13 部分：集成市场页覆盖率回补 · 第二轮）
 * path: scripts/samples-integrations2.mjs
 * version: 0.47.4
 *
 * 由 scripts/samples.mjs 聚合导出；覆盖 dict/coverage-integrations2 的集成市场页回补词条，
 * 以及 dict/patterns 新增的 `Open <产品名>` 卡片 aria-label 规则（含「整句不误译」的边界）。
 * 取证来源：npm run collect -- --url /integrations。
 */
export const SAMPLES_INTEGRATIONS2 = [
  ['About external integrations', 'zh-CN', '关于第三方集成'],
  ['About external integrations', 'zh-TW', '關於第三方整合'],
  ['About native integrations', 'zh-CN', '关于原生集成'],
  ['About native integrations', 'zh-TW', '關於原生整合'],
  ['About recently added', 'zh-CN', '关于最近新增'],
  ['About recently added', 'zh-TW', '關於最近新增'],
  ['Loading integrations…', 'zh-CN', '正在加载集成…'],
  ['Loading integrations…', 'zh-TW', '正在載入整合…'],
  ['Agents', 'zh-CN', '智能体'],
  ['Agents', 'zh-TW', '智慧代理'],
  ['Platforms', 'zh-CN', '平台'],
  ['fullstack', 'zh-CN', '全栈'],
  ['fullstack', 'zh-TW', '全端'],
  ['marketing', 'zh-TW', '行銷'],
  ['transactional', 'zh-CN', '事务型'],
  ['transactional', 'zh-TW', '事務型'],
  ['The serverless backend for analytics', 'zh-CN', '面向分析场景的无服务器后端'],
  ['The serverless backend for analytics', 'zh-TW', '面向分析場景的無伺服器後端'],
  ['Drop-in authentication and subscription billing that scales with you.', 'zh-CN', '可随业务扩展的即插即用身份认证与订阅计费。'],
  ['Drop-in authentication and subscription billing that scales with you.', 'zh-TW', '可隨業務擴展的即插即用身分驗證與訂閱計費。'],
  ['PostgreSQL re-engineered for B2B apps', 'zh-CN', '面向 B2B 应用重新设计的 PostgreSQL'],
  ['PostgreSQL re-engineered for B2B apps', 'zh-TW', '面向 B2B 應用程式重新設計的 PostgreSQL'],
  ['DevCycle Flags on Vercel Global Config', 'zh-CN', '基于 Vercel 全局配置的 DevCycle 特性开关'],
  ['DevCycle Flags on Vercel Global Config', 'zh-TW', '基於 Vercel 全域設定的 DevCycle 功能開關'],

  // `Open <产品名>` 动态规则
  ['Open AWS', 'zh-CN', '打开 AWS'],
  ['Open Neon', 'zh-CN', '打开 Neon'],
  ['Open Prisma Postgres', 'zh-CN', '打开 Prisma Postgres'],
  ['Open Vercel Web Analytics', 'zh-TW', '開啟 Vercel Web Analytics'],
  // 边界：整句不得被当作产品名
  ['Open the dashboard to view logs.', 'zh-CN', null],
  ['Open the project settings', 'zh-CN', null],
];
