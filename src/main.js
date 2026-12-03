/**
 * Vercel 中文翻译油猴脚本 — 主入口编排模块
 * path: src/main.js
 * version: 0.1.0
 *
 * 职责：初始化控制面板 + 启动动态监听。
 */
((ns) => {
  'use strict';

  function boot() {
    ns.panel.init();
    ns.scanner.start();
  }

  ns.main = { boot };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})((window.VercelCN = window.VercelCN || {}));
