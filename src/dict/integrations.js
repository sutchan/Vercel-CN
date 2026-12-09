/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：集成 / 市场 / 存储接入
 * path: src/dict/integrations.js
 * version: 0.45.8
 *
 * 覆盖 Integration Marketplace、Git 服务商、数据库与对象存储接入字段、连接器权限设置与应用管理。
 * 品牌名（GitHub / Slack / Postgres 等）保持原文，不纳入词条。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 集成市场 ──
    'Integration': { 'zh-CN': '集成', 'zh-TW': '整合' },
    'Marketplace': { 'zh-CN': '应用市场', 'zh-TW': '應用市場' },
    'Browse Marketplace': { 'zh-CN': '浏览应用市场', 'zh-TW': '瀏覽應用市場' },
    'Add Integration': { 'zh-CN': '添加集成', 'zh-TW': '新增整合' },
    'Install': { 'zh-CN': '安装', 'zh-TW': '安裝' },
    'Installed': { 'zh-CN': '已安装', 'zh-TW': '已安裝' },
    'Uninstall': { 'zh-CN': '卸载', 'zh-TW': '解除安裝' },
    'Scopes': { 'zh-CN': '权限范围', 'zh-TW': '權限範圍' },
    'Git Provider': { 'zh-CN': 'Git 服务商', 'zh-TW': 'Git 服務商' },
    'Git Providers': { 'zh-CN': 'Git 服务商', 'zh-TW': 'Git 服務商' },
    'Slack Integration': { 'zh-CN': 'Slack 集成', 'zh-TW': 'Slack 整合' },
    'Get updates on deployment status, comments, and projects directly in your Slack channels.': {
      'zh-CN': '直接在 Slack 频道中接收部署状态、评论与项目更新。',
      'zh-TW': '直接在 Slack 頻道中接收部署狀態、留言與專案更新。',
    },

    // ── 存储接入 ──
    'Store': { 'zh-CN': '存储库', 'zh-TW': '儲存庫' },
    'Object Storage': { 'zh-CN': '对象存储', 'zh-TW': '物件儲存' },
    'Bucket': { 'zh-CN': '存储桶', 'zh-TW': '儲存桶' },
    'Table': { 'zh-CN': '数据表', 'zh-TW': '資料表' },
    'Schema': { 'zh-CN': '架构', 'zh-TW': '結構描述' },
    'Query': { 'zh-CN': '查询', 'zh-TW': '查詢' },
    'Rows': { 'zh-CN': '行', 'zh-TW': '資料列' },
    'Connection': { 'zh-CN': '连接', 'zh-TW': '連線' },
    'Endpoint': { 'zh-CN': '端点', 'zh-TW': '端點' },
    'Credentials': { 'zh-CN': '凭据', 'zh-TW': '認證資訊' },
    'Access Key': { 'zh-CN': '访问密钥', 'zh-TW': '存取金鑰' },
    'Secret Key': { 'zh-CN': '密钥', 'zh-TW': '金鑰' },

    // ── API / Webhook ──
    'API Key': { 'zh-CN': 'API 密钥', 'zh-TW': 'API 金鑰' },
    'API Keys': { 'zh-CN': 'API 密钥', 'zh-TW': 'API 金鑰' },
    'Token': { 'zh-CN': '令牌', 'zh-TW': '權杖' },
    'Webhook': { 'zh-CN': 'Webhook', 'zh-TW': 'Webhook' },
    'Webhooks': { 'zh-CN': 'Webhook', 'zh-TW': 'Webhook' },
    'Add Webhooks': { 'zh-CN': '添加 Webhook', 'zh-TW': '新增 Webhook' },
    'Choose which projects should send events to the specified endpoint.': {
      'zh-CN': '选择哪些项目应向指定端点发送事件。',
      'zh-TW': '選擇哪些專案應向指定端點傳送事件。',
    },
    'Specific Projects': { 'zh-CN': '特定项目', 'zh-TW': '特定專案' },
    'Select the events the webhook will listen to. At least one must be selected.': {
      'zh-CN': '选择该 Webhook 要监听的事件。至少选择一项。',
      'zh-TW': '選擇此 Webhook 要監聽的事件。至少須選擇一項。',
    },
    // 句中 POST 在 <code> 内不翻译，按前后片段分别收录
    'Webhooks events will be sent as': { 'zh-CN': 'Webhook 事件将作为', 'zh-TW': 'Webhook 事件將作為' },
    'request to this URL.': { 'zh-CN': '请求发送到此 URL。', 'zh-TW': '請求傳送至此 URL。' },
    'This feature is available on the Pro plan.': { 'zh-CN': '此功能在 Pro 方案中可用。', 'zh-TW': '此功能在 Pro 方案中可用。' },
    // 段落被 Pro plan 链接拆开时的片段兜底
    'This feature is available on the': { 'zh-CN': '此功能在', 'zh-TW': '此功能在' },
    'Pro plan': { 'zh-CN': 'Pro 方案', 'zh-TW': 'Pro 方案' },

    // ── 连接器（Connect / Connectors） ──
    'Connector': { 'zh-CN': '连接器', 'zh-TW': '連接器' },
    'Connectors': { 'zh-CN': '连接器', 'zh-TW': '連接器' },
    'Link Connector': { 'zh-CN': '关联连接器', 'zh-TW': '關聯連接器' },
    'Create Connector': { 'zh-CN': '创建连接器', 'zh-TW': '建立連接器' },
    'No connectors connected': { 'zh-CN': '尚未连接任何连接器', 'zh-TW': '尚未連結任何連接器' },
    'Link an existing team connector or create a new one to access third-party APIs from this project.': {
      'zh-CN': '关联团队已有的连接器，或新建一个，以便在此项目中访问第三方 API。',
      'zh-TW': '關聯團隊已有的連接器，或建立一個新的，以便在此專案中存取第三方 API。',
    },
    'Vercel Connect': { 'zh-CN': 'Vercel 连接', 'zh-TW': 'Vercel 連線' },
    'Connect your applications to external services.': { 'zh-CN': '将应用连接到外部服务。', 'zh-TW': '將應用連線至外部服務。' },
    'Connector Permissions': { 'zh-CN': '连接器权限', 'zh-TW': '連接器權限' },
    'Require the': { 'zh-CN': '需要', 'zh-TW': '需要' },
    'role or': { 'zh-CN': '角色或', 'zh-TW': '角色或' },
    'Connector Manager': { 'zh-CN': '连接器管理员', 'zh-TW': '連接器管理員' },
    'permission to:': { 'zh-CN': '权限以：', 'zh-TW': '權限以：' },
    'Create and manage connectors': { 'zh-CN': '创建并管理连接器', 'zh-TW': '建立並管理連接器' },

    // ── 应用管理 ──
    'Apps': { 'zh-CN': '应用', 'zh-TW': '應用程式' },
    'Grant apps access to your team or create and manage your own apps.': {
      'zh-CN': '向应用授予团队访问权限，或创建并管理你自己的应用。',
      'zh-TW': '授予應用程式存取團隊的權限，或建立並管理你自己的應用程式。',
    },
    'Create App': { 'zh-CN': '创建应用', 'zh-TW': '建立應用程式' },
    'No Apps found.': { 'zh-CN': '未找到应用。', 'zh-TW': '找不到應用程式。' },

    // ── Sign in with Vercel 授权应用 ──
    'Sign in with Vercel': { 'zh-CN': '使用 Vercel 登录', 'zh-TW': '使用 Vercel 登入' },
    'Use your Vercel account to log in to third-party applications.': {
      'zh-CN': '使用你的 Vercel 账户登录第三方应用。',
      'zh-TW': '使用你的 Vercel 帳戶登入第三方應用程式。',
    },
    'Filter...': { 'zh-CN': '筛选...', 'zh-TW': '篩選...' },
    'Owned by Vercel': { 'zh-CN': '归属 Vercel', 'zh-TW': '歸屬 Vercel' },
    'An MCP client': { 'zh-CN': '一个 MCP 客户端', 'zh-TW': '一個 MCP 用戶端' },
    'Owned by Vercel MCP': { 'zh-CN': '归属 Vercel MCP', 'zh-TW': '歸屬 Vercel MCP' },

    // ── 部署推荐集成 ──
    'Optional Integrations': { 'zh-CN': '可选集成', 'zh-TW': '可選整合' },
    'Recommended Integrations': { 'zh-CN': '推荐集成', 'zh-TW': '推薦整合' },
    'Set up the products or services used in this project directly from your Vercel dashboard': {
      'zh-CN': '直接在 Vercel 控制台中为本项目配置所需的产品或服务',
      'zh-TW': '直接在 Vercel 控制台中為本專案設定所需的產品或服務',
    },
    'Free autoscaling Postgres': { 'zh-CN': '免费自动扩缩容 Postgres', 'zh-TW': '免費自動擴充 Postgres' },
    'created. Review the recommended integrations below, then deploy.': {
      'zh-CN': '已创建。请查看下方推荐的集成，然后部署。',
      'zh-TW': '已建立。請查看下方推薦的整合，然後部署。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
