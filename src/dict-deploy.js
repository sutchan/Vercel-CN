/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：部署详情页
 * path: src/dict-deploy.js
 * version: 0.30.0
 *
 * 覆盖部署详情页（Deployment Details）、部署设置推荐项、活跃分支空态与工具栏二维码弹窗的摘要、静态资源、部署检查、
 * 自定义域名提示与底部能力卡片，以及新建项目多服务导入页表单与操作。带计数的资源徽标由 dict-patterns 规则处理。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 页头与摘要 ──
    'Deployment Details': { 'zh-CN': '部署详情', 'zh-TW': '部署詳情' },
    'Latest': { 'zh-CN': '最新', 'zh-TW': '最新' },
    'Current': { 'zh-CN': '当前', 'zh-TW': '目前' },
    'Deployment Summary': { 'zh-CN': '部署摘要', 'zh-TW': '部署摘要' },
    'Static Assets': { 'zh-CN': '静态资源', 'zh-TW': '靜態資源' },

    // ── 部署检查 ──
    'Deployment Checks': { 'zh-CN': '部署检查', 'zh-TW': '部署檢查' },
    'No checks configured': { 'zh-CN': '未配置检查', 'zh-TW': '尚未設定檢查' },
    'Use events or statuses from your checks provider to determine when a deployment is promoted to Production.': {
      'zh-CN': '使用检查服务商的事件或状态，判断部署何时升级到正式环境。',
      'zh-TW': '使用檢查服務商的事件或狀態，判斷部署何時升級至正式環境。',
    },
    'Add Checks': { 'zh-CN': '添加检查', 'zh-TW': '新增檢查' },
    'Define checks needed to promote a deployment to production.': {
      'zh-CN': '定义将部署提升到生产环境所需的检查。',
      'zh-TW': '定義將部署提升至正式環境所需的檢查。',
    },
    'Not Enabled': { 'zh-CN': '未启用', 'zh-TW': '未啟用' },

    // ── 自定义域名 ──
    'Assigning Custom Domains': { 'zh-CN': '分配自定义域名', 'zh-TW': '指派自訂網域' },

    // ── 底部能力卡片 ──
    'View and debug runtime logs & errors': { 'zh-CN': '查看并调试运行时日志与错误', 'zh-TW': '檢視並偵錯執行階段日誌與錯誤' },
    'Monitor app health & performance': { 'zh-CN': '监控应用健康与性能', 'zh-TW': '監控應用程式健康與效能' },
    'Performance metrics from real users': { 'zh-CN': '来自真实用户的性能指标', 'zh-TW': '來自真實使用者的效能指標' },
    'Analyze visitors & traffic in real-time': { 'zh-CN': '实时分析访客与流量', 'zh-TW': '即時分析訪客與流量' },

    // ── 部署设置推荐项 ──
    'Recommendations': { 'zh-CN': '建议', 'zh-TW': '建議' },
    'Build Multiple Deployments Simultaneously': { 'zh-CN': '同时构建多个部署', 'zh-TW': '同時建置多個部署' },
    'Never wait for a queued build.': { 'zh-CN': '无需等待排队中的构建。', 'zh-TW': '無需等待佇列中的建置。' },
    'Prevent Frontend-Backend Mismatches': { 'zh-CN': '防止前后端不匹配', 'zh-TW': '防止前後端不匹配' },
    'Automatically sync client and server versions to avoid deployment conflicts.': {
      'zh-CN': '自动同步客户端与服务端版本，避免部署冲突。',
      'zh-TW': '自動同步用戶端與伺服器版本，避免部署衝突。',
    },
    'Prioritize Production Builds': { 'zh-CN': '优先生产构建', 'zh-TW': '優先正式建置' },
    'To update your Production Deployment, push to the main branch.': {
      'zh-CN': '要更新生产部署，请推送到 main 分支。',
      'zh-TW': '若要更新正式部署，請推送到 main 分支。',
    },
    'To update your Production Deployment, push to the': {
      'zh-CN': '要更新生产部署，请推送到',
      'zh-TW': '若要更新正式部署，請推送到',
    },
    'branch.': { 'zh-CN': '分支。', 'zh-TW': '分支。' },
    'Add Custom Domain': { 'zh-CN': '添加自定义域名', 'zh-TW': '新增自訂網域' },
    'Enable Web Analytics': { 'zh-CN': '启用网站分析', 'zh-TW': '啟用網站分析' },
    'Upgrade to Speed Insights Plus': { 'zh-CN': '升级到 Speed Insights Plus', 'zh-TW': '升級至 Speed Insights Plus' },
    'Set Up Bot Management': { 'zh-CN': '设置机器人管理', 'zh-TW': '設定機器人管理' },

    // ── 活跃分支空态 ──
    'Active Branches': { 'zh-CN': '活跃分支', 'zh-TW': '活躍分支' },
    'No Active Branches': { 'zh-CN': '暂无活跃分支', 'zh-TW': '尚無活躍分支' },
    'Commit using our Git connections.': { 'zh-CN': '通过 Git 连接提交。', 'zh-TW': '透過 Git 連線提交。' },

    // ── 工具栏二维码弹窗 ──
    'Visit with Toolbar': { 'zh-CN': '用工具栏访问', 'zh-TW': '透過工具列造訪' },
    'Scan this QR code to open with the toolbar on a different device.': {
      'zh-CN': '扫描此二维码，在其他设备上打开工具栏。',
      'zh-TW': '掃描此 QR Code，在其他裝置上開啟工具列。',
    },
    'Get easy access to the toolbar on your production deployments:': {
      'zh-CN': '轻松访问生产部署上的工具栏：',
      'zh-TW': '輕鬆存取正式部署上的工具列：',
    },
    'Install Extension': { 'zh-CN': '安装扩展程序', 'zh-TW': '安裝擴充功能' },

    // ── Tips 推荐卡片：Chrome 扩展 ──
    'Vercel Chrome Extension': { 'zh-CN': 'Vercel Chrome 扩展', 'zh-TW': 'Vercel Chrome 擴充功能' },
    'Install the Chrome extension to get Vercel Toolbar on your production site.': {
      'zh-CN': '安装 Chrome 扩展，在生产站点上使用 Vercel 工具栏。',
      'zh-TW': '安裝 Chrome 擴充功能，在生產網站上使用 Vercel 工具列。',
    },

    // ── 新建项目多服务导入 ──
    'Importing from GitHub': { 'zh-CN': '正在从 GitHub 导入', 'zh-TW': '正從 GitHub 匯入' },
    'Vercel Team': { 'zh-CN': 'Vercel 团队', 'zh-TW': 'Vercel 團隊' },
    'Application Preset': { 'zh-CN': '应用预设', 'zh-TW': '應用程式預設' },
    'Import single project': { 'zh-CN': '导入单个项目', 'zh-TW': '匯入單一專案' },
    'Import multi-service project': { 'zh-CN': '导入多服务项目', 'zh-TW': '匯入多服務專案' },
    'Copy prompt': { 'zh-CN': '复制提示词', 'zh-TW': '複製提示詞' },
    'Import a different Git Repository': { 'zh-CN': '导入其他 Git 仓库', 'zh-TW': '匯入其他 Git 儲存庫' },
    'Browse Templates': { 'zh-CN': '浏览模板', 'zh-TW': '瀏覽範本' },
    'Choose where you want to create the project and give it a name.': {
      'zh-CN': '选择要创建项目的位置并为其命名。',
      'zh-TW': '選擇要建立專案的位置並為其命名。',
    },
    'Multiple applications detected in this directory. They can be imported as standalone projects or grouped into a single project using': {
      'zh-CN': '在此目录中检测到多个应用。它们可以作为独立项目导入，或通过',
      'zh-TW': '在此目錄中偵測到多個應用程式。它們可作為獨立專案匯入，或透過',
    },
    'This repository needs a vercel.json to configure its services before it can be deployed. Use the agent prompt below to get started.': {
      'zh-CN': '此仓库在部署前需要一个 vercel.json 来配置其服务。可使用下方的智能体提示词开始。',
      'zh-TW': '此儲存庫在部署前需要一個 vercel.json 來設定其服務。可使用下方的智慧代理提示詞開始。',
    },
    "Once you're ready, start deploying to see the progress here...": {
      'zh-CN': '准备好后即可开始部署，在此查看进度…',
      'zh-TW': '準備好後即可開始部署，在此檢視進度…',
    },

    // ── 部署中状态 ──
    'Build and Output Settings': { 'zh-CN': '构建与输出设置', 'zh-TW': '建置與輸出設定' },
    'Deploying': { 'zh-CN': '部署中', 'zh-TW': '部署中' },
    'Deployment queued...': { 'zh-CN': '部署排队中…', 'zh-TW': '部署佇列中…' },
    'Tip: Share previews with clients behind a password with': {
      'zh-CN': '提示：与客户分享预览，可通过',
      'zh-TW': '提示：與客戶分享預覽，可透過',
    },

    // ── 部署成功结果页 ──
    'Deployed to Production': { 'zh-CN': '已部署到生产环境', 'zh-TW': '已部署至正式環境' },
    'You deployed a new project to': {
      'zh-CN': '你已将新项目部署到',
      'zh-TW': '你已將新專案部署到',
    },
    'in 1 minute.': { 'zh-CN': '，耗时 1 分钟。', 'zh-TW': '，耗時 1 分鐘。' },
    'Continue to': { 'zh-CN': '继续前往', 'zh-TW': '繼續前往' },
    'Add a Custom Domain to your project.': {
      'zh-CN': '为你的项目添加自定义域名。',
      'zh-TW': '為你的專案新增自訂網域。',
    },
    'Enable Speed Insights': { 'zh-CN': '启用速度分析', 'zh-TW': '啟用速度分析' },
    'Track how visitors experience your site over time.': {
      'zh-CN': '跟踪访客随时间对网站的使用体验。',
      'zh-TW': '追蹤訪客隨時間對網站的使用體驗。',
    },
    'Make Your Agent a Vercel Expert': {
      'zh-CN': '让你的智能体成为 Vercel 专家',
      'zh-TW': '讓你的智慧代理成為 Vercel 專家',
    },
    'Paste this prompt into Claude Code, Codex, or Cursor to set up Vercel.': {
      'zh-CN': '将此提示词粘贴到 Claude Code、Codex 或 Cursor，以完成 Vercel 设置。',
      'zh-TW': '將此提示詞貼上到 Claude Code、Codex 或 Cursor，以完成 Vercel 設定。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
