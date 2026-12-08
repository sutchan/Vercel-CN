/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：长句与说明文案（安全）
 * path: src/dict-security.js
 * version: 0.30.0
 *
 * 安全与隐私设置页的看板、令牌吊销、Git 范围、提交验证、密钥、审计日志、
 * 身份配置、双重验证强制、IP 可见性与封禁规则等整句文案。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    "From code to runtime, security is built into every deployment": {
      'zh-CN': '从代码到运行时，安全内建于每次部署。',
      'zh-TW': '從程式碼到執行階段，安全性內建於每次部署。',
    },
    "From automatically blocking compromised dependencies to scanning every pull request for vulnerabilities, Vercel makes shipping secure code faster": {
      'zh-CN': '从自动阻断受感染的依赖，到扫描每个 Pull Request 的漏洞，Vercel 让交付安全代码更快。',
      'zh-TW': '從自動阻擋受感染的相依套件，到掃描每個 Pull Request 的漏洞，Vercel 讓交付安全程式碼更快。',
    },
    "See where you’re exposed and what needs attention, with security checks across your accounts, projects, and deployments brought together in one place": {
      'zh-CN': '将账户、项目与部署的安全检查汇总到一处，清楚看到暴露面与待处理项。',
      'zh-TW': '將帳戶、專案與部署的安全檢查彙整到一處，清楚看出暴露面與待處理項目。',
    },
    "Protect deployments and workspaces with workspace security controls.": {
      'zh-CN': '通过工作区安全设置保护部署与工作区。',
      'zh-TW': '透過工作區安全設定保護部署與工作區。',
    },
    "Assign roles to give team members the permissions they need to work on your projects.": {
      'zh-CN': '分配角色，为团队成员授予处理项目所需的权限。',
      'zh-TW': '指派角色，為團隊成員授予處理專案所需的權限。',
    },
    "Secure your Vercel project's preview and production URLs with fine-grained access control.": {
      'zh-CN': '用细粒度访问控制保护 Vercel 项目的预览与生产 URL。',
      'zh-TW': '以精細的存取控制保護 Vercel 專案的預覽與生產 URL。',
    },
    "Track and analyze your team members' activity. Accessed by team members with the owner role.": {
      'zh-CN': '跟踪并分析团队成员的活动。仅所有者角色可访问。',
      'zh-TW': '追蹤並分析團隊成員的活動。僅擁有者角色可存取。',
    },
    "Manage your organization's memberships by integrating with third-party identity providers.": {
      'zh-CN': '通过集成第三方身份提供商来管理组织成员资格。',
      'zh-TW': '透過整合第三方身分供應商來管理組織成員資格。',
    },
    "The Vercel CDN & deployment platform primarily uses Amazon Web Services (AWS). In the case of an AWS outage, our network is resilient to regional downtime.": {
      'zh-CN': 'Vercel CDN 与部署平台主要使用 AWS。若 AWS 出现故障，我们的网络可抵御区域性中断。',
      'zh-TW': 'Vercel CDN 與部署平台主要使用 AWS。若 AWS 發生故障，我們的網路可抵禦區域性中斷。',
    },
    "Vercel will automatically route traffic to the nearest available edge.": {
      'zh-CN': 'Vercel 会自动将流量路由到最近的可用边缘节点。',
      'zh-TW': 'Vercel 會自動將流量路由至最近的可用邊緣節點。',
    },
    "Enterprise Teams on Vercel have their own build infrastructure ensuring isolation from Hobby/Pro accounts on Vercel.": {
      'zh-CN': 'Vercel 上的 Enterprise 团队拥有独立构建基础设施，与 Hobby/Pro 账户隔离。',
      'zh-TW': 'Vercel 上的 Enterprise 團隊擁有獨立建置基礎設施，與 Hobby/Pro 帳戶隔離。',
    },

    // ── OIDC 策略 ──
    'OIDC Policies': { 'zh-CN': 'OIDC 策略', 'zh-TW': 'OIDC 原則' },
    'Configure policies that exchange OIDC tokens from external identity providers for Vercel CLI, VCR, or Turborepo CLI access tokens.': {
      'zh-CN': '配置策略，将外部身份提供商的 OIDC 令牌交换为 Vercel CLI、VCR 或 Turborepo CLI 访问令牌。',
      'zh-TW': '設定原則，將外部身分供應商的 OIDC 權杖交換為 Vercel CLI、VCR 或 Turborepo CLI 存取權杖。',
    },
    'Configure policies that exchange OIDC tokens from external identity providers for Vercel CLI or VCR access tokens. Turborepo CLI policies are configured at the team level.': {
      'zh-CN': '配置策略，将外部身份提供商的 OIDC 令牌交换为 Vercel CLI 或 VCR 访问令牌。Turborepo CLI 策略在团队层级配置。',
      'zh-TW': '設定原則，將外部身分供應商的 OIDC 權杖交換為 Vercel CLI 或 VCR 存取權杖。Turborepo CLI 原則在團隊層級設定。',
    },
    'Vercel CLI Policies': { 'zh-CN': 'Vercel CLI 策略', 'zh-TW': 'Vercel CLI 原則' },
    'VCR Policies': { 'zh-CN': 'VCR 策略', 'zh-TW': 'VCR 原則' },
    'Turborepo CLI Policies': { 'zh-CN': 'Turborepo CLI 策略', 'zh-TW': 'Turborepo CLI 原則' },
    'Learn more about OIDC Policies for': { 'zh-CN': '了解 OIDC 策略详情，适用于', 'zh-TW': '進一步瞭解適用於' },

    // ── 安全看板 ──
    'Security Dashboard': { 'zh-CN': '安全仪表盘', 'zh-TW': '安全儀表板' },
    "Review and improve your team's security posture.": {
      'zh-CN': '审查并提升团队的安全态势。',
      'zh-TW': '審查並改善團隊的安全態勢。',
    },

    // ── 令牌吊销 ──
    'Token Revocation': { 'zh-CN': '令牌吊销', 'zh-TW': '權杖撤銷' },
    'Personal Access Tokens': { 'zh-CN': '个人访问令牌', 'zh-TW': '個人存取權杖' },
    'Vercel App Tokens': { 'zh-CN': 'Vercel 应用令牌', 'zh-TW': 'Vercel 應用程式權杖' },
    'API Keys (AI Gateway and Sandbox)': { 'zh-CN': 'API 密钥（AI Gateway 与沙箱）', 'zh-TW': 'API 金鑰（AI Gateway 與沙箱）' },
    'Never revoked': { 'zh-CN': '从未吊销', 'zh-TW': '從未撤銷' },
    'Select one or more token types to revoke.': { 'zh-CN': '选择一个或多个要吊销的令牌类型。', 'zh-TW': '選擇一個或多個要撤銷的權杖類型。' },
    'Revoke Tokens': { 'zh-CN': '吊销令牌', 'zh-TW': '撤銷權杖' },

    // ── 受保护 Git 范围 ──
    'Protected Git Scopes': { 'zh-CN': '受保护 Git 范围', 'zh-TW': '受保護 Git 範圍' },
    'Add a Git scope to protect.': { 'zh-CN': '添加要保护的 Git 范围。', 'zh-TW': '新增要保護的 Git 範圍。' },
    'Enterprise Plan': { 'zh-CN': 'Enterprise 套餐', 'zh-TW': 'Enterprise 方案' },
    'Protected Git Scopes are available on the': { 'zh-CN': '受保护 Git 范围在', 'zh-TW': '受保護 Git 範圍在' },
    'Protected Git Scopes are available on the Enterprise Plan.': {
      'zh-CN': '受保护 Git 范围仅 Enterprise 套餐可用。',
      'zh-TW': '受保護 Git 範圍僅 Enterprise 方案可用。',
    },

    // ── 提交验证与密钥值 ──
    'Require Verified Commits': { 'zh-CN': '要求已验证提交', 'zh-TW': '要求已驗證提交' },
    'Verified Commits': { 'zh-CN': '已验证提交', 'zh-TW': '已驗證提交' },
    'Learn more about Verified Commits': { 'zh-CN': '了解已验证提交详情', 'zh-TW': '進一步瞭解已驗證提交' },
    'Separate Production Secret Values': { 'zh-CN': '分离生产环境密钥值', 'zh-TW': '分離正式環境金鑰值' },
    'Require Separate Values': { 'zh-CN': '要求分离值', 'zh-TW': '要求分離值' },

    // ── 审计日志 ──
    'Audit Logs': { 'zh-CN': '审计日志', 'zh-TW': '稽核日誌' },
    'Export Audit Log': { 'zh-CN': '导出审计日志', 'zh-TW': '匯出稽核日誌' },
    "Export your team's activity up to the last 90 days.": {
      'zh-CN': '导出团队最近 90 天内的活动。',
      'zh-TW': '匯出團隊最近 90 天內的活動。',
    },
    'Export CSV': { 'zh-CN': '导出 CSV', 'zh-TW': '匯出 CSV' },
    'SIEM Integration': { 'zh-CN': 'SIEM 集成', 'zh-TW': 'SIEM 整合' },
    "Audit log streaming isn't available on your plan.": {
      'zh-CN': '当前套餐不支持审计日志流式传输。',
      'zh-TW': '目前方案不支援稽核日誌串流。',
    },
    'Audit Logs are available on the': { 'zh-CN': '审计日志在', 'zh-TW': '稽核日誌在' },
    'Audit Logs are available on the Enterprise Plan.': {
      'zh-CN': '审计日志仅 Enterprise 套餐可用。',
      'zh-TW': '稽核日誌僅 Enterprise 方案可用。',
    },

    // ── 身份配置 ──
    'Authentication and User Provisioning': { 'zh-CN': '身份验证与用户配置', 'zh-TW': '身分驗證與使用者佈建' },
    'Allow team members to log in with an identity provider.': {
      'zh-CN': '允许团队成员使用身份提供商登录。',
      'zh-TW': '允許團隊成員使用身分供應商登入。',
    },
    'Require team members to log in with SAML.': { 'zh-CN': '要求团队成员使用 SAML 登录。', 'zh-TW': '要求團隊成員使用 SAML 登入。' },
    'Directory Sync': { 'zh-CN': '目录同步', 'zh-TW': '目錄同步' },
    'Provision and deprovision accounts with your identity provider.': {
      'zh-CN': '通过身份提供商配置和取消配置账户。',
      'zh-TW': '透過身分供應商佈建與取消佈建帳戶。',
    },
    'Enterprise Managed Users': { 'zh-CN': '企业版受管理用户', 'zh-TW': '企業版受管理使用者' },
    'Enforced SAML and Directory Sync are required to configure domain verification.': {
      'zh-CN': '配置域名验证需要强制启用 SAML 和目录同步。',
      'zh-TW': '設定網域驗證需要強制啟用 SAML 和目錄同步。',
    },
    'Enterprise Managed Authentication': { 'zh-CN': '企业版受管理身份验证', 'zh-TW': '企業版受管理身分驗證' },
    'Manage trusted issuers for your team.': { 'zh-CN': '为团队管理受信任颁发者。', 'zh-TW': '為團隊管理受信任簽發者。' },
    'Learn more about SAML Single Sign-On': { 'zh-CN': '了解 SAML 单点登录详情', 'zh-TW': '進一步瞭解 SAML 單一登入' },

    // ── 双重验证强制 ──
    'Two-Factor Authentication Enforcement': { 'zh-CN': '双重验证强制策略', 'zh-TW': '雙重驗證強制原則' },
    "Require two-factor authentication (2FA) for members of this team. Members without 2FA keep their membership but can't access this team. Review each member's 2FA status on the": {
      'zh-CN': '要求该团队成员启用双重验证（2FA）。未启用 2FA 的成员保留成员资格，但无法访问该团队。请在',
      'zh-TW': '要求這個團隊成員啟用雙重驗證（2FA）。未啟用 2FA 的成員保留成員資格，但無法存取此團隊。請在',
    },
    'team members page': { 'zh-CN': '团队成员页面', 'zh-TW': '團隊成員頁面' },
    "Before enabling enforcement, confirm that every team member has 2FA enabled. CI/CD tokens belonging to members without 2FA will stop working for this team.": {
      'zh-CN': '启用强制策略前，请确认每位团队成员均已启用 2FA。未启用 2FA 成员所属的 CI/CD 令牌将无法在此团队使用。',
      'zh-TW': '啟用強制原則前，請確認每位團隊成員均已啟用 2FA。未啟用 2FA 成員所屬的 CI/CD 權杖將無法在此團隊使用。',
    },
    'Learn more about Two-Factor Authentication Enforcement': {
      'zh-CN': '了解双重验证强制策略详情',
      'zh-TW': '進一步瞭解雙重驗證強制原則',
    },

    // ── IP 可见性 ──
    'IP Address Visibility': { 'zh-CN': 'IP 地址可见性', 'zh-TW': 'IP 位址可見性' },
    'Show or hide IP addresses in the Vercel Dashboard and Log Drains. IP addresses may be considered personal information under certain data protection laws.': {
      'zh-CN': '在 Vercel 仪表盘和日志导出中显示或隐藏 IP 地址。在部分数据保护法律下，IP 地址可能被视为个人信息。',
      'zh-TW': '在 Vercel 儀表板和日誌匯出中顯示或隱藏 IP 位址。在部分資料保護法律下，IP 位址可能被視為個人資訊。',
    },
    'Show in Vercel Dashboard': { 'zh-CN': '在 Vercel 仪表盘显示', 'zh-TW': '在 Vercel 儀表板顯示' },
    'When on, IP addresses appear in Firewall data, Observability, and Monitoring queries.': {
      'zh-CN': '开启后，IP 地址将出现在防火墙数据、可观测性和监控查询中。',
      'zh-TW': '開啟後，IP 位址將出現在防火牆資料、可觀測性和監控查詢中。',
    },
    'Show in Log Drains': { 'zh-CN': '在日志导出中显示', 'zh-TW': '在日誌匯出中顯示' },
    'When on, IP addresses appear in Log Drains.': { 'zh-CN': '开启后，IP 地址将出现在日志导出中。', 'zh-TW': '開啟後，IP 位址將出現在日誌匯出中。' },
    'Learn more in our': { 'zh-CN': '查看我们的', 'zh-TW': '查看我們的' },
    'Privacy Statement': { 'zh-CN': '隐私声明', 'zh-TW': '隱私權聲明' },
    'Learn more in our Privacy Statement': { 'zh-CN': '在隐私声明中了解更多', 'zh-TW': '前往隱私權聲明進一步瞭解' },

    // ── IP 封禁 ──
    "Block requests from specific IP addresses and CIDRs. Blocked requests don't count toward your bill.": {
      'zh-CN': '拦截来自特定 IP 地址和 CIDR 的请求。被拦截的请求不计入账单。',
      'zh-TW': '封鎖來自特定 IP 位址和 CIDR 的要求。遭封鎖的要求不計入帳單。',
    },
    'Add Rule': { 'zh-CN': '添加规则', 'zh-TW': '新增規則' },
    'Host': { 'zh-CN': '主机', 'zh-TW': '主機' },
    'Note': { 'zh-CN': '备注', 'zh-TW': '備註' },
    'Your team has no IP Blocking rules.': { 'zh-CN': '你的团队暂无 IP 封禁规则。', 'zh-TW': '你的團隊尚無 IP 封鎖規則。' },
    'IP Blocking is available on the': { 'zh-CN': 'IP 封禁在', 'zh-TW': 'IP 封鎖在' },
    'IP Blocking is available on the Enterprise Plan.': {
      'zh-CN': 'IP 封禁仅 Enterprise 套餐可用。',
      'zh-TW': 'IP 封鎖僅 Enterprise 方案可用。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
