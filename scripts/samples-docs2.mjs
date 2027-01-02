/**
 * 翻译抽样用例（第 14 部分：文档首页覆盖率回补）
 * path: scripts/samples-docs2.mjs
 * version: 0.47.5
 *
 * 由 scripts/samples.mjs 聚合导出；覆盖 dict/coverage-docs2 的文档首页导航标签与卡片描述，
 * 重点校验简繁术语（建置 / 智慧代理 / 串流 / 快取 / 身分驗證 / 伺服器）与「不受内联拆片段影响」。
 * 取证来源：npm run collect -- --url /docs。
 */
export const SAMPLES_DOCS2 = [
  ['Build with AI', 'zh-CN', '用 AI 构建'],
  ['Build with AI', 'zh-TW', '用 AI 建置'],
  ['Fundamentals', 'zh-CN', '基础知识'],
  ['Fundamentals', 'zh-TW', '基礎知識'],
  ['Vercel Documentation', 'zh-CN', 'Vercel 文档'],
  ['Vercel Documentation', 'zh-TW', 'Vercel 文件'],
  ['Vercel for Platforms', 'zh-CN', '面向平台的 Vercel'],
  ['install Vercel CLI', 'zh-CN', '安装 Vercel CLI'],
  ['install Vercel CLI', 'zh-TW', '安裝 Vercel CLI'],
  ['Build AI agents, integrate language models, and deploy AI-powered apps.', 'zh-CN', '构建 AI 智能体、集成语言模型，并部署 AI 驱动的应用。'],
  ['Build AI agents, integrate language models, and deploy AI-powered apps.', 'zh-TW', '建置 AI 智慧代理、整合語言模型，並部署 AI 驅動的應用程式。'],
  ['Build AI apps with streaming, tool calling, and structured output.', 'zh-CN', '借助流式输出、工具调用与结构化输出构建 AI 应用。'],
  ['Build AI apps with streaming, tool calling, and structured output.', 'zh-TW', '藉由串流輸出、工具呼叫與結構化輸出建置 AI 應用程式。'],
  ['Build durable backend agents with the open-source eve framework.', 'zh-CN', '用开源的 eve 框架构建持久运行的后端智能体。'],
  ['Build durable backend agents with the open-source eve framework.', 'zh-TW', '用開源的 eve 框架建置持久運作的後端智慧代理。'],
  ['Build durable, observable apps and agents with the Workflow SDK.', 'zh-CN', '用 Workflow SDK 构建持久、可观测的应用与智能体。'],
  ['Build durable, observable apps and agents with the Workflow SDK.', 'zh-TW', '用 Workflow SDK 建置持久、可觀測的應用程式與智慧代理。'],
  ['Build MCP servers that let agents call your APIs and tools.', 'zh-CN', '构建 MCP 服务器，让智能体调用你的 API 与工具。'],
  ['Build MCP servers that let agents call your APIs and tools.', 'zh-TW', '建置 MCP 伺服器，讓智慧代理呼叫你的 API 與工具。'],
  ['Cache responses near users and control routing and revalidation.', 'zh-CN', '在用户附近缓存响应，并掌控路由与重新验证。'],
  ['Cache responses near users and control routing and revalidation.', 'zh-TW', '在使用者附近快取回應，並掌控路由與重新驗證。'],
  ['Protect apps with authentication, firewall rules, and compliance guidance.', 'zh-CN', '借助身份认证、防火墙规则与合规指南保护应用。'],
  ['Protect apps with authentication, firewall rules, and compliance guidance.', 'zh-TW', '藉由身分驗證、防火牆規則與合規指引保護應用程式。'],
  ['Protect preview and production URLs with authentication or trusted IPs.', 'zh-CN', '用身份认证或受信 IP 保护预览与生产 URL。'],
  ['Protect preview and production URLs with authentication or trusted IPs.', 'zh-TW', '用身分驗證或受信 IP 保護預覽與正式環境 URL。'],
  ['Protect routes from sophisticated bots without a CAPTCHA.', 'zh-CN', '无需 CAPTCHA 即可防止高级机器人攻击路由。'],
  ['Protect routes from sophisticated bots without a CAPTCHA.', 'zh-TW', '無需 CAPTCHA 即可防止進階機器人攻擊路由。'],
];
