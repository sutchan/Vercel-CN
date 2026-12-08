/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：升级 Pro 结账弹窗
 * path: src/dict-checkout.js
 * version: 0.45.0
 *
 * 覆盖「升级 Tanox to Pro」结账弹窗：升级说明、已含额度、账单地址表单、
 * 税号选择、费用表与扣款说明；金额与档位数字走动态规则。
 */
((ns) => {
  'use strict';

  ns.dictionary.add(
    {
      // ── 弹窗标题与说明 ──
      'Unlock collaboration and improved performance.': {
        'zh-CN': '解锁协作与更佳性能。',
        'zh-TW': '解鎖協作與更佳效能。',
      },
      'Included credit': { 'zh-CN': '已含额度', 'zh-TW': '已含額度' },

      // ── 账单地址表单 ──
      Country: { 'zh-CN': '国家/地区', 'zh-TW': '國家/地區' },
      'Search countries': { 'zh-CN': '搜索国家/地区', 'zh-TW': '搜尋國家/地區' },
      'Street Address': { 'zh-CN': '街道地址', 'zh-TW': '街道地址' },
      "Use the billing address as my team's primary address": {
        'zh-CN': '将账单地址用作团队的主要地址',
        'zh-TW': '將帳單地址作為團隊的主要地址',
      },
      'Tax ID (Optional)': { 'zh-CN': '税号（可选）', 'zh-TW': '統一編號（選填）' },
      'EU VAT number': { 'zh-CN': '欧盟增值税号', 'zh-TW': '歐盟增值稅號' },

      // ── 费用表 ──
      Cost: { 'zh-CN': '费用', 'zh-TW': '費用' },
      Total: { 'zh-CN': '总计', 'zh-TW': '總計' },
      'for more information.': { 'zh-CN': '了解更多。', 'zh-TW': '進一步瞭解。' },

      // ── 启用网站分析弹窗 ──
      'Options': { 'zh-CN': '选项', 'zh-TW': '選項' },
      'Included in your plan': { 'zh-CN': '已包含在你的套餐中', 'zh-TW': '已包含在你的方案中' },
      'viewable history': { 'zh-CN': '可查看历史记录', 'zh-TW': '可檢視歷史記錄' },
      'No Custom Events': { 'zh-CN': '无自定义事件', 'zh-TW': '無自訂事件' },
      'Capped data ingestion': { 'zh-CN': '数据采集设有上限', 'zh-TW': '資料擷取設有上限' },
      'Web Analytics on Pro': { 'zh-CN': 'Pro 版网站分析', 'zh-TW': 'Pro 版網站分析' },
      'Web Analytics on Hobby': { 'zh-CN': 'Hobby 版网站分析', 'zh-TW': 'Hobby 版網站分析' },
      'on Hobby': { 'zh-CN': 'Hobby 版', 'zh-TW': 'Hobby 版' },
      'on Pro': { 'zh-CN': 'Pro 版', 'zh-TW': 'Pro 版' },
      'events/month included': { 'zh-CN': '事件/月，已含', 'zh-TW': '事件/月，已含' },
    },
    [
      // 扣款与续费长句（金额、CDN 请求档位为变量）
      {
        test:
          /^You will be charged \$(\d+(?:\.\d+)?) immediately\. Renews monthly in advance at \$(\d+(?:\.\d+)?) plus your Flat Rate CDN tier and applicable taxes\. Flat Rate CDN includes protection from unexpected spikes in traffic\. If your usage exceeds (\d+(?:\.\d+)?[MK]) CDN Requests, you will move to the matching Flat Rate CDN tier at your next billing cycle\. Other metered features bill in arrears per$/,
        'zh-CN':
          '将立即扣款 $$$1，之后每月预付续费 $$$2，另加固定费率 CDN 档位费用与适用税费。固定费率 CDN 含意外流量峰值防护；用量超过 $3 次 CDN 请求时，将在下一账单周期转入对应的固定费率 CDN 档位。其他按量计费功能按 ',
        'zh-TW':
          '將立即扣款 $$$1，之後每月預付續費 $$$2，另加固定費率 CDN 等級費用與適用稅費。固定費率 CDN 含意外流量尖峰防護；用量超過 $3 次 CDN 請求時，將於下一帳單週期轉入對應的固定費率 CDN 等級。其他計量功能按 ',
      },
      // 该长句被链接拆开的尾部片段
      {
        test: /^\. Downgrade or cancel any time in Settings\. See$/,
        'zh-CN': '。可随时在设置中降级或取消。参见 ',
        'zh-TW': '。可隨時在設定中降級或取消。參見 ',
      },
      // CDN 请求档位行（如 "1M CDN requests included - Tiers from 10M (+$20/mo) up to 150M (+$300/mo)"）
      {
        test:
          /^(\d+(?:\.\d+)?[MK]) CDN requests included - Tiers from (\d+(?:\.\d+)?[MK]) \(\+\$(\d+)\/mo\) up to (\d+(?:\.\d+)?[MK]) \(\+\$(\d+)\/mo\)$/,
        'zh-CN': '已含 $1 次 CDN 请求 - 各档从 $2（+$$$3/月）至 $4（+$$$5/月）',
        'zh-TW': '已含 $1 次 CDN 請求 - 各級從 $2（+$$$3/月）至 $4（+$$$5/月）',
      },
      // 席位行（如 "1 member"）
      {
        test: /^(\d+) members?$/i,
        'zh-CN': '$1 名成员',
        'zh-TW': '$1 位成員',
      },
      // 月费价签（如 "$20 / month"）
      {
        test: /^\$(\d+(?:\.\d+)?) \/ month$/,
        'zh-CN': '$$$1 / 月',
        'zh-TW': '$$$1 / 月',
      },
      // 已含事件额度行（如 "50,000 events/month included"）
      {
        test: /^([\d,]+) events\/month included$/i,
        'zh-CN': '已含 $1 个事件/月',
        'zh-TW': '已含 $1 個事件/月',
      },
      // 删除项目确认：输入项目名（如 To confirm, type "topo-haus"）
      {
        test: /^To confirm, type "([^"]+)"$/i,
        'zh-CN': '请输入 "$1" 以确认',
        'zh-TW': '請輸入 "$1" 以確認',
      },
      // 删除项目不可撤销警告（如 Deleting topo-haus cannot be undone.）
      {
        test: /^Deleting ([^.]+) cannot be undone\.$/i,
        'zh-CN': '删除 $1 后无法撤销。',
        'zh-TW': '刪除 $1 後無法撤銷。',
      },
    ]
  );
})((window.VercelCN = window.VercelCN || {}));
