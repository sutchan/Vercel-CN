/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：账户设置 / 令牌 / 会话
 * path: src/dict-account.js
 * version: 0.45.0
 *
 * 覆盖 /account/settings 及其子页：个人资料、登录方式、邮箱、
 * 访问令牌、会话管理、双重验证、通知渠道、团队成员与邀请、危险操作。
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
    'This is your avatar.': { 'zh-CN': '这是你的头像。', 'zh-TW': '這是你的頭像。' },
    'Upload a custom avatar from your files.': { 'zh-CN': '从文件上传自定义头像。', 'zh-TW': '從檔案上傳自訂頭像。' },
    'An avatar is optional but strongly recommended.': {
      'zh-CN': '头像为可选项，但强烈建议设置。',
      'zh-TW': '頭像為選用項目，但強烈建議設定。',
    },
    'Please enter your full name, or a display name you are comfortable with.': {
      'zh-CN': '请输入你的全名，或你习惯的显示名称。',
      'zh-TW': '請輸入你的全名，或你慣用的顯示名稱。',
    },
    'Please use 32 characters at maximum.': { 'zh-CN': '最多使用 32 个字符。', 'zh-TW': '最多使用 32 個字元。' },
    'Please use 48 characters at maximum.': { 'zh-CN': '最多使用 48 个字符。', 'zh-TW': '最多使用 48 個字元。' },
    'This is your URL namespace within Vercel.': { 'zh-CN': '这是你在 Vercel 的 URL 命名空间。', 'zh-TW': '這是你在 Vercel 的 URL 命名空間。' },
    'Default Scopes': { 'zh-CN': '默认范围', 'zh-TW': '預設範圍' },
    'Your API and CLI requests use this team by default.': {
      'zh-CN': '你的 API 与 CLI 请求默认使用该团队。',
      'zh-TW': '你的 API 與 CLI 請求預設使用此團隊。',
    },
    'Landing Page': { 'zh-CN': '落地页', 'zh-TW': '到達頁' },
    'Choose which team or organization opens when you visit the dashboard.': {
      'zh-CN': '选择访问仪表盘时打开的团队或组织。',
      'zh-TW': '選擇造訪儀表板時開啟的團隊或組織。',
    },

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
    'Enter the email addresses you want to use to log in with Vercel. Your primary email will be used for account-related notifications.': {
      'zh-CN': '输入你用于登录 Vercel 的邮箱地址。主邮箱将用于账户相关通知。',
      'zh-TW': '輸入你用於登入 Vercel 的電子郵件地址。主要電子郵件將用於帳戶相關通知。',
    },
    'Emails must be verified to be able to log in with them or be used as primary email.': {
      'zh-CN': '邮箱必须验证后，才能用于登录或作为主邮箱。',
      'zh-TW': '電子郵件必須驗證後，才能用於登入或作為主要電子郵件。',
    },

    // ── 手机号与用户 ID ──
    'Your Phone Number': { 'zh-CN': '你的手机号码', 'zh-TW': '你的手機號碼' },
    'Enter a phone number to receive important service updates by SMS.': {
      'zh-CN': '输入手机号码，以通过短信接收重要服务更新。',
      'zh-TW': '輸入手機號碼，以透過簡訊接收重要服務更新。',
    },
    'A code will be sent to verify.': { 'zh-CN': '将发送验证码进行验证。', 'zh-TW': '將傳送驗證碼進行驗證。' },
    'User ID': { 'zh-CN': '用户 ID', 'zh-TW': '使用者 ID' },
    'This is your user ID within Vercel.': { 'zh-CN': '这是你在 Vercel 的用户 ID。', 'zh-TW': '這是你在 Vercel 的使用者 ID。' },
    'Use it when interacting with the Vercel API.': {
      'zh-CN': '与 Vercel API 交互时使用它。',
      'zh-TW': '與 Vercel API 互動時使用它。',
    },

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

    // ── 通知设置 ──
    'Web': { 'zh-CN': '网页', 'zh-TW': '網頁' },
    'Push': { 'zh-CN': '推送', 'zh-TW': '推送' },
    'SMS': { 'zh-CN': '短信', 'zh-TW': '簡訊' },
    'Mute': { 'zh-CN': '静音', 'zh-TW': '靜音' },
    'No projects': { 'zh-CN': '无项目', 'zh-TW': '無專案' },
    'Subscribe Device': { 'zh-CN': '订阅设备', 'zh-TW': '訂閱裝置' },
    'Feature Requests': { 'zh-CN': '功能请求', 'zh-TW': '功能要求' },
    'Team join and role change requests': {
      'zh-CN': '团队加入与角色变更请求',
      'zh-TW': '團隊加入與角色變更請求',
    },
    'Deployment Access Requests': { 'zh-CN': '部署访问请求', 'zh-TW': '部署存取請求' },
    'Deployment Failures': { 'zh-CN': '部署失败', 'zh-TW': '部署失敗' },
    'Deployment Ready': { 'zh-CN': '部署就绪', 'zh-TW': '部署就緒' },
    'Renewals': { 'zh-CN': '续期', 'zh-TW': '續約' },
    'Transfers': { 'zh-CN': '转移', 'zh-TW': '轉移' },
    'Integration Updates': { 'zh-CN': '集成更新', 'zh-TW': '整合更新' },
    'Schema Validation Errors': { 'zh-CN': 'Schema 校验错误', 'zh-TW': 'Schema 驗證錯誤' },
    'Size Limit Alerts': { 'zh-CN': '大小限制告警', 'zh-TW': '大小限制警示' },
    'Import detection': { 'zh-CN': '导入检测', 'zh-TW': '匯入偵測' },
    'New Resource Detected': { 'zh-CN': '检测到新资源', 'zh-TW': '偵測到新資源' },
    'Git Integrations': { 'zh-CN': 'Git 集成', 'zh-TW': 'Git 整合' },
    'Manage your personal notification settings for the Tanox team.': {
      'zh-CN': '管理 Tanox 团队的个人通知设置。',
      'zh-TW': '管理 Tanox 團隊的個人通知設定。',
    },
    'Receive notifications in your Vercel notification inbox.': {
      'zh-CN': '在 Vercel 通知收件箱中接收通知。',
      'zh-TW': '在 Vercel 通知收件匣中接收通知。',
    },
    'Receive notifications at your selected email address.': {
      'zh-CN': '发送到所选邮箱接收通知。',
      'zh-TW': '傳送至所選電子郵件地址接收通知。',
    },
    'Receive notifications on subscribed devices.': {
      'zh-CN': '在已订阅设备上接收通知。',
      'zh-TW': '在已訂閱裝置上接收通知。',
    },
    'Select projects to mute notifications for.': {
      'zh-CN': '选择要静音通知的项目。',
      'zh-TW': '選擇要靜音通知的專案。',
    },
    'Comment notifications are managed per deployment, change your preference via the toolbar menu.': {
      'zh-CN': '评论通知按部署管理，可通过工具栏菜单修改偏好。',
      'zh-TW': '留言通知按部署管理，可透過工具列選單修改偏好。',
    },

    // ── 团队成员 ──
    'Manage team members and invitations': { 'zh-CN': '管理团队成员与邀请', 'zh-TW': '管理團隊成員與邀請' },
    'Invite Members': { 'zh-CN': '邀请成员', 'zh-TW': '邀請成員' },
    'Add new members to your team by entering their email address and assigning a role': { 'zh-CN': '输入邮箱地址并分配角色，即可向团队添加新成员。', 'zh-TW': '輸入電子郵件地址並指派角色，即可新增團隊成員。' },
    'Add more': { 'zh-CN': '添加更多', 'zh-TW': '新增更多' },
    'Start a free trial of the': { 'zh-CN': '开始免费试用', 'zh-TW': '開始免費試用' },
    'to invite Team Members.': { 'zh-CN': '以邀请团队成员。', 'zh-TW': '以邀請團隊成員。' },
    'All Team Roles': { 'zh-CN': '所有团队角色', 'zh-TW': '所有團隊角色' },
    '2FA Status': { 'zh-CN': '双重验证状态', 'zh-TW': '雙重驗證狀態' },
    'Date': { 'zh-CN': '日期', 'zh-TW': '日期' },
  });
})((window.VercelCN = window.VercelCN || {}));
