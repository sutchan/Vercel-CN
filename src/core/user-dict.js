/**
 * Vercel 中文翻译油猴脚本 — 自定义词典（离线导入 / 导出）
 * path: src/core/user-dict.js
 * version: 0.47.3
 *
 * 职责：读取 localStorage 中的用户词条，向翻译引擎提供「用户词条优先」的查询，
 * 并提供 JSON 解析 / 导出 / 清空。全程不发网络请求，导入只读本地文件。
 * 结构：{ "v": 1, "entries": { "原文": { "zh-CN": "…", "zh-TW": "…" } } }
 * 限制：总条数 ≤ USER_DICT_MAX_ENTRIES、落盘 ≤ USER_DICT_MAX_BYTES（按 UTF-8 字节计）、
 *       单条原文 ≤ USER_DICT_MAX_SOURCE；非法条目跳过并在结果里计数。
 */
((ns) => {
  'use strict';

  const LANGS = ['zh-CN', 'zh-TW'];
  const UNSAFE = ['__proto__', 'constructor', 'prototype'];
  const isStr = (v) => typeof v === 'string' && v.length > 0;

  // 落盘限额按 UTF-8 字节算：中文每字 3 字节，用 String.length 会把 512 KB 放宽成约 1.5 MB，
  // 与「落盘 ≤ 512 KB」的说明不符，也更容易撞 localStorage 配额。无 TextEncoder 时退回字符数。
  function byteLen(text) {
    if (typeof text !== 'string' || !text) return 0;
    if (typeof TextEncoder === 'function') return new TextEncoder().encode(text).length;
    return text.length;
  }

  // 单条校验：原文长度合法、至少一种目标语言非空；未知语言键与原样字段一律丢弃
  function normalizeEntry(src, value) {
    if (!isStr(src) || src.length > ns.config.USER_DICT_MAX_SOURCE) return null;
    if (!value || typeof value !== 'object') return null;
    const out = {};
    for (const lang of LANGS) {
      if (isStr(value[lang])) out[lang] = value[lang];
    }
    return Object.keys(out).length ? out : null;
  }

  // 整表校验：结构不对返回 null；超限与非法条目计入 skipped，不中断导入
  function normalizeTable(raw) {
    const entries = raw && typeof raw === 'object' ? raw.entries || raw : null;
    if (!entries || typeof entries !== 'object') return null;
    const table = {};
    let skipped = 0;
    let kept = 0;
    for (const src of Object.keys(entries)) {
      if (UNSAFE.indexOf(src) !== -1) {
        skipped += 1;
        continue;
      }
      const entry = normalizeEntry(src, entries[src]);
      if (!entry || kept >= ns.config.USER_DICT_MAX_ENTRIES) {
        skipped += 1;
        continue;
      }
      // defineProperty 写入，屏蔽原型污染键
      Object.defineProperty(table, src, {
        value: entry,
        enumerable: true,
        configurable: true,
        writable: true,
      });
      kept += 1;
    }
    return { entries: table, skipped };
  }

  ns.userDict = {
    _entries: {},
    _index: null, // 小写原文 -> 词条
    _loaded: false,
    byteLen, // 供自测与其他模块复用同一字节口径

    // 应用一份已校验的词表（内存 + 落盘）
    _apply(entries) {
      ns.userDict._entries = entries || {};
      ns.userDict._index = null;
      ns.userDict._loaded = true;
    },

    // 首次使用时读 localStorage；坏数据一律当空表，不让面板或翻译报错
    ensure() {
      if (ns.userDict._loaded) return;
      let table = {};
      try {
        const raw = localStorage.getItem(ns.config.USER_DICT_KEY);
        if (raw) {
          const parsed = normalizeTable(JSON.parse(raw));
          if (parsed) table = parsed.entries;
        }
      } catch (e) {
        table = {};
      }
      ns.userDict._apply(table);
    },

    count() {
      ns.userDict.ensure();
      return Object.keys(ns.userDict._entries).length;
    },

    // 用户词条查询（小写索引，与内置词典同样大小写不敏感）
    lookup(key, lang) {
      ns.userDict.ensure();
      if (!ns.userDict._index) {
        const index = new Map();
        const entries = ns.userDict._entries;
        for (const src of Object.keys(entries)) index.set(src.toLowerCase(), entries[src]);
        ns.userDict._index = index;
      }
      const entry = ns.userDict._index.get(key);
      return entry && entry[lang] ? entry[lang] : null;
    },

    // 导入 JSON 文本：成功返回 { ok, added, skipped }，失败返回 { ok:false, error }
    importText(text) {
      const raw = typeof text === 'string' ? text : '';
      if (!raw) return { ok: false, added: 0, skipped: 0, error: '文件为空' };
      if (byteLen(raw) > ns.config.USER_DICT_MAX_BYTES) {
        return { ok: false, added: 0, skipped: 0, error: '文件超过 512 KB（按 UTF-8 字节）' };
      }
      let parsed = null;
      try {
        parsed = normalizeTable(JSON.parse(raw));
      } catch (e) {
        return { ok: false, added: 0, skipped: 0, error: '不是合法 JSON' };
      }
      if (!parsed) return { ok: false, added: 0, skipped: 0, error: '缺少 entries 对象' };
      const added = Object.keys(parsed.entries).length;
      if (!added) {
        // 待补模板里的译文是空的：这不是「格式错」，要明确告诉用户先填再导入
        const err = parsed.skipped ? '译文还是空的：先填 zh-CN 或 zh-TW 再导入' : '没有可用词条';
        return { ok: false, added: 0, skipped: parsed.skipped, error: err };
      }

      // 合并而非替换：重复原文以本次导入为准，其余保留
      ns.userDict.ensure();
      const merged = {};
      const push = (table) => {
        for (const src of Object.keys(table)) {
          if (Object.keys(merged).length >= ns.config.USER_DICT_MAX_ENTRIES) return;
          Object.defineProperty(merged, src, {
            value: table[src],
            enumerable: true,
            configurable: true,
            writable: true,
          });
        }
      };
      push(ns.userDict._entries);
      push(parsed.entries);

      let serialized = '';
      try {
        serialized = JSON.stringify({ v: 1, entries: merged });
      } catch (e) {
        return { ok: false, added: 0, skipped: parsed.skipped, error: '序列化失败' };
      }
      if (byteLen(serialized) > ns.config.USER_DICT_MAX_BYTES) {
        return { ok: false, added: 0, skipped: parsed.skipped, error: '合并后超过 512 KB（按 UTF-8 字节）' };
      }
      try {
        localStorage.setItem(ns.config.USER_DICT_KEY, serialized);
      } catch (e) {
        return { ok: false, added: 0, skipped: parsed.skipped, error: '本地存储写入失败' };
      }
      ns.userDict._apply(merged);
      return { ok: true, added, skipped: parsed.skipped };
    },

    // 导出当前用户词典（已格式化，便于人工编辑后再导入）
    exportJson() {
      ns.userDict.ensure();
      return JSON.stringify({ v: 1, entries: ns.userDict._entries }, null, 2) + '\n';
    },

    // 清空：同时清内存与 localStorage
    clear() {
      ns.userDict._apply({});
      try {
        localStorage.removeItem(ns.config.USER_DICT_KEY);
      } catch (e) {
        /* 隐私模式等场景静默失败 */
      }
    },
  };
})((window.VercelCN = window.VercelCN || {}));
