/**
 * 翻译抽样用例（第 10 部分：项目设置 · 部署保护页）
 * path: scripts/samples-deployment-protection.mjs
 * version: 0.45.26
 *
 * 由 scripts/samples.mjs 聚合导出；Deployment Protection 页词条与链接拆分片段用例请追加到此文件。
 */
export const SAMPLES_DEPLOYMENT_PROTECTION = [
  ["Let trusted projects and services access this project's protected deployments using short-lived OIDC tokens. Use it for service-to-service calls, CLI, or local testing.", 'zh-CN', '允许受信任的项目与服务通过短期 OIDC 令牌访问本项目的受保护部署。可用于服务间调用、CLI 或本地测试。'],
  ["Let trusted projects and services access this project's protected deployments using short-lived OIDC tokens. Use it for service-to-service calls, CLI, or local testing.", 'zh-TW', '允許受信任的專案與服務透過短期 OIDC 權杖存取本專案的受保護部署。可用於服務間呼叫、CLI 或本機測試。'],
  ["Let trusted projects and services access this project's protected deployments using short-lived", 'zh-CN', '允许受信任的项目与服务访问本项目的受保护部署，使用短期'],
  ['OIDC tokens', 'zh-CN', 'OIDC 令牌。'],
  ['OIDC tokens', 'zh-TW', 'OIDC 權杖。'],
  ['Use it for service-to-service calls, CLI, or local testing.', 'zh-CN', '可用于服务间调用、CLI 或本地测试。'],
  ['All tokens can access matching environments,', 'zh-CN', '所有令牌可访问匹配的环境，'],
  ['All tokens can access matching environments,', 'zh-TW', '所有權杖可存取匹配的環境，'],
  ['tokens can access', 'zh-CN', '令牌可访问'],
  ['Restrict access to deployments to visitors from specific', 'zh-CN', '仅允许来自特定'],
  ['IP addresses', 'zh-CN', 'IP 地址'],
  ['IP addresses', 'zh-TW', 'IP 位址'],
  ['only. A maximum of 20', 'zh-CN', '的访客访问部署。最多可添加 20 个'],
  ['can be added.', 'zh-CN', '。'],
  ["Let automation services access this project's protected deployments. To bypass Deployment Protection, send the", 'zh-CN', '允许自动化服务访问本项目的受保护部署。要绕过部署保护，请发送'],
  ['header with any value below. Designate one secret as the', 'zh-CN', '请求头，取值为下方任一值。将其中一个密钥设为'],
  ['header with any value below. Designate one secret as the', 'zh-TW', '要求標頭，取值為下方任一值。將其中一個金鑰設為'],
  ['system environment variable to make it available to all deployments.', 'zh-CN', '系统环境变量，即可供所有部署使用。'],
  ["Create links for any deployment's up-to-date URL, from the Share button on a deployment page, or from the toolbar on a Preview Deployment. Shareable Links bypass Vercel Authentication, Password Protection, and Trusted IPs when those features are enabled. Active links for this project are listed below.", 'zh-CN', '可在部署页面的分享按钮或预览部署工具栏中，为任一部署的最新 URL 创建链接。启用后，可分享链接将绕过 Vercel 身份验证、密码保护与受信任 IP。本项目的有效链接列于下方。'],
  ["Create links for any deployment's up-to-date URL, from the Share button on a deployment page, or from the toolbar on a Preview Deployment. Shareable Links bypass Vercel Authentication, Password Protection, and Trusted IPs when those features are enabled. Active links for this project are listed below.", 'zh-TW', '可在部署頁面的分享按鈕或預覽部署工具列中，為任一部署的最新 URL 建立連結。啟用後，可分享連結將繞過 Vercel 身分驗證、密碼保護與受信任 IP。本專案的有效連結列於下方。'],
  ["Links created from the Share button on the project's deployments will appear here.", 'zh-CN', '从本项目部署的分享按钮创建的链接将显示在此处。'],
  ['Specify', 'zh-CN', '指定'],
  ['pre-production domains', 'zh-CN', '预生产域名'],
  ['pre-production domains', 'zh-TW', '預生產網域'],
  ['to exclude from Deployment Protection. Listed domains are unprotected and publicly accessible.', 'zh-CN', '以排除在部署保护之外。列出的域名不受保护，可公开访问。'],
  ['Specify paths where OPTIONS requests bypass deployment protection. This allows', 'zh-CN', '指定 OPTIONS 请求绕过部署保护的路径。这样可放行浏览器在未认证情况下发送的'],
  ['CORS preflight', 'zh-CN', 'CORS 预检'],
  ['CORS preflight', 'zh-TW', 'CORS 預檢'],
  ['requests, which browsers send without authentication. Any OPTIONS request whose path starts with a listed prefix bypasses protection.', 'zh-CN', '请求。路径以所列前缀开头的 OPTIONS 请求将绕过保护。'],
];
