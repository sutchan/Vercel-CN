/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：构建状态与升级引导
 * path: src/dict-build.js
 * version: 0.45.0
 *
 * 覆盖部署详情页的构建状态、生产构建日志行与「升级 Pro 换取更快构建」卡片。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    'Building...': { 'zh-CN': '构建中…', 'zh-TW': '建置中…' },
    'Creating an optimized production build ...': {
      'zh-CN': '正在创建优化的生产构建…',
      'zh-TW': '正在建立最佳化的正式環境建置…',
    },
    'Upgrade to Pro for faster builds with more CPU and memory.': {
      'zh-CN': '升级到 Pro，获得更多 CPU 与内存的更快构建。',
      'zh-TW': '升級至 Pro，享有更多 CPU 與記憶體的更快建置。',
    },
    'Read Docs': { 'zh-CN': '查看文档', 'zh-TW': '檢視文件' },
    'Get Faster Builds with Pro': {
      'zh-CN': '升级 Pro 获取更快构建',
      'zh-TW': '升級 Pro 取得更快建置',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
