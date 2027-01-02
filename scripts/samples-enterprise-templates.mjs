/**
 * 翻译抽样用例（第 17 部分：企业方案页与模板库覆盖率回补）
 * path: scripts/samples-enterprise-templates.mjs
 * version: 0.47.8
 *
 * 由 scripts/samples.mjs 聚合导出；覆盖 dict/coverage-enterprise2、dict/coverage-templates 与
 * dict/patterns-thumb 的 `<模板名> thumbnail` 规则（含整句不命中的边界）。
 */
export const SAMPLES_ENTERPRISE_TEMPLATES = [
  ['Express on Bun thumbnail', 'zh-CN', 'Express on Bun 缩略图'],
  ['Hono on Bun thumbnail', 'zh-TW', 'Hono on Bun 縮圖'],
  ['Enterprise Governance', 'zh-CN', '企业级治理'],
  ['Enterprise Governance', 'zh-TW', '企業級治理'],
  ['Enterprise Performance', 'zh-TW', '企業級效能'],
  ['Enterprise Support', 'zh-CN', '企业级支持'],
  ['Enterprise-grade compliance', 'zh-CN', '企业级合规'],
  ['Enterprise-grade compliance', 'zh-TW', '企業級合規'],
  ['24/7/365 SLA response times', 'zh-CN', '7×24×365 的 SLA 响应时限'],
  ['24/7/365 SLA response times', 'zh-TW', '7×24×365 的 SLA 回應時限'],
  ['built into every deployment', 'zh-CN', '内置在每次部署中'],
  ['Enterprise control,', 'zh-CN', '企业级管控，'],
  ['guardrails', 'zh-TW', '護欄'],
  ['inherited', 'zh-CN', '继承自'],
  ['How can we help?', 'zh-CN', '我们能帮你什么？'],
  ['Software Engineering Manager', 'zh-TW', '軟體工程經理'],
  ['Build a Slack knowledge assistant with eve. Connect company sources, get cited answers, save notes, and schedule recurring work.', 'zh-CN', '用 eve 构建 Slack 知识助手：接入公司内部资料、给出带引用的回答、保存笔记并安排周期性任务。'],
  ['Build an eve coding agent for Slack and GitHub that investigates bugs, edits code in Vercel Sandbox, and opens pull requests.', 'zh-TW', '建置面向 Slack 與 GitHub 的 eve 編碼智慧代理：排查缺陷、在 Vercel Sandbox 中修改程式碼並提出提取請求。'],
  ['Next.js template for building multi-tenant applications with the App Router and Redis.', 'zh-CN', '用 App Router 与 Redis 构建多租户应用的 Next.js 模板。'],

  // `<模板名> thumbnail` 规则：模板名原样保留，只译后缀
  ['Lead Agent thumbnail', 'zh-CN', 'Lead Agent 缩略图'],
  ['eve Web Chat thumbnail', 'zh-TW', 'eve Web Chat 縮圖'],
  ['Nextra: Docs Starter Kit thumbnail', 'zh-CN', 'Nextra: Docs Starter Kit 缩略图'],
  ['Hume AI - Empathic Voice Interface Starter thumbnail', 'zh-CN', 'Hume AI - Empathic Voice Interface Starter 缩略图'],
  // 边界：整句与小写开头不命中
  ['open the thumbnail viewer', 'zh-CN', null],
  ['Thumbnail generation is running in the background.', 'zh-CN', null],
];
