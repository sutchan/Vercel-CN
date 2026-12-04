/**
 * Vercel 中文翻译油猴脚本 — 词典聚合器
 * path: src/dictionary.js
 * version: 0.6.0
 *
 * 各业务域词条由 dict-*.js 子模块通过 add() 注册，保持单文件 ≤200 行。
 * 公开契约不变：ns.dictionary.entries / ns.dictionary.patterns。
 */
((ns) => {
  'use strict';

  ns.dictionary = {
    entries: {},
    patterns: [],

    // 英文月份缩写（供翻译引擎做日期本地化，如 "Nov 3, 19:00 - Dec 3, 19:00"）
    months: {
      Jan: 1,
      Feb: 2,
      Mar: 3,
      Apr: 4,
      May: 5,
      Jun: 6,
      Jul: 7,
      Aug: 8,
      Sep: 9,
      Oct: 10,
      Nov: 11,
      Dec: 12,
    },

    // 合并词条与规则（供各词典子模块调用）
    add(entries, patterns) {
      Object.assign(ns.dictionary.entries, entries);
      if (patterns && patterns.length) {
        ns.dictionary.patterns.push(...patterns);
      }
    },
  };
})((window.VercelCN = window.VercelCN || {}));
