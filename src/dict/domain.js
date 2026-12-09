/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：域名筛选与操作
 * path: src/dict/domain.js
 * version: 0.45.13
 *
 * 覆盖域名列表的筛选弹窗（环境 / Git 分支 / 重定向 / 验证）与顶部搜索、添加、购买按钮、
 * 账户级域名废弃警告与第三方域名标签。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    'Search any domain': { 'zh-CN': '搜索任意域名', 'zh-TW': '搜尋任一網域' },
    'Add Existing': { 'zh-CN': '添加已有域名', 'zh-TW': '新增現有網域' },
    Buy: { 'zh-CN': '购买', 'zh-TW': '購買' },
    'Git Branch': { 'zh-CN': 'Git 分支', 'zh-TW': 'Git 分支' },
    'All Branches': { 'zh-CN': '所有分支', 'zh-TW': '所有分支' },
    'Redirect To': { 'zh-CN': '重定向到', 'zh-TW': '重新導向至' },
    'All Domains': { 'zh-CN': '所有域名', 'zh-TW': '所有網域' },
    'DNS changes can take time to propagate globally.': {
      'zh-CN': 'DNS 变更可能需要一些时间才能在全球生效。',
      'zh-TW': 'DNS 變更可能需要一些時間才能在全球生效。',
    },
    'Learn about DNS propagation': { 'zh-CN': '了解 DNS 传播', 'zh-TW': '了解 DNS 傳播' },

    // ── 域名列表页说明与操作 ──
    'The domains that you have access to through your account. Domains associated with teams can be found and managed in the team settings.': {
      'zh-CN': '你可通过账户访问的域名。与团队关联的域名可在团队设置中查看和管理。',
      'zh-TW': '你可透過帳戶存取的網域。與團隊關聯的網域可在團隊設定中檢視和管理。',
    },
    'Add to project': { 'zh-CN': '添加到项目', 'zh-TW': '新增到專案' },
    'Search for a domain…': { 'zh-CN': '搜索域名…', 'zh-TW': '搜尋網域…' },
    'Third Party': { 'zh-CN': '第三方', 'zh-TW': '第三方' },

    // ── 账户级域名废弃警告 ──
    'Account-level domains are deprecated': { 'zh-CN': '账户级域名已弃用', 'zh-TW': '帳戶層級網域已淘汰' },
    'Move every domain on your account to a team in one step. Project domains, DNS records, and aliases keep working.': {
      'zh-CN': '一步将账户中的所有域名转移到团队。项目域名、DNS 记录与别名将继续生效。',
      'zh-TW': '一步將帳戶中的所有網域轉移到團隊。專案網域、DNS 記錄與別名將繼續生效。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
