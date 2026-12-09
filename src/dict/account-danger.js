/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：账户安全与认证
 * path: src/dict/account-danger.js
 * version: 0.45.12
 *
 * 覆盖 /account/settings：登录方式、双重身份验证、团队认证、邀请（Invites）、
 * 入门提示（onboarding tips）重置、个人账户删除。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 入门提示重置 ──
    'Reset Tips': { 'zh-CN': '重置提示', 'zh-TW': '重設提示' },
    'See onboarding tips you might have missed.': {
      'zh-CN': '查看你可能错过的入门提示。',
      'zh-TW': '查看你可能錯過的入門提示。',
    },
    'Resetting will make all onboarding tips re-appear.': {
      'zh-CN': '重置后，所有入门提示将重新出现。',
      'zh-TW': '重設後，所有入門提示將重新出現。',
    },

    // ── 删除个人账户 ──
    'Permanently remove your Personal Account and all of its contents from the Vercel platform. This action is not reversible, so please continue with caution.': {
      'zh-CN': '永久从 Vercel 平台移除你的个人账户及其全部内容。此操作不可撤销，请谨慎继续。',
      'zh-TW': '永久從 Vercel 平台移除你的個人帳戶及其全部內容。此操作不可撤銷，請謹慎繼續。',
    },
    'Delete Personal Account': { 'zh-CN': '删除个人账户', 'zh-TW': '刪除個人帳戶' },

    // ── 登录方式 ──
    'Sign-in Methods': { 'zh-CN': '登录方式', 'zh-TW': '登入方式' },
    'Customize how you access your account. Link your Git profiles and set up passkeys for seamless, secure authentication.': {
      'zh-CN': '自定义你访问账户的方式。关联 Git 资料并设置通行密钥，实现流畅、安全的身份验证。',
      'zh-TW': '自訂你存取帳戶的方式。連結 Git 資料並設定通行金鑰，實現流暢、安全的身分驗證。',
    },
    'More options': { 'zh-CN': '更多选项', 'zh-TW': '更多選項' },

    // ── 双重身份验证 ──
    'Protects your account by requiring a second factor at sign-in.': {
      'zh-CN': '在登录时要求提供第二重验证因素，以保护你的账户。',
      'zh-TW': '登入時要求提供第二重驗證因素，以保護你的帳戶。',
    },
    'Authenticator App (TOTP)': { 'zh-CN': '身份验证器应用 (TOTP)', 'zh-TW': '驗證器應用程式 (TOTP)' },
    'Enrolled': { 'zh-CN': '已注册', 'zh-TW': '已註冊' },
    'Replace': { 'zh-CN': '更换', 'zh-TW': '更換' },

    // ── 团队认证 ──
    'Team Authentication': { 'zh-CN': '团队认证', 'zh-TW': '團隊認證' },
    'Authentication methods for connecting to your organization\'s teams.': {
      'zh-CN': '用于连接你所属组织团队的身份验证方式。',
      'zh-TW': '用於連接你所屬組織團隊的身分驗證方式。',
    },
    'If any of your teams have SAML enabled you\'ll see them here to connect.': {
      'zh-CN': '如果你的团队启用了 SAML，将在此显示以供连接。',
      'zh-TW': '如果你的團隊啟用了 SAML，將在此顯示以供連接。',
    },

    // ── 邀请（Invites）空态 ──
    'Invites': { 'zh-CN': '邀请', 'zh-TW': '邀請' },
    'Manage your Vercel invites.': {
      'zh-CN': '管理你的 Vercel 邀请。',
      'zh-TW': '管理你的 Vercel 邀請。',
    },
    'No Invites Yet': { 'zh-CN': '暂无邀请', 'zh-TW': '尚無邀請' },
    'Invitations from teams and organizations appear here.': {
      'zh-CN': '来自团队与组织的邀请将显示在此。',
      'zh-TW': '來自團隊與組織的邀請將顯示在此。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
