/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：Agent 创建向导
 * path: src/dict-agent.js
 * version: 0.45.0
 *
 * 覆盖 vercel.com 智能体创建向导与设置页：模板、命名、
 * 指令、渠道、连接、审查与调查区块。品牌名（Slack / GitHub / Linq / Linear /
 * Notion / Resend / Stripe / Sanity）保留原文。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 页头与模板 ──
    'New Agent': { 'zh-CN': '新建智能体', 'zh-TW': '新增智慧代理' },
    'Create an Agent': { 'zh-CN': '创建智能体', 'zh-TW': '建立智慧代理' },
    'Choose a Template': { 'zh-CN': '选择模板', 'zh-TW': '選擇範本' },
    'Templates add skills, tools, and settings in addition to filling in the form with useful defaults.': {
      'zh-CN': '模板除了用实用默认值填充表单，还会补充技能、工具与设置。',
      'zh-TW': '範本除了以實用預設值填入表單，還會補充技能、工具與設定。',
    },
    'Blank Template': { 'zh-CN': '空白模板', 'zh-TW': '空白範本' },
    'Start from scratch and choose your own agent settings.': {
      'zh-CN': '从零开始，自定义智能体设置。',
      'zh-TW': '從零開始，自訂智慧代理設定。',
    },
    'Coding Agent on Slack': { 'zh-CN': 'Slack 编码智能体', 'zh-TW': 'Slack 編碼智慧代理' },
    'Fixes bugs, reviews code, and makes pull requests from its sandbox.': {
      'zh-CN': '修复缺陷、审查代码，并从其沙箱发起拉取请求。',
      'zh-TW': '修復錯誤、審查程式碼，並從其沙箱發起拉取請求。',
    },

    // ── 命名 ──
    'Name Your Agent': { 'zh-CN': '命名智能体', 'zh-TW': '為智慧代理命名' },
    'What should we name your agent?': { 'zh-CN': '给你的智能体起什么名字？', 'zh-TW': '要為你的智慧代理取什麼名字？' },
    'GitHub Scope': { 'zh-CN': 'GitHub 权限范围', 'zh-TW': 'GitHub 權限範圍' },
    'Private Repository Name': { 'zh-CN': '私有仓库名称', 'zh-TW': '私有儲存庫名稱' },

    // ── 指令 ──
    'Give Your Agent Instructions': { 'zh-CN': '设置智能体指令', 'zh-TW': '設定智慧代理指令' },
    "Define this agent's role, workflow, tool use, and boundaries.": {
      'zh-CN': '定义该智能体的角色、工作流、工具使用与边界。',
      'zh-TW': '定義此智慧代理的角色、工作流程、工具使用與邊界。',
    },
    'Learn more about agent instructions': { 'zh-CN': '了解智能体指令', 'zh-TW': '進一步瞭解智慧代理指令' },

    // ── 渠道 ──
    'Where will you talk to your agent?': { 'zh-CN': '在哪里与智能体对话？', 'zh-TW': '要在哪裡與智慧代理對話？' },
    'Choose the channels your agent can access.': { 'zh-CN': '选择智能体可访问的渠道。', 'zh-TW': '選擇智慧代理可存取的頻道。' },
    'Web Chat': { 'zh-CN': '网页聊天', 'zh-TW': '網頁聊天' },
    'Chat with your agent in a web browser.': { 'zh-CN': '在网页浏览器中与智能体对话。', 'zh-TW': '在網頁瀏覽器中與智慧代理對話。' },
    'Connected': { 'zh-CN': '已连接', 'zh-TW': '已連結' },
    'Responds to mentions and DMs.': { 'zh-CN': '响应提及和私信。', 'zh-TW': '回應提及與私訊。' },
    'Responds to mentions in issues and PR comments.': { 'zh-CN': '响应 Issue 提及和 PR 评论。', 'zh-TW': '回應 Issue 提及與 PR 評論。' },
    'Messaging with Linq': { 'zh-CN': '使用 Linq 收发消息', 'zh-TW': '使用 Linq 收發訊息' },
    'Chat with your agent on iMessage, SMS, and WhatsApp': { 'zh-CN': '在 iMessage、SMS 和 WhatsApp 上与智能体对话。', 'zh-TW': '在 iMessage、SMS 和 WhatsApp 上與智慧代理對話。' },

    // ── 连接 ──
    'Choose Connections': { 'zh-CN': '选择连接', 'zh-TW': '選擇連結' },
    'Optionally give your agent access to tools and data from other services.': {
      'zh-CN': '可选：让智能体访问其他服务的工具与数据。',
      'zh-TW': '選用：讓智慧代理存取其他服務的工具與資料。',
    },
    'Search connections...': { 'zh-CN': '搜索连接…', 'zh-TW': '搜尋連結…' },

    // ── 智能体设置 ──
    'Vercel Agent': { 'zh-CN': 'Vercel 智能体', 'zh-TW': 'Vercel 智慧代理' },
    'Ask questions and get help in the dashboard.': { 'zh-CN': '在仪表盘中提问并获取帮助。', 'zh-TW': '在儀表板中提問並取得協助。' },
    'Enable Chat': { 'zh-CN': '启用对话', 'zh-TW': '啟用對話' },
    'Code Reviews': { 'zh-CN': '代码审查', 'zh-TW': '程式碼審查' },
    'Catch bugs before they reach production with AI-powered code reviews.': { 'zh-CN': '通过 AI 驱动的代码审查，在缺陷进入生产环境前发现它们。', 'zh-TW': '透過 AI 驅動的程式碼審查，在缺陷進入正式環境前發現它們。' },
    'Review PRs And Build Failures Automatically': { 'zh-CN': '自动审查 PR 与构建失败', 'zh-TW': '自動審查 PR 與建置失敗' },
    'Security Reviews': { 'zh-CN': '安全审查', 'zh-TW': '安全審查' },
    'Find vulnerabilities in your code changes.': { 'zh-CN': '发现代码变更中的漏洞。', 'zh-TW': '找出程式碼變更中的漏洞。' },
    'Review Changes Automatically': { 'zh-CN': '自动审查变更', 'zh-TW': '自動審查變更' },
    'Requires Observability Plus': { 'zh-CN': '需要 Observability Plus', 'zh-TW': '需要 Observability Plus' },
    'Understand and fix anomalies quicker with Vercel Agent investigations. On Pro, alerts and 10 included investigations are available through Observability Plus.': {
      'zh-CN': '借助 Vercel 智能体调查更快理解并修复异常。Pro 方案下，可通过 Observability Plus 使用告警和 10 次包含的调查。',
      'zh-TW': '透過 Vercel 智慧代理調查更快理解並修復異常。Pro 方案下，可透過 Observability Plus 使用警示和 10 次包含的調查。',
    },
    'Investigate Anomalies Automatically': { 'zh-CN': '自动调查异常', 'zh-TW': '自動調查異常' },
    '$0 Credit Available. Enable usage billing to continue paid Vercel Agent work.': { 'zh-CN': '可用额度 $0。请启用用量账单，以继续付费使用 Vercel 智能体。', 'zh-TW': '可用額度 $0。請啟用用量帳單，以繼續付費使用 Vercel 智慧代理。' },

    // ── Tips 推荐卡片：编码智能体 ──
    'Install Coding Agent Plugin': { 'zh-CN': '安装编码智能体插件', 'zh-TW': '安裝編碼智慧代理外掛程式' },
    "Give your coding agent full context on Vercel's platform, APIs, and best practices.": {
      'zh-CN': '为编码智能体提供 Vercel 平台、API 与最佳实践的完整上下文。',
      'zh-TW': '為編碼智慧代理提供 Vercel 平台、API 與最佳實踐的完整脈絡。',
    },
    'Eve is the fastest way to go from zero to a working AI agent.': {
      'zh-CN': 'Eve 是从零开始构建可用 AI 智能体的最快方式。',
      'zh-TW': 'Eve 是從零開始建置可用 AI 智慧代理的最快方式。',
    },
    'Code reviews that catch bugs before they reach production.': {
      'zh-CN': '在缺陷进入生产环境前完成代码审查。',
      'zh-TW': '在缺陷進入正式環境前完成程式碼審查。',
    },

    // ── Web Analytics 智能体自动接入 ──
    'Or, install automatically with Vercel Agent (free).': {
      'zh-CN': '或者，通过 Vercel 智能体自动安装（免费）。',
      'zh-TW': '或者，透過 Vercel 智慧代理自動安裝（免費）。',
    },
    'Implement with Vercel Agent': { 'zh-CN': '通过 Vercel 智能体实现', 'zh-TW': '透過 Vercel 智慧代理實作' },
    'Automatically generate a pull request with Web Analytics configured for your project — at no charge.': {
      'zh-CN': '自动生成一个为你的项目配置好 Web Analytics 的拉取请求 —— 完全免费。',
      'zh-TW': '自動生成一個為你的專案設定好 Web Analytics 的拉取請求 —— 完全免費。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
