/**
 * Vercel 中文翻译油猴脚本 — 未命中原文收集
 * path: src/core/miss-log.js
 * version: 0.47.0
 *
 * 职责：记录本页「词典未命中」的原文，供面板一键导出成自定义词典模板。
 * 只在内存里留存（随页面刷新清空），不落盘、不发网络请求。
 * 用途：维护者的 815 条公开页缺口之外，用户可把自己常看页面的漏译自助补齐。
 */
((ns) => {
  'use strict';

  const MAX = ns.config.MISS_LOG_MAX_ENTRIES;
  const state = new Map(); // 原文 -> 出现次数，保持首次出现顺序

  // 只收「含字母」的可翻译片段：纯数字 / 符号 / 单个字母不产生词条价值
  function usable(src) {
    if (typeof src !== 'string' || src.length < 2) return false;
    if (src.length > ns.config.USER_DICT_MAX_SOURCE) return false;
    return /[A-Za-z]/.test(src);
  }

  ns.missLog = {
    // 记录一条未命中原文；超上限后不再新增（先到的更可能是首屏核心文案）
    add(src) {
      if (!usable(src) || state.size >= MAX) return false;
      state.set(src, (state.get(src) || 0) + 1);
      return true;
    },

    count() {
      return state.size;
    },

    list() {
      return Array.from(state.keys());
    },

    clear() {
      state.clear();
    },

    // 导出为可直接填写的自定义词典模板：译文留空，填好再导入
    template() {
      const entries = {};
      for (const src of state.keys()) {
        Object.defineProperty(entries, src, {
          value: { 'zh-CN': '', 'zh-TW': '' },
          enumerable: true,
          configurable: true,
          writable: true,
        });
      }
      return JSON.stringify({ v: 1, entries }, null, 2) + '\n';
    },
  };
})((window.VercelCN = window.VercelCN || {}));
