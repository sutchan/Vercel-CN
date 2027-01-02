/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：首页营销文案回补（第二轮）
 * path: src/dict/coverage-home2.js
 * version: 0.47.11
 *
 * 首页首屏与「智能体」专区的标语补齐（首轮见 coverage-home.js）。
 * 文案多为跨元素拼接（数字在独立 <span> 里、句子被切成两段），凡切在数字或
 * 专有名词中间的片段一律不收，避免拼出「20,000 家公司运行在」这种半句。
 * 不收：客户 logo 的 aria-label（DoorDash / Meta / OpenAI / Polymarket /
 * SpaceXAI / The Weather Company 等）、产品名（AI Model Gateway / Vercel Blob /
 * 各 SDK / Nuxt / SvelteKit / Turborepo / Nitro / Tanstack Start / Vercel + AWS）、
 * `Is Agentic` 与跨段拼接片段（`Mintlify powers documentation for over 20,000`、
 * `Notion powers millions`、`Zapier serves over 100 million`）。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 首屏 ──
    'Drop to deploy': { 'zh-CN': '拖入即部署', 'zh-TW': '拖入即部署' },
    'Features': { 'zh-CN': '功能', 'zh-TW': '功能' },
    'To ship apps and agents': { 'zh-CN': '用于交付应用与智能体', 'zh-TW': '用於交付應用與智慧代理' },
    'For coding agents to ship apps and agents automated by agents.': {
      'zh-CN': '让编码智能体交付由智能体自动化的应用与智能体。',
      'zh-TW': '讓編碼智慧代理交付由智慧代理自動化的應用與智慧代理。',
    },
    "to deploy in their native language, with Vercel's API, CLI, MCP, and Skills.": {
      'zh-CN': '用它们自己的语言部署，借助 Vercel 的 API、CLI、MCP 与 Skills。',
      'zh-TW': '用它們自己的語言部署，借助 Vercel 的 API、CLI、MCP 與 Skills。',
    },
    'in Sandboxed VMs, with durable backends, powered by 400+ models.': {
      'zh-CN': '运行在沙盒虚拟机中，配有持久化后端，由 400+ 模型驱动。',
      'zh-TW': '執行在沙盒虛擬機中，配有持久化後端，由 400+ 模型驅動。',
    },

    // ── 智能体专区 ──
    "Build agents and run them on Vercel's agent stack.": {
      'zh-CN': '构建智能体，并在 Vercel 的智能体栈上运行它们。',
      'zh-TW': '構建智慧代理，並在 Vercel 的智慧代理堆疊上執行它們。',
    },
    'Build agents on infrastructure that thinks like them': {
      'zh-CN': '在像它们一样思考的基础设施上构建智能体',
      'zh-TW': '在像它們一樣思考的基礎設施上構建智慧代理',
    },
    'who autonomously investigate errors, plan fixes, and open PRs.': {
      'zh-CN': '它们自主排查错误、规划修复并提交 PR。',
      'zh-TW': '它們自主排查錯誤、規劃修復並提交 PR。',
    },
    'companies on Vercel.': { 'zh-CN': '家公司运行在 Vercel 上。', 'zh-TW': '家公司執行在 Vercel 上。' },

    // ── 产品演示台词 ──
    'North America dipped 4% in August. I posted the chart in channel #revenue.': {
      'zh-CN': '北美区 8 月下降 4%。我把图表发在 #revenue 频道了。',
      'zh-TW': '北美區 8 月下降 4%。我把圖表發在 #revenue 頻道了。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
