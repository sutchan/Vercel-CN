/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：AI 产品页覆盖率回补
 * path: src/dict/coverage-ai.js
 * version: 0.47.16
 *
 * 取证来源：npm run collect -- --url /ai（2027-01-02，新增公开页）
 * 该页是营销落地页，文案多为完整短句，逐条收录；时间戳、文件名、代码片段、客户 logo 的
 * aria-label 与「人物职位」之外的品牌名走 no-translate 分类，不入本文件。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 首屏与分区标题 ──
    'Build with the AI': { 'zh-CN': '用 AI 构建', 'zh-TW': '用 AI 打造' },
    'Start building at the frontier of AI': { 'zh-CN': '从 AI 前沿开始构建', 'zh-TW': '從 AI 前沿開始打造' },
    'Secure every agent and AI app': { 'zh-CN': '保护每个智能体与 AI 应用', 'zh-TW': '保護每個智慧代理與 AI 應用' },
    'Powered by our agentic infrastructure': { 'zh-CN': '由我们的智能体基础设施驱动', 'zh-TW': '由我們的智慧代理基礎設施驅動' },
    'Common use cases': { 'zh-CN': '常见用例', 'zh-TW': '常見使用案例' },
    'Continue your AI journey': { 'zh-CN': '继续你的 AI 之旅', 'zh-TW': '繼續你的 AI 之旅' },
    'Launch faster with templates': { 'zh-CN': '用模板更快上线', 'zh-TW': '用範本更快上線' },
    'Agents-as-a-Product': { 'zh-CN': '智能体即产品', 'zh-TW': '智慧代理即產品' },
    'Personal Agent': { 'zh-CN': '个人智能体', 'zh-TW': '個人智慧代理' },
    'Slack AI Agent': { 'zh-CN': 'Slack AI 智能体', 'zh-TW': 'Slack AI 智慧代理' },
    'ZDR on AI Gateway': { 'zh-CN': 'AI 网关上的 ZDR', 'zh-TW': 'AI 閘道上的 ZDR' },

    // ── 场景与能力描述 ──
    'Accelerate your project with pre-built templates for agents and apps.': {
      'zh-CN': '用为智能体与应用准备的预置模板加速你的项目。',
      'zh-TW': '用為智慧代理與應用準備的預設範本加速你的專案。',
    },
    'Generate a Next.js app to list, search and copy Emojis': {
      'zh-CN': '生成一个可列出、搜索并复制表情符号的 Next.js 应用',
      'zh-TW': '生成一個可列出、搜尋並複製表情符號的 Next.js 應用',
    },
    'Generate UI with v0.app': { 'zh-CN': '用 v0.app 生成界面', 'zh-TW': '用 v0.app 生成介面' },
    'Deploy with simple drag-and-drop': { 'zh-CN': '拖放即可部署', 'zh-TW': '拖放即可部署' },
    'Zip up your project and drag over the triangle to instantly deploy.': {
      'zh-CN': '打包项目并拖到三角形上，即刻部署。',
      'zh-TW': '打包專案並拖到三角形上，即刻部署。',
    },
    'Zero-config to shrink the gap from code to live in production.': {
      'zh-CN': '零配置，缩短从代码到上线的距离。',
      'zh-TW': '零設定，縮短從程式碼到上線的距離。',
    },
    'Get clear guidance on how to migrate step-by-step to Vercel.': {
      'zh-CN': '获得逐步迁移到 Vercel 的清晰指引。',
      'zh-TW': '獲得逐步遷移到 Vercel 的清晰指引。',
    },
    'Support your migration': { 'zh-CN': '支持你的迁移', 'zh-TW': '支援你的遷移' },
    'Catch bugs and review code automatically, before it ships.': {
      'zh-CN': '在代码上线前自动发现缺陷并审查代码。',
      'zh-TW': '在程式碼上線前自動發現缺陷並審查程式碼。',
    },
    'Code review & testing': { 'zh-CN': '代码审查与测试', 'zh-TW': '程式碼審查與測試' },
    'Data analysis': { 'zh-CN': '数据分析', 'zh-TW': '資料分析' },
    'Get answers from your data on demand with no dashboard needed.': {
      'zh-CN': '按需从你的数据中获得答案，无需仪表盘。',
      'zh-TW': '按需從你的資料中獲得答案，無需儀表板。',
    },
    'One API for 400+ models with better availability, cost, and latency.': {
      'zh-CN': '一个 API 接入 400+ 模型，可用性、成本与延迟更优。',
      'zh-TW': '一個 API 接入 400+ 模型，可用性、成本與延遲更優。',
    },
    'Open source framework to build agents in minutes.': {
      'zh-CN': '几分钟内构建智能体的开源框架。',
      'zh-TW': '幾分鐘內構建智慧代理的開源框架。',
    },
    'Customer-facing assistants': { 'zh-CN': '面向客户的助手', 'zh-TW': '面向客戶的助理' },
    'Give customers an agent that can actually take action for them.': {
      'zh-CN': '给客户一个真能替他们办事的智能体。',
      'zh-TW': '給客戶一個真能替他們辦事的智慧代理。',
    },
    'Internal ops automation': { 'zh-CN': '内部运维自动化', 'zh-TW': '內部維運自動化' },
    "Hand off the repetitive work your team doesn't have time for.": {
      'zh-CN': '把团队没时间做的重复性工作交出去。',
      'zh-TW': '把團隊沒時間做的重複性工作交出去。',
    },
    'Sell the agent itself, not just the tool behind it.': {
      'zh-CN': '卖智能体本身，而不只是它背后的工具。',
      'zh-TW': '賣智慧代理本身，而不只是它背後的工具。',
    },
    'Incident response': { 'zh-CN': '事件响应', 'zh-TW': '事件回應' },
    'Spot problems early and fix them before customers do.': {
      'zh-CN': '提前发现问题，赶在客户之前修好。',
      'zh-TW': '提前發現問題，趕在客戶之前修好。',
    },
    'Control access, protect data, and defend traffic.': {
      'zh-CN': '控制访问、保护数据、防御流量。',
      'zh-TW': '控制存取、保護資料、防禦流量。',
    },
    'Flag malicious activity and unexpected agent behavior.': {
      'zh-CN': '标记恶意活动与异常的智能体行为。',
      'zh-TW': '標記惡意活動與異常的智慧代理行為。',
    },
    'Rapidly contain threats and adapt protection during active incidents.': {
      'zh-CN': '在事件处置中快速遏制威胁并动态调整防护。',
      'zh-TW': '在事件處置中快速遏制威脅並動態調整防護。',
    },
    'Restore service and remediate the root cause.': {
      'zh-CN': '恢复服务并修复根因。',
      'zh-TW': '恢復服務並修復根因。',
    },
    'Network and Application Firewalls': { 'zh-CN': '网络与应用防火墙', 'zh-TW': '網路與應用防火牆' },
    'Inventory of every team, project, deployment, and agent.': {
      'zh-CN': '覆盖每个团队、项目、部署与智能体的清单。',
      'zh-TW': '涵蓋每個團隊、專案、部署與智慧代理的清單。',
    },

    // ── 四段式能力标签与按钮 ──
    'Detect': { 'zh-CN': '检测', 'zh-TW': '偵測' },
    'Identify': { 'zh-CN': '识别', 'zh-TW': '辨識' },
    'Protect': { 'zh-CN': '防护', 'zh-TW': '防護' },
    'Govern': { 'zh-CN': '治理', 'zh-TW': '治理' },
    'Respond': { 'zh-CN': '响应', 'zh-TW': '回應' },
    'Recover': { 'zh-CN': '恢复', 'zh-TW': '恢復' },
    'Execute': { 'zh-CN': '执行', 'zh-TW': '執行' },
    'Run': { 'zh-CN': '运行', 'zh-TW': '執行' },
    'Explore now': { 'zh-CN': '立即探索', 'zh-TW': '立即探索' },
    'View how': { 'zh-CN': '查看方式', 'zh-TW': '查看方式' },
    'View all templates': { 'zh-CN': '查看全部模板', 'zh-TW': '查看全部範本' },
    'Create Sandbox': { 'zh-CN': '创建沙箱', 'zh-TW': '建立沙箱' },
    'Get Sandbox URL': { 'zh-CN': '获取沙箱 URL', 'zh-TW': '取得沙箱 URL' },
    'Upload files': { 'zh-CN': '上传文件', 'zh-TW': '上傳檔案' },
    'Copy command': { 'zh-CN': '复制命令', 'zh-TW': '複製指令' },
    'Summarize the Q3 launch doc': { 'zh-CN': '总结 Q3 发布文档', 'zh-TW': '摘要 Q3 發布文件' },
    'Pulled 4 pages from your Notion workspace.': {
      'zh-CN': '已从你的 Notion 工作区拉取 4 个页面。',
      'zh-TW': '已從你的 Notion 工作區拉取 4 個頁面。',
    },

    // ── 无障碍标签 ──
    'Agent actions': { 'zh-CN': '智能体操作', 'zh-TW': '智慧代理動作' },
    'Agent message': { 'zh-CN': '智能体消息', 'zh-TW': '智慧代理訊息' },
    'User message': { 'zh-CN': '用户消息', 'zh-TW': '使用者訊息' },

    // ── 客户证言署名（职位可译，品牌名保留） ──
    'Co-Founder & CTO, Leonardo.Ai': { 'zh-CN': '联合创始人兼 CTO，Leonardo.Ai', 'zh-TW': '共同創辦人暨技術長，Leonardo.Ai' },

    // ── 首屏插画的无障碍描述 ──
    '3 sequentially growing orbit rings with icons of various AI vendors on each ring. The Vercel logo is centered on the inner most ring, emphasising the Vercel AI Marketplace.': {
      'zh-CN': '三个依次扩大的轨道环，每环上分布着各家 AI 厂商的图标。Vercel 标志位于最内环中央，突出 Vercel AI 市场。',
      'zh-TW': '三個依序擴大的軌道環，每環上分布著各家 AI 廠商的圖示。Vercel 標誌位於最內環中央，突顯 Vercel AI 市集。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
