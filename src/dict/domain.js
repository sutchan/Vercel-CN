/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：域名筛选与操作
 * path: src/dict-domain.js
 * version: 0.45.2
 *
 * 覆盖域名列表的筛选弹窗（环境 / Git 分支 / 重定向 / 验证）与顶部搜索、添加、购买按钮。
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
  });
})((window.VercelCN = window.VercelCN || {}));
