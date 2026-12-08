/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：平台与产品术语
 * path: src/dict/product.js
 * version: 0.45.2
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

    // ── 沙箱区域设置 ──
    'Sandbox Regions': { 'zh-CN': '沙箱区域', 'zh-TW': '沙箱區域' },
    "This is the region on Vercel's network that sandboxes created by this project will run in by default. It should be close to any data source that your sandboxes query.": {
      'zh-CN': '这是 Vercel 网络上本项目创建的沙箱默认运行所在的区域。应尽量靠近沙箱查询的数据源。',
      'zh-TW': '這是 Vercel 網路上本專案建立的沙箱預設執行所在的區域。應盡量靠近沙箱查詢的資料來源。',
    },
    'Sandboxes can use snapshots and Drives from the same region. After changing the main region, snapshots and drives that are not available in it cannot be used to create or resume sandboxes.': {
      'zh-CN': '沙箱只能使用同一区域内的快照与 Drives。更改主区域后，该区域内不可用的快照与 Drives 将无法用于创建或恢复沙箱。',
      'zh-TW': '沙箱只能使用同一區域內的快照與 Drives。變更主要區域後，該區域內不可用的快照與 Drives 將無法用於建立或還原沙箱。',
    },
    'Main region': { 'zh-CN': '主区域', 'zh-TW': '主要區域' },
    'Fallback regions': { 'zh-CN': '备用区域', 'zh-TW': '備用區域' },
    'Sandboxes fall back to these regions when the main region is unavailable.': {
      'zh-CN': '主区域不可用时，沙箱将回退到这些区域。',
      'zh-TW': '主要區域無法使用時，沙箱將退回這些區域。',
    },
    'Fallback regions are available on the Pro and Enterprise plans. Upgrade to Pro.': {
      'zh-CN': '备用区域在 Pro 与 Enterprise 套餐中可用。升级到 Pro。',
      'zh-TW': '備用區域在 Pro 與 Enterprise 方案中可用。升級至 Pro。',
    },

    // ── 微前端空态 ──
    'Configure microfrontends to split apart large applications, incrementally migrate sites, or improve your developer velocity.': {
      'zh-CN': '配置微前端，可拆分大型应用、逐步迁移站点，或提升开发效率。',
      'zh-TW': '設定微前端，可拆分大型應用、逐步遷移網站，或提升開發效率。',
    },
    'This project is not a microfrontend': { 'zh-CN': '本项目不是微前端', 'zh-TW': '本專案不是微前端' },
    'Create a new microfrontends group to get started.': {
      'zh-CN': '创建一个新的微前端组以开始使用。',
      'zh-TW': '建立一個新的微前端群組以開始使用。',
    },
    'Create Group': { 'zh-CN': '创建组', 'zh-TW': '建立群組' },

    // ── OIDC 联邦令牌字段 ──
    'Issuer Mode': { 'zh-CN': '颁发者模式', 'zh-TW': '簽發者模式' },
    'Global': { 'zh-CN': '全局', 'zh-TW': '全域' },
    'Claim': { 'zh-CN': '声明', 'zh-TW': '宣告' },
    'Kind': { 'zh-CN': '类型', 'zh-TW': '類型' },
    'Issuer': { 'zh-CN': '颁发者', 'zh-TW': '簽發者' },
    'Subject': { 'zh-CN': '主体', 'zh-TW': '主體' },
    'Issued At': { 'zh-CN': '颁发时间', 'zh-TW': '簽發時間' },
    'Not Before': { 'zh-CN': '生效前', 'zh-TW': '生效前' },

    // ── 最近删除的部署 ──
    'Recently Deleted Deployments': { 'zh-CN': '最近删除的部署', 'zh-TW': '最近刪除的部署' },
    'No recently deleted deployments were found.': {
      'zh-CN': '未找到最近删除的部署。',
      'zh-TW': '找不到最近刪除的部署。',
    },

    // ── Tips 推荐卡片 ──
    'Quick Navigation': { 'zh-CN': '快速导航', 'zh-TW': '快速導覽' },
    'Try Vercel Flags': { 'zh-CN': '试用 Vercel Flags', 'zh-TW': '試用 Vercel Flags' },
    'to find anything in the dashboard.': {
      'zh-CN': '即可在仪表盘中查找任何内容。',
      'zh-TW': '即可在儀表板中尋找任何內容。',
    },

    // ── Drives 产品页 ──
    'Persistent storage you mount into Sandboxes.': {
      'zh-CN': '可挂载到 Sandbox 的持久存储。',
      'zh-TW': '可掛載到 Sandbox 的持久儲存。',
    },
    'Learn more about drives.': {
      'zh-CN': '了解更多关于 Drives 的信息。',
      'zh-TW': '進一步瞭解 Drives 的相關資訊。',
    },
    'Get Started with Drives': { 'zh-CN': '开始使用 Drives', 'zh-TW': '開始使用 Drives' },
    'Persist files and context across sessions without performance impact': {
      'zh-CN': '跨会话持久保存文件与上下文，不影响性能。',
      'zh-TW': '跨工作階段持久保存檔案與上下文，不影響效能。',
    },
    'Store multiple TBs of cache dependencies, build artifacts, and other data per drive': {
      'zh-CN': '每个 Drives 可存储数 TB 的缓存依赖、构建产物及其他数据。',
      'zh-TW': '每個 Drives 可儲存數 TB 的快取相依套件、建置產物及其他資料。',
    },
    'Mount drive snapshots in multiple sandboxes for point-in-time, read-only access': {
      'zh-CN': '在多个 Sandbox 中挂载 Drives 快照，实现按时间点的只读访问。',
      'zh-TW': '在多個 Sandbox 中掛載 Drives 快照，實現按時間點的唯讀存取。',
    },
    'Start with one command': { 'zh-CN': '一条命令即可开始', 'zh-TW': '一條命令即可開始' },
    'Create a drive and mount it in a new sandbox': {
      'zh-CN': '创建一个 Drives 并在新的 Sandbox 中挂载。',
      'zh-TW': '建立一個 Drives 並在新的 Sandbox 中掛載。',
    },

    // ── 项目活动（Activity）页 ──
    'All Time': { 'zh-CN': '全部时间', 'zh-TW': '全部時間' },
    'Filter by Event': { 'zh-CN': '按事件筛选', 'zh-TW': '依事件篩選' },
    'You renamed project': { 'zh-CN': '你重命名了项目', 'zh-TW': '你重新命名了專案' },
    'assigned an alias to': { 'zh-CN': '将别名分配给', 'zh-TW': '將別名指派給' },
    'You added domain': { 'zh-CN': '你添加了域名', 'zh-TW': '你新增了網域' },
    'Added domain': { 'zh-CN': '已添加域名', 'zh-TW': '已新增網域' },
    'Deleted domain': { 'zh-CN': '已删除域名', 'zh-TW': '已刪除網域' },
    'System changed the avatar of project': {
      'zh-CN': '系统更换了项目头像',
      'zh-TW': '系統更換了專案頭像',
    },
    'Created project': { 'zh-CN': '已创建项目', 'zh-TW': '已建立專案' },
    'You deployed': { 'zh-CN': '你部署了', 'zh-TW': '你部署了' },

    // ── 项目设置·高级（Advanced）页 ──
    'Directory Listing': { 'zh-CN': '目录列表', 'zh-TW': '目錄列表' },
    'Version Drift Protection': { 'zh-CN': '版本偏移保护', 'zh-TW': '版本偏移保護' },
    'Bulk Redirects': { 'zh-CN': '批量重定向', 'zh-TW': '批次重新導向' },
    'Included Redirects': { 'zh-CN': '已含重定向', 'zh-TW': '已含重新導向' },
    'Additional Redirects': { 'zh-CN': '额外重定向', 'zh-TW': '額外重新導向' },
    'Included': { 'zh-CN': '已含', 'zh-TW': '已含' },
    'additional': { 'zh-CN': '额外', 'zh-TW': '額外' },

    // ── 删除项目确认弹窗 ──
    'This will permanently delete the project and related resources like Deployments, Domains and Environment Variables.': {
      'zh-CN': '这将永久删除该项目及其相关资源，如部署、域名和环境变量。',
      'zh-TW': '這將永久刪除該專案及其相關資源，如部署、網域和環境變數。',
    },
    'To confirm, type "delete my project"': {
      'zh-CN': '请输入 "delete my project" 以确认',
      'zh-TW': '請輸入 "delete my project" 以確認',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
