/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：套餐 / 账单 / 发票
 * path: src/dict/billing.js
 * version: 0.45.2
 *
 * 仅补充通用账单模块（dict-common.js）之外的套餐、结算与付款字段。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 套餐 ──
    'Current Plan': { 'zh-CN': '当前套餐', 'zh-TW': '目前方案' },
    'Manage Plan': { 'zh-CN': '管理套餐', 'zh-TW': '管理方案' },
    'Monthly': { 'zh-CN': '按月', 'zh-TW': '按月' },
    'Annual': { 'zh-CN': '按年', 'zh-TW': '按年' },
    'Per Month': { 'zh-CN': '每月', 'zh-TW': '每月' },
    'Seats': { 'zh-CN': '席位', 'zh-TW': '席次' },
    'Credits': { 'zh-CN': '额度', 'zh-TW': '額度' },
    'Coupon Code': { 'zh-CN': '优惠码', 'zh-TW': '優惠碼' },

    // ── 账单周期与金额 ──
    'Billing Cycle': { 'zh-CN': '账单周期', 'zh-TW': '帳單週期' },
    'Estimated Total': { 'zh-CN': '预估总额', 'zh-TW': '預估總額' },
    'Amount Due': { 'zh-CN': '应付金额', 'zh-TW': '應付金額' },
    'Paid': { 'zh-CN': '已支付', 'zh-TW': '已付款' },
    'Unpaid': { 'zh-CN': '未支付', 'zh-TW': '未付款' },
    'Past Due': { 'zh-CN': '已逾期', 'zh-TW': '已逾期' },
    'Spend Management': { 'zh-CN': '支出管理', 'zh-TW': '支出管理' },
    'Usage Alerts': { 'zh-CN': '用量提醒', 'zh-TW': '用量警示' },

    // ── 付款信息 ──
    'Add Payment Method': { 'zh-CN': '添加付款方式', 'zh-TW': '新增付款方式' },
    'Billing Email': { 'zh-CN': '账单邮箱', 'zh-TW': '帳單電子郵件' },
    'Billing Address': { 'zh-CN': '账单地址', 'zh-TW': '帳單地址' },
    'Company Name': { 'zh-CN': '公司名称', 'zh-TW': '公司名稱' },
    'Tax ID': { 'zh-CN': '税号', 'zh-TW': '統一編號' },

    // ── 发票 ──
    'Invoice History': { 'zh-CN': '发票历史', 'zh-TW': '發票紀錄' },
    'Download Invoice': { 'zh-CN': '下载发票', 'zh-TW': '下載發票' },
    'All Invoices': { 'zh-CN': '全部发票', 'zh-TW': '全部發票' },
    'No Invoices': { 'zh-CN': '暂无发票', 'zh-TW': '尚無發票' },
    "You currently don't have any invoices.": { 'zh-CN': '你当前还没有任何发票。', 'zh-TW': '你目前還沒有任何發票。' },
    // ── 定价与席位 ──
    'Popular': { 'zh-CN': '最受欢迎', 'zh-TW': '最受歡迎' },
    'Custom': { 'zh-CN': '定制', 'zh-TW': '自訂' },
    'Add-on': { 'zh-CN': '附加项', 'zh-TW': '附加項' },
    'Add-Ons': { 'zh-CN': '附加项', 'zh-TW': '附加項' },
    'Start a free trial': { 'zh-CN': '开始免费试用', 'zh-TW': '開始免費試用' },
    'Sign up for free': { 'zh-CN': '免费注册', 'zh-TW': '免費註冊' },
    'Start a free Pro trial': { 'zh-CN': '开始 Pro 免费试用', 'zh-TW': '開始 Pro 免費試用' },
    'Contact our sales team': { 'zh-CN': '联系我们的销售团队', 'zh-TW': '聯絡我們的銷售團隊' },
    'Talk to sales': { 'zh-CN': '联系销售', 'zh-TW': '聯絡銷售' },
    'Get started for free': { 'zh-CN': '免费开始使用', 'zh-TW': '免費開始使用' },
    'Team Seats': { 'zh-CN': '团队席位', 'zh-TW': '團隊席次' },
    'Developer seat': { 'zh-CN': '开发者席位', 'zh-TW': '開發者席次' },
    'Viewer seat': { 'zh-CN': '查看者席位', 'zh-TW': '檢視者席次' },
    'Billing seat': { 'zh-CN': '账单席位', 'zh-TW': '帳單席次' },
    'Remote Cache': { 'zh-CN': '远程缓存', 'zh-TW': '遠端快取' },
    'Build minutes': { 'zh-CN': '构建分钟数', 'zh-TW': '構建分鐘數' },
    'Basic machines': { 'zh-CN': '基础机器', 'zh-TW': '基礎機器' },
    'Standard machines': { 'zh-CN': '标准机器', 'zh-TW': '標準機器' },
    'Enhanced machines': { 'zh-CN': '增强机器', 'zh-TW': '增強機器' },
    'Turbo machines': { 'zh-CN': '极速机器', 'zh-TW': '極速機器' },
    'Elastic machines': { 'zh-CN': '弹性机器', 'zh-TW': '彈性機器' },
    'Unlimited Deployments': { 'zh-CN': '无限部署', 'zh-TW': '無限部署' },
    'Deployment Storage': { 'zh-CN': '部署存储', 'zh-TW': '部署儲存' },
    'Preview Deployment Suffix': { 'zh-CN': '预览部署后缀', 'zh-TW': '預覽部署後綴' },
    'Custom Environments': { 'zh-CN': '自定义环境', 'zh-TW': '自訂環境' },
    'Monorepo Support': { 'zh-CN': '单一仓库支持', 'zh-TW': '單一儲存庫支援' },
    'Webhook Triggers': { 'zh-CN': 'Webhook 触发器', 'zh-TW': 'Webhook 觸發器' },
    'Multi-tenant support': { 'zh-CN': '多租户支持', 'zh-TW': '多租戶支援' },
    'OAuth Sign-in': { 'zh-CN': 'OAuth 登录', 'zh-TW': 'OAuth 登入' },
    'Multi-Factor Authentication (MFA)': { 'zh-CN': '多因素身份验证（MFA）', 'zh-TW': '多因素驗證（MFA）' },
    'Role-Based Access Control': { 'zh-CN': '基于角色的访问控制', 'zh-TW': '角色型存取控制' },
    'Password Protection': { 'zh-CN': '密码保护', 'zh-TW': '密碼保護' },
    'SSO Protected Previews': { 'zh-CN': 'SSO 保护的预览', 'zh-TW': 'SSO 保護的預覽' },
    'Static IPs (shared pool)': { 'zh-CN': '静态 IP（共享池）', 'zh-TW': '靜態 IP（共享集區）' },
    'Secure Compute': { 'zh-CN': '安全计算', 'zh-TW': '安全運算' },
    'Directory Sync (SCIM)': { 'zh-CN': '目录同步（SCIM）', 'zh-TW': '目錄同步（SCIM）' },
    'SAML Single Sign-On (SSO)': { 'zh-CN': 'SAML 单点登录（SSO）', 'zh-TW': 'SAML 單一登入（SSO）' },
    'Compliance': { 'zh-CN': '合规', 'zh-TW': '合規' },
    'Frequently asked questions': { 'zh-CN': '常见问题', 'zh-TW': '常見問題' },
    'Layout Shift Tool': { 'zh-CN': '布局偏移工具', 'zh-TW': '版面位移工具' },
    'Draft Mode': { 'zh-CN': '草稿模式', 'zh-TW': '草稿模式' },
    'Productivity Integrations': { 'zh-CN': '效率集成', 'zh-TW': '生產力整合' },
    'Accessibility Audit': { 'zh-CN': '无障碍审计', 'zh-TW': '無障礙稽核' },
    'Marketplace Integrations': { 'zh-CN': '市场集成', 'zh-TW': '市場整合' },
    'Observability Events': { 'zh-CN': '可观测性事件', 'zh-TW': '可觀測性事件' },
    'Custom Monitors': { 'zh-CN': '自定义监控', 'zh-TW': '自訂監控' },
    'Reporting windows': { 'zh-CN': '报表窗口', 'zh-TW': '報表視窗' },
    'UTM Parameters': { 'zh-CN': 'UTM 参数', 'zh-TW': 'UTM 參數' },
    'Tracing Spans': { 'zh-CN': '追踪跨度', 'zh-TW': '追蹤跨度' },
    'Trace Retention': { 'zh-CN': '追踪保留期', 'zh-TW': '追蹤保留期' },
    'Drains Volume': { 'zh-CN': '日志导出的数据量', 'zh-TW': '日誌匯出的資料量' },
    'Access Security': { 'zh-CN': '访问安全', 'zh-TW': '存取安全' },
    'Query engine': { 'zh-CN': '查询引擎', 'zh-TW': '查詢引擎' },
    'Advanced metrics': { 'zh-CN': '高级指标', 'zh-TW': '進階指標' },

    // ── 套餐升级与权益 ──
    'Hobby Plan': { 'zh-CN': 'Hobby 套餐', 'zh-TW': 'Hobby 方案' },
    'Invoices': { 'zh-CN': '发票', 'zh-TW': '發票' },
    'Unlock on-demand usage, collaboration, and faster builds.': {
      'zh-CN': '解锁按需用量、协作与更快的构建。',
      'zh-TW': '解鎖按需用量、協作與更快的建置。',
    },
    'Get started with $20 in credit.': { 'zh-CN': '使用 $20 额度即可开始。', 'zh-TW': '用 $20 額度即可開始。' },
    'Flexible usage credit': { 'zh-CN': '灵活用量额度', 'zh-TW': '彈性用量額度' },
    '$20 /month included': { 'zh-CN': '已含 $20 / 月', 'zh-TW': '已含 $20 / 月' },
    'Flat Rate CDN with traffic spike protection': {
      'zh-CN': '固定费率 CDN，含流量峰值防护',
      'zh-TW': '固定費率 CDN，含流量峰值防護',
    },
    'Team Collaboration': { 'zh-CN': '团队协作', 'zh-TW': '團隊協作' },
    'Free domain': { 'zh-CN': '免费域名', 'zh-TW': '免費網域' },
    'Free Viewer Seats': { 'zh-CN': '免费查看者席位', 'zh-TW': '免費檢視者席次' },
    'Global network': { 'zh-CN': '全球网络', 'zh-TW': '全球網路' },
    'Observability tools': { 'zh-CN': '可观测性工具', 'zh-TW': '可觀測性工具' },
    'Advanced WAF Protection': { 'zh-CN': '高级 WAF 防护', 'zh-TW': '進階 WAF 防護' },
    'Elastic Build Machines': { 'zh-CN': '弹性构建机器', 'zh-TW': '彈性構建機器' },
    'Enterprise-grade paid add-ons': { 'zh-CN': '企业级付费附加项', 'zh-TW': '企業級付費附加項' },
    'Upgrading to paid Pro enables Elastic for eligible projects by default. Machine size is selected automatically. Build CPU-minute usage can vary and may incur charges.': {
      'zh-CN': '升级到付费 Pro 后，符合条件的项目默认启用 Elastic。机器规格自动选择；构建 CPU 分钟用量可能不同，并可能产生费用。',
      'zh-TW': '升級到付費 Pro 後，符合條件的專案預設啟用 Elastic。機器規格自動選擇；建置 CPU 分鐘用量可能不同，並可能產生費用。',
    },
    'Learn more about Elastic Build Machines': {
      'zh-CN': '了解弹性构建机器详情',
      'zh-TW': '進一步瞭解彈性構建機器',
    },
    'Learn more about Pricing and Plans': {
      'zh-CN': '了解定价与套餐详情',
      'zh-TW': '進一步瞭解定價與方案',
    },

    // ── 付款方式 ──
    'Payments for domains, add-ons, and other usage are made using the default card.': {
      'zh-CN': '域名、附加项及其他用量将使用默认卡片支付。',
      'zh-TW': '網域、附加項及其他用量將使用預設卡片支付。',
    },
    'No payment methods added': { 'zh-CN': '尚未添加付款方式', 'zh-TW': '尚未新增付款方式' },
    'At most, three credit cards can be added.': {
      'zh-CN': '最多可添加三张信用卡。',
      'zh-TW': '最多可新增三張信用卡。',
    },
    'Add Card': { 'zh-CN': '添加卡片', 'zh-TW': '新增卡片' },

    // ── AI Gateway 额度 ──
    'AI Gateway Credit': { 'zh-CN': 'AI Gateway 额度', 'zh-TW': 'AI Gateway 額度' },
    'AI Gateway Credits': { 'zh-CN': 'AI Gateway 额度', 'zh-TW': 'AI Gateway 額度' },
    'Purchase credit for AI Gateway. These are separate from any credit included in your Pro plan.': {
      'zh-CN': '购买 AI Gateway 额度。该额度与 Pro 套餐内含额度相互独立。',
      'zh-TW': '購買 AI Gateway 額度。此額度與 Pro 方案內含額度相互獨立。',
    },
    'Current Balance': { 'zh-CN': '当前余额', 'zh-TW': '目前餘額' },
    'Buy AI Gateway Credit': { 'zh-CN': '购买 AI Gateway 额度', 'zh-TW': '購買 AI Gateway 額度' },
    'Auto-reload': { 'zh-CN': '自动充值', 'zh-TW': '自動儲值' },
    'Off': { 'zh-CN': '关闭', 'zh-TW': '關閉' },
    'Credit expires 1 year after purchase.': {
      'zh-CN': '额度在购买 1 年后到期。',
      'zh-TW': '額度於購買 1 年後到期。',
    },
    'Learn more about AI Gateway Credit': {
      'zh-CN': '了解 AI Gateway 额度详情',
      'zh-TW': '進一步瞭解 AI Gateway 額度',
    },

    // ── 固定费率 CDN ──
    'Fixed CDN pricing with built-in protection for single day spikes in usage. Exceeding capacity may move you to the next tier at the start of your next billing cycle.': {
      'zh-CN': '固定费率 CDN 定价内置单日用量峰值保护。超出容量后，可能在下一账单周期开始时升级到下一等级。',
      'zh-TW': '固定費率 CDN 定價內建單日用量峰值保護。超出容量後，可能在下一帳單週期開始時升級到下一級別。',
    },
    'Hobby Allocation': { 'zh-CN': 'Hobby 配额', 'zh-TW': 'Hobby 額度' },
    '1M CDN Requests and 100 GB Data transfer': {
      'zh-CN': '100 万次 CDN 请求与 100 GB 数据传输',
      'zh-TW': '100 萬次 CDN 請求與 100 GB 資料傳輸',
    },
    'Exclude projects from capacity (optional)': {
      'zh-CN': '从容量配额中排除项目（可选）',
      'zh-TW': '從容量配額中排除專案（選用）',
    },
    'Learn more about Fixed Rate CDN': {
      'zh-CN': '了解固定费率 CDN 详情',
      'zh-TW': '進一步瞭解固定費率 CDN',
    },

    // ── 附加项 ──
    'Add features to your plan and manage the ones your team uses.': {
      'zh-CN': '向套餐添加功能，并管理团队正在使用的功能。',
      'zh-TW': '為方案新增功能，並管理團隊正在使用的功能。',
    },

    // ── 支出管理 / 预算 ──
    'Set budgets across your team. Usage can count toward multiple budgets.': { 'zh-CN': '为整个团队设置预算。用量可计入多个预算。', 'zh-TW': '為整個團隊設定預算。用量可計入多個預算。' },
    'AI Gateway budgets': { 'zh-CN': 'AI Gateway 预算', 'zh-TW': 'AI Gateway 預算' },
    'are managed separately.': { 'zh-CN': '单独管理。', 'zh-TW': '單獨管理。' },
    'Upgrade to Pro to set budgets and configure notifications, webhooks, and automatic pausing at spend thresholds.': { 'zh-CN': '升级到 Pro 后即可设置预算，并配置通知、Webhook，以及在支出阈值处自动暂停。', 'zh-TW': '升級至 Pro 後即可設定預算，並設定通知、Webhook，以及在支出門檻自動暫停。' },
  });
})((window.VercelCN = window.VercelCN || {}));
