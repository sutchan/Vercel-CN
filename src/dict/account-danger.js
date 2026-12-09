/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：账户偏好重置与危险操作
 * path: src/dict/account-danger.js
 * version: 0.45.3
 *
 * 覆盖 /account/settings 底部：入门提示（onboarding tips）重置、个人账户删除。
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
  });
})((window.VercelCN = window.VercelCN || {}));
