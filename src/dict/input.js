/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：输入框与属性文案
 * path: src/dict/input.js
 * version: 0.45.24
 *
 * 覆盖 placeholder / title / aria-label / alt 等展示属性文案。
 * 这些字符串不是文本节点，由 scanner.translateAttrs 单独处理。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 项目列表搜索 ──
    'Search Projects': { 'zh-CN': '搜索项目', 'zh-TW': '搜尋專案' },
    'Search Projects...': { 'zh-CN': '搜索项目…', 'zh-TW': '搜尋專案…' },

    // ── 连接器搜索 ──
    'Search connectors': { 'zh-CN': '搜索连接器', 'zh-TW': '搜尋連接器' },
    'Search...': { 'zh-CN': '搜索...', 'zh-TW': '搜尋...' },

    // ── 新建项目页输入框 ──
    'Ask v0 to build or enter a Git repository URL…': {
      'zh-CN': '让 v0 构建，或输入 Git 仓库 URL…',
      'zh-TW': '讓 v0 建置，或輸入 Git 儲存庫 URL…',
    },

    // ── 构建日志搜索 ──
    'Find in logs': { 'zh-CN': '在日志中查找', 'zh-TW': '在日誌中尋找' },

    // ── Passport 连接下拉 ──
    'Select connection': { 'zh-CN': '选择连接', 'zh-TW': '選擇連線' },

    // ── 项目活动页用户搜索 ──
    'All users...': { 'zh-CN': '所有用户…', 'zh-TW': '所有使用者…' },

    // ── 环境变量搜索 ──
    'Search variables...': { 'zh-CN': '搜索变量…', 'zh-TW': '搜尋變數…' },

    // ── 部署钩子命名 ──
    'My Example Hook': { 'zh-CN': '我的示例钩子', 'zh-TW': '我的範例鉤子' },

    // ── 项目成员搜索 ──
    'Add member, access group or email...': {
      'zh-CN': '添加成员、访问组或邮箱...',
      'zh-TW': '新增成員、存取群組或電子郵件...',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
