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
  'Chat SDK', 'Flags SDK', 'Queues SDK', 'Workflow SDK', 'Delivery Network', 'Vite + React',
  'Drives', 'Drop',
  'Avalara', 'HellyHansenLogotype', 'KikoMilano', 'Okara', 'TheWeatherCompany',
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
]);

const AUTHORS = new Set([
  'Jonathan Lemon', 'Jerilyn Zheng', 'Walter Korman', 'Zachary Chen', 'Gustavo Fior',
  'Abdul Haidar', 'Kishore Devireddy', 'Tom Lienard', 'Luc Leray', 'Roman Olynyk',
  'Sam Chitgopekar', 'Rohan Taneja',
]);

const SQL_KEYWORDS = /^[A-Z]{2,8}(?: [A-Z]{2,8})?$/;
const FIELD_NAME = /^[a-z][a-z0-9]*(?:_[a-z0-9]+)+$/;
const BARE_DOMAIN = /^[a-z0-9-]+(?:\.[a-z0-9-]+)+\.?(?:com|dev|io|app|cn|org|net)$/i;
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
  /^(?!Now )(.+?)(?: (?:is|are))? now available on AI Gateway\.?$/,
];

/**
 * @param {string} text 采集到的原文
 * @returns {'brand'|'author'|'sql'|'field'|'domain'|'fragment'|'rule'|null} 不译/已覆盖归类，null 表示需要人工判断
 */
export function classifyDoNotTranslate(text) {
  const s = String(text || '').trim();
  if (!s) return 'field';
  if (BRANDS.has(s)) return 'brand';
  if (FRAGMENTS.has(s)) return 'fragment';
  if (AUTHORS.has(s) || AUTHOR_LINE.test(s) || AUTHOR_PAIR.test(s)) return 'author';
  if (SQL_KEYWORDS.test(s)) return 'sql';
  if (FIELD_NAME.test(s)) return 'field';
  if (BARE_DOMAIN.test(s)) return 'domain';
  if (COVERED_BY_RULE.some((re) => re.test(s))) return 'rule';
  return null;
}

export function isDoNotTranslate(text) {
  return classifyDoNotTranslate(text) !== null;
}
