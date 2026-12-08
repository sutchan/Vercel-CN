/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：项目设置
 * path: src/dict-project-settings.js
 * version: 0.45.2
 *
 * 覆盖项目名称、头像、项目 ID、层级、工具栏、预览后缀、数据偏好、转移、暂停与删除等设置文案。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 名称 / 头像 / ID ──
    'Used to identify your Project on the Dashboard, Vercel CLI, and in the URL of your Deployments.': {
      'zh-CN': '用于在仪表盘、Vercel CLI 以及部署 URL 中标识你的项目。',
      'zh-TW': '用於在儀表板、Vercel CLI 以及部署網址中識別你的專案。',
    },
    "This is your project's avatar. Click it or drop an image to upload.": {
      'zh-CN': '这是项目头像。点击它或拖放图片即可上传。',
      'zh-TW': '這是專案頭像。點擊它或拖放圖片即可上傳。',
    },
    'An avatar is optional but recommended.': {
      'zh-CN': '头像为可选项，但建议设置。',
      'zh-TW': '頭像為選用項目，但建議設定。',
    },

    // ── 项目层级 ──
    'Project Tier': { 'zh-CN': '项目层级', 'zh-TW': '專案層級' },
    'Upgrade this project for deeper bot signals, anomaly alerts, and enhanced log context. Requires a Pro team plan.': {
      'zh-CN': '升级此项目可获得更深入的机器人信号、异常告警与增强日志上下文。需要 Pro 团队方案。',
      'zh-TW': '升級此專案可獲得更深入的機器人訊號、異常警示與增強日誌脈絡。需要 Pro 團隊方案。',
    },
    'Learn about Priority Projects': { 'zh-CN': '了解优先项目', 'zh-TW': '瞭解優先專案' },

    // ── 工具栏与预览后缀 ──
    'Default (controlled at the team level)': { 'zh-CN': '默认（在团队层级控制）', 'zh-TW': '預設（在團隊層級控制）' },
    'This setting allows you to choose your own custom domain in place of this suffix.': {
      'zh-CN': '可在此选择自定义域名替代此后缀。',
      'zh-TW': '可在此選擇自訂網域取代此後綴。',
    },
    'This takes precedence over the team-level preview deployment suffix.': {
      'zh-CN': '此设置优先于团队层级的预览部署后缀。',
      'zh-TW': '此設定優先於團隊層級的預覽部署後綴。',
    },
    'This feature is available on the Pro plan for $100 per month.': {
      'zh-CN': '此功能在 Pro 方案中可用，每月 $100。',
      'zh-TW': '此功能在 Pro 方案中可用，每月 $100。',
    },
    // 段落被 Pro plan 链接拆开时的尾部片段兜底
    'for $100 per month.': { 'zh-CN': '，每月 $100。', 'zh-TW': '，每月 $100。' },

    // ── 数据偏好 ──
    'Vercel may train on and share code and chat data with AI model providers for training purposes only. If you turn this off, we will not share data going forward for this project.': {
      'zh-CN': 'Vercel 可能仅为训练目的，将代码和聊天数据提供给 AI 模型提供商用于训练。关闭后，我们将不再分享该项目后续的数据。',
      'zh-TW': 'Vercel 可能僅為訓練目的，將程式碼和聊天資料提供給 AI 模型供應商進行訓練。關閉後，我們將不再分享此專案往後的資料。',
    },
    "Improve models with this project's data": {
      'zh-CN': '使用此项目的数据改进模型',
      'zh-TW': '使用此專案的資料改進模型',
    },
    'Disabled globally at Team level. To manage, open Team Settings.': {
      'zh-CN': '已在团队层级全局禁用。如需管理，请打开团队设置。',
      'zh-TW': '已在團隊層級全域停用。如需管理，請開啟團隊設定。',
    },

    // ── 转移 / 暂停 / 删除 ──
    'Transfer your project to another team without downtime or workflow interruptions.': {
      'zh-CN': '将项目转移到另一个团队，无需停机或中断工作流。',
      'zh-TW': '將專案轉移到另一個團隊，無需停機或中斷工作流程。',
    },
    'Transferring Projects': { 'zh-CN': '转移项目', 'zh-TW': '轉移專案' },
    'Pause Project': { 'zh-CN': '暂停项目', 'zh-TW': '暫停專案' },
    'Temporarily stop serving your Production Deployment so the project stops using metered resources. You can resume it at any time.': {
      'zh-CN': '暂时停止服务生产部署，使项目不再使用计费资源。可随时恢复。',
      'zh-TW': '暫時停止服務正式部署，使專案不再使用計費資源。可隨時恢復。',
    },
    'Preview Deployments, settings, and data are unaffected.': {
      'zh-CN': '预览部署、设置与数据不受影响。',
      'zh-TW': '預覽部署、設定與資料不受影響。',
    },
    'Learn more about pausing projects': { 'zh-CN': '了解暂停项目详情', 'zh-TW': '進一步瞭解暫停專案' },
    'Permanently delete this project and all deployments, domains, environment variables, serverless functions, and settings.': {
      'zh-CN': '永久删除此项目及其所有部署、域名、环境变量、无服务器函数和设置。',
      'zh-TW': '永久刪除此專案及其所有部署、網域、環境變數、無伺服器函式和設定。',
    },
    'Find Domain': { 'zh-CN': '查找域名', 'zh-TW': '尋找網域' },
    'Free .app or .dev Domain with Pro': {
      'zh-CN': 'Pro 赠送免费 .app 或 .dev 域名',
      'zh-TW': 'Pro 免費贈送 .app 或 .dev 網域',
    },

    // ── 构建与部署：框架 / 根目录 / 忽略步骤 / Node / 发布与保留 ──
    'Framework Settings': { 'zh-CN': '框架设置', 'zh-TW': '框架設定' },
    'When using a framework for a new project, it will be automatically detected. As a result, several project settings are automatically configured to achieve the best result. You can override them below.': {
      'zh-CN': '使用框架创建新项目时将自动检测框架。因此，多项项目设置会自动配置以获得最佳结果。你可以在下方覆盖这些设置。',
      'zh-TW': '使用框架建立新專案時將自動偵測框架。因此，多項專案設定會自動設定以獲得最佳結果。你可以在下方覆寫這些設定。',
    },
    'Development Command': { 'zh-CN': '开发命令', 'zh-TW': '開發命令' },
    'Override': { 'zh-CN': '覆盖', 'zh-TW': '覆寫' },
    'Build and Development Settings': { 'zh-CN': '构建与开发设置', 'zh-TW': '建置與開發設定' },
    'The directory within your project, where your code is located. Leave this field empty if your code is not located in a subdirectory.': {
      'zh-CN': '项目中存放代码的目录。如果代码不在子目录中，请将此字段留空。',
      'zh-TW': '專案中存放程式碼的目錄。如果程式碼不在子目錄中，請將此欄位留空。',
    },
    'Include files outside the root directory in the': {
      'zh-CN': '将根目录之外的文件包含到',
      'zh-TW': '將根目錄之外的檔案納入',
    },
    'Skip deployments': { 'zh-CN': '跳过部署', 'zh-TW': '略過部署' },
    'when there are no changes to the root directory or its dependencies.': {
      'zh-CN': '当根目录或其依赖未发生变更时。',
      'zh-TW': '當根目錄或其依賴未發生變更時。',
    },
    'Vercel skips builds for commits with a previously deployed SHA. Override with a shell command that exits 1 (build) or 0 (skip).': {
      'zh-CN': '对于已部署过相同 SHA 的提交，Vercel 将跳过构建。可用退出码为 1（构建）或 0（跳过）的 shell 命令覆盖此规则。',
      'zh-TW': '對於已部署過相同 SHA 的提交，Vercel 將略過建置。可用結束碼為 1（建置）或 0（略過）的 shell 命令覆寫此規則。',
    },
    'Behavior': { 'zh-CN': '行为', 'zh-TW': '行為' },
    'Automatic': { 'zh-CN': '自动', 'zh-TW': '自動' },
    'The Node.js version used during builds and for Serverless Functions. Redeploy to apply changes.': {
      'zh-CN': '构建期间与无服务器函数使用的 Node.js 版本。重新部署后更改生效。',
      'zh-TW': '建置期間與無伺服器函式使用的 Node.js 版本。重新部署後變更生效。',
    },
    'Roll out changes gradually by defining a traffic percentage for each stage.': {
      'zh-CN': '通过为每个阶段定义流量百分比来逐步发布变更。',
      'zh-TW': '透過為每個階段定義流量百分比來逐步發布變更。',
    },
    'Run Production builds before Pre-Production builds.': {
      'zh-CN': '先运行生产构建，再运行预生产构建。',
      'zh-TW': '先執行正式建置，再執行預生產建置。',
    },
    'Define a retention period for all Deployments for this Project. Deployments will be deleted after the defined time.': {
      'zh-CN': '为此项目的所有部署定义保留期限。超过设定时间后部署将被删除。',
      'zh-TW': '為此專案的所有部署定義保留期限。超過設定時間後部署將被刪除。',
    },

    // ── 部署保护：分享链接 / 例外 / 允许列表 / Sourcemaps ──
    'Shareable Links': { 'zh-CN': '可分享链接', 'zh-TW': '可分享連結' },
    "Give collaborators outside your Vercel team access to protected deployments.": {
      'zh-CN': '让 Vercel 团队之外的协作者也能访问受保护部署。',
      'zh-TW': '讓 Vercel 團隊之外的協作者也能存取受保護部署。',
    },
    "Create links for any deployment's up-to-date URL from the Share button on a deployment page, or from the toolbar on a Preview deployment. Shareable Links bypass Vercel Authentication, Password Protection, and Trusted IPs when those features are enabled. Active links for this project are listed below.": {
      'zh-CN': '可在部署页面的分享按钮或预览部署工具栏中，为任一部署的最新 URL 创建链接。启用后，可分享链接将绕过 Vercel 身份验证、密码保护与受信任 IP。本项目的有效链接列于下方。',
      'zh-TW': '可在部署頁面的分享按鈕或預覽部署工具列中，為任一部署的最新 URL 建立連結。啟用後，可分享連結將繞過 Vercel 身分驗證、密碼保護與受信任 IP。本專案的有效連結列於下方。',
    },
    'No active shareable links': { 'zh-CN': '暂无可用分享链接', 'zh-TW': '尚無可用分享連結' },
    "Links created from the Share button on this project's deployments will appear here.": {
      'zh-CN': '从本项目部署的分享按钮创建的链接将显示在此处。',
      'zh-TW': '從本專案部署的分享按鈕建立的連結將顯示在此處。',
    },
    'View All in Team Settings': { 'zh-CN': '在团队设置中查看全部', 'zh-TW': '在團隊設定中檢視全部' },
    'Deployment Protection Exceptions': { 'zh-CN': '部署保护例外', 'zh-TW': '部署保護例外' },
    'Specify pre-production domains to exclude from Deployment Protection. Listed domains are unprotected and publicly accessible.': {
      'zh-CN': '指定需要排除在部署保护之外的预生产域名。列出的域名不受保护，可公开访问。',
      'zh-TW': '指定需要排除在部署保護之外的預生產網域。列出的網域不受保護，可公開存取。',
    },
    'OPTIONS Allowlist': { 'zh-CN': 'OPTIONS 允许列表', 'zh-TW': 'OPTIONS 允許清單' },
    'Specify paths where OPTIONS requests bypass deployment protection. This allows CORS preflight requests, which browsers send without authentication. Any OPTIONS request whose path starts with a listed prefix bypasses protection.': {
      'zh-CN': '指定 OPTIONS 请求绕过部署保护的路径。这样可放行浏览器在未认证情况下发送的 CORS 预检请求。路径以所列前缀开头的 OPTIONS 请求将绕过保护。',
      'zh-TW': '指定 OPTIONS 要求繞過部署保護的路徑。這樣可放行瀏覽器在未驗證情況下傳送的 CORS 預檢要求。路徑以所列前置詞開頭的 OPTIONS 要求將繞過保護。',
    },
    'Allow OPTIONS Requests': { 'zh-CN': '允许 OPTIONS 请求', 'zh-TW': '允許 OPTIONS 要求' },
    'Protected Sourcemaps': { 'zh-CN': '受保护 Sourcemaps', 'zh-TW': '受保護 Sourcemaps' },
    'Ensures sourcemaps are only accessible to authenticated team members.': {
      'zh-CN': '确保 Sourcemap 仅可供已认证的团队成员访问。',
      'zh-TW': '確保 Sourcemap 僅可供已驗證的團隊成員存取。',
    },

    // ── Passport 身份提供商连接 ──
    'Create Connection': { 'zh-CN': '创建连接', 'zh-TW': '建立連線' },
    'Require visitors to sign in with your identity provider before accessing your deployments. Each project uses one connection.': {
      'zh-CN': '要求访客在访问部署前使用身份提供商登录。每个项目使用一个连接。',
      'zh-TW': '要求訪客在存取部署前使用身分提供商登入。每個專案使用一個連線。',
    },
    'Learn more about Passport': { 'zh-CN': '了解 Passport 详情', 'zh-TW': '瞭解 Passport 詳情' },
    'Choose the connection this project uses for Passport. A connection links Passport to your identity provider.': {
      'zh-CN': '选择本项目用于 Passport 的连接。连接会将 Passport 关联到你的身份提供商。',
      'zh-TW': '選擇本專案用於 Passport 的連線。連線會將 Passport 關聯到你的身分提供商。',
    },
    'Passport is only available on Enterprise plans.': {
      'zh-CN': 'Passport 仅在 Enterprise 套餐中可用。',
      'zh-TW': 'Passport 僅在 Enterprise 方案中可用。',
    },

    // ── 函数设置页：高级设置 / 区域 ──
    'Advanced Settings': { 'zh-CN': '高级设置', 'zh-TW': '進階設定' },
    'Configure detailed function settings manually.': {
      'zh-CN': '手动配置详细函数设置。',
      'zh-TW': '手動設定詳細函式設定。',
    },
    'A new Deployment is required for your changes to take effect.': {
      'zh-CN': '需重新部署一次，更改方可生效。',
      'zh-TW': '需重新部署一次，變更才會生效。',
    },
    "These are the regions on Vercel's network that your Vercel Functions will execute in. You are limited to 1 region on your current Hobby plan.": {
      'zh-CN': '这些是 Vercel 网络上你的函数将执行所在的区域。当前 Hobby 套餐仅限 1 个区域。',
      'zh-TW': '這些是 Vercel 網路上你的函式將執行所在的區域。目前 Hobby 方案僅限 1 個區域。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
