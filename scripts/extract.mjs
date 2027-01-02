/**
 * 页面字符串提取：从 HTML 中抽取可翻译的文本节点与展示属性文案
 * path: scripts/extract.mjs
 * version: 0.45.28
 *
 * 与运行时 scanner 边界保持一致：跳过代码 / 输入 / 富文本宿主，不改表单 value。
 * 提取结果供采集工具与词典已有词条比对，候选仍需人工取证后入词典。
 */
import { JSDOM } from 'jsdom';
import { toKey } from './text-key.mjs';

const SKIP_TAGS = new Set([
  'script', 'style', 'noscript', 'template', 'textarea', 'input', 'select',
  'code', 'pre', 'kbd', 'samp', 'var',
]);

const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

// 整词保留原文的品牌 / 产品 / 协议缩写（小写匹配）
const BRAND_WORDS = new Set([
  'vercel', 'next.js', 'next', 'github', 'gitlab', 'bitbucket', 'slack',
  'linear', 'notion', 'resend', 'stripe', 'sanity', 'ai gateway', 'ai sdk',
  'v0', 'eve', 'passport', 'botid', 'waf', 'webhook', 'dns', 'https',
  'http', 'oidc', 'saml', 'scim', 'siem', 'cidr', 'ci', 'cdn', 'api',
  'url', 'id', 'sdk', 'cli', 'bot management',
]);

const RE = {
  url: /^(https?:\/\/|www\.|mailto:|\/[\w-]+\/?)/i,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  version: /^\d+\.\d+\.\d+([-.][\w.]+)?$/,
  isoDate: /^\d{4}-\d{2}-\d{2}(T| )\d{2}:\d{2}/,
  codeSign: /[<>{};=]|&&|\/\/|\$\{/,
  placeholder: /[[\]@]/,
  leadingPunct: /^[,.:;·•·()"'“”‘’|/+\-~↗→*]/,
  pureNumber: /^[\d.,%$€£\s-]+$/,
  symbol: /^[\s•·—–-]+$/,
  priceUnit: /\b(per|month|gb|request|event|trigger|creation|token|view|write|span|check|minute|hour|day|mb)s?\b/i,
  duration: /^\d+(?:\.\d+)?[smhd]\b/i,
  dateText: /^\d{1,2} (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|January|February|March|April|June|July|August|September|October|November|December)\b/i,
  percent: /^\d+(?:\.\d+)?%/,
  countAbbrev: /^\d+(?:\.\d+)?[KMB]\+?$/,
  countUnit: /\b(environment|project|rule|ip|bypass|event|avatar|month|day|trace|log|request|token|view|write|creation|trigger|check|span|gb|mb|minute|hour|second)s?\b/i,
};

function hostSkipped(el) {
  let node = el;
  while (node && node.nodeType === 1) {
    if (SKIP_TAGS.has(node.tagName.toLowerCase())) return true;
    if (node.getAttribute?.('contenteditable') === 'true') return true;
    if (node.hasAttribute?.('data-vc-skip')) return true;
    node = node.parentElement;
  }
  return false;
}

function normalize(text) {
  return String(text).replace(/\s+/g, ' ').trim();
}

/**
 * 判断单条文案是否可进入候选清单（不代表必须翻译，仅过滤明显噪音）。
 * @param {string} raw
 * @returns {boolean}
 */
function collectible(raw) {
  const text = normalize(raw);
  if (!text || text.length < 2 || text.length > 200) return false;
  if (!/[A-Za-z]/.test(text)) return false;
  if (RE.symbol.test(text)) return false;
  if (RE.placeholder.test(text)) return false;
  if (RE.codeSign.test(text)) return false;
  if (RE.leadingPunct.test(text)) return false;
  if (RE.url.test(text) || RE.email.test(text)) return false;
  if (RE.version.test(text) || RE.isoDate.test(text)) return false;
  if (RE.pureNumber.test(text)) return false;
  // 动态计数 / 时长 / 日期 / 百分比属于规则或日期本地化职责，不进词条候选
  if (RE.duration.test(text) || RE.dateText.test(text) || RE.percent.test(text) || RE.countAbbrev.test(text)) return false;
  if (/\d/.test(text) && RE.countUnit.test(text)) return false;
  // 价格 / 计费单位串属于动态数字文案，应走规则，不进词条候选
  if (/^\$?\d/.test(text) && RE.priceUnit.test(text)) return false;
  if (BRAND_WORDS.has(text.toLowerCase())) return false;
  return true;
}

function addCandidate(map, text, attr) {
  if (!collectible(text)) return;
  // 比对键必须与 dict-store 同口径（小写 + 折叠空白 + 去尾标点），
  // 否则页面上的 `companies on Vercel.` 与词典键 `companies on Vercel` 永远对不上
  const key = toKey(normalize(text));
  const entry = map.get(key) || { text: normalize(text), attrs: [] };
  if (attr && !entry.attrs.includes(attr)) entry.attrs.push(attr);
  map.set(key, entry);
}

/**
 * 从 HTML 文档抽取字符串。
 * @param {string} html
 * @param {string} url 文档 URL（jsdom 解析相对链接用）
 * @returns {Map<string, { text: string, attrs: string[] }>}
 */
export function extractStrings(html, url) {
  const dom = new JSDOM(html, { url, runScripts: 'outside-only' });
  const doc = dom.window.document;
  const map = new Map();
  // 空文档 / 片段（无 body）时直接返回空表，避免 createTreeWalker(null) 抛错中断整轮采集
  if (!doc.body) return map;

  const walker = doc.createTreeWalker(doc.body, dom.window.NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    if (!hostSkipped(node.parentElement)) addCandidate(map, node.nodeValue);
    node = walker.nextNode();
  }

  const elements = doc.querySelectorAll('*');
  for (const el of elements) {
    if (hostSkipped(el)) continue;
    for (const attr of ATTRS) {
      const value = el.getAttribute(attr);
      if (value) addCandidate(map, value, attr);
    }
  }

  return map;
}
