/**
 * 抽样用例：全称月份日期与补词
 * path: scripts/samples-date-full.mjs
 */

export const SAMPLES_DATE_FULL = [
  // 全称月份 + 日 + 年
  ['December 16, 2026', 'zh-CN', '2026年12月16日'],
  ['September 9, 2026', 'zh-TW', '2026年9月9日'],
  ['January 1, 2027', 'zh-CN', '2027年1月1日'],
  ['May 31, 2026', 'zh-CN', '2026年5月31日'],
  // 缩写仍归引擎的日期本地化，规则不得改写它
  ['Dec 23, 2026', 'zh-CN', '2026年12月23日'],
  // 边界：无年份、带时间、带星期都不命中
  ['December 16', 'zh-CN', null],
  ['December 16, 2026 at 3:00 PM', 'zh-CN', null],
  ['December 16, 2026 9:00 AM', 'zh-CN', null],
];
