/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：账户设置 / 令牌 / 会话
 * path: src/dict-account.js
 * version: 0.6.0
 *
 * 覆盖 /account/settings 及其子页：个人资料、登录方式、邮箱、
 * 访问令牌、会话管理、双重验证与危险操作。
 * 依据：vercel.com/docs/accounts 的界面截图与 Vercel 令牌创建流程文档。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 账户设置：个人资料 ──
    'Display Name': { 'zh-CN': '显示名称', 'zh-TW': '顯示名稱' },
    'Default Team': { 'zh-CN': '默认团队', 'zh-TW': '預設團隊' },
    'Set Avatar': { 'zh-CN': '设置头像', 'zh-TW': '設定頭像' },
    'Change Avatar': { 'zh-CN': '更换头像', 'zh-TW': '更換頭像' },
    'Update Avatar': { 'zh-CN': '更新头像', 'zh-TW': '更新頭像' },
    'Your avatar': { 'zh-CN': '你的头像', 'zh-TW': '你的頭像' },
    'Account Name': { 'zh-CN': '账户名称', 'zh-TW': '帳戶名稱' },
    'Account ID': { 'zh-CN': '账户 ID', 'zh-TW': '帳戶 ID' },
    'Account Slug': { 'zh-CN': '账户标识', 'zh-TW': '帳戶代稱' },
    'Saved': { 'zh-CN': '已保存', 'zh-TW': '已儲存' },
    'Please use up to 48 characters': { 'zh-CN': '最多使用 48 个字符', 'zh-TW': '最多使用 48 個字元' },

    // ── 登录与身份验证 ──
    'Login Connections': { 'zh-CN': '登录关联', 'zh-TW': '登入連結' },
    'Add Connection': { 'zh-CN': '添加关联', 'zh-TW': '新增連結' },
    'Add New': { 'zh-CN': '新增', 'zh-TW': '新增' },
    'Passkey': { 'zh-CN': '通行密钥', 'zh-TW': '通行金鑰' },
    'Add Passkey': { 'zh-CN': '添加通行密钥', 'zh-TW': '新增通行金鑰' },
    'SAML Single Sign-On': { 'zh-CN': 'SAML 单点登录', 'zh-TW': 'SAML 單一登入' },
    'Reconnect': { 'zh-CN': '重新连接', 'zh-TW': '重新連結' },
    'Unverified': { 'zh-CN': '未验证', 'zh-TW': '未驗證' },
    'Verification': { 'zh-CN': '验证', 'zh-TW': '驗證' },

    // ── 邮箱 ──
    'Emails': { 'zh-CN': '邮箱', 'zh-TW': '電子郵件' },
    'Primary': { 'zh-CN': '主要', 'zh-TW': '主要' },
    'Primary Email': { 'zh-CN': '主要邮箱', 'zh-TW': '主要電子郵件' },
    'Set as Primary': { 'zh-CN': '设为主要', 'zh-TW': '設為主要' },
    'Add Another': { 'zh-CN': '再添加一个', 'zh-TW': '再新增一個' },
    'Add Email': { 'zh-CN': '添加邮箱', 'zh-TW': '新增電子郵件' },
    'Resend Verification Email': { 'zh-CN': '重新发送验证邮件', 'zh-TW': '重新傳送驗證郵件' },
    'Email Preferences': { 'zh-CN': '邮件偏好', 'zh-TW': '郵件偏好' },
    'Product Updates': { 'zh-CN': '产品更新', 'zh-TW': '產品更新' },

    // ── 访问令牌 ──
    'Tokens': { 'zh-CN': '令牌', 'zh-TW': '權杖' },
    'Scope': { 'zh-CN': '范围', 'zh-TW': '範圍' },
    'Full Account': { 'zh-CN': '完整账户', 'zh-TW': '完整帳戶' },
    'Expiration': { 'zh-CN': '有效期', 'zh-TW': '到期時間' },
    'No Expiration': { 'zh-CN': '永不过期', 'zh-TW': '永不過期' },
    '1 Day': { 'zh-CN': '1 天', 'zh-TW': '1 天' },
    '7 Days': { 'zh-CN': '7 天', 'zh-TW': '7 天' },
    '30 Days': { 'zh-CN': '30 天', 'zh-TW': '30 天' },
    '60 Days': { 'zh-CN': '60 天', 'zh-TW': '60 天' },
    '90 Days': { 'zh-CN': '90 天', 'zh-TW': '90 天' },
    '1 Year': { 'zh-CN': '1 年', 'zh-TW': '1 年' },
    'Copy your token now': { 'zh-CN': '立即复制你的令牌', 'zh-TW': '立即複製你的權杖' },
    'Revoke': { 'zh-CN': '吊销', 'zh-TW': '撤銷' },
    'Revoke Token': { 'zh-CN': '吊销令牌', 'zh-TW': '撤銷權杖' },
    'Delete Token': { 'zh-CN': '删除令牌', 'zh-TW': '刪除權杖' },
    'Last Used': { 'zh-CN': '最近使用', 'zh-TW': '上次使用' },
    'Created At': { 'zh-CN': '创建时间', 'zh-TW': '建立時間' },
    'Never Used': { 'zh-CN': '从未使用', 'zh-TW': '從未使用' },
    'No Tokens': { 'zh-CN': '暂无令牌', 'zh-TW': '尚無權杖' },
    'Tokens are used to authenticate with the Vercel API.': {
      'zh-CN': '令牌用于通过 Vercel API 进行身份验证。',
      'zh-TW': '權杖用於透過 Vercel API 進行身分驗證。',
    },

    // ── 会话管理 ──
    'Active Sessions': { 'zh-CN': '活动会话', 'zh-TW': '作用中工作階段' },
    'Current Session': { 'zh-CN': '当前会话', 'zh-TW': '目前工作階段' },
    'IP Address': { 'zh-CN': 'IP 地址', 'zh-TW': 'IP 位址' },
    'Location': { 'zh-CN': '位置', 'zh-TW': '位置' },
    'Device': { 'zh-CN': '设备', 'zh-TW': '裝置' },
    'Browser': { 'zh-CN': '浏览器', 'zh-TW': '瀏覽器' },
    'Revoke Session': { 'zh-CN': '吊销会话', 'zh-TW': '撤銷工作階段' },
    'This device': { 'zh-CN': '此设备', 'zh-TW': '此裝置' },

    // ── 双重验证与安全 ──
    'Enable Two-Factor Authentication': { 'zh-CN': '启用双重验证', 'zh-TW': '啟用雙重驗證' },
    'Disable Two-Factor Authentication': { 'zh-CN': '停用双重验证', 'zh-TW': '停用雙重驗證' },
    'Authenticator App': { 'zh-CN': '身份验证器应用', 'zh-TW': '驗證器應用程式' },
    'Download Recovery Codes': { 'zh-CN': '下载恢复代码', 'zh-TW': '下載復原碼' },
    'Account Recovery': { 'zh-CN': '账户恢复', 'zh-TW': '帳戶復原' },

    // ── 危险操作 ──
    'Danger Zone': { 'zh-CN': '危险区域', 'zh-TW': '危險區域' },
    'Delete your account': { 'zh-CN': '删除你的账户', 'zh-TW': '刪除你的帳戶' },
    'Transfer Ownership': { 'zh-CN': '转移所有权', 'zh-TW': '轉移所有權' },
  });
})((window.VercelCN = window.VercelCN || {}));
