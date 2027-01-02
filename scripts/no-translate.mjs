/**
 * 补词口径：已知不译清单
 * path: scripts/no-translate.mjs
 *
 * 用途：`npm run collect` 用本文件把「按既有口径本来就不译」的候选单独归档，
 * 让报告里的「待补候选」只保留真正需要人工判断的整句。
 * 注意：这里**只影响采集报告**，不参与运行时翻译——词典与规则才是产物真相。
 *
 * 判定顺序（命中即视为不译）：
 * 1. 品牌 / 产品 / 框架 / SDK 名（含客户 logo 的 aria-label）
 * 2. 全大写的 SQL 关键字与聚合函数（`GROUP BY`、`AVG`、`SUM`）
 * 3. 全小写的代码字段名（`source_path`、`bandwidth_incoming`）
 * 4. 示例域名（`campaign.acme.com`）
 * 5. 更新日志的作者行（`Jerilyn Zheng, Walter Korman, and 1 other`）
 */

const BRANDS = new Set([
  'Adobe', 'AWS', 'BigQuery', 'Callaway Golf', 'ChatGPT', 'Claude', 'Claude Code', 'Codex',
  'Databricks', 'DoorDash', 'FastAPI', 'Git', 'GitHub', 'GitLab', 'Bitbucket', 'Google',
  'Instagram', 'Instacart', 'Johnson & Johnson', 'LinkedIn', 'Meta', 'Mercado Libre',
  'Nintendo', 'Nitro', 'Notion', 'Nuxt', 'OpenAI', 'Polymarket', 'Sonos', 'SpaceXAI',
  'SvelteKit', 'Tanstack Start', 'The Weather Company', 'Turborepo', 'United Airlines',
  'Streamdown', 'YouTube', 'Zapier', 'Mintlify', 'Stanley Black & Decker',
  'AI Model Gateway', 'Agentic Infrastructure', 'Board', 'MCP', 'AI', 'REST API', 'Token Pass',
  'Vercel Blob', 'Vercel Drop', 'Vercel MCP', 'Vercel SDK', 'Vercel + AWS', 'Is Agentic',
  'Vercel Passport', 'VISUALIZE',
  'Vercel home', 'Vercel Web Analytics',
  // 集成市场页的产品名（卡片标题、`Open <产品名>` 的 aria-label 主语）
  'Agility CMS', 'Checkly', 'Clerk', 'Deep Infra', 'Deep Infra AI integration', 'DevCycle',
  'ElevenLabs', 'fal', 'Kameleoon', 'LaunchDarkly', 'Lakebase', 'LMNT', 'Mem0', 'MotherDuck',
  'Neon', 'Nile', 'NoSQL', 'Perplexity API', 'Playwright', 'Postgres', 'PostgreSQL', 'PostHog',
  'Prisma', 'Prisma Postgres', 'Raindrop', 'Redis', 'Replicate', 'Resend', 'Sentry', 'Shopify',
  'Split', 'Statsig', 'Streamdown AI', 'Supabase', 'Together AI', 'Upstash', 'AWS Services',
  // Analytics 文档里的产品 / 套餐名
  'Observability Plus', 'Web Analytics API', 'Web Analytics Plus', 'Vercel',
  // AI / Agent 产品页的客户 logo aria-label
  'Factory', 'OpenEvidence', 'Leonardo.Ai',
  // 客户案例页的客户 logo（aria-label 写法；无空格驼峰 alt 由 LOGO_ALT 统一判定）
  '1Password', 'Ace Southern', 'Baggu', 'Benchling', 'Bitpanda', 'Black Forest Labs',
  'Blackbox', 'Blackbox.ai', 'Browserbase', 'Canadian National Rail', 'Carhartt',
  'Charles Schwab', 'Chatbase', 'Chipotle', 'ClickHouse', 'Cline', 'Code and Theory',
  'CodeRabbit', 'Decagon', 'Dub', 'Durable', 'eBay', 'Engel & Völkers', 'Fern', 'Figma',
  'Flaconi', 'Fujifilm', 'GitBook', 'Guinness', 'Herman Miller', 'Okta', 'OpenSea',
  'Opencode', 'Paul Smith', 'Poke', 'Ramp', 'Rogo', 'Searchable', 'Sensay', 'SoftBank',
  'Stably', 'Tray.ai', 'Tripadvisor', 'Wiz',
  'Chat SDK', 'Flags SDK', 'Queues SDK', 'Workflow SDK', 'Delivery Network', 'Vite + React',
  'Drives', 'Drop',
  'Avalara', 'HellyHansenLogotype', 'KikoMilano', 'Okara', 'TheWeatherCompany',
  'VercelLogotype', 'Wpp', 'Zo',
  // 安全页的厂商 logo 与合规徽标名
  'Arcjet', 'Corridor', 'Datadog', 'Gen', 'laurentian bank', 'openai', 'PantherLogotype',
  'snyk', 'Socket', 'Splunk', 'wiz', 'ISO 27001', 'ISO 42001', 'OWASP Top 10', 'S3',
  'OIDC Federation', 'SYN3TM.', 'EU-U.S. DPF', 'SOC 2 Type 2',
  // 定价页的产品与模型名
  'Blob', 'Vercel Daemons', 'Vercel Drives', 'Token Pass Plus', 'Kimi / Kimi 3.1',
  'GLM 5.3', 'GLM 5.3 Flash', 'GLM 5.4', 'DeepSeek V4.1 Flash 1214', 'Ergo 1.0',
  // 模板库的模板名（模板名是产品名，只译 `thumbnail` 后缀，由 patterns-thumb 处理）
  'eve Coding Agent', 'eve Company Brain', 'eve Web Chat', 'Express on Bun', 'Hono on Bun',
  'Hume AI - Empathic Voice Interface Starter', 'Jev x AI SDK Form Router', 'Lead Agent',
  'Nextra: Docs Starter Kit', 'Platforms Starter Kit', 'Vercel Shop', 'Portfolio Starter Kit',
]);

/**
 * 句中片段：页面里由 <a> / <strong> 把整句切开后剩下的一半，
 * 单独译出来会和相邻片段拼成病句，因此一律不译（等页面改结构再复查）。
 */
const FRAGMENTS = new Set([
  'for everything that shipped.',
  'Go deeper with guides, videos, and tutorials from the',
  'The latest changes across the Vercel platform. Browse the full',
  'To deploy from your terminal,',
  'To read any result as Markdown, pass its URL to',
  'Use the Vercel CLI to search the',
  'without logging in or linking a project. For example, look up the Functions API reference and compare Functions with containers and Daemons:',
  // 定价页：价格说明被切开，前半句在高亮里，剩下不成句
  'if all spent off-peak or $',
  'if all spent on-peak ($',
  'on Plus).',
  'cached',
  'compresses',
  'here',
  'up to',
  // 安全页：Notebook 元信息与 FAQ 半句（后半句是链接）
  'Notebook · 24 KB',
  'churn.ipynb',
  'Yes. Vercel offers managed rulesets, including one specifically designed to protect against the',
  // 更新日志：采集噪声（引号截断）与被小写化的拼接串
  'No "',
  'Kimi 3.2 flash available on Zero Data retention via audited ZDR on Vercel ai gateway that goes beyond provider attested ZDR',
  // 首页：客户成绩句被数字 <span> 切成两段
  'Mintlify powers documentation for over 20,000',
  'monthly website visits on Vercel.',
  'Notion powers millions',
  'of agent conversations daily on Vercel.',
  'Zapier serves over 100 million',
]);

const AUTHORS = new Set([
  'Jonathan Lemon', 'Jerilyn Zheng', 'Walter Korman', 'Zachary Chen', 'Gustavo Fior',
  'Abdul Haidar', 'Kishore Devireddy', 'Tom Lienard', 'Luc Leray', 'Roman Olynyk',
  'Sam Chitgopekar', 'Rohan Taneja',
  'Boney Hernandez', 'Peter Runham', 'Priya', 'Marco',
]);

const SQL_KEYWORDS = /^[A-Z]{2,8}(?: [A-Z]{2,8})?$/;
/** 演示截图里的时间戳、commit 哈希、频道名、状态码：展示用占位数据，不是文案。 */
const UI_NOISE = [
  /^\d{1,2}:\d{2} (?:AM|PM)$/,
  /^[0-9a-f]{7,40}$/,
  /^# [\w-]+$/,
  /^[1-5]xx$/,
  /^[\w./-]+\.(?:ts|tsx|js|jsx|json|md|yml|yaml|css|html)$/,
  /^[\w.-]+\/$/,
];
/**
 * 全小写单词碎片：页面用 <a>/<strong> 把整句切开后剩下的动词、虚词半边
 * （`reliable,` `build,` `with` `your` `start,`），单译会与相邻片段拼成病句。
 * 独立可译的小写单词一律已在词典里，不会走到这里，所以按碎片处理。
 */
const LOWER_FRAGMENT = /^[a-z][a-z'’-]{1,}(?:[,.:;])?$/;
/** 客户 logo 的无空格驼峰 alt（`AceSouthern`、`CanadianNationalRailway`）：品牌名抠掉空格后的写法。 */
const LOGO_ALT = /^[A-Z][a-z]+(?:[A-Z][a-z]+)+$/;
/**
 * 文档正文被行内链接切开的半句：结尾悬空在虚词上（`collection continues for a`），
 * 或以介词 / 连词开头且没有句末标点（`and open`、`in the sidebar`）。
 * 单独译一定与相邻片段拼成病句，按 fragment 归档，等页面结构改变再复查。
 */
const DANGLE_END = /\b(?:a|an|the|of|to|in|on|at|for|and|or|with|by|as|from|your|our|their|this|that|can|will|be|it|is|are|charged|pauses)$|(?:'s|’s)$/i;
const LEAD_FUNCTION = /^(?:and|or|to|of|for|in|on|at|as|with|by|from|across|under|before|after|when|while|if|the|a|an|your|our|their)\b/i;
/**
 * 小写开头的多词串：页面上的独立句子、标题、按钮一律大写或数字开头，
 * 小写开头说明它是句子被 <a> / <strong> 切开后的后半截（`dashboard where you can view …`）。
 */
const SMALL_START = /^[a-z].*\s/;
const FIELD_NAME = /^[a-z][a-z0-9]*(?:_[a-z0-9]+)+$/;
const BARE_DOMAIN = /^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|dev|io|app|cn|org|net|gov)$/i;
const URL_PATH = /^(?:https?:\/\/)?[\w.-]+\.[a-z]{2,}\/\S*$/i;
const AUTHOR_LINE = /, and \d+ other$/;
const AUTHOR_PAIR = /^[A-Z][a-z]+ [A-Z][a-z]+(?:, (?:[A-Z][a-z]+ [A-Z][a-z]+|and \d+ other))+$/;

/**
 * 规则 / 本地化已覆盖的串：它们不是词条，但运行时能译出来。
 * 与 src/core/translator.js 的 localizeDate 及 src/dict/patterns-gateway.js 保持同口径；
 * 这里只做「报告分层」用，真正翻译仍走引擎，改口径必须两边一起改。
 */
const COVERED_BY_RULE = [
  /^[A-Za-z]{3}\s+\d{1,2},\s+\d{4}$/,
  /^[A-Z][a-z]+ \d{1,2}, \d{4}$/,
  /^[A-Za-z]{3}\s+\d{1,2},\s+\d{1,2}:\d{2}$/,
  /^[A-Za-z]{3}\s+\d{1,2}$/,
  /^[A-Za-z]+ \d{4}$/,
  /^(?!Now )(.+?)(?: (?:is|are))? now available (?:in public beta )?on (?:.+) in AI Gateway\.?$/,
  /^(?!Now )(.+?)(?: (?:is|are))? now available in public beta on AI Gateway\.?$/,
  /^(?!Now )(.+?)(?: (?:is|are))? now available on AI Gateway\.?$/,
  // 定价页额度与起价（patterns-quota.js）
  /^Up to [\d,]+$/,
  /^Starting at \$[\d.]+ per 1[KMB]$/,
  /^\$[\d.,]+\/mo$/,
  // Analytics 文档试用额度（patterns-quota.js）
  /^\$[\d.,]+ trial credit$/,
  // 模板库缩略图 alt（patterns-thumb.js）
  /^(?!.*\b(?:the|a|an|of|to|in|at|for|and|with)\b)(.{2,60}?) thumbnail$/,
  // 安全页合规徽标（patterns-cert.js）
  /^[A-Z0-9][A-Z0-9 ]{0,24}? certification$/,
  // 集成市场卡片 aria-label（patterns-card.js）：`Open <产品名>`（含小写起始的 `Open fal`）
  /^Open [A-Z][\w .+-]{0,39}$/,
  /^Open (?!the\b|a\b|an\b|menu\b|this\b|your\b)[a-z][\w .+-]{1,39}$/,
  // 客户案例卡的读故事标签（patterns-story.js）
  /^Read (?!a\b|an\b|the\b|this\b|that\b|our\b|your\b)(.{2,40}?) story$/,
];

/** 以品牌名收尾的多词串，是被链接切断的半句（`… through the Web Analytics Plus`）。 */
function endsWithBrandName(s) {
  if (!/\s/.test(s)) return false;
  for (const brand of BRANDS) {
    if (brand.length > 3 && s.endsWith(' ' + brand)) return true;
  }
  return false;
}

/**
 * @param {string} text 采集到的原文
 * @returns {'brand'|'author'|'sql'|'field'|'domain'|'fragment'|'rule'|null} 不译/已覆盖归类，null 表示需要人工判断
 */
export function classifyDoNotTranslate(text) {
  const s = String(text || '').trim();
  if (!s) return 'field';
  if (BRANDS.has(s)) return 'brand';
  if (LOGO_ALT.test(s)) return 'brand';
  if (FRAGMENTS.has(s)) return 'fragment';
  // 明确结构与专用类别先判，避免被通用碎片启发抢走归类
  // （`GROUP BY` 应记 sql、`<模板名> thumbnail` 应记 rule，否则报告读起来像口径错乱）
  if (AUTHORS.has(s) || AUTHOR_LINE.test(s) || AUTHOR_PAIR.test(s)) return 'author';
  if (SQL_KEYWORDS.test(s)) return 'sql';
  if (FIELD_NAME.test(s)) return 'field';
  if (BARE_DOMAIN.test(s) || URL_PATH.test(s)) return 'domain';
  if (COVERED_BY_RULE.some((re) => re.test(s))) return 'rule';
  if (UI_NOISE.some((re) => re.test(s))) return 'field';
  if (LOWER_FRAGMENT.test(s)) return 'fragment';
  if (DANGLE_END.test(s) || LEAD_FUNCTION.test(s) || SMALL_START.test(s)) return 'fragment';
  if (endsWithBrandName(s)) return 'fragment';
  return null;
}

export function isDoNotTranslate(text) {
  return classifyDoNotTranslate(text) !== null;
}
