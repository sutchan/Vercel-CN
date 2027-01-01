/**
 * Vercel 中文翻译油猴脚本 — 翻译引擎模块
 * path: src/core/translator.js
 * version: 0.45.15
 *
 * 职责：词典/规则查询 + 日期本地化 + 命中缓存 + 外部 API 扩展点。
 * 仅做同步查词典（当前版本），异步 API 兜底作为扩展预留。
 * 性能优化：动态规则按首字符保序跳过（首个命中即停的语义不变）。
 */
((ns) => {
  'use strict';

  const cache = new Map(); // "源文本\0lang" -> 译文（仅缓存命中项）
  const CACHE_MAX = 5000; // 缓存上限，防止长时间浏览后无限增长
  let lowerEntries = null; // 小写 -> 词条对象（大小写不敏感查找）
  let ruleFirst = null; // 与 patterns 同序的首字符索引：字母 / '#' 数字 / '*' 通配

  // 构建小写索引（懒加载，仅一次）
  function ensureLowerEntries() {
    if (lowerEntries) return;
    lowerEntries = new Map();
    const entries = ns.dictionary.entries || {};
    for (const src of Object.keys(entries)) {
      lowerEntries.set(src.toLowerCase(), entries[src]);
    }
  }

  // 提取规则首个字面字符，用于跳过不可能命中的规则（保序，不改变首个命中即停）
  // 仅当首字符唯一确定时才返回字母 / '#'；含分支的组（如 ^(?:All|Saved)）必须退回 '*'，
  // 否则按组首字符建索引会漏掉分支里的其它首字符（Saved (3) 这类文案将不再命中）。
  function firstCharOf(re) {
    const s = re.source;
    if (!s.startsWith('^')) return '*';
    const rest = s.slice(1);
    if (/^[a-zA-Z]/.test(rest)) return rest[0].toLowerCase();
    // 以捕获组开头时只有 \d 的首字符确定；字母组可能含多分支，一律放行
    if (/^\\d|^\(\\d/.test(rest)) return '#';
    return '*';
  }

  // 构建规则首字符索引（懒加载，仅一次）
  function ensureRuleFirst() {
    if (ruleFirst) return;
    const patterns = ns.dictionary.patterns || [];
    ruleFirst = patterns.map((p) => firstCharOf(p.test));
  }

  // 月份缩写统一成 "Nov" 这种首字母大写形式后再查表
  function monthNo(name) {
    const map = ns.dictionary.months;
    if (!map) return null;
    const key = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    return map[key] || null;
  }

  // 月份全称统一成 "December" 这种首字母大写形式后再查表
  function fullMonthNo(name) {
    const map = ns.dictionary.monthsFull;
    if (!map) return null;
    const key = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    return map[key] || null;
  }

  /**
   * 日期本地化（整串匹配，避免误伤正文）。
   * 支持：Nov 6 / Nov 3, 19:00 / Dec 3, 2026 / Nov 3, 19:00 - Dec 3, 19:00
   */
  function localizeDate(src, lang) {
    let m = src.match(
      /^([A-Za-z]{3})\s+(\d{1,2}),\s+(\d{1,2}:\d{2})\s*[-–]\s*([A-Za-z]{3})\s+(\d{1,2}),\s+(\d{1,2}:\d{2})$/
    );
    if (m) {
      const a = monthNo(m[1]);
      const b = monthNo(m[4]);
      if (a && b) return `${a}月${m[2]}日 ${m[3]} - ${b}月${m[5]}日 ${m[6]}`;
      return null;
    }

    m = src.match(/^([A-Za-z]{3})\s+(\d{1,2}),\s+(\d{1,2}:\d{2})$/);
    if (m) {
      const mo = monthNo(m[1]);
      return mo ? `${mo}月${m[2]}日 ${m[3]}` : null;
    }

    m = src.match(/^([A-Za-z]{3})\s+(\d{1,2}),\s+(\d{4})$/);
    if (m) {
      const mo = monthNo(m[1]);
      return mo ? `${m[3]}年${mo}月${m[2]}日` : null;
    }

    m = src.match(/^([A-Za-z]{3})\s+(\d{1,2})$/);
    if (m) {
      const mo = monthNo(m[1]);
      return mo ? `${mo}月${m[2]}日` : null;
    }

    // 月份分组标题，如 "December 2026"
    m = src.match(/^([A-Za-z]+) (\d{4})$/);
    if (m) {
      const mo = fullMonthNo(m[1]);
      return mo ? `${m[2]}年${mo}月` : null;
    }

    return null;
  }

  ns.translator = {
    // 外部翻译 API 扩展点：签名 (text, lang) => Promise<string|null>，默认不启用
    apiProvider: null,

    /**
     * 同步查询词典/规则。lang 为 en 时直接返回 null。
     */
    translate(text, lang) {
      if (!text || lang === 'en') return null;
      // trim 首尾空白，并把内部换行 / 制表 / 连续缩进空格折叠为单空格，
      // 兼容 React JSX 多行渲染时带进文本节点的缩进空白（词典键为单行规整文本）。
      const src = text.trim().replace(/\s+/g, ' ');
      if (!src) return null;

      const key = src.toLowerCase();
      // 缓存键保留原始大小写：词条查询本身大小写不敏感（走小写索引），
      // 但动态规则按原文大小写匹配，用 key 作缓存键会让 "get started with…"
      // 命中 "Get started with…" 的缓存结果，返回本不该翻译的文本。
      const cacheKey = src + '\u0000' + lang;
      if (cache.has(cacheKey)) return cache.get(cacheKey);

      // 0) 用户自定义词条优先（本地导入，覆盖内置但不动内置数据）→ 1) 词条 → 2) 日期 → 3) 规则
      let result = ns.userDict ? ns.userDict.lookup(key, lang) : null;
      if (result === null) {
        ensureLowerEntries();
        const entry = lowerEntries.get(key);
        if (entry && entry[lang]) result = entry[lang];
      }
      if (result === null) result = localizeDate(src, lang);

      // 3) 动态规则（带变量，如时间/数量）；按首字符跳过不可能命中的规则，顺序不变
      if (result === null) {
        ensureRuleFirst();
        const patterns = ns.dictionary.patterns || [];
        const raw = src.charAt(0);
        const first = /[a-z]/i.test(raw) ? raw.toLowerCase() : /[0-9]/.test(raw) ? '#' : '*';
        for (let i = 0; i < patterns.length; i++) {
          const f = ruleFirst[i];
          if (f !== '*' && f !== first) continue;
          const p = patterns[i];
          if (p.test.test(src)) {
            const tpl = p[lang];
            if (tpl) result = src.replace(p.test, tpl);
            break;
          }
        }
      }

      // 未命中：记入待补清单（面板可导出模板），供用户自助补词
      if (result === null && ns.missLog) ns.missLog.add(src);

      if (result !== null) {
        // 近似 LRU：达到上限时淘汰最早插入的 20%，避免全清造成的热缓存抖动
        if (cache.size >= CACHE_MAX) {
          let drop = Math.floor(CACHE_MAX * 0.2);
          for (const k of cache.keys()) {
            cache.delete(k);
            if (--drop <= 0) break;
          }
        }
        cache.set(cacheKey, result);
      }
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

    // 清空缓存（词典热更新时使用；同时失效小写索引，避免继续命中旧词条）
    clearCache() {
      cache.clear();
      lowerEntries = null;
      ruleFirst = null;
    },
  };
})((window.VercelCN = window.VercelCN || {}));
