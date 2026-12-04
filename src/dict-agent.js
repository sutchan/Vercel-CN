/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：Agent 创建向导
 * path: src/dict-agent.js
 * version: 0.11.0
 *
 * 覆盖 vercel.com 智能体创建页（Create an Agent）的模板、命名、
 * 指令、渠道与连接区块。品牌名（Slack / GitHub / Linq / Linear /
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
  });
})((window.VercelCN = window.VercelCN || {}));
