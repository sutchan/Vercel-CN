/**
 * 翻译抽样用例（第 16 部分：定价页覆盖率回补 · 第三轮）
 * path: scripts/samples-pricing3.mjs
 * version: 0.47.7
 *
 * 由 scripts/samples.mjs 聚合导出；覆盖 dict/coverage-pricing-3 的额度说明、内联拆片段与长句，
 * 以及 dict/patterns-quota 的两条额度 / 起价规则（数字与货币必须原样保留）。
 */
export const SAMPLES_PRICING3 = [
  ['$20 of included usage credit', 'zh-CN', '含 $20 用量额度'],
  ['Plus $20/mo', 'zh-CN', '另加 $20/月'],
  ['Plus $20/mo', 'zh-TW', '另加 $20/月'],
  ['then $250 for unlimited overrides', 'zh-CN', '之后 $250 即可无限次覆盖'],
  ['improved function defaults', 'zh-CN', '改进的函数默认配置'],
  ['improved function defaults', 'zh-TW', '改進的函式預設設定'],
  ['flat-rate CDN pricing docs', 'zh-CN', '固定费率 CDN 定价文档'],
  ['OWASP Core Ruleset (managed)', 'zh-CN', 'OWASP 核心规则集（托管）'],
  ['OWASP Core Ruleset (managed)', 'zh-TW', 'OWASP 核心規則集（託管）'],
  ['in our documentation', 'zh-CN', '在我们的文档中'],
  ['in our documentation', 'zh-TW', '在我們的文件中'],
  ['Learn more about usage in our', 'zh-CN', '想了解用量详情，请见我们的'],
  ['to learn more.', 'zh-TW', '了解更多。'],
  ['for more details.', 'zh-CN', '了解详情。'],
  ['responses to reduce your Fast Data Transfer.', 'zh-CN', '响应，以减少「快速数据传输」用量。'],
  ['to discuss your requirements and we can customize a plan for your team.', 'zh-TW', '商討你的需求，我們可為你的團隊客製方案。'],
  ['The included monthly usage credit can be spent as outlined in', 'zh-CN', '每月包含的用量额度可按以下说明使用：'],
  ['Caching responses can reduce the usage of Vercel Functions. If the function response is', 'zh-CN', '缓存响应可以减少 Vercel Functions 的用量。如果函数响应'],
  ['Dynamic, scalable functions to power your framework of choice. Now available with Fluid compute with', 'zh-TW', '動態、可擴展的函式，為你的框架提供動力。現已支援 Fluid compute，並具備'],
  ['We are glad you are growing with Vercel! You can continue to self serve or', 'zh-CN', '很高兴看到你在 Vercel 上不断成长！你可以继续自助使用，或'],
  ['We provide customers with tools to observe, control, and alert on their infrastructure spend with', 'zh-CN', '我们为客户提供可观测、控制并告警基础设施支出的工具，搭配'],
  ['Token Pass bills DeepSeek off-peak during', 'zh-CN', 'Token Pass 会把 DeepSeek 按低谷时段计费，时段为'],
  ['Use featured open models on Token Pass for $', 'zh-TW', '在 Token Pass 上使用精選開放模型，起價 $'],

  // 额度 / 起价规则
  ['Up to 10', 'zh-CN', '最多 10'],
  ['Up to 250', 'zh-TW', '最多 250'],
  ['Starting at $0.05 per 1K', 'zh-CN', '每 1K 起价 $0.05'],
  ['Starting at $4.50 per 1M', 'zh-TW', '每 1M 起價 $4.50'],
  ['$5/mo', 'zh-CN', '$5/月'],
  ['$20/mo', 'zh-TW', '$20/月'],
  // 边界：整句与其它量词不命中
  ['Up to the team to decide', 'zh-CN', null],
];
