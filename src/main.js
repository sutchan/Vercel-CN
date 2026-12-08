/**
 * Vercel 中文翻译油猴脚本 — 主入口编排模块
 * path: src/main.js
 * version: 0.45.2
 *
 * 职责：初始化控制面板 + 启动动态监听。
 */
((ns) => {
  'use strict';

  function boot() {
    if (!document.body) {
      // 极端情况下 body 尚未生成：等一拍再初始化
      setTimeout(boot, 100);
      return;
    }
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
