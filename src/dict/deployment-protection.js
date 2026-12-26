/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：项目设置 · 部署保护（Deployment Protection）
 * path: src/dict/deployment-protection.js
 * version: 0.45.26
 *
 * 覆盖部署保护页的文案新变体与内联链接 / 代码元素拆分后的文本片段。
 * 背景：deploy.js（195 行）与 project-settings.js（200 行）已满额，且二者已有整句词条；
 * 但页面把 OIDC tokens / IP addresses / CORS preflight / x-vercel-protection-bypass /
 * VERCEL_AUTOMATION_BYPASS_SECRET / pre-production domains 渲染为内联链接或代码，
 * 使整句文本节点被拆分而失配，故另立模块承接新变体与片段，旧词条保留以兼容旧页面。
 * 取证来源：用户提供的登录态截图（/sut/github-cn/settings/deployment-protection）。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 受信任来源：新版文案（CI / local tooling → CLI / local testing）与链接拆分片段 ──
    "Let trusted projects and services access this project's protected deployments using short-lived OIDC tokens. Use it for service-to-service calls, CLI, or local testing.": {
      'zh-CN': '允许受信任的项目与服务通过短期 OIDC 令牌访问本项目的受保护部署。可用于服务间调用、CLI 或本地测试。',
      'zh-TW': '允許受信任的專案與服務透過短期 OIDC 權杖存取本專案的受保護部署。可用於服務間呼叫、CLI 或本機測試。',
    },
    "Let trusted projects and services access this project's protected deployments using short-lived": {
      'zh-CN': '允许受信任的项目与服务访问本项目的受保护部署，使用短期',
      'zh-TW': '允許受信任的專案與服務存取本專案的受保護部署，使用短期',
    },
    'OIDC tokens': { 'zh-CN': 'OIDC 令牌。', 'zh-TW': 'OIDC 權杖。' },
    'Use it for service-to-service calls, CLI, or local testing.': {
      'zh-CN': '可用于服务间调用、CLI 或本地测试。',
      'zh-TW': '可用於服務間呼叫、CLI 或本機測試。',
    },
    'All tokens can access matching environments,': {
      'zh-CN': '所有令牌可访问匹配的环境，',
      'zh-TW': '所有權杖可存取匹配的環境，',
    },
    'tokens can access': { 'zh-CN': '令牌可访问', 'zh-TW': '權杖可存取' },

    // ── 受信任 IP：IP addresses 链接拆分片段 ──
    'Restrict access to deployments to visitors from specific': {
      'zh-CN': '仅允许来自特定',
      'zh-TW': '僅允許來自特定',
    },
    'IP addresses': { 'zh-CN': 'IP 地址', 'zh-TW': 'IP 位址' },
    'only. A maximum of 20': {
      'zh-CN': '的访客访问部署。最多可添加 20 个',
      'zh-TW': '的訪客存取部署。最多可新增 20 個',
    },
    'can be added.': { 'zh-CN': '。', 'zh-TW': '。' },

    // ── 自动化绕过保护：请求头与系统环境变量代码元素拆分片段 ──
    "Let automation services access this project's protected deployments. To bypass Deployment Protection, send the": {
      'zh-CN': '允许自动化服务访问本项目的受保护部署。要绕过部署保护，请发送',
      'zh-TW': '允許自動化服務存取本專案的受保護部署。要繞過部署保護，請傳送',
    },
    'header with any value below. Designate one secret as the': {
      'zh-CN': '请求头，取值为下方任一值。将其中一个密钥设为',
      'zh-TW': '要求標頭，取值為下方任一值。將其中一個金鑰設為',
    },
    'system environment variable to make it available to all deployments.': {
      'zh-CN': '系统环境变量，即可供所有部署使用。',
      'zh-TW': '系統環境變數，即可供所有部署使用。',
    },

    // ── 可分享链接：新版文案（逗号 / Preview Deployment）与空态新变体 ──
    "Create links for any deployment's up-to-date URL, from the Share button on a deployment page, or from the toolbar on a Preview Deployment. Shareable Links bypass Vercel Authentication, Password Protection, and Trusted IPs when those features are enabled. Active links for this project are listed below.": {
      'zh-CN': '可在部署页面的分享按钮或预览部署工具栏中，为任一部署的最新 URL 创建链接。启用后，可分享链接将绕过 Vercel 身份验证、密码保护与受信任 IP。本项目的有效链接列于下方。',
      'zh-TW': '可在部署頁面的分享按鈕或預覽部署工具列中，為任一部署的最新 URL 建立連結。啟用後，可分享連結將繞過 Vercel 身分驗證、密碼保護與受信任 IP。本專案的有效連結列於下方。',
    },
    "Links created from the Share button on the project's deployments will appear here.": {
      'zh-CN': '从本项目部署的分享按钮创建的链接将显示在此处。',
      'zh-TW': '從本專案部署的分享按鈕建立的連結將顯示在此處。',
    },

    // ── 部署保护例外：pre-production domains 链接拆分片段 ──
    'Specify': { 'zh-CN': '指定', 'zh-TW': '指定' },
    'pre-production domains': { 'zh-CN': '预生产域名', 'zh-TW': '預生產網域' },
    'to exclude from Deployment Protection. Listed domains are unprotected and publicly accessible.': {
      'zh-CN': '以排除在部署保护之外。列出的域名不受保护，可公开访问。',
      'zh-TW': '以排除在部署保護之外。列出的網域不受保護，可公開存取。',
    },

    // ── OPTIONS 允许列表：CORS preflight 链接拆分片段 ──
    'Specify paths where OPTIONS requests bypass deployment protection. This allows': {
      'zh-CN': '指定 OPTIONS 请求绕过部署保护的路径。这样可放行浏览器在未认证情况下发送的',
      'zh-TW': '指定 OPTIONS 要求繞過部署保護的路徑。這樣可放行瀏覽器在未驗證情況下傳送的',
    },
    'CORS preflight': { 'zh-CN': 'CORS 预检', 'zh-TW': 'CORS 預檢' },
    'requests, which browsers send without authentication. Any OPTIONS request whose path starts with a listed prefix bypasses protection.': {
      'zh-CN': '请求。路径以所列前缀开头的 OPTIONS 请求将绕过保护。',
      'zh-TW': '要求。路徑以所列前置詞開頭的 OPTIONS 要求將繞過保護。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
