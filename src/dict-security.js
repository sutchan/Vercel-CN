/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：长句与说明文案（安全）
 * path: src/dict-security.js
 * version: 0.19.0
 *
 * 安全页的 FAQ 答复、防护能力与隔离说明等整句文案。
 * 文案取自 vercel.com 公开页面的整行文本，逐条与原文完全一致。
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
    'Vercel CLI Policies': { 'zh-CN': 'Vercel CLI 策略', 'zh-TW': 'Vercel CLI 原則' },
    'VCR Policies': { 'zh-CN': 'VCR 策略', 'zh-TW': 'VCR 原則' },
    'Turborepo CLI Policies': { 'zh-CN': 'Turborepo CLI 策略', 'zh-TW': 'Turborepo CLI 原則' },
    'Learn more about OIDC Policies for': { 'zh-CN': '了解 OIDC 策略详情，适用于', 'zh-TW': '進一步瞭解適用於' },
  });
})((window.VercelCN = window.VercelCN || {}));
