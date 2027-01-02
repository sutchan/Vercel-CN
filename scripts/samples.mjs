/**
 * 翻译抽样用例聚合器：对 check.mjs 保持 SAMPLES 契约不变
 * path: scripts/samples.mjs
 * version: 0.45.29
 *
 * 用例按业务域拆分到 samples-core / samples-pages / samples-domain / samples-routing / samples-speed-insights / samples-activity / samples-tracing / samples-project-general / samples-project-members / samples-sandbox-regions / samples-deployment-protection / samples-coverage / samples-coverage-round2 / samples-integrations2 / samples-docs2 / samples-security2 / samples-pricing3 / samples-enterprise-templates / samples-auth / samples-changelog / samples-home2 / samples-date-full。
 * 注：≤200 行的子模块上限只约束 src/ 词典文件（项目规范 §6），抽样脚本按用例规模增长，不受该门禁限制。
 */
import { SAMPLES_CORE } from './samples-core.mjs';
import { SAMPLES_PAGES } from './samples-pages.mjs';
import { SAMPLES_DOMAIN } from './samples-domain.mjs';
import { SAMPLES_ROUTING } from './samples-routing.mjs';
import { SAMPLES_SPEED_INSIGHTS } from './samples-speed-insights.mjs';
import { SAMPLES_ACTIVITY } from './samples-activity.mjs';
import { SAMPLES_TRACING } from './samples-tracing.mjs';
import { SAMPLES_PROJECT_GENERAL } from './samples-project-general.mjs';
import { SAMPLES_PROJECT_MEMBERS } from './samples-project-members.mjs';
import { SAMPLES_SANDBOX_REGIONS } from './samples-sandbox-regions.mjs';
import { SAMPLES_DEPLOYMENT_PROTECTION } from './samples-deployment-protection.mjs';
import { SAMPLES_COVERAGE } from './samples-coverage.mjs';
import { SAMPLES_COVERAGE_ROUND2 } from './samples-coverage-round2.mjs';
import { SAMPLES_INTEGRATIONS2 } from './samples-integrations2.mjs';
import { SAMPLES_INTEGRATIONS3 } from './samples-integrations3.mjs';
import { SAMPLES_AI } from './samples-ai.mjs';
import { SAMPLES_CUSTOMERS } from './samples-customers.mjs';
import { SAMPLES_DOCS2 } from './samples-docs2.mjs';
import { SAMPLES_SECURITY2 } from './samples-security2.mjs';
import { SAMPLES_PRICING3 } from './samples-pricing3.mjs';
import { SAMPLES_DATE_FULL } from './samples-date-full.mjs';
import { SAMPLES_HOME2 } from './samples-home2.mjs';
import { SAMPLES_CHANGELOG } from './samples-changelog.mjs';
import { SAMPLES_AUTH } from './samples-auth.mjs';
import { SAMPLES_ENTERPRISE_TEMPLATES } from './samples-enterprise-templates.mjs';

export const SAMPLES = [...SAMPLES_CORE, ...SAMPLES_PAGES, ...SAMPLES_DOMAIN, ...SAMPLES_ROUTING, ...SAMPLES_SPEED_INSIGHTS, ...SAMPLES_ACTIVITY, ...SAMPLES_TRACING, ...SAMPLES_PROJECT_GENERAL, ...SAMPLES_PROJECT_MEMBERS, ...SAMPLES_SANDBOX_REGIONS, ...SAMPLES_DEPLOYMENT_PROTECTION, ...SAMPLES_COVERAGE, ...SAMPLES_COVERAGE_ROUND2, ...SAMPLES_INTEGRATIONS2, ...SAMPLES_INTEGRATIONS3, ...SAMPLES_AI, ...SAMPLES_CUSTOMERS, ...SAMPLES_DOCS2, ...SAMPLES_SECURITY2, ...SAMPLES_PRICING3, ...SAMPLES_ENTERPRISE_TEMPLATES, ...SAMPLES_AUTH, ...SAMPLES_CHANGELOG, ...SAMPLES_HOME2, ...SAMPLES_DATE_FULL];

/**
 * 动态规则首字符索引回归（对应 src/core/translator.js 的 firstCharOf）。
 *
 * 背景：以「含分支的组」开头的规则（如 ^(?:All|Saved)）不能按组首字符建索引，
 * 否则分支里的其它首字母（Saved）会被整条跳过、查询返回 null。
 * 本用例注入一条临时规则并 clearCache() 重建索引后校验命中，
 * 用毕在 finally 中移除规则并再次 clearCache()，保证不污染 check.mjs 的其余
 * 抽样与规则计数（check 展示的规则数须与当前实测一致）。
 *
 * @param {object} ns window.VercelCN（check.mjs 的沙箱命名空间）
 * @returns {string[]} 失败信息；空数组表示通过
 */
export function runRuleIndexRegression(ns) {
  const failures = [];
  const patterns = ns.dictionary.patterns;
  const tempRule = {
    test: /^(?:All|Saved) \((\d+)\)$/i,
    'zh-CN': '合计（$1）',
    'zh-TW': '合計（$1）',
  };
  try {
    // 置于最前：避免既有 ^All \((\d+)\)$ 规则抢先命中，干扰本次断言
    patterns.unshift(tempRule);
    ns.translator.clearCache(); // 失效首字符索引与缓存，让临时规则参与
    const cases = [
      ['Saved (3)', 'zh-CN', '合计（3）'],
      ['Saved (3)', 'zh-TW', '合計（3）'],
      ['All (3)', 'zh-CN', '合计（3）'],
      ['All (3)', 'zh-TW', '合計（3）'],
    ];
    for (const [text, lang, want] of cases) {
      const got = ns.translator.translate(text, lang);
      if (got !== want) {
        failures.push(`首字符索引回归: "${text}"(${lang}) 期望 "${want}"，实际 "${got}"`);
      }
    }
  } finally {
    const idx = patterns.indexOf(tempRule);
    if (idx !== -1) patterns.splice(idx, 1);
    ns.translator.clearCache(); // 恢复干净索引与缓存
  }
  return failures;
}

/**
 * 缓存键大小写回归（对应 src/core/translator.js 的 cacheKey）。
 *
 * 背景：词条查询大小写不敏感，但动态规则按原文大小写匹配。若缓存键用
 * 小写原文，先翻译 "Cache probe alpha ok" 后，小写变体会直接命中缓存，
 * 返回一个本不该命中的译文。缓存键必须保留原文大小写。
 *
 * @param {object} ns window.VercelCN（check.mjs 的沙箱命名空间）
 * @returns {string[]} 失败信息；空数组表示通过
 */
export function runCacheKeyRegression(ns) {
  const failures = [];
  const patterns = ns.dictionary.patterns;
  const tempRule = {
    test: /^Cache probe (\w+) ok$/,
    'zh-CN': '缓存探针 $1 正常',
    'zh-TW': '快取探針 $1 正常',
  };
  try {
    patterns.unshift(tempRule);
    ns.translator.clearCache();
    const upper = ns.translator.translate('Cache probe alpha ok', 'zh-CN');
    if (upper !== '缓存探针 alpha 正常') {
      failures.push(`缓存键回归: 大写原文期望 "缓存探针 alpha 正常"，实际 "${upper}"`);
    }
    // 小写变体不匹配大小写敏感规则，不得复用上一步的缓存
    const lower = ns.translator.translate('cache probe alpha ok', 'zh-CN');
    if (lower !== null) {
      failures.push(`缓存键回归: 小写变体应返回 null（规则大小写敏感），实际 "${lower}"`);
    }
  } finally {
    const idx = patterns.indexOf(tempRule);
    if (idx !== -1) patterns.splice(idx, 1);
    ns.translator.clearCache();
  }
  return failures;
}
