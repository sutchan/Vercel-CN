/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：登录 / 注册 / 新建项目流程
 * path: src/dict/coverage-auth.js
 * version: 0.47.9
 *
 * 覆盖 /login、/signup、/new 三个流程页里此前未收录的串。
 * `Don't have an account?`、新建项目页的三条说明（无账户自动创建 / 拖拽上传 /
 * 团队专属服务）已在 nav.js、coverage-integrations.js、console.js 收录，不重复。
 * 不收：登录方式品牌名（Google / ChatGPT / GitHub / GitLab / Bitbucket）、
 * 框架与模板名（Vite + React、Next.js …）、`Git provider` 里的服务商名。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 登录页 ──
    'Continue with ChatGPT': { 'zh-CN': '使用 ChatGPT 继续', 'zh-TW': '使用 ChatGPT 繼續' },
    'Continue with Claude': { 'zh-CN': '使用 Claude 继续', 'zh-TW': '使用 Claude 繼續' },
    'with Email →': { 'zh-CN': '使用邮箱 →', 'zh-TW': '使用電子郵件 →' },
    'By': { 'zh-CN': '由', 'zh-TW': '由' },
    'with Passkey': { 'zh-CN': '使用通行密钥', 'zh-TW': '使用通行金鑰' },
    'with SAML SSO': { 'zh-CN': '使用 SAML SSO', 'zh-TW': '使用 SAML SSO' },
    'Vercel logo': { 'zh-CN': 'Vercel 徽标', 'zh-TW': 'Vercel 標誌' },

    // ── 注册页 ──
    'is just a sign-up away.': { 'zh-CN': '只差一次注册。', 'zh-TW': '只差一次註冊。' },
    'continuing with a sign-up method': { 'zh-CN': '使用注册方式继续', 'zh-TW': '使用註冊方式繼續' },
    'Vercel Terms of Service': { 'zh-CN': 'Vercel 服务条款', 'zh-TW': 'Vercel 服務條款' },
    'from design to live': { 'zh-CN': '从设计到上线', 'zh-TW': '從設計到上線' },
    'to two patent-pending products': { 'zh-CN': '到两款待批专利产品', 'zh-TW': '到兩款待批專利產品' },

    // ── 新建项目页 ──
    'continuing with a Git provider': { 'zh-CN': '使用 Git 服务商继续', 'zh-TW': '使用 Git 服務商繼續' },
  });
})((window.VercelCN = window.VercelCN || {}));
