/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：缩略图 alt 动态规则
 * path: src/dict/patterns-thumb.js
 * version: 0.47.8
 *
 * 模板库每张卡片图的 alt 都是 `<模板名> thumbnail`（本次抓到 9 个，模板会持续新增），
 * 模板名是产品名不译，只把后缀 `thumbnail` 译出来，一条规则即可，
 * 避免每加一个模板就补一条词条。
 * 模板名不一定大写开头（`eve Web Chat thumbnail`），所以不能强求首字母大写；
 * 改用「前缀不含冠词 / 介词」来排除普通句子（`open the thumbnail`、`see a thumbnail of it` 不命中）。
 */
((ns) => {
  'use strict';

  ns.dictionary.add(null, [
    {
      test: /^(?!.*\b(?:the|a|an|of|to|in|on|at|for|and|with)\b)(.{2,60}?) thumbnail$/,
      'zh-CN': '$1 缩略图',
      'zh-TW': '$1 縮圖',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
