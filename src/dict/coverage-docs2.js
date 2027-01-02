/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：文档首页覆盖率回补
 * path: src/dict/coverage-docs2.js
 * version: 0.47.5
 *
 * 取证来源：https://vercel.com/docs 公开页抓取（npm run collect -- --url /docs，2027-01-02），
 * 64 条待补候选里只收界面文案。SDK / 产品名（Workflow SDK、Flags SDK、Vercel Blob、Vercel MCP、
 * Delivery Network、Token Pass、Drives、Nuxt、SvelteKit、FastAPI…）、社媒名（LinkedIn / YouTube /
 * Instagram）、日期（由 translator 的日期本地化处理）与更新日志标题一律不收。
 * 这些导航标签与卡片描述在 /docs 全部子页复用，补一次覆盖整片文档区。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 分组导航与无障碍标签 ──
    'Build with AI': { 'zh-CN': '用 AI 构建', 'zh-TW': '用 AI 建置' },
    'Fundamentals': { 'zh-CN': '基础知识', 'zh-TW': '基礎知識' },
    'Vercel Documentation': { 'zh-CN': 'Vercel 文档', 'zh-TW': 'Vercel 文件' },
    'Vercel docs': { 'zh-CN': 'Vercel 文档', 'zh-TW': 'Vercel 文件' },
    'Vercel for Platforms': { 'zh-CN': '面向平台的 Vercel', 'zh-TW': '面向平台的 Vercel' },
    'install Vercel CLI': { 'zh-CN': '安装 Vercel CLI', 'zh-TW': '安裝 Vercel CLI' },

    // ── AI 分组卡片描述 ──
    'Build AI agents, integrate language models, and deploy AI-powered apps.': {
      'zh-CN': '构建 AI 智能体、集成语言模型，并部署 AI 驱动的应用。',
      'zh-TW': '建置 AI 智慧代理、整合語言模型，並部署 AI 驅動的應用程式。',
    },
    'Build AI apps with streaming, tool calling, and structured output.': {
      'zh-CN': '借助流式输出、工具调用与结构化输出构建 AI 应用。',
      'zh-TW': '藉由串流輸出、工具呼叫與結構化輸出建置 AI 應用程式。',
    },
    'Build durable backend agents with the open-source eve framework.': {
      'zh-CN': '用开源的 eve 框架构建持久运行的后端智能体。',
      'zh-TW': '用開源的 eve 框架建置持久運作的後端智慧代理。',
    },
    'Build durable, observable apps and agents with the Workflow SDK.': {
      'zh-CN': '用 Workflow SDK 构建持久、可观测的应用与智能体。',
      'zh-TW': '用 Workflow SDK 建置持久、可觀測的應用程式與智慧代理。',
    },
    'Build MCP servers that let agents call your APIs and tools.': {
      'zh-CN': '构建 MCP 服务器，让智能体调用你的 API 与工具。',
      'zh-TW': '建置 MCP 伺服器，讓智慧代理呼叫你的 API 與工具。',
    },

    // ── 基础设施分组卡片描述 ──
    'Cache responses near users and control routing and revalidation.': {
      'zh-CN': '在用户附近缓存响应，并掌控路由与重新验证。',
      'zh-TW': '在使用者附近快取回應，並掌控路由與重新驗證。',
    },
    'Protect apps with authentication, firewall rules, and compliance guidance.': {
      'zh-CN': '借助身份认证、防火墙规则与合规指南保护应用。',
      'zh-TW': '藉由身分驗證、防火牆規則與合規指引保護應用程式。',
    },
    'Protect preview and production URLs with authentication or trusted IPs.': {
      'zh-CN': '用身份认证或受信 IP 保护预览与生产 URL。',
      'zh-TW': '用身分驗證或受信 IP 保護預覽與正式環境 URL。',
    },
    'Protect routes from sophisticated bots without a CAPTCHA.': {
      'zh-CN': '无需 CAPTCHA 即可防止高级机器人攻击路由。',
      'zh-TW': '無需 CAPTCHA 即可防止進階機器人攻擊路由。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
