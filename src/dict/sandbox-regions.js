/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：项目设置 · 沙箱区域（Sandbox Regions）
 * path: src/dict/sandbox-regions.js
 * version: 0.45.25
 *
 * 覆盖沙箱区域设置页的标题、主区域、备用区域与同区域快照 / Drives 约束说明。
 * 从 src/dict/product.js 迁出原「沙箱区域」段（product.js 已 195 行，接近 200 行上限），
 * 并补入 Vercel 文案更新后的新变体（only / Snapshots / Follower / Failover）
 * 及链接拆分片段；旧版词条保留以兼容旧页面。
 * 取证来源：用户提供的登录态截图（/sut/github-cn/settings/sandboxes）。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 页面标题与说明 ──
    'Sandbox Regions': { 'zh-CN': '沙箱区域', 'zh-TW': '沙箱區域' },
    "This is the region on Vercel's network that sandboxes created by this project will run in by default. It should be close to any data source that your sandboxes query.": {
      'zh-CN': '这是 Vercel 网络上本项目创建的沙箱默认运行所在的区域。应尽量靠近沙箱查询的数据源。',
      'zh-TW': '這是 Vercel 網路上本專案建立的沙箱預設執行所在的區域。應盡量靠近沙箱查詢的資料來源。',
    },

    // ── 同区域快照与 Drives 约束（旧版文案） ──
    'Sandboxes can use snapshots and Drives from the same region. After changing the main region, snapshots and drives that are not available in it cannot be used to create or resume sandboxes.': {
      'zh-CN': '沙箱只能使用同一区域内的快照与 Drives。更改主区域后，该区域内不可用的快照与 Drives 将无法用于创建或恢复沙箱。',
      'zh-TW': '沙箱只能使用同一區域內的快照與 Drives。變更主要區域後，該區域內不可用的快照與 Drives 將無法用於建立或還原沙箱。',
    },

    // ── 同区域快照与 Drives 约束（新版文案与链接拆分片段） ──
    'Sandboxes can only use Snapshots and Drives from the same region. After changing the main region, snapshots and drives that are not available in it cannot be used to create or resume sandboxes.': {
      'zh-CN': '沙箱只能使用同一区域内的快照与 Drives。更改主区域后，该区域内不可用的快照与 Drives 将无法用于创建或恢复沙箱。',
      'zh-TW': '沙箱只能使用同一區域內的快照與 Drives。變更主要區域後，該區域內不可用的快照與 Drives 將無法用於建立或還原沙箱。',
    },
    'Sandboxes can only use': { 'zh-CN': '沙箱只能使用', 'zh-TW': '沙箱只能使用' },
    'and': { 'zh-CN': '与', 'zh-TW': '與' },
    'from the same region. After changing the main region, snapshots and drives that are not available in it cannot be used to create or resume sandboxes.': {
      'zh-CN': '且必须来自同一区域。更改主区域后，该区域内不可用的快照与 Drives 将无法用于创建或恢复沙箱。',
      'zh-TW': '且必須來自同一區域。變更主要區域後，該區域內不可用的快照與 Drives 將無法用於建立或還原沙箱。',
    },

    // ── 主区域与备用区域 ──
    'Main region': { 'zh-CN': '主区域', 'zh-TW': '主要區域' },
    'Fallback regions': { 'zh-CN': '备用区域', 'zh-TW': '備用區域' },
    'Sandboxes fall back to these regions when the main region is unavailable.': {
      'zh-CN': '主区域不可用时，沙箱将回退到这些区域。',
      'zh-TW': '主要區域無法使用時，沙箱將退回這些區域。',
    },
    'Fallback regions are available on the Pro and Enterprise plans. Upgrade to Pro.': {
      'zh-CN': '备用区域在 Pro 与 Enterprise 套餐中可用。升级到 Pro。',
      'zh-TW': '備用區域在 Pro 與 Enterprise 方案中可用。升級至 Pro。',
    },
    'Follower regions': { 'zh-CN': '备用区域', 'zh-TW': '備用區域' },
    'Failover regions are available on the Pro and Enterprise plans. Upgrade to Pro.': {
      'zh-CN': '备用区域在 Pro 与 Enterprise 套餐中可用。升级到 Pro。',
      'zh-TW': '備用區域在 Pro 與 Enterprise 方案中可用。升級至 Pro。',
    },
    'Failover regions are available on the Pro and Enterprise plans.': {
      'zh-CN': '备用区域在 Pro 与 Enterprise 套餐中可用',
      'zh-TW': '備用區域在 Pro 與 Enterprise 方案中可用',
    },
    'Upgrade to Pro.': { 'zh-CN': '升级到 Pro。', 'zh-TW': '升級至 Pro。' },
  });
})((window.VercelCN = window.VercelCN || {}));
