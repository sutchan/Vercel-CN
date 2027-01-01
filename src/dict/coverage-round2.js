/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：公开页覆盖率回补 · 第二轮（定价页 / 安全页）
 * path: src/dict/coverage-round2.js
 * version: 0.45.29
 *
 * 取证来源：https://vercel.com/pricing 与 https://vercel.com/security 公开页抓取
 * （npm run collect -- --url /pricing、--url /security，2027-01-01），逐条对照抓取原文入词。
 * 只收整句 / 完整短语与可独立成立的语义片段；价格数字、`Up to N`、认证名（ISO / SOC / HIPAA / PCI DSS）等
 * 动态文案与专有名保留原文，交由动态规则或原样展示。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 定价页：套餐对比与 FAQ 问句 ──
    'All Hobby features, plus:': { 'zh-CN': '包含全部 Hobby 功能，另有：', 'zh-TW': '包含全部 Hobby 功能，另有：' },
    'All Pro features, plus:': { 'zh-CN': '包含全部 Pro 功能，另有：', 'zh-TW': '包含全部 Pro 功能，另有：' },
    'Can I buy additional usage?': { 'zh-CN': '可以购买额外用量吗？', 'zh-TW': '可以購買額外用量嗎？' },
    'Can’t decide?': { 'zh-CN': '拿不定主意？', 'zh-TW': '拿不定主意？' },
    'Do cached responses affect usage?': { 'zh-CN': '缓存响应会影响用量吗？', 'zh-TW': '快取回應會影響用量嗎？' },
    'Do you offer custom invoicing?': { 'zh-CN': '是否提供自定义发票？', 'zh-TW': '是否提供自訂發票？' },
    'How does Vercel calculate usage?': { 'zh-CN': 'Vercel 如何计算用量？', 'zh-TW': 'Vercel 如何計算用量？' },
    'What is Flat Rate CDN?': { 'zh-CN': '什么是固定费率 CDN？', 'zh-TW': '什麼是固定費率 CDN？' },
    'Included in Flat Rate CDN': { 'zh-CN': '固定费率 CDN 已包含', 'zh-TW': '固定費率 CDN 已包含' },
    'Included usage at list price': { 'zh-CN': '按标价计入的用量', 'zh-TW': '按標價計入的用量' },
    'Peak hours': { 'zh-CN': '高峰时段', 'zh-TW': '尖峰時段' },
    'Recursion protection': { 'zh-CN': '递归防护', 'zh-TW': '遞迴防護' },
    'Hard spend limits': { 'zh-CN': '硬性支出上限', 'zh-TW': '硬性支出上限' },
    'TLS/SSL Encryption': { 'zh-CN': 'TLS/SSL 加密', 'zh-TW': 'TLS/SSL 加密' },

    // ── 定价页：区块标题与长句 ──
    'Build & Deploy': { 'zh-CN': '构建与部署', 'zh-TW': '建置與部署' },
    'The perfect starting place for your web app.': { 'zh-CN': '适合你的 Web 应用起步的完美起点。', 'zh-TW': '適合你的 Web 應用程式起步的完美起點。' },
    'Build, deploy, and scale AI features with secure inference, durable workflows, and intelligent assistance.': {
      'zh-CN': '借助安全推理、持久工作流与智能辅助，构建、部署并扩展 AI 功能。',
      'zh-TW': '藉由安全推論、持久工作流程與智慧輔助，建置、部署並擴展 AI 功能。',
    },
    'Full-stack and AI observability on Vercel to help monitor, trace, and debug.': {
      'zh-CN': 'Vercel 上的全栈与 AI 可观测性，帮你监控、追踪与调试。',
      'zh-TW': 'Vercel 上的全端與 AI 可觀測性，協助你監控、追蹤與偵錯。',
    },
    'Flat Rate CDN is an alternative to usage-based CDN billing available on Pro that provides teams with a predictable monthly bill and traffic spike protection. There are several advantages:': {
      'zh-CN': '固定费率 CDN 是 Pro 上按用量计费 CDN 的替代方案，为团队提供可预期的月度账单与流量尖峰防护。它有这些优势：',
      'zh-TW': '固定費率 CDN 是 Pro 上按用量計費 CDN 的替代方案，為團隊提供可預期的每月帳單與流量尖峰防護。它有這些優勢：',
    },
    "Over the past year, we've added features to the platform based on your feedback to help automatically prevent runaway spend, including": {
      'zh-CN': '过去一年，我们根据你的反馈为平台新增了多项功能，用于自动防止支出失控，包括',
      'zh-TW': '過去一年，我們根據你的回饋為平台新增了多項功能，用於自動防止支出失控，包括',
    },

    // ── 定价页：用量计费项目 ──
    'Vercel Container Registry Image Storage': { 'zh-CN': 'Vercel 容器注册表镜像存储', 'zh-TW': 'Vercel 容器登錄檔映像儲存' },
    'Blob Storage Size': { 'zh-CN': 'Blob 存储容量', 'zh-TW': 'Blob 儲存容量' },
    'Blob Data Transfer': { 'zh-CN': 'Blob 数据传输', 'zh-TW': 'Blob 資料傳輸' },
    'Blob Simple Operations': { 'zh-CN': 'Blob 简单操作', 'zh-TW': 'Blob 簡易操作' },
    'Blob Advanced Operations': { 'zh-CN': 'Blob 高级操作', 'zh-TW': 'Blob 進階操作' },

    // ── 定价页：被内联元素拆开的短片段（合并后语义成立） ──
    'Scale your app,': { 'zh-CN': '扩展你的应用，', 'zh-TW': '擴展你的應用程式，' },
    'control your costs': { 'zh-CN': '掌控你的成本', 'zh-TW': '掌控你的成本' },
    'first month': { 'zh-CN': '首月', 'zh-TW': '首月' },

    // ── 定价页：展示属性文案 ──
    'About DeepSeek peak hours': { 'zh-CN': '关于 DeepSeek 高峰时段', 'zh-TW': '關於 DeepSeek 尖峰時段' },
    'Pro plan option': { 'zh-CN': 'Pro 套餐选项', 'zh-TW': 'Pro 方案選項' },
    'Token Pass tier': { 'zh-CN': 'Token Pass 档位', 'zh-TW': 'Token Pass 等級' },
    'Pro Holiday Bundle': { 'zh-CN': 'Pro 节日礼包', 'zh-TW': 'Pro 節日禮包' },
    'Vercel Directory': { 'zh-CN': 'Vercel 目录', 'zh-TW': 'Vercel 目錄' },

    // ── 安全页：标题句与 FAQ 问句（"A new era of building. A new era of risk." 已由 coverage-security 收录） ──
    'AI and agents are creating new ways in and making vulnerabilities easier to exploit. Shipping faster shouldn’t mean taking on more risk': {
      'zh-CN': 'AI 与智能体正在开辟新的入侵途径，也让漏洞更易被利用。更快的交付不该意味着承担更多风险',
      'zh-TW': 'AI 與智慧代理正在開闢新的入侵途徑，也讓漏洞更易被利用。更快的交付不該意味著承擔更多風險',
    },
    'Can I protect my deployments?': { 'zh-CN': '我可以保护自己的部署吗？', 'zh-TW': '我可以保護自己的部署嗎？' },
    'Does Vercel encrypt data?': { 'zh-CN': 'Vercel 会加密数据吗？', 'zh-TW': 'Vercel 會加密資料嗎？' },
    'Does Vercel provide infrastructure segregation?': { 'zh-CN': 'Vercel 是否提供基础设施隔离？', 'zh-TW': 'Vercel 是否提供基礎設施隔離？' },
    'Does Vercel use subprocessors?': { 'zh-CN': 'Vercel 是否使用子处理者？', 'zh-TW': 'Vercel 是否使用子處理者？' },
    'Is Vercel TISAX Compliant?': { 'zh-CN': 'Vercel 符合 TISAX 要求吗？', 'zh-TW': 'Vercel 符合 TISAX 要求嗎？' },
    'flagged a vulnerability:': { 'zh-CN': '标记了一处漏洞：', 'zh-TW': '標記了一處漏洞：' },
    'just fixed this': { 'zh-CN': '刚刚修复', 'zh-TW': '剛剛修復' },
  });
})((window.VercelCN = window.VercelCN || {}));
