/**
 * Vercel 中文翻译油猴脚本 — 配置与常量模块
 * path: src/core/config.js
 * version: 0.45.2
 */
((ns) => {
  'use strict';

  ns.config = {
    // 目标语言（顺序即语言优先级：简中 → 繁中 → 英文）
    LANGUAGES: [
      { code: 'zh-CN', label: '简体中文' },
      { code: 'zh-TW', label: '繁體中文' },
      { code: 'en', label: 'English' },
    ],

    // 默认目标语言
    DEFAULT_LANG: 'zh-CN',

    // localStorage 键
    STORAGE_KEY: 'vercel-cn:settings',

    // 自定义词典（离线 JSON 导入 / 导出）：独立键，避免与面板设置互相污染
    USER_DICT_KEY: 'vercel-cn:user-dict',
    USER_DICT_MAX_ENTRIES: 2000, // 总条数上限
    USER_DICT_MAX_BYTES: 512 * 1024, // 导入文件 / 落盘体积上限
    USER_DICT_MAX_SOURCE: 200, // 单条原文长度上限（字符）

    // 未命中原文收集（仅内存，随页面刷新清空，用于导出待补模板）
    MISS_LOG_MAX_ENTRIES: 300,

    // 动态监听防抖（毫秒）
    OBSERVE_DEBOUNCE_MS: 200,

    // 不翻译的宿主元素（其内部文本保持原文，避免破坏代码/输入/富文本）
    // select 整体跳过；其下 option 的下拉项文案由 scanner 例外放行（仅改文本、不改表单值）
    SKIP_SELECTORS: [
      'script',
      'style',
      'noscript',
      'template',
      'textarea',
      'input',
      'select',
      'code',
      'pre',
      'kbd',
      'samp',
      'var',
      '[contenteditable="true"]',
      '[data-vc-skip]',
      '#vercel-cn-panel',
    ],

    // 控制面板配置
    PANEL_ID: 'vercel-cn-panel',
    PANEL_Z_INDEX: 2147483000,
  };
})((window.VercelCN = window.VercelCN || {}));
