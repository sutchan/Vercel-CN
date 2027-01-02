/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：定价页覆盖率回补 · 第三轮
 * path: src/dict/coverage-pricing-3.js
 * version: 0.47.7
 *
 * 取证来源：https://vercel.com/pricing 公开页抓取（npm run collect -- --url /pricing，2027-01-02），
 * 84 条待补候选里只收界面文案。模型名（DeepSeek V4.1 Flash、GLM 5.3/5.4、Kimi 3.1、Ergo 1.0）、
 * SDK / 产品名、认证与合规名（SOC 2 Type 2、ISO 27001、PCI DSS、HIPAA BAA、TISAX、EU-U.S. DPF）、
 * 文档路径与纯价格碎片（`$5/mo`、`here`、`up to`、`if all spent off-peak or $`）一律不收。
 * `Up to N` 与 `Starting at $X per 1K/1M` 这两类成列出现的额度句由 dict/patterns-quota.js 处理。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 额度与套餐说明 ──
    '$20 of included usage credit': { 'zh-CN': '含 $20 用量额度', 'zh-TW': '含 $20 用量額度' },
    'Plus $20/mo': { 'zh-CN': '另加 $20/月', 'zh-TW': '另加 $20/月' },
    'then $250 for unlimited overrides': { 'zh-CN': '之后 $250 即可无限次覆盖', 'zh-TW': '之後 $250 即可無限次覆寫' },
    'improved function defaults': { 'zh-CN': '改进的函数默认配置', 'zh-TW': '改進的函式預設設定' },
    'flat-rate CDN pricing docs': { 'zh-CN': '固定费率 CDN 定价文档', 'zh-TW': '固定費率 CDN 定價文件' },
    'OWASP Core Ruleset (managed)': { 'zh-CN': 'OWASP 核心规则集（托管）', 'zh-TW': 'OWASP 核心規則集（託管）' },

    // ── 内联拆片段：页面把 <a> 切在句中，逐段独立成立才收 ──
    'in our documentation': { 'zh-CN': '在我们的文档中', 'zh-TW': '在我們的文件中' },
    'Learn more about usage in our': { 'zh-CN': '想了解用量详情，请见我们的', 'zh-TW': '想了解用量詳情，請見我們的' },
    'Our limits are listed': { 'zh-CN': '我们的限额列于', 'zh-TW': '我們的限額列於' },
    'See the': { 'zh-CN': '参见', 'zh-TW': '參見' },
    'to learn more.': { 'zh-CN': '了解更多。', 'zh-TW': '了解更多。' },
    'for more details.': { 'zh-CN': '了解详情。', 'zh-TW': '了解詳情。' },
    'responses to reduce your Fast Data Transfer.': {
      'zh-CN': '响应，以减少「快速数据传输」用量。',
      'zh-TW': '回應，以減少「快速資料傳輸」用量。',
    },
    'to discuss your requirements and we can customize a plan for your team.': {
      'zh-CN': '商讨你的需求，我们可为你的团队定制方案。',
      'zh-TW': '商討你的需求，我們可為你的團隊客製方案。',
    },
    'The included monthly usage credit can be spent as outlined in': {
      'zh-CN': '每月包含的用量额度可按以下说明使用：',
      'zh-TW': '每月包含的用量額度可按以下說明使用：',
    },

    // ── 长句 ──
    'Caching responses can reduce the usage of Vercel Functions. If the function response is': {
      'zh-CN': '缓存响应可以减少 Vercel Functions 的用量。如果函数响应',
      'zh-TW': '快取回應可以減少 Vercel Functions 的用量。如果函式回應',
    },
    'Dynamic, scalable functions to power your framework of choice. Now available with Fluid compute with': {
      'zh-CN': '动态、可扩展的函数，为你的框架提供动力。现已支持 Fluid compute，并具备',
      'zh-TW': '動態、可擴展的函式，為你的框架提供動力。現已支援 Fluid compute，並具備',
    },
    'We are glad you are growing with Vercel! You can continue to self serve or': {
      'zh-CN': '很高兴看到你在 Vercel 上不断成长！你可以继续自助使用，或',
      'zh-TW': '很高興看到你在 Vercel 上不斷成長！你可以繼續自助使用，或',
    },
    'We provide customers with tools to observe, control, and alert on their infrastructure spend with': {
      'zh-CN': '我们为客户提供可观测、控制并告警基础设施支出的工具，搭配',
      'zh-TW': '我們為客戶提供可觀測、控管並告警基礎設施支出的工具，搭配',
    },
    'Token Pass bills DeepSeek off-peak during': {
      'zh-CN': 'Token Pass 会把 DeepSeek 按低谷时段计费，时段为',
      'zh-TW': 'Token Pass 會把 DeepSeek 按離峰時段計費，時段為',
    },
    'Use featured open models on Token Pass for $': {
      'zh-CN': '在 Token Pass 上使用精选开放模型，起价 $',
      'zh-TW': '在 Token Pass 上使用精選開放模型，起價 $',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
