/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：卡片无障碍标签动态规则
 * path: src/dict/patterns-card.js
 * version: 0.47.4
 *
 * 集成市场页每张卡片都有一个 `Open <产品名>` 的 aria-label（26 个不同产品名），
 * 逐条列举既啰嗦又跟不上新产品，改用一条规则统一处理。
 * 只认「Open + 短标识符」：首字母大写、不含句末标点、总长受限，
 * 避免把 "Open the dashboard to view logs." 这类整句误译成半中半英。
 *
 * 少数产品名本身就是小写（`Open fal`），大写规则吃不到，再补一条小写起始的规则；
 * 它用冠词 / 菜单类词做负向断言，`Open the dashboard to view logs.`、`Open menu`
 * 仍不会被规则改写（`Open menu` 这类短语本来就有词条，词条优先于规则）。
 */
((ns) => {
  'use strict';

  ns.dictionary.add(null, [
    {
      test: /^Open ([A-Z][\w .+-]{0,39})$/,
      'zh-CN': '打开 $1',
      'zh-TW': '開啟 $1',
    },
    {
      test: /^Open (?!the\b|a\b|an\b|menu\b|this\b|your\b)([a-z][\w .+-]{1,39})$/,
      'zh-CN': '打开 $1',
      'zh-TW': '開啟 $1',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
