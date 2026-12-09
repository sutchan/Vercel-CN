/**
 * Vercel 中文翻译油猴脚本 — 词典聚合器
 * path: src/core/dictionary.js
 * version: 0.45.15
 *
 * 各业务域词条由 src/dict/*.js 子模块通过 add() 注册，保持单文件 ≤200 行。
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

    // 英文月份全称（供活动流等月份分组标题，如 "December 2026"）
    monthsFull: {
      January: 1,
      February: 2,
      March: 3,
      April: 4,
      May: 5,
      June: 6,
      July: 7,
      August: 8,
      September: 9,
      October: 10,
      November: 11,
      December: 12,
    },

    // 合并词条与规则（供各词典子模块调用）
    // 用 defineProperty 写入，屏蔽 __proto__ / constructor 等原型污染键
    add(entries, patterns) {
      const target = ns.dictionary.entries;
      for (const key of Object.keys(entries || {})) {
        Object.defineProperty(target, key, {
          value: entries[key],
          enumerable: true,
          configurable: true,
          writable: true,
        });
      }
      if (patterns && patterns.length) {
        ns.dictionary.patterns.push(...patterns);
      }
    },
  };
})((window.VercelCN = window.VercelCN || {}));
