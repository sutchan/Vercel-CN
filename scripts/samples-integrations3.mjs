/**
 * 翻译抽样用例（第 14 部分：小写产品名的 `Open <产品名>` 规则）
 * path: scripts/samples-integrations3.mjs
 * version: 0.47.15
 *
 * 由 scripts/samples.mjs 聚合导出；覆盖 dict/patterns-card 新增的小写起始规则
 * （集成市场里 `Open fal` 这类产品名本身小写的卡片），含整句与菜单短语的边界。
 * 取证来源：npm run collect -- --url /integrations。
 */
export const SAMPLES_INTEGRATIONS3 = [
  // 小写起始的产品名：大写规则吃不到，由新增规则处理
  ['Open fal', 'zh-CN', '打开 fal'],
  ['Open fal', 'zh-TW', '開啟 fal'],
  // 边界：整句仍不得被当作产品名（负向断言）
  ['Open the dashboard to view logs.', 'zh-CN', null],
  ['Open a new project', 'zh-CN', null],
  ['Open your account settings', 'zh-CN', null],
  // 边界：菜单类短语已有词条，词条优先于规则
  ['Open menu', 'zh-CN', '打开菜单'],
  ['Open menu', 'zh-TW', '開啟選單'],
];
