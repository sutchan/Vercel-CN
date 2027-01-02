/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：客户案例卡的读故事标签
 * path: src/dict/patterns-story.js
 * version: 0.47.17
 *
 * 客户案例页每张卡的 aria-label 都是 `Read <客户名> story`（客户会持续新增），
 * 客户名是品牌不译，只译句式，一条规则即可。
 * 负向断言排除 `Read a story` / `Read this story` 这类非品牌主语。
 */
((ns) => {
  'use strict';

  ns.dictionary.add(null, [
    {
      test: /^Read (?!a\b|an\b|the\b|this\b|that\b|our\b|your\b)(.{2,40}?) story$/,
      'zh-CN': '阅读 $1 案例',
      'zh-TW': '閱讀 $1 案例',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
