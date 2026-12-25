/**
 * 翻译抽样用例（第 2 部分：设置页 / 活动页 / 定价与结账 / 域名筛选）
 * path: scripts/samples-pages.mjs
 * version: 0.45.20
 *
 * 由 scripts/samples.mjs 聚合导出；新增设置类词条用例请追加到此文件。
 */
export const SAMPLES_PAGES = [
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
  ['Cold start prevention and skew protection', 'zh-TW', '冷啟動預防與版本偏移保護'],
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
  ['Invoice Email Recipient', 'zh-CN', '发票邮箱接收人'],
  ['By default, all your invoices will be sent to the email address of the creator of your team. If you want to use a custom email address specifically for receiving invoices, enter it here.', 'zh-TW', '預設情況下，所有發票將傳送至團隊建立者的電子郵件地址。若要使用專門接收發票的自訂電子郵件地址，請在此輸入。'],
  ['By default, your team name is shown on your invoice. If you want to show a custom name instead, please enter it here.', 'zh-CN', '默认情况下，发票上显示你的团队名称。若要改用自定义名称显示，请在此输入。'],
  ['Please use 254 characters at maximum.', 'zh-TW', '最多使用 254 個字元。'],
  ['Please use 64 characters at maximum.', 'zh-CN', '最多使用 64 个字符。'],
  ['Invoice Language', 'zh-TW', '發票語言'],
  ['If your billing department is using a different language, enter it here.', 'zh-CN', '如果你的账单部门使用其他语言，请在此输入。'],
  ['This field determines the language of your invoice.', 'zh-TW', '此欄位決定發票使用的語言。'],
  ['Invoice Purchase Order', 'zh-CN', '发票采购订单'],
  ["By default, no purchase order line is shown on your team's billing invoices. If you want to show a purchase order line, please enter it here.", 'zh-TW', '預設情況下，團隊帳單發票不顯示採購訂單行。若要顯示採購訂單行，請在此輸入。'],
  ['If you would like your invoice to render a specific tax ID, enter it here.', 'zh-CN', '若要在发票上显示特定税号，请在此输入。'],
  ['Countries that do not use Tax IDs are not listed.', 'zh-TW', '不使用統一編號的國家/地區不在列表中。'],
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
  ['Deploy your changes and visit the deployment\n        to collect your page views.', 'zh-CN', '部署你的更改并访问部署，以采集页面浏览量。'],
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

  // 删除项目确认弹窗
  ['This will permanently delete the project and related resources like Deployments, Domains and Environment Variables.', 'zh-CN', '这将永久删除该项目及其相关资源，如部署、域名和环境变量。'],
  ['To confirm, type "delete my project"', 'zh-TW', '請輸入 "delete my project" 以確認'],
  ['To confirm, type "topo-haus"', 'zh-CN', '请输入 "topo-haus" 以确认'],
  ['Deleting topo-haus cannot be undone.', 'zh-TW', '刪除 topo-haus 後無法撤銷。'],

  // CDN 观测页
  ['View Routing Order', 'zh-CN', '查看路由顺序'],
  ['CDN Caching', 'zh-CN', 'CDN 缓存'],
  ['Hit Rate', 'zh-CN', '命中率'],
  ['Misses', 'zh-CN', '缓存未命中'],
  ['Bypasses', 'zh-CN', '绕过缓存'],
  ['Error Rate (5xx)', 'zh-CN', '错误率 (5xx)'],
  ['TTFB (p90)', 'zh-CN', 'TTFB (p90)'],
  ["Manage Vercel's global Content Delivery Network.", 'zh-CN', '管理 Vercel 全球内容分发网络。'],
  ['Increase request limits by upgrading to Pro.', 'zh-CN', '升级到 Pro 以提高请求额度。'],
  ['Last 5 min', 'zh-CN', '最近 5 分钟'],
  ['Last hour', 'zh-CN', '最近 1 小时'],
  ['Last 6 hours', 'zh-CN', '最近 6 小时'],
  ['Last 3 days', 'zh-CN', '最近 3 天'],
  ['Last 14 days', 'zh-TW', '最近 14 天'],

  // Caches 缓存管理页
  ['Caches', 'zh-CN', '缓存'],
  ['Review Cache Order', 'zh-TW', '檢視快取順序'],
  ['ISR Caching', 'zh-CN', 'ISR 缓存'],
  ['Cache Hit Rate', 'zh-TW', '快取命中率'],
  ['Purge Cache', 'zh-CN', '清除缓存'],
  ['History', 'zh-TW', '歷史記錄'],
  ['Cache Tag', 'zh-CN', '缓存标签'],
  ['Source Image', 'zh-TW', '原始圖片'],
  ['All content', 'zh-CN', '全部内容'],
  ['Purge', 'zh-TW', '清除'],
  ['Vercel caches pages, API responses, and static assets in Vercel Regions close to users to improve performance.', 'zh-CN', 'Vercel 将页面、API 响应和静态资源缓存在靠近用户的 Vercel 区域，以提升性能。'],
  ["Review the cache diagram to learn how Vercel's cache layers work together.", 'zh-TW', '檢視快取圖示，了解 Vercel 的各快取層如何協同運作。'],
  ['No runtime cache activity in the selected time period', 'zh-CN', '所选时段内暂无运行时缓存活动。'],
  ["Programmatically purge Vercel's caches to force fresh data on the next request.", 'zh-TW', '以程式設計方式清除 Vercel 快取，以便下次請求時強制取得最新資料。'],
  ['Which content do you want to purge?', 'zh-CN', '你想清除哪些内容？'],
  ['Cached responses associated with a specific user-defined tag.', 'zh-TW', '與特定使用者自訂標籤關聯的快取回應。'],
  ['Image optimization transformed images based on original source image URL.', 'zh-CN', '基于原始图片 URL 经图像优化转换后的图片。'],
  ['Purge all cached data and force revalidation across this entire project.', 'zh-TW', '清除所有快取資料，並強制對整個專案重新驗證。'],

  // 账户设置底部：提示重置与删除个人账户
  ['Reset Tips', 'zh-CN', '重置提示'],
  ['See onboarding tips you might have missed.', 'zh-TW', '查看你可能錯過的入門提示。'],
  ['Resetting will make all onboarding tips re-appear.', 'zh-CN', '重置后，所有入门提示将重新出现。'],
  ['Permanently remove your Personal Account and all of its contents from the Vercel platform. This action is not reversible, so please continue with caution.', 'zh-CN', '永久从 Vercel 平台移除你的个人账户及其全部内容。此操作不可撤销，请谨慎继续。'],
  ['Delete Personal Account', 'zh-TW', '刪除個人帳戶'],

  // 登录方式 / 双重身份验证 / 团队认证
  ['Sign-in Methods', 'zh-CN', '登录方式'],
  ['Customize how you access your account. Link your Git profiles and set up passkeys for seamless, secure authentication.', 'zh-TW', '自訂你存取帳戶的方式。連結 Git 資料並設定通行金鑰，實現流暢、安全的身分驗證。'],
  ['More options', 'zh-CN', '更多选项'],
  ['Protects your account by requiring a second factor at sign-in.', 'zh-TW', '登入時要求提供第二重驗證因素，以保護你的帳戶。'],
  ['Authenticator App (TOTP)', 'zh-CN', '身份验证器应用 (TOTP)'],
  ['Enrolled', 'zh-TW', '已註冊'],
  ['Replace', 'zh-CN', '更换'],
  ['Team Authentication', 'zh-TW', '團隊認證'],
  ["Authentication methods for connecting to your organization's teams.", 'zh-CN', '用于连接你所属组织团队的身份验证方式。'],
  ["If any of your teams have SAML enabled you'll see them here to connect.", 'zh-TW', '如果你的團隊啟用了 SAML，將在此顯示以供連接。'],
  ['1 passkeys registered', 'zh-CN', '1 个通行密钥已注册'],

  // 账单条目（Billing Items）
  ['Billing Items', 'zh-CN', '账单条目'],
  ['Personal', 'zh-TW', '個人'],
  ['Teams', 'zh-CN', '团队'],
  ['View Billing Settings', 'zh-TW', '檢視帳單設定'],
  ["Learn more by visiting v0's pricing page.", 'zh-CN', '了解更多，请访问 v0 的定价页面。'],
  ["Visit Tanox's billing settings for details.", 'zh-CN', '前往 Tanox 的账单设置查看详情。'],
  ["Visit Tanox's billing settings for details.", 'zh-TW', '前往 Tanox 的帳單設定檢視詳情。'],

  // 发票列表空态
  ['All Invoices', 'zh-CN', '全部发票'],
  ['The Hobby plan is free and has no billing cycle, so there are no invoices.', 'zh-CN', 'Hobby 套餐免费，没有账单周期，因此暂无发票。'],
  ['The Hobby plan is free and has no billing cycle, so there are no invoices.', 'zh-TW', 'Hobby 方案免費，沒有帳單週期，因此尚無發票。'],

  // 邀请（Invites）空态
  ['Invites', 'zh-CN', '邀请'],
  ['Manage your Vercel invites.', 'zh-TW', '管理你的 Vercel 邀請。'],
  ['No Invites Yet', 'zh-CN', '暂无邀请'],
  ['Invitations from teams and organizations appear here.', 'zh-TW', '來自團隊與組織的邀請將顯示在此。'],

  // 继续前往 CDN 弹窗
  ['Choose a project to continue, or deploy a CDN template', 'zh-CN', '选择一个项目继续，或部署一个 CDN 模板。'],
  ['Find Project...', 'zh-TW', '尋找專案…'],

  // 首页 Tips：分析引导卡
  ['Track Visitors and Page Views', 'zh-CN', '跟踪访客与页面浏览量'],
  ['Track Visitors and Page Views', 'zh-TW', '追蹤訪客與頁面瀏覽量'],
  ['See real-time traffic, top pages, and audience trends.', 'zh-CN', '查看实时流量、热门页面与受众趋势。'],
  ['Enable Analytics', 'zh-TW', '啟用分析'],
  ['Collect insights on user behavior and site performance with page view metrics.', 'zh-CN', '通过页面浏览量指标，洞察用户行为与站点性能。'],
  ['Collect insights on user behavior and site performance with page view metrics.', 'zh-TW', '透過頁面瀏覽量指標，洞察使用者行為與網站效能。'],

  // 首页 Tips：集成引导卡
  ['No Integrations Detected', 'zh-CN', '未检测到集成'],
  ['No Integrations Detected', 'zh-TW', '未偵測到整合'],
  ['Connect databases, auth, and more from the Marketplace.', 'zh-CN', '从应用市场连接数据库、身份验证等更多服务。'],

  // 部署列表页：更多操作菜单与保留期提示
  ['Create Deployment', 'zh-CN', '创建部署'],
  ['Git Settings', 'zh-TW', 'Git 設定'],
  ['View Recently Deleted', 'zh-CN', '查看最近删除'],
  ['Deployment Retention is enabled for this project — some deployments will be deleted after a set time period.', 'zh-CN', '该项目已启用部署保留期 —— 部分部署会在设定的时间后被删除。'],
  ['Deployment Retention is enabled for this project — some deployments will be deleted after a set time period.', 'zh-TW', '此專案已啟用部署保留期 —— 部分部署會在設定時間後被刪除。'],

  // 环境变量页
  ['Link Shared Variable', 'zh-CN', '关联共享变量'],
  ['Link Shared Variable', 'zh-TW', '關聯共用變數'],
  ['Store API keys, tokens, and config securely.', 'zh-CN', '安全地存储 API 密钥、令牌与配置。'],
  ['Learn more about environment variables', 'zh-TW', '進一步瞭解環境變數'],
  ['Shared', 'zh-CN', '共享'],
  ['All Types', 'zh-TW', '所有類型'],
  ['All Editors', 'zh-CN', '所有编辑者'],
  ['All Variables', 'zh-CN', '所有变量'],
  ['Last Updated', 'zh-TW', '最後更新'],
  ['No Environment Variables Added', 'zh-CN', '尚未添加环境变量'],
  ['Add Environment Variables to Production, Preview, and Development environments, including branches in Preview.', 'zh-CN', '为生产、预览和开发环境添加环境变量，包括预览环境中的分支。'],
  ['Enable access to', 'zh-TW', '允許存取'],
  ['System Environment Variables', 'zh-CN', '系统环境变量'],
  ['Search variables...', 'zh-TW', '搜尋變數…'],
];
