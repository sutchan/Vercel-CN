/**
 * Vercel 中文翻译油猴脚本 — 翻译引擎模块
 * path: src/translator.js
 * version: 0.1.0
 *
 * 职责：词典/规则查询 + 命中缓存 + 外部 API 扩展点。
 * 仅做同步查词典（当前版本），异步 API 兜底作为扩展预留。
 */
((ns) => {
  'use strict';

  const cache = new Map(); // "源文本\0lang" -> 译文（仅缓存命中项）
  let lowerEntries = null; // 小写 -> 词条对象（大小写不敏感查找）

  // 构建小写索引（懒加载，仅一次）
  function ensureLowerEntries() {
    if (lowerEntries) return;
    lowerEntries = new Map();
    const entries = ns.dictionary.entries || {};
    for (const src of Object.keys(entries)) {
      lowerEntries.set(src.toLowerCase(), entries[src]);
    }
  }

  ns.translator = {
    // 外部翻译 API 扩展点：签名 (text, lang) => Promise<string|null>，默认不启用
    apiProvider: null,

    /**
     * 同步查询词典/规则。
     * @param {string} text 待翻译文本
     * @param {string} lang 目标语言（en 表示原文，直接返回 null）
     * @returns {string|null} 命中返回译文，未命中返回 null
     */
    translate(text, lang) {
      if (!text || lang === 'en') return null;
      const src = text.trim();
      if (!src) return null;

      const key = src.toLowerCase();
      const cacheKey = key + '\u0000' + lang;
      if (cache.has(cacheKey)) return cache.get(cacheKey);

      let result = null;

      // 1) 精确 / 大小写不敏感词条
      ensureLowerEntries();
      const entry = lowerEntries.get(key);
      if (entry && entry[lang]) result = entry[lang];

      // 2) 动态规则（带变量，如时间/数量）
      if (result === null) {
        const patterns = ns.dictionary.patterns || [];
        for (const p of patterns) {
          if (p.test.test(src)) {
            const tpl = p[lang];
            if (tpl) result = src.replace(p.test, tpl);
            break;
          }
        }
      }

      if (result !== null) cache.set(cacheKey, result);
      return result;
    },

    /**
     * 异步翻译（API 兜底扩展点）。
     * 当前版本：词典未命中且未配置 apiProvider 时返回 null（保持原文）。
     */
    async translateAsync(text, lang) {
      const sync = ns.translator.translate(text, lang);
      if (sync !== null) return sync;
      if (typeof ns.translator.apiProvider === 'function') {
        try {
          return await ns.translator.apiProvider(text, lang);
        } catch (e) {
          return null;
        }
      }
      return null;
    },

    // 清空缓存（词典热更新时使用）
    clearCache() {
      cache.clear();
    },
  };
})((window.VercelCN = window.VercelCN || {}));
