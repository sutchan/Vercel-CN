/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：函数 / 运行时 / 构建限制
 * path: src/dict-functions.js
 * version: 0.45.0
 *
 * 覆盖 Serverless / Edge Functions、执行与请求指标、构建配置、并发、缓存、CI 设置、AI Gateway 入门与 Token Pass 等。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 函数类型 ──
    'Functions': { 'zh-CN': '函数', 'zh-TW': '函式' },
    'Function': { 'zh-CN': '函数', 'zh-TW': '函式' },
    'Serverless': { 'zh-CN': '无服务器', 'zh-TW': '無伺服器' },
    'Serverless Functions': { 'zh-CN': '无服务器函数', 'zh-TW': '無伺服器函式' },
    'Serverless Function': { 'zh-CN': '无服务器函数', 'zh-TW': '無伺服器函式' },
    'Edge Functions': { 'zh-CN': '边缘函数', 'zh-TW': '邊緣函式' },
    'Edge Function': { 'zh-CN': '边缘函数', 'zh-TW': '邊緣函式' },
    'Middleware': { 'zh-CN': '中间件', 'zh-TW': '中介層' },
    'Streaming': { 'zh-CN': '流式传输', 'zh-TW': '串流' },

    // ── 执行与指标 ──
    'Runtime': { 'zh-CN': '运行时', 'zh-TW': '執行階段' },
    'Execution': { 'zh-CN': '执行', 'zh-TW': '執行' },
    'Timeout': { 'zh-CN': '超时', 'zh-TW': '逾時' },
    'Max Duration': { 'zh-CN': '最长执行时间', 'zh-TW': '最長執行時間' },
    'Concurrency': { 'zh-CN': '并发', 'zh-TW': '並行' },
    'Cold Start': { 'zh-CN': '冷启动', 'zh-TW': '冷啟動' },
    'Memory': { 'zh-CN': '内存', 'zh-TW': '記憶體' },
    'Invocations': { 'zh-CN': '调用次数', 'zh-TW': '呼叫次數' },
    'Invocation': { 'zh-CN': '调用', 'zh-TW': '呼叫' },
    'Function Invocations': { 'zh-CN': '函数调用', 'zh-TW': '函式呼叫' },
    'Function Duration': { 'zh-CN': '函数耗时', 'zh-TW': '函式耗時' },
    'Limits': { 'zh-CN': '限制', 'zh-TW': '限制' },

    // ── 请求 / 响应 ──
    'Request': { 'zh-CN': '请求', 'zh-TW': '請求' },
    'Response': { 'zh-CN': '响应', 'zh-TW': '回應' },
    'Headers': { 'zh-CN': '标头', 'zh-TW': '標頭' },
    'Status Code': { 'zh-CN': '状态码', 'zh-TW': '狀態碼' },
    'Payload': { 'zh-CN': '载荷', 'zh-TW': '承載資料' },

    // ── 区域与网络 ──
    'Edge': { 'zh-CN': '边缘', 'zh-TW': '邊緣' },
    'Edge Network': { 'zh-CN': '边缘网络', 'zh-TW': '邊緣網路' },
    'Region': { 'zh-CN': '区域', 'zh-TW': '區域' },
    'Regions': { 'zh-CN': '区域', 'zh-TW': '區域' },
    'Primary Region': { 'zh-CN': '主区域', 'zh-TW': '主要區域' },
    'Function Region': { 'zh-CN': '函数区域', 'zh-TW': '函式區域' },

    // ── 运行时设置 ──
    'Runtime Settings': { 'zh-CN': '运行时设置', 'zh-TW': '執行階段設定' },
    'Fluid Compute': { 'zh-CN': 'Fluid Compute', 'zh-TW': 'Fluid Compute' },
    'Function CPU': { 'zh-CN': '函数 CPU', 'zh-TW': '函式 CPU' },
    'Standard': { 'zh-CN': '标准', 'zh-TW': '標準' },
    'Standard Protection': { 'zh-CN': '标准保护', 'zh-TW': '標準保護' },
    'Skew Protection': { 'zh-CN': '版本偏移保护', 'zh-TW': '版本偏移保護' },
    '8 GB Memory': { 'zh-CN': '8 GB 内存', 'zh-TW': '8 GB 記憶體' },
    '2 GB Memory': { 'zh-CN': '2 GB 内存', 'zh-TW': '2 GB 記憶體' },

    // ── 函数设置页：区域 ──
    'Europe': { 'zh-CN': '欧洲', 'zh-TW': '歐洲' },
    'North America': { 'zh-CN': '北美', 'zh-TW': '北美' },
    'South America': { 'zh-CN': '南美', 'zh-TW': '南美' },
    'Asia Pacific': { 'zh-CN': '亚太', 'zh-TW': '亞太' },
    'Africa': { 'zh-CN': '非洲', 'zh-TW': '非洲' },
    'Middle East': { 'zh-CN': '中东', 'zh-TW': '中東' },
    'Function Regions': { 'zh-CN': '函数区域', 'zh-TW': '函式區域' },

    // ── 构建与缓存 ──
    'Build': { 'zh-CN': '构建', 'zh-TW': '構建' },
    'Build & Deployment': { 'zh-CN': '构建与部署', 'zh-TW': '構建與部署' },
    'Monorepo': { 'zh-CN': '单一仓库', 'zh-TW': '單一儲存庫' },
    'Package Manager': { 'zh-CN': '包管理器', 'zh-TW': '套件管理器' },
    'Dependencies': { 'zh-CN': '依赖', 'zh-TW': '相依套件' },
    'Lockfile': { 'zh-CN': '锁文件', 'zh-TW': '鎖定檔' },
    'Cache': { 'zh-CN': '缓存', 'zh-TW': '快取' },
    'Cache Hit': { 'zh-CN': '缓存命中', 'zh-TW': '快取命中' },
    'Cache Miss': { 'zh-CN': '缓存未命中', 'zh-TW': '快取未命中' },
    'Data Cache': { 'zh-CN': '数据缓存', 'zh-TW': '資料快取' },

    // ── 构建机器与并发 ──
    'Build Machines': { 'zh-CN': '构建机器', 'zh-TW': '構建機器' },
    "Choose your team's default build machine for new projects.": { 'zh-CN': '为新项目选择团队默认构建机器。', 'zh-TW': '為新專案選擇團隊預設構建機器。' },
    'Upgrade to the Pro Plan to set Elastic or Turbo as the default machine for your team.': { 'zh-CN': '升级到 Pro 方案后，可为团队将 Elastic 或 Turbo 设为默认机器。', 'zh-TW': '升級至 Pro 方案後，可為團隊將 Elastic 或 Turbo 設為預設機器。' },
    'Choose your build settings and resources.': { 'zh-CN': '选择你的构建设置与资源。', 'zh-TW': '選擇你的建置設定與資源。' },
    'Upgrade to the Pro Plan to set Elastic or Turbo as the build machine for this project.': {
      'zh-CN': '升级到 Pro 方案后，可为项目将 Elastic 或 Turbo 设为构建机器。',
      'zh-TW': '升級至 Pro 方案後，可為專案將 Elastic 或 Turbo 設為建置機器。',
    },
    'Custom Machine': { 'zh-CN': '自定义机器', 'zh-TW': '自訂機器' },
    'Your next deployment will build with a Basic machine.': {
      'zh-CN': '你的下一次部署将使用 Basic 机器构建。',
      'zh-TW': '你的下一次部署將使用 Basic 機器建置。',
    },
    'build machine types': { 'zh-CN': '构建机器类型', 'zh-TW': '建置機器類型' },
    'Basic': { 'zh-CN': 'Basic', 'zh-TW': 'Basic' },
    '2 vCPUs and 8 GB memory, cost-effective builds for smaller projects': { 'zh-CN': '2 vCPU 与 8 GB 内存，适合较小项目的高性价比构建。', 'zh-TW': '2 vCPU 與 8 GB 記憶體，適合較小專案的高性價比構建。' },
    'or learn more about': { 'zh-CN': '或了解更多关于', 'zh-TW': '或進一步瞭解' },
    'On-Demand Concurrent Builds': { 'zh-CN': '按需并发构建', 'zh-TW': '按需並行構建' },
    'Skip the build queue to run deployments in parallel. Usage costs apply per build minute.': { 'zh-CN': '跳过构建队列以并行运行部署。用量按构建分钟计费。', 'zh-TW': '略過構建佇列以平行執行部署。用量按構建分鐘計費。' },
    'Run All Builds Immediately': { 'zh-CN': '立即运行所有构建', 'zh-TW': '立即執行所有構建' },
    'All builds skip the queue and run in parallel.': { 'zh-CN': '所有构建将跳过队列并并行运行。', 'zh-TW': '所有構建將略過佇列並平行執行。' },
    'Run up to One Build per Branch': { 'zh-CN': '每个分支最多运行一个构建', 'zh-TW': '每個分支最多執行一個構建' },
    'One build per branch at a time. Branches run in parallel.': { 'zh-CN': '每个分支一次运行一个构建。分支之间并行运行。', 'zh-TW': '每個分支一次執行一個構建。分支之間平行執行。' },
    'Disable On-Demand Concurrent Builds': { 'zh-CN': '禁用按需并发构建', 'zh-TW': '停用按需並行構建' },
    'Run one build at a time. Others queue.': { 'zh-CN': '一次运行一个构建，其余排队。', 'zh-TW': '一次執行一個構建，其餘排入佇列。' },
    'Skip the build queue and build deployments immediately. Usage costs apply per build minute.': {
      'zh-CN': '跳过构建队列并立即构建部署。用量按构建分钟计费。',
      'zh-TW': '略過建置佇列並立即建置部署。用量按建置分鐘計費。',
    },
    'Skip the queue for all builds': { 'zh-CN': '所有构建均跳过队列', 'zh-TW': '所有建置皆略過佇列' },
    'New deployments within a branch are queued': { 'zh-CN': '分支内的新部署排队等待', 'zh-TW': '分支內的新部署排入佇列' },
    'Builds are queued, maximum of one at a time': { 'zh-CN': '构建排队，每次最多一个', 'zh-TW': '建置排入佇列，每次最多一個' },
    'Immediate': { 'zh-CN': '立即', 'zh-TW': '立即' },
    'Per Branch': { 'zh-CN': '按分支', 'zh-TW': '按分支' },
    'Learn more about On-Demand Concurrent Builds': { 'zh-CN': '了解按需并发构建详情', 'zh-TW': '進一步瞭解按需並行構建' },

    // ── 远程缓存 ──
    'Remote Caching': { 'zh-CN': '远程缓存', 'zh-TW': '遠端快取' },
    'Speed up builds by sharing a cache across your team.': { 'zh-CN': '在团队内共享缓存以加快构建。', 'zh-TW': '在團隊內共享快取以加快構建。' },
    'Builds, tests, and lints reuse cached results from your team and CI.': { 'zh-CN': '构建、测试与 lint 可复用团队和 CI 的缓存结果。', 'zh-TW': '構建、測試與 lint 可重複使用團隊和 CI 的快取結果。' },
    'Clear Remote Cache': { 'zh-CN': '清除远程缓存', 'zh-TW': '清除遠端快取' },
    "Delete all cached artifacts in your team's": { 'zh-CN': '删除团队的所有缓存产物', 'zh-TW': '刪除團隊的所有快取產物' },
    'Learn more about Remote Caching': { 'zh-CN': '了解远程缓存详情', 'zh-TW': '進一步瞭解遠端快取' },

    // ── CI 设置 ──
    'Set Up Vercel CI': { 'zh-CN': '设置 Vercel CI', 'zh-TW': '設定 Vercel CI' },
    'Add Filter': { 'zh-CN': '添加筛选器', 'zh-TW': '新增篩選器' },
    'Choose a repository, analyze its Turbo tasks, and create a setup pull request.': {
      'zh-CN': '选择一个仓库，分析其 Turbo 任务，并创建设置拉取请求。',
      'zh-TW': '選擇一個儲存庫，分析其 Turbo 任務，並建立設定拉取請求。',
    },
    'Set Up Repository': { 'zh-CN': '设置仓库', 'zh-TW': '設定儲存庫' },
    'Set Up Manually': { 'zh-CN': '手动设置', 'zh-TW': '手動設定' },
    'Choose how to set up Vercel CI. Both methods end with a pull request for you to merge.': {
      'zh-CN': '选择如何设置 Vercel CI。两种方式最终都会生成一个拉取请求，供你合并。',
      'zh-TW': '選擇如何設定 Vercel CI。兩種方式最終都會產生一個拉取請求，供你合併。',
    },
    'With an Agent': { 'zh-CN': '通过智能体', 'zh-TW': '透過智慧代理' },
    'Install the Vercel CI skill in your repository, then ask your coding agent to set up Vercel CI.': {
      'zh-CN': '在仓库中安装 Vercel CI 技能，然后让你的编码智能体设置 Vercel CI。',
      'zh-TW': '在儲存庫中安裝 Vercel CI 技能，然後請你的編碼智慧代理設定 Vercel CI。',
    },
    'Manually': { 'zh-CN': '手动', 'zh-TW': '手動' },
    'Choose tasks and Shared Environment Variables step by step.': {
      'zh-CN': '逐步选择任务和共享环境变量。',
      'zh-TW': '逐步選擇任務與共用環境變數。',
    },
    'Start Setup': { 'zh-CN': '开始设置', 'zh-TW': '開始設定' },

    // ── AI Gateway 入门 ──
    'Get Started with AI Gateway': { 'zh-CN': '开始使用 AI Gateway', 'zh-TW': '開始使用 AI Gateway' },
    'Create an API Key': { 'zh-CN': '创建 API 密钥', 'zh-TW': '建立 API 金鑰' },
    'Create a New Key': { 'zh-CN': '创建新密钥', 'zh-TW': '建立新金鑰' },
    'Buy Paid AI Gateway Credit': { 'zh-CN': '购买付费 AI Gateway 额度', 'zh-TW': '購買付費 AI Gateway 額度' },
    'Use Free AI Gateway Credit': { 'zh-CN': '使用免费 AI Gateway 额度', 'zh-TW': '使用免費 AI Gateway 額度' },
    '$0.00 Credit': { 'zh-CN': '$0.00 额度', 'zh-TW': '$0.00 額度' },
    'Free AI Gateway Credit includes $5 each month for a limited set of models, with rate limits.': {
      'zh-CN': '免费 AI Gateway 额度每月含 $5，仅限部分模型且受速率限制。',
      'zh-TW': '免費 AI Gateway 額度每月含 $5，僅限部分模型且受速率限制。',
    },
    'to access all available models. Card verification is required, but your card won\'t be charged.': {
      'zh-CN': '即可访问所有可用模型。需验证卡片，但不会向你的卡片扣费。',
      'zh-TW': '即可存取所有可用模型。需驗證卡片，但不會向你的卡片收費。',
    },
    'Export Your API Key': { 'zh-CN': '导出你的 API 密钥', 'zh-TW': '匯出你的 API 金鑰' },
    'Terminal': { 'zh-CN': '终端', 'zh-TW': '終端機' },
    'Make Your First Request': { 'zh-CN': '发起你的第一个请求', 'zh-TW': '發出你的第一個請求' },
    'View all supported models': { 'zh-CN': '查看所有受支持的模型', 'zh-TW': '檢視所有支援的模型' },
    'Coding Agents': { 'zh-CN': '编码智能体', 'zh-TW': '編碼智慧代理' },
    'Start with the Eve Chat Template': { 'zh-CN': '从 Eve 聊天模板开始', 'zh-TW': '從 Eve 聊天範本開始' },
    'AI Gateway for Claude Code': { 'zh-CN': '面向 Claude Code 的 AI Gateway', 'zh-TW': '適用於 Claude Code 的 AI Gateway' },
    'Use 400+ AI models with zero markup through Vercel AI Gateway.': {
      'zh-CN': '通过 Vercel AI Gateway 以零加价使用 400 多个 AI 模型。',
      'zh-TW': '透過 Vercel AI Gateway 以零加價使用 400 多個 AI 模型。',
    },
    'Use AI Gateway as your Claude Code provider for automatic failover and zero downtime.': {
      'zh-CN': '将 AI Gateway 用作 Claude Code 服务商，实现自动故障转移与零停机。',
      'zh-TW': '將 AI Gateway 作為 Claude Code 服務商，實現自動容錯移轉與零停機。',
    },

    // ── Token Pass ──
    'Pay $30/mo. Get $150/mo.': { 'zh-CN': '支付 $30/月，获得 $150/月。', 'zh-TW': '支付 $30/月，獲得 $150/月。' },
    'Zero data retention on every request': { 'zh-CN': '每次请求均不保留数据', 'zh-TW': '每次請求皆不保留資料' },
    'Works in fx, Claude Code, Codex, Cline, and OpenCode': {
      'zh-CN': '适用于 fx、Claude Code、Codex、Cline 与 OpenCode',
      'zh-TW': '適用於 fx、Claude Code、Codex、Cline 與 OpenCode',
    },
    'More models coming soon...': { 'zh-CN': '更多模型即将推出...', 'zh-TW': '更多模型即將推出...' },
    'Token Pass is available on Pro teams.': { 'zh-CN': 'Token Pass 面向 Pro 团队提供。', 'zh-TW': 'Token Pass 適用於 Pro 團隊。' },
    'Upgrade and Get Token Pass': { 'zh-CN': '升级并获取 Token Pass', 'zh-TW': '升級並取得 Token Pass' },
    'More Tokens with Token Pass': { 'zh-CN': '用 Token Pass 获得更多 Token', 'zh-TW': '用 Token Pass 獲得更多 Token' },
    'Est. 10x more tokens': { 'zh-CN': '预计多 10 倍 Token', 'zh-TW': '預估多 10 倍 Token' },
    'Est. 5x more tokens': { 'zh-CN': '预计多 5 倍 Token', 'zh-TW': '預估多 5 倍 Token' },
  });
})((window.VercelCN = window.VercelCN || {}));
