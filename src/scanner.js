/**
 * Vercel 中文翻译油猴脚本 — DOM 扫描与动态监听模块
 * path: src/scanner.js
 * version: 0.10.0
 *
 * 职责：文本节点与展示属性的翻译/还原；MutationObserver 增量翻译。
 * 布局安全：仅改写 Text.nodeValue 与展示属性，不改 DOM 结构。
 */
((ns) => {
  'use strict';
  const SKIP = ns.config.SKIP_SELECTORS;

  // 可翻译的属性（仅展示型，不影响表单值）
  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  // 属性翻译的跳过宿主（自身不判定，避免把 input 的 placeholder 一并跳过）
  const ATTR_SKIP = 'code,pre,script,style,[contenteditable="true"],[data-vc-skip]';

  ns.scanner = {
    enabled: false,
    lang: ns.config.DEFAULT_LANG,
    originals: new WeakMap(), // Text 节点 -> 原文（用于还原）
    attrOriginals: new WeakMap(), // 元素 -> { 属性名: 原文 }
    _observer: null,
    _timer: null,
    _pending: new Set(),

    // 文本节点是否属于跳过区域
    _isSkipped(node) {
      const el = node.parentElement;
      if (!el) return true;
      return !!el.closest(SKIP.join(','));
    },

    // 是否为可翻译的文本节点（未翻译、非空、非跳过）
    _isTranslatable(node) {
      if (node.nodeType !== Node.TEXT_NODE) return false;
      const v = node.nodeValue;
      if (!v || !v.trim()) return false;
      if (ns.scanner.originals.has(node)) return false; // 已翻译，跳过（防 observer 回环）
      if (ns.scanner._isSkipped(node)) return false;
      return true;
    },

    // 翻译单个文本节点（保留首尾空白）
    translateNode(node) {
      if (!ns.scanner._isTranslatable(node)) return;
      const original = node.nodeValue;
      const trimmed = original.trim();
      const idx = original.indexOf(trimmed);
      const leading = original.slice(0, idx);
      const trailing = original.slice(idx + trimmed.length);
      const translated = ns.translator.translate(trimmed, ns.scanner.lang);
      if (translated === null || translated === trimmed) return;
      ns.scanner.originals.set(node, original);
      node.nodeValue = leading + translated + trailing;
    },

    // 还原单个文本节点
    restoreNode(node) {
      const original = ns.scanner.originals.get(node);
      if (original === undefined) return;
      node.nodeValue = original;
      ns.scanner.originals.delete(node);
    },

    // 翻译整棵子树
    translateSubtree(root) {
      if (!root || !ns.scanner.enabled) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) =>
          ns.scanner._isTranslatable(node)
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_REJECT,
      });
      let node;
      while ((node = walker.nextNode())) ns.scanner.translateNode(node);
    },

    // 还原整棵子树
    restoreSubtree(root) {
      if (!root) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) ns.scanner.restoreNode(node);
    },

    // 翻译元素上的展示属性（placeholder / title / aria-label / alt）
    translateAttrs(root) {
      if (!root || !ns.scanner.enabled) return;
      const panelHost = ns.panel && ns.panel._host;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
        acceptNode: (el) => {
          if (panelHost && panelHost.contains(el)) return NodeFilter.FILTER_REJECT;
          if (el.closest(ATTR_SKIP)) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        },
      });
      let el;
      while ((el = walker.nextNode())) {
        if (ns.scanner.attrOriginals.has(el)) continue;
        let store = null;
        for (const attr of ATTRS) {
          const value = el.getAttribute(attr);
          if (!value) continue;
          const trimmed = value.trim();
          if (!trimmed) continue;
          const translated = ns.translator.translate(trimmed, ns.scanner.lang);
          if (translated === null || translated === trimmed) continue;
          if (!store) store = {};
          store[attr] = value;
          el.setAttribute(attr, translated);
        }
        if (store) ns.scanner.attrOriginals.set(el, store);
      }
    },
    // 还原元素属性
    restoreAttrs(root) {
      if (!root) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
      let el;
      while ((el = walker.nextNode())) {
        const store = ns.scanner.attrOriginals.get(el);
        if (!store) continue;
        for (const attr of Object.keys(store)) el.setAttribute(attr, store[attr]);
        ns.scanner.attrOriginals.delete(el);
      }
    },
    // 全量翻译 / 还原
    translateAll() {
      ns.scanner.translateSubtree(document.body);
      ns.scanner.translateAttrs(document.body);
    },
    restoreAll() {
      ns.scanner.restoreSubtree(document.body);
      ns.scanner.restoreAttrs(document.body);
    },
    // 应用状态（开关 / 语言切换）：先还原再按新状态重译
    applyState(state) {
      const enabled = !!state.enabled;
      const lang = state.lang || ns.config.DEFAULT_LANG;
      ns.scanner.restoreAll();
      ns.scanner.enabled = enabled;
      ns.scanner.lang = lang;
      if (enabled) ns.scanner.translateAll();
    },

    // 启动动态监听
    start() {
      if (ns.scanner._observer) return;
      ns.scanner._observer = new MutationObserver((records) => {
        for (const r of records) {
          if (r.type === 'characterData') ns.scanner._pending.add(r.target);
          else if (r.type === 'childList') {
            for (const n of r.addedNodes) ns.scanner._pending.add(n);
          }
        }
        if (ns.scanner._timer) clearTimeout(ns.scanner._timer);
        ns.scanner._timer = setTimeout(
          ns.scanner._flush,
          ns.config.OBSERVE_DEBOUNCE_MS
        );
      });
      ns.scanner._observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    },

    // 防抖回调：增量翻译待处理节点
    _flush() {
      ns.scanner._timer = null;
      if (!ns.scanner.enabled) {
        ns.scanner._pending.clear();
        return;
      }
      for (const node of ns.scanner._pending) {
        if (node.nodeType === Node.TEXT_NODE) ns.scanner.translateNode(node);
        else {
          ns.scanner.translateSubtree(node);
          ns.scanner.translateAttrs(node);
        }
      }
      ns.scanner._pending.clear();
    },

    // 停止监听
    stop() {
      if (ns.scanner._observer) {
        ns.scanner._observer.disconnect();
        ns.scanner._observer = null;
      }
      if (ns.scanner._timer) {
        clearTimeout(ns.scanner._timer);
        ns.scanner._timer = null;
      }
      ns.scanner._pending.clear();
    },
  };
})((window.VercelCN = window.VercelCN || {}));
