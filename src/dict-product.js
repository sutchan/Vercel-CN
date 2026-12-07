/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：平台与产品术语
 * path: src/dict-product.js
 * version: 0.29.1
 *
 * 覆盖 Microfrontends、Sandbox、Workflows、Flags 等产品与市场文案。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 平台与产品 ──
    'Microfrontends': { 'zh-CN': '微前端', 'zh-TW': '微前端' },
    'Sandbox': { 'zh-CN': '沙箱', 'zh-TW': '沙箱' },
    'Sandboxes': { 'zh-CN': '沙箱', 'zh-TW': '沙箱' },
    'Rolling Releases': { 'zh-CN': '滚动发布', 'zh-TW': '滾動發布' },
    'Queues': { 'zh-CN': '队列', 'zh-TW': '佇列' },
    'Workflows': { 'zh-CN': '工作流', 'zh-TW': '工作流程' },
    'Workflow': { 'zh-CN': '工作流', 'zh-TW': '工作流程' },
    'Daemons': { 'zh-CN': '守护进程', 'zh-TW': '守護程序' },
    'Notebooks': { 'zh-CN': '笔记本', 'zh-TW': '筆記本' },
    'Flags': { 'zh-CN': '功能开关', 'zh-TW': '功能開關' },
    'Feature Flags': { 'zh-CN': '功能开关', 'zh-TW': '功能開關' },
    'Flags Explorer': { 'zh-CN': '功能开关查看器', 'zh-TW': '功能開關檢視器' },
    'Experiments': { 'zh-CN': '实验', 'zh-TW': '實驗' },
    'Agent Runs': { 'zh-CN': '智能体运行', 'zh-TW': '智慧代理執行' },
    'AI Traffic': { 'zh-CN': 'AI 流量', 'zh-TW': 'AI 流量' },
    'Vercel Plugin': { 'zh-CN': 'Vercel 插件', 'zh-TW': 'Vercel 外掛' },
    'Agent Skills': { 'zh-CN': '智能体技能', 'zh-TW': '智慧代理技能' },
    'Agent Prompt': { 'zh-CN': '智能体提示词', 'zh-TW': '智慧代理提示詞' },
    'Onboard Your Agent': { 'zh-CN': '接入你的智能体', 'zh-TW': '接入你的智慧代理' },
    'Paste to Your Agent': { 'zh-CN': '粘贴到你的智能体', 'zh-TW': '貼到你的智慧代理' },
    'Waiting for Your Agent': { 'zh-CN': '等待你的智能体', 'zh-TW': '等待你的智慧代理' },
    'Agent Onboarded': { 'zh-CN': '智能体已接入', 'zh-TW': '智慧代理已接入' },
    'Agent may make mistakes. Verify all outputs.': { 'zh-CN': '智能体可能会出错，请核实所有输出。', 'zh-TW': '智慧代理可能會出錯，請核實所有輸出。' },
    'No usage this cycle': { 'zh-CN': '本周期无用量', 'zh-TW': '本週期無用量' },
    'Usage Dashboard': { 'zh-CN': '用量仪表盘', 'zh-TW': '用量儀表板' },
    'Projects Dashboard': { 'zh-CN': '项目仪表盘', 'zh-TW': '專案儀表板' },
    'Home Page': { 'zh-CN': '主页', 'zh-TW': '首頁' },
    'Custom Metrics': { 'zh-CN': '自定义指标', 'zh-TW': '自訂指標' },
    'Monitoring': { 'zh-CN': '监控', 'zh-TW': '監控' },
    'Compute': { 'zh-CN': '计算', 'zh-TW': '運算' },
    'Schedules': { 'zh-CN': '调度', 'zh-TW': '排程' },
    'External APIs': { 'zh-CN': '外部 API', 'zh-TW': '外部 API' },
    'CDN Requests': { 'zh-CN': 'CDN 请求', 'zh-TW': 'CDN 請求' },
    'Fast Data Transfer': { 'zh-CN': '快速数据传输', 'zh-TW': '快速資料傳輸' },
    'Image Optimization': { 'zh-CN': '图像优化', 'zh-TW': '圖像最佳化' },
    'External Origins': { 'zh-CN': '外部源站', 'zh-TW': '外部來源' },
    'Images': { 'zh-CN': '图像', 'zh-TW': '圖像' },
    'Global Config': { 'zh-CN': '全局配置', 'zh-TW': '全域設定' },
    'Container Images': { 'zh-CN': '容器镜像', 'zh-TW': '容器映像' },
    'Container Registry': { 'zh-CN': '容器镜像仓库', 'zh-TW': '容器映像倉庫' },
    'Runtime Cache': { 'zh-CN': '运行时缓存', 'zh-TW': '執行階段快取' },
    'Build Diagnostics': { 'zh-CN': '构建诊断', 'zh-TW': '構建診斷' },
    'Early Access': { 'zh-CN': '抢先体验', 'zh-TW': '搶先體驗' },
    'Services': { 'zh-CN': '服务', 'zh-TW': '服務' },
    'Image Editor': { 'zh-CN': '图像编辑器', 'zh-TW': '圖像編輯器' },
    'Mini Game': { 'zh-CN': '小游戏', 'zh-TW': '小遊戲' },
    'Finance Calculator': { 'zh-CN': '财务计算器', 'zh-TW': '財務計算器' },
    'Contact Form': { 'zh-CN': '联系表单', 'zh-TW': '聯絡表單' },
    'Build an agent': { 'zh-CN': '构建智能体', 'zh-TW': '構建智慧代理' },
    'Vercel Marketplace': { 'zh-CN': 'Vercel 应用市场', 'zh-TW': 'Vercel 應用市場' },
    'Loading integrations…': { 'zh-CN': '正在加载集成…', 'zh-TW': '正在載入整合…' },
    'Native integrations': { 'zh-CN': '原生集成', 'zh-TW': '原生整合' },
    'External integrations': { 'zh-CN': '外部集成', 'zh-TW': '外部整合' },
    'Request an Integration': { 'zh-CN': '申请集成', 'zh-TW': '申請整合' },
    'Searching': { 'zh-CN': '搜索中', 'zh-TW': '搜尋中' },
    'Loading status…': { 'zh-CN': '正在加载状态…', 'zh-TW': '正在載入狀態…' },

    // ── Tips 推荐卡片 ──
    'Quick Navigation': { 'zh-CN': '快速导航', 'zh-TW': '快速導覽' },
    'Try Vercel Flags': { 'zh-CN': '试用 Vercel Flags', 'zh-TW': '試用 Vercel Flags' },
    'to find anything in the dashboard.': {
      'zh-CN': '即可在仪表盘中查找任何内容。',
      'zh-TW': '即可在儀表板中尋找任何內容。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
