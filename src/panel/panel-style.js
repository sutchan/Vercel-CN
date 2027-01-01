/**
 * Vercel 中文翻译油猴脚本 — 控制面板样式常量
 * path: src/panel/panel-style.js
 * version: 0.45.2
 *
 * 从 panel.js 拆出的纯样式表，避免面板模块超过 200 行；全部内联，避免与宿主样式冲突。
 */
((ns) => {
  'use strict';

  ns.panelStyle = {
    host: 'position:fixed;right:16px;bottom:16px;box-sizing:border-box;width:244px;max-width:calc(100vw - 16px);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:12px;color:#ededed;background:#0a0a0a;border:1px solid #2b2b2b;border-radius:12px;box-shadow:0 10px 32px rgba(0,0,0,.42);padding:10px 10px 11px;display:flex;flex-direction:column;gap:9px',
    head: 'display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:grab;user-select:none;touch-action:none',
    title: 'font-weight:600;font-size:12px;letter-spacing:.2px;white-space:nowrap',
    controls: 'display:flex;align-items:center;gap:7px',
    collapse: 'width:20px;height:18px;padding:0;border:0;border-radius:4px;background:transparent;color:#8f8f8f;font-size:14px;line-height:18px;cursor:pointer',
    status: 'font-size:11px;color:#8f8f8f',
    switch: 'position:relative;display:inline-flex;align-items:center;cursor:pointer',
    track: 'position:relative;display:inline-block;width:30px;height:16px;border-radius:8px;background:#0070f3;transition:background .16s ease',
    knob: 'position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff;transition:transform .16s ease',
    toggle: 'position:absolute;top:0;left:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer',
    langGroup: 'display:flex;gap:2px;padding:2px;background:#151515;border:1px solid #262626;border-radius:8px',
    langBtn: 'flex:1 1 0;min-width:0;padding:6px 4px;border:0;border-radius:6px;background:transparent;color:#a3a3a3;font-family:inherit;font-size:12px;font-weight:500;line-height:1.2;white-space:nowrap;cursor:pointer;transition:background .16s ease,color .16s ease',
    dictRow: 'display:flex;align-items:center;gap:6px;padding-top:8px;border-top:1px solid #222',
    dictCount: 'flex:1 1 auto;min-width:0;font-size:11px;color:#8f8f8f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis',
    dictBtn: 'flex:0 0 auto;padding:4px 7px;border:1px solid #2f2f2f;border-radius:6px;background:#151515;color:#c7c7c7;font-family:inherit;font-size:11px;line-height:1.2;cursor:pointer',
    dictFile: 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none',
  };

  // 面板语义化 ID：所有节点统一 vercel-cn-panel-* 前缀，便于调试与自动化定位
  ns.panelIds = {
    head: 'vercel-cn-panel-head', title: 'vercel-cn-panel-title', controls: 'vercel-cn-panel-controls',
    collapse: 'vercel-cn-panel-collapse', status: 'vercel-cn-panel-status', switch: 'vercel-cn-panel-switch',
    toggle: 'vercel-cn-panel-toggle', track: 'vercel-cn-panel-track', knob: 'vercel-cn-panel-knob',
    langGroup: 'vercel-cn-panel-lang-group', langOption: 'vercel-cn-panel-lang-',
    dict: 'vercel-cn-panel-dict', dictCount: 'vercel-cn-panel-dict-count',
    dictImport: 'vercel-cn-panel-dict-import', dictExport: 'vercel-cn-panel-dict-export',
    dictClear: 'vercel-cn-panel-dict-clear', dictFile: 'vercel-cn-panel-dict-file',
    dictTodo: 'vercel-cn-panel-dict-todo',
  };
})((window.VercelCN = window.VercelCN || {}));