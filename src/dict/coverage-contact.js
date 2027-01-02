/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：联系销售页 / 页脚状态条
 * path: src/dict/coverage-contact.js
 * version: 0.47.9
 *
 * 只收本项目其它模块没有的两类串：
 * 1. 联系页渠道标题 `More ways to connect`；
 * 2. 页脚状态条把服务名与状态拼在一个 aria-label 里（`Vercel Status: …`）。
 *    状态文案本身在 common.js 有词条，但外层前缀让整串命中不了，
 *    所以两种状态各补一条整串；不用正则切分，因为规则替换不会对分组递归翻译。
 * 该页其余渠道简介（社区求助 / 定制报价 / 专家服务 / X 关注）此前已在
 * coverage-integrations.js 收录，不重复。
 * 不收：产品名与社媒品牌名（AWS、BigQuery、Instagram、LinkedIn、YouTube、
 * Nuxt、SvelteKit、Turborepo、Nitro、FastAPI、各 SDK 名）、`Is Agentic`。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    'More ways to connect': { 'zh-CN': '更多联系方式', 'zh-TW': '更多聯絡方式' },
    'Vercel Status: Loading status...': {
      'zh-CN': 'Vercel 状态：正在加载状态…',
      'zh-TW': 'Vercel 狀態：正在載入狀態…',
    },
    'Vercel Status: All systems operational': {
      'zh-CN': 'Vercel 状态：所有系统运行正常',
      'zh-TW': 'Vercel 狀態：所有系統運作正常',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
