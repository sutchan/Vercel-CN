/**
 * 翻译抽样用例：每条为 [原文, 语言, 期望译文]
 * path: scripts/samples.mjs
 * version: 0.42.1
 *
 * 独立成文件，避免校验脚本超过 200 行；新增词条时在此补一条回归用例。
 */
export const SAMPLES = [
  // 基础词条
  ['Dashboard', 'zh-CN', '仪表盘'],
  ['Settings', 'zh-TW', '設定'],
  ['Two-Factor Authentication', 'zh-CN', '双重身份验证'],
  ['Rollback', 'zh-TW', '復原'],
  ['Payment Method', 'zh-CN', '付款方式'],
  ['Serverless Functions', 'zh-CN', '无服务器函数'],
  ['Cache Miss', 'zh-TW', '快取未命中'],
  ['Invoice History', 'zh-CN', '发票历史'],
  ['Skip to content', 'zh-TW', '跳至主要內容'],
  ['Web Application Firewall', 'zh-CN', 'Web 应用防火墙'],
  ['Fluid Active CPU', 'zh-CN', 'Fluid 活动 CPU'],

  // 相对时间
  ['just now', 'zh-CN', '刚刚'],
  ['yesterday', 'zh-CN', '昨天'],
  ['3 minutes ago', 'zh-TW', '3 分鐘前'],
  ['2 weeks ago', 'zh-TW', '2 週前'],
  ['5 months ago', 'zh-CN', '5 个月前'],
  ['less than a minute ago', 'zh-TW', '不到一分鐘前'],
  ['Updated 2m ago', 'zh-CN', '更新于 2 分钟前'],

  // 纯时长（不应带“前”）
  ['0s', 'zh-TW', '0 秒'],
  ['12s', 'zh-CN', '12 秒'],
  ['Built in 45s', 'zh-TW', '構建耗時 45 秒'],
  ['Built in 1m', 'zh-TW', '構建耗時 1 分鐘'],

  // 部署耗时 / 倒计时
  ['Deployed in 1m 30s', 'zh-CN', '部署耗时 1 分 30 秒'],
  ['Deployed in 45s', 'zh-CN', '部署耗时 45 秒'],
  ['2 days remaining', 'zh-TW', '剩餘 2 天'],

  // 日期
  ['Dec 3, 2026', 'zh-CN', '2026年12月3日'],
  ['Nov 6', 'zh-TW', '11月6日'],
  ['Nov 3, 19:00 - Dec 3, 19:00', 'zh-CN', '11月3日 19:00 - 12月3日 19:00'],

  // 占位 / 句子
  ['Loading status...', 'zh-TW', '正在載入狀態…'],
  ['Get notified when usage or errors spike across your projects.', 'zh-CN', '当项目用量或错误激增时收到通知。'],
  ['Drains', 'zh-TW', '日誌匯出'],
  ['Upgrade to Pro to create your first Drain.', 'zh-CN', '升级到 Pro 以创建第一个日志导出。'],
  ['Security Dashboard', 'zh-TW', '安全儀表板'],
  ['Two-Factor Authentication Enforcement', 'zh-CN', '双重验证强制策略'],
  ['1 high priority issue remaining', 'zh-TW', '剩餘 1 個高優先級問題'],
  ['Create App', 'zh-CN', '创建应用'],
  ['No Apps found.', 'zh-TW', '找不到應用程式。'],
  ['Set Up Repository', 'zh-CN', '设置仓库'],
  ['Set Up Manually', 'zh-TW', '手動設定'],
  ['Get Started with AI Gateway', 'zh-CN', '开始使用 AI Gateway'],
  ['Create an API Key', 'zh-TW', '建立 API 金鑰'],
  ['Buy Paid AI Gateway Credit', 'zh-CN', '购买付费 AI Gateway 额度'],
  ['Your key is shown once. Export it in the terminal running the example.', 'zh-TW', '金鑰只會顯示一次。請在執行範例的終端機中匯出。'],
  ['Upgrade and Get Token Pass', 'zh-CN', '升级并获取 Token Pass'],
  ['More Tokens with Token Pass', 'zh-TW', '用 Token Pass 獲得更多 Token'],
  ['Est. 5x more tokens', 'zh-CN', '预计多 5 倍 Token'],
  ['Project Tier', 'zh-TW', '專案層級'],
  ['for $100 per month.', 'zh-CN', '，每月 $100。'],
  ['Pause Project', 'zh-CN', '暂停项目'],
  ['No Active Branches', 'zh-TW', '尚無活躍分支'],
  ['Skew Protection', 'zh-CN', '版本偏移保护'],
  ['0 online', 'zh-TW', '0 個線上'],
  ['Visit with Toolbar', 'zh-CN', '用工具栏访问'],
  ['Install Extension', 'zh-TW', '安裝擴充功能'],
  ['Manage Domains', 'zh-CN', '管理域名'],
  ['View Git Repository', 'zh-TW', '檢視 Git 儲存庫'],
  ['With an Agent', 'zh-CN', '通过智能体'],
  ['Start Setup', 'zh-TW', '開始設定'],
  ['To update your Production Deployment, push to the main branch.', 'zh-CN', '要更新生产部署，请推送到 main 分支。'],
  ['branch.', 'zh-TW', '分支。'],
  ['Set Up Bot Management', 'zh-CN', '设置机器人管理'],
  ['No Runtime Logs in the Last 30 Minutes', 'zh-CN', '最近 30 分钟内无运行日志'],
  ['Request Logs', 'zh-TW', '請求日誌'],
  ['Teams you create and join appear here for quick context switching.', 'zh-CN', '你创建和加入的团队会显示在这里，便于快速切换上下文。'],
  ['Collaborate with others in a shared workspace.', 'zh-TW', '與他人在共享工作區中協作。'],
  ['Code reviews that catch bugs before they reach production.', 'zh-CN', '在缺陷进入生产环境前完成代码审查。'],
  ['Slack Integration', 'zh-TW', 'Slack 整合'],
  ['Quick Navigation', 'zh-CN', '快速导航'],
  ['Roll out features gradually, run A/B tests, and toggle changes instantly, all without a redeploy.', 'zh-TW', '逐步發布功能、進行 A/B 測試並即時切換變更，全程無需重新部署。'],
  ['Find in logs', 'zh-CN', '在日志中查找'],
  ['6 warning lines', 'zh-TW', '6 條警告日誌'],
  ['$0.00 Credit', 'zh-CN', '$0.00 额度'],
  ['Free AI Gateway Credit includes $5 each month for a limited set of models, with rate limits.', 'zh-CN', '免费 AI Gateway 额度每月含 $5，仅限部分模型且受速率限制。'],
  ['to access all available models. Card verification is required, but your card won\'t be charged.', 'zh-TW', '即可存取所有可用模型。需驗證卡片，但不會向你的卡片收費。'],
  ['Import single project', 'zh-CN', '导入单个项目'],
  ['Application Preset', 'zh-TW', '應用程式預設'],
  ['Choose where you want to create the project and give it a name.', 'zh-CN', '选择要创建项目的位置并为其命名。'],
  ['Multiple applications detected in this directory. They can be imported as standalone projects or grouped into a single project using', 'zh-TW', '在此目錄中偵測到多個應用程式。它們可作為獨立專案匯入，或透過'],
  ['Build and Output Settings', 'zh-CN', '构建与输出设置'],
  ['Deploying', 'zh-TW', '部署中'],
  ['Deployment queued...', 'zh-CN', '部署排队中…'],
  ['Tip: Share previews with clients behind a password with', 'zh-TW', '提示：與客戶分享預覽，可透過'],
  ['Deployed to Production', 'zh-CN', '已部署到生产环境'],
  ['You deployed a new project to', 'zh-TW', '你已將新專案部署到'],
  ['Enable Speed Insights', 'zh-CN', '启用速度分析'],
  ['Paste this prompt into Claude Code, Codex, or Cursor to set up Vercel.', 'zh-TW', '將此提示詞貼上到 Claude Code、Codex 或 Cursor，以完成 Vercel 設定。'],
  ['Permanently delete this project and all deployments, domains, environment variables, serverless functions, and settings.', 'zh-TW', '永久刪除此專案及其所有部署、網域、環境變數、無伺服器函式和設定。'],
  ['Last 7 days', 'zh-TW', '最近 7 天'],
  ['Last 30 Days', 'zh-CN', '最近 30 天'],

  // 账户设置
  ['Display Name', 'zh-CN', '显示名称'],
  ['Please enter your full name, or a display name you are comfortable with.', 'zh-TW', '請輸入你的全名，或你慣用的顯示名稱。'],
  ['Choose which team or organization opens when you visit the dashboard.', 'zh-CN', '选择访问仪表盘时打开的团队或组织。'],
  ['No Expiration', 'zh-TW', '永不過期'],
  ['Copy your token now', 'zh-CN', '立即复制你的令牌'],
  ['Deployment Ready', 'zh-CN', '部署就绪'],
  ['Feature Requests', 'zh-TW', '功能要求'],
  ['Comment notifications are managed per deployment, change your preference via the toolbar menu.', 'zh-CN', '评论通知按部署管理，可通过工具栏菜单修改偏好。'],
  ['Team URL', 'zh-CN', '团队 URL'],
  ['Pre-Production Deployments', 'zh-TW', '預生產部署'],
  ['Data Preferences', 'zh-CN', '数据偏好'],
  ['Hobby Plan', 'zh-CN', 'Hobby 套餐'],
  ['No payment methods added', 'zh-TW', '尚未新增付款方式'],
  ['All Invoices', 'zh-CN', '全部发票'],
  ['No Invoices', 'zh-TW', '尚無發票'],
  ['Invite Members', 'zh-CN', '邀请成员'],
  ['All Team Roles', 'zh-TW', '所有團隊角色'],
  ['2FA Status', 'zh-CN', '双重验证状态'],
  ['Auto-reload', 'zh-CN', '自动充值'],
  ['Upgrade to Pro to set budgets and configure notifications, webhooks, and automatic pausing at spend thresholds.', 'zh-CN', '升级到 Pro 后即可设置预算，并配置通知、Webhook，以及在支出阈值处自动暂停。'],
  ['On-Demand Concurrent Builds', 'zh-CN', '按需并发构建'],
  ['Remote Caching', 'zh-TW', '遠端快取'],
  ['OIDC Policies', 'zh-CN', 'OIDC 策略'],
  ['Deployment Retention Policy', 'zh-TW', '部署保留原則'],
  ['Apply this policy to all existing projects', 'zh-CN', '将此策略应用到所有现有项目'],
  ['Learn more about', 'zh-TW', '進一步瞭解'],

  // 部署详情页
  ['Deployment Details', 'zh-TW', '部署詳情'],
  ['Deployment Summary', 'zh-CN', '部署摘要'],
  ['No checks configured', 'zh-TW', '尚未設定檢查'],
  ['Use events or statuses from your checks provider to determine when a deployment is promoted to Production.', 'zh-CN', '使用检查服务商的事件或状态，判断部署何时升级到正式环境。'],
  ['All (37)', 'zh-CN', '全部（37）'],
  ['Image (5)', 'zh-TW', '圖片（5）'],
  ['2 Recommendations', 'zh-CN', '2 条建议'],

  // 智能体创建页
  ['Create an Agent', 'zh-TW', '建立智慧代理'],
  ['Start from scratch and choose your own agent settings.', 'zh-CN', '从零开始，自定义智能体设置。'],
  ['Code Reviews', 'zh-TW', '程式碼審查'],
  ['Investigate Anomalies Automatically', 'zh-CN', '自动调查异常'],
  ['Choose the channels your agent can access.', 'zh-TW', '選擇智慧代理可存取的頻道。'],
  ['Search connections...', 'zh-CN', '搜索连接…'],

  // Webhook 添加页
  ['Add Webhooks', 'zh-CN', '添加 Webhook'],
  ['Select the events the webhook will listen to. At least one must be selected.', 'zh-TW', '選擇此 Webhook 要監聽的事件。至少須選擇一項。'],
  ['Connector Permissions', 'zh-CN', '连接器权限'],
  ['Create and manage connectors', 'zh-TW', '建立並管理連接器'],
  ['This feature is available on the Pro plan.', 'zh-CN', '此功能在 Pro 方案中可用。'],

  // 长句
  ['Only pay for actual execution time, not idle resources.', 'zh-CN', '只为实际执行时间付费，不为闲置资源付费。'],
  ['Vercel will automatically route traffic to the nearest available edge.', 'zh-TW', 'Vercel 會自動將流量路由至最近的可用邊緣節點。'],
  ["Set a limit, get alerts, and we'll stop usage before you go over budget.", 'zh-CN', '设置上限、接收提醒，我们会在超支前停止用量。'],

  // 创建菜单
  ['Create New', 'zh-TW', '新增'],
  ['Domain', 'zh-CN', '域名'],
  ['AI Gateway Key', 'zh-TW', 'AI Gateway 金鑰'],

  // 模板卡片
  ['Next.js Boilerplate', 'zh-CN', 'Next.js 样板'],
  ['Astro Boilerplate', 'zh-TW', 'Astro 樣板'],
  ['Get started with Astro in seconds.', 'zh-CN', '数秒内上手 Astro。'],
  ['Only need Web Analytics or Speed Insights? Create an empty project.', 'zh-CN', '只需要 Web Analytics 或 Speed Insights？创建一个空项目。'],

  // 新建项目页
  ['Collaborate on a Pro Trial', 'zh-CN', '在 Pro 试用版中协作'],
  ['You can also drag and drop your project, or choose a', 'zh-TW', '你也可以拖曳專案，或選擇'],
  ['folder', 'zh-CN', '文件夹'],

  // 属性文案（placeholder / 标题）
  ['Search Projects', 'zh-TW', '搜尋專案'],
  ['Ask v0 to build or enter a Git repository URL…', 'zh-CN', '让 v0 构建，或输入 Git 仓库 URL…'],
  [
    'Top paths have moved to Observability inside each project.',
    'zh-CN',
    '热门路径已移至各项目内的可观测性。',
  ],

  // 构建与部署设置页
  ['Framework Settings', 'zh-CN', '框架设置'],
  ['Development Command', 'zh-TW', '開發命令'],
  ['Override', 'zh-CN', '覆盖'],
  ['Custom Machine', 'zh-TW', '自訂機器'],
  ['Builds are queued, maximum of one at a time', 'zh-CN', '构建排队，每次最多一个'],
  ['Run Production builds before Pre-Production builds.', 'zh-TW', '先執行正式建置，再執行預生產建置。'],

  // 部署保护设置页
  ['Vercel Authentication', 'zh-CN', 'Vercel 身份验证'],
  ['Require Log In', 'zh-TW', '要求登入'],
  ['Trusted IPs', 'zh-CN', '受信任 IP'],
  ['Shareable Links', 'zh-TW', '可分享連結'],
  ['Deployment Protection Exceptions', 'zh-CN', '部署保护例外'],
  ['Protected Sourcemaps', 'zh-TW', '受保護 Sourcemaps'],

  // Passport 连接设置页
  ['Create Connection', 'zh-CN', '创建连接'],
  ['Passport is only available on Enterprise plans.', 'zh-TW', 'Passport 僅在 Enterprise 方案中可用。'],

  // 函数设置页
  ['Europe', 'zh-CN', '欧洲'],
  ['Asia Pacific', 'zh-TW', '亞太'],
  ['Advanced Settings', 'zh-CN', '高级设置'],
  ['A new Deployment is required for your changes to take effect.', 'zh-TW', '需重新部署一次，變更才會生效。'],
  ['Predictable performance for production workloads', 'zh-CN', '为生产负载提供可预测的性能'],

  // 沙箱区域设置页
  ['Sandbox Regions', 'zh-CN', '沙箱区域'],
  ['Main region', 'zh-TW', '主要區域'],
  ['Fallback regions', 'zh-CN', '备用区域'],
  ['Sandboxes fall back to these regions when the main region is unavailable.', 'zh-TW', '主要區域無法使用時，沙箱將退回這些區域。'],
  ['Optional Integrations', 'zh-CN', '可选集成'],
  ['Recommended Integrations', 'zh-TW', '推薦整合'],
  [
    'Set up the products or services used in this project directly from your Vercel dashboard',
    'zh-TW',
    '直接在 Vercel 控制台中為本專案設定所需的產品或服務',
  ],
  ['Free autoscaling Postgres', 'zh-CN', '免费自动扩缩容 Postgres'],
  ['created. Review the recommended integrations below, then deploy.', 'zh-TW', '已建立。請查看下方推薦的整合，然後部署。'],

  // 微前端空态页
  ['This project is not a microfrontend', 'zh-CN', '本项目不是微前端'],
  ['Create Group', 'zh-TW', '建立群組'],
  ["What's included", 'zh-CN', '包含内容'],
  ['Protection from unexpected traffic spikes', 'zh-TW', '防禦意外的流量尖峰'],
  ['Claim one domain from select TLDs', 'zh-CN', '可从指定后缀中免费领取一个域名'],
  ['Advanced monitoring and longer retention', 'zh-TW', '進階監控與更長的資料保留期'],
  ['No build queuing by default', 'zh-CN', '默认无需排队构建'],
  ['Collaborate with your team', 'zh-TW', '與團隊協作'],
  ['Investigate issues and manage your infrastructure', 'zh-CN', '排查问题并管理你的基础设施'],
  ['Cold start prevention and skew protection', 'zh-TW', '冷啟動預防與版本偏差保護'],
  ['Custom rules and rate limiting', 'zh-CN', '自定义规则与速率限制'],
  ['Faster builds that dynamically scale to your needs', 'zh-TW', '依需求動態擴充的更快速建置'],
  ['SAML SSO, HIPAA BAA, and more', 'zh-CN', 'SAML 单点登录、HIPAA BAA 等'],
  ['Learn more about pricing', 'zh-TW', '進一步瞭解定價'],

  // 安全设置页
  ['Git Fork Protection', 'zh-CN', 'Git Fork 保护'],
  ['Secure Backend Access with OIDC Federation', 'zh-TW', '透過 OIDC 聯邦安全存取後端'],
  ['Recently Deleted Deployments', 'zh-CN', '最近删除的部署'],
  ['No recently deleted deployments were found.', 'zh-TW', '找不到最近刪除的部署。'],

  // 网络设置页
  ['Advanced Networking', 'zh-CN', '高级网络'],
  ['Connect your Vercel projects to backend services securely.', 'zh-TW', '安全地將你的 Vercel 專案連線至後端服務。'],
  ['Unlock collaboration and improved performance.', 'zh-CN', '解锁协作与更佳性能。'],
  ['Included credit', 'zh-TW', '已含額度'],
  ['Country', 'zh-CN', '国家/地区'],
  ['Search countries', 'zh-TW', '搜尋國家/地區'],
  ['Street Address', 'zh-CN', '街道地址'],
  ["Use the billing address as my team's primary address", 'zh-TW', '將帳單地址作為團隊的主要地址'],
  ['Tax ID (Optional)', 'zh-CN', '税号（可选）'],
  ['EU VAT number', 'zh-TW', '歐盟增值稅號'],
  ['Cost', 'zh-CN', '费用'],
  ['Total', 'zh-TW', '總計'],
  ['for more information.', 'zh-TW', '進一步瞭解。'],
  ['Building...', 'zh-CN', '构建中…'],
  ['Creating an optimized production build ...', 'zh-TW', '正在建立最佳化的正式環境建置…'],
  ['Upgrade to Pro for faster builds with more CPU and memory.', 'zh-CN', '升级到 Pro，获得更多 CPU 与内存的更快构建。'],
  ['Read Docs', 'zh-TW', '檢視文件'],
  ['Get Faster Builds with Pro', 'zh-CN', '升级 Pro 获取更快构建'],
  ['Persistent storage you mount into Sandboxes.', 'zh-CN', '可挂载到 Sandbox 的持久存储。'],
  ['Learn more about drives.', 'zh-TW', '進一步瞭解 Drives 的相關資訊。'],
  ['Get Started with Drives', 'zh-CN', '开始使用 Drives'],
  ['Store multiple TBs of cache dependencies, build artifacts, and other data per drive', 'zh-TW', '每個 Drives 可儲存數 TB 的快取相依套件、建置產物及其他資料。'],
  ['Mount drive snapshots in multiple sandboxes for point-in-time, read-only access', 'zh-CN', '在多个 Sandbox 中挂载 Drives 快照，实现按时间点的只读访问。'],
  ['Start with one command', 'zh-TW', '一條命令即可開始'],

  // 项目活动（Activity）页
  ['A log of events and changes for this project.', 'zh-CN', '本项目的事件与变更记录。'],
  ['All Time', 'zh-TW', '全部時間'],
  ['Filter by Event', 'zh-CN', '按事件筛选'],
  ['All users...', 'zh-TW', '所有使用者…'],
  ['assigned an alias to', 'zh-CN', '将别名分配给'],
  ['Added domain', 'zh-TW', '已新增網域'],
  ['Deleted domain', 'zh-CN', '已删除域名'],
  ['System changed the avatar of project', 'zh-TW', '系統更換了專案頭像'],
  ['Created project', 'zh-CN', '已创建项目'],
  ['December 2026', 'zh-CN', '2026年12月'],

  // 项目设置·高级（Advanced）页
  ['Directory Listing', 'zh-CN', '目录列表'],
  ['Version Drift Protection', 'zh-TW', '版本偏移保護'],
  ['Bulk Redirects', 'zh-CN', '批量重定向'],
  ['Included Redirects', 'zh-TW', '已含重新導向'],
  ['Additional Redirects', 'zh-CN', '额外重定向'],
  ['If no index file is present within a directory, the directory contents will be displayed.', 'zh-CN', '若目录中不存在索引文件，将列出该目录的内容。'],
  ['You must upgrade to a Pro plan to manage Bulk Redirects.', 'zh-TW', '須升級至 Pro 方案才能管理批次重新導向。'],

  // 网站分析（Web Analytics）页
  ['Bounce Rate', 'zh-CN', '跳出率'],
  ['Pages', 'zh-TW', '頁面'],
  ['Referrers', 'zh-CN', '来源'],
  ['Demo Data', 'zh-TW', '範例資料'],
  ['Limits & Pricing', 'zh-CN', '额度与定价'],
  ['Respects visitor privacy', 'zh-TW', '尊重訪客隱私'],
  ['Understand which pages people visit and where visitors come from.', 'zh-CN', '了解访客浏览了哪些页面，以及他们来自哪里。'],
  ["Web Analytics doesn't rely on cookies and doesn't store personal information.", 'zh-TW', 'Web Analytics 不依賴 Cookie，也不儲存個人資訊。'],

  // Analytics 额度与定价文档页
  ['Included Events', 'zh-CN', '已含事件'],
  ['Reporting Window', 'zh-TW', '報告窗口'],
  ['Metric', 'zh-CN', '指标'],
  ['Description', 'zh-TW', '描述'],
  ['FAQ', 'zh-CN', '常见问题'],
  ['Pricing for Web Analytics', 'zh-TW', 'Web Analytics 定價'],
  ['Experience Vercel Pro for free', 'zh-CN', '免费体验 Vercel Pro'],
  ['What is the reporting window?', 'zh-TW', '什麼是報告窗口？'],
  ['Pro and Enterprise teams will be billed per collected event.', 'zh-CN', 'Pro 与企业版团队按已采集事件逐条计费。'],

  // 启用网站分析弹窗
  ['Options', 'zh-CN', '选项'],
  ['Included in your plan', 'zh-TW', '已包含在你的方案中'],
  ['No Custom Events', 'zh-CN', '无自定义事件'],
  ['Capped data ingestion', 'zh-TW', '資料擷取設有上限'],
  ['Web Analytics on Pro', 'zh-CN', 'Pro 版网站分析'],
  ['50,000 events/month included', 'zh-CN', '已含 50,000 个事件/月'],

  // 网站分析开始使用引导
  ['Install our package', 'zh-CN', '安装我们的包'],
  ['Add the React component', 'zh-TW', '新增 React 元件'],
  ['Deploy & Visit your Site', 'zh-CN', '部署并访问你的站点'],
  ['Implement with Vercel Agent', 'zh-TW', '透過 Vercel 智慧代理實作'],
  ['Countries', 'zh-CN', '国家/地区'],
  ['No data found for selected period.', 'zh-TW', '所選時段內尚無資料。'],
  ['No flags', 'zh-CN', '暂无功能开关'],
  ['Get started by setting up flag tracking.', 'zh-TW', '從設定功能開關追蹤開始。'],
  ['Search any domain', 'zh-CN', '搜索任意域名'],
  ['Add Existing', 'zh-TW', '新增現有網域'],
  ['Buy', 'zh-CN', '购买'],
  ['Git Branch', 'zh-TW', 'Git 分支'],
  ['All Branches', 'zh-CN', '所有分支'],
  ['Redirect To', 'zh-TW', '重新導向至'],
  ['All Domains', 'zh-CN', '所有域名'],

  // 仓库导入检测提示
  ['New repository detected', 'zh-CN', '检测到新仓库'],
];
