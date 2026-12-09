/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：账单发票信息设置
 * path: src/dict/billing-invoice.js
 * version: 0.45.11
 *
 * 覆盖 /dashboard/[team]/settings/billing 的发票表单：发票邮箱接收人、
 * 公司名称、账单地址、发票语言、采购订单、税号说明，以及发票列表空态说明。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 发票邮箱接收人 ──
    'Invoice Email Recipient': { 'zh-CN': '发票邮箱接收人', 'zh-TW': '發票收件人' },
    'By default, all your invoices will be sent to the email address of the creator of your team. If you want to use a custom email address specifically for receiving invoices, enter it here.': {
      'zh-CN': '默认情况下，所有发票将发送到团队创建者的邮箱地址。若要使用专门接收发票的自定义邮箱地址，请在此输入。',
      'zh-TW': '預設情況下，所有發票將傳送至團隊建立者的電子郵件地址。若要使用專門接收發票的自訂電子郵件地址，請在此輸入。',
    },

    // ── 公司名称 ──
    'By default, your team name is shown on your invoice. If you want to show a custom name instead, please enter it here.': {
      'zh-CN': '默认情况下，发票上显示你的团队名称。若要改用自定义名称显示，请在此输入。',
      'zh-TW': '預設情況下，發票上顯示你的團隊名稱。若要改用自訂名稱顯示，請在此輸入。',
    },

    // ── 字符数限制 ──
    'Please use 254 characters at maximum.': { 'zh-CN': '最多使用 254 个字符。', 'zh-TW': '最多使用 254 個字元。' },
    'Please use 64 characters at maximum.': { 'zh-CN': '最多使用 64 个字符。', 'zh-TW': '最多使用 64 個字元。' },

    // ── 发票语言 ──
    'Invoice Language': { 'zh-CN': '发票语言', 'zh-TW': '發票語言' },
    'If your billing department is using a different language, enter it here.': {
      'zh-CN': '如果你的账单部门使用其他语言，请在此输入。',
      'zh-TW': '如果你的帳單部門使用其他語言，請在此輸入。',
    },
    'This field determines the language of your invoice.': {
      'zh-CN': '此字段决定发票使用的语言。',
      'zh-TW': '此欄位決定發票使用的語言。',
    },

    // ── 采购订单 ──
    'Invoice Purchase Order': { 'zh-CN': '发票采购订单', 'zh-TW': '發票採購訂單' },
    "By default, no purchase order line is shown on your team's billing invoices. If you want to show a purchase order line, please enter it here.": {
      'zh-CN': '默认情况下，团队账单发票不显示采购订单行。若要显示采购订单行，请在此输入。',
      'zh-TW': '預設情況下，團隊帳單發票不顯示採購訂單行。若要顯示採購訂單行，請在此輸入。',
    },

    // ── 税号 ──
    'If you would like your invoice to render a specific tax ID, enter it here.': {
      'zh-CN': '若要在发票上显示特定税号，请在此输入。',
      'zh-TW': '若要在發票上顯示特定統一編號，請在此輸入。',
    },
    'Countries that do not use Tax IDs are not listed.': {
      'zh-CN': '不使用税号的国家/地区不在列表中。',
      'zh-TW': '不使用統一編號的國家/地區不在列表中。',
    },

    // ── 发票列表空态 ──
    'The Hobby plan is free and has no billing cycle, so there are no invoices.': {
      'zh-CN': 'Hobby 套餐免费，没有账单周期，因此暂无发票。',
      'zh-TW': 'Hobby 方案免費，沒有帳單週期，因此尚無發票。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
