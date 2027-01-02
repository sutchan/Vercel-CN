/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：更新日志页 / 团队职位 / 搜索空态
 * path: src/dict/coverage-changelog.js
 * version: 0.47.10
 *
 * 覆盖 /changelog 里非「XXX now available on AI Gateway」句式的条目
 * （那类交给 patterns-gateway.js 的规则处理）。
 * 不收：产品名与社媒品牌名（AWS、Chat SDK、FastAPI、Flags SDK、Instagram、
 * LinkedIn、Nitro、Nuxt、Queues SDK、Streamdown、SvelteKit、Tanstack Start、
 * Turborepo、Vercel + AWS、Vercel Blob、Vercel Drop、Vercel SDK、Workflow SDK、
 * YouTube、Is Agentic）、作者人名（Gustavo Fior、Jerilyn Zheng 等）、
 * 采集噪声串（`No "`、`Kimi 3.2 flash available on Zero Data retention via …` 这类被截断的拼接串）。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 条目标题（单发，不成句式）──
    'Vercel Drives are now accessible without a Sandbox': {
      'zh-CN': 'Vercel Drives 现在无需 Sandbox 也可访问',
      'zh-TW': 'Vercel Drives 現在無需 Sandbox 也可存取',
    },
    'MCP Observability now shows response sizes': {
      'zh-CN': 'MCP 可观测性现在显示响应大小',
      'zh-TW': 'MCP 可觀測性現在顯示回應大小',
    },

    // ── 团队职位 ──
    'Member of Technical Staff': { 'zh-CN': '技术人员', 'zh-TW': '技術人員' },
    'Software Engineer': { 'zh-CN': '软件工程师', 'zh-TW': '軟體工程師' },

    // ── 搜索空态与主题选项 ──
    'Search results': { 'zh-CN': '搜索结果', 'zh-TW': '搜尋結果' },
    'system': { 'zh-CN': '系统', 'zh-TW': '系統' },
  });
})((window.VercelCN = window.VercelCN || {}));
