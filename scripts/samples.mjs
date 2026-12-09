/**
 * 翻译抽样用例聚合器：对 check.mjs 保持 SAMPLES 契约不变
 * path: scripts/samples.mjs
 * version: 0.45.2
 *
 * 用例按业务域拆分到 samples-core / samples-pages / samples-domain / samples-routing / samples-speed-insights。
 * 注：≤200 行的子模块上限只约束 src/ 词典文件（项目规范 §6），抽样脚本按用例规模增长，不受该门禁限制。
 */
import { SAMPLES_CORE } from './samples-core.mjs';
import { SAMPLES_PAGES } from './samples-pages.mjs';
import { SAMPLES_DOMAIN } from './samples-domain.mjs';
import { SAMPLES_ROUTING } from './samples-routing.mjs';
import { SAMPLES_SPEED_INSIGHTS } from './samples-speed-insights.mjs';

export const SAMPLES = [...SAMPLES_CORE, ...SAMPLES_PAGES, ...SAMPLES_DOMAIN, ...SAMPLES_ROUTING, ...SAMPLES_SPEED_INSIGHTS];

/**
 * 动态规则首字符索引回归（对应 src/core/translator.js 的 firstCharOf）。
 *
 * 背景：以「含分支的组」开头的规则（如 ^(?:All|Saved)）不能按组首字符建索引，
 * 否则分支里的其它首字母（Saved）会被整条跳过、查询返回 null。
 * 本用例注入一条临时规则并 clearCache() 重建索引后校验命中，
 * 用毕在 finally 中移除规则并再次 clearCache()，保证不污染 check.mjs 的其余
 * 抽样与规则计数（check 展示的规则数必须仍为 71）。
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
