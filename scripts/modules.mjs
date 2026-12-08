/**
 * 模块清单（唯一来源）：build.mjs 与 check.mjs 共用，避免两处顺序漂移
 * path: scripts/modules.mjs
 *
 * 数组顺序即合并顺序：config → dictionary → 词典子模块 → 引擎 → 扫描 → 面板 → 入口。
 */
export const MODULES = [
  'config',
  'dictionary',
  'dict-nav',
  'dict-project',
  'dict-project-settings',
  'dict-deploy',
  'dict-common',
  'dict-billing',
  'dict-functions',
  'dict-observe',
  'dict-integrations',
  'dict-site',
  'dict-pricing',
  'dict-checkout',
  'dict-build',
  'dict-domain',
  'dict-product',
  'dict-console',
  'dict-input',
  'dict-agent',
  'dict-account',
  'dict-longtext',
  'dict-security',
  'dict-docs',
  'dict-patterns',
  'dict-patterns-domain',
  'translator',
  'scanner',
  'scanner-attrs',
  'panel-store',
  'panel-style',
  'panel-move',
  'panel',
  'main',
];
