/**
 * 模块清单（唯一来源）：build.mjs 与 check.mjs 共用，避免两处顺序漂移
 * path: scripts/modules.mjs
 *
 * 数组顺序即合并顺序：core/config → core/dictionary → 词典子模块 → core/translator
 * → scan 扫描 → panel 面板 → main 入口。
 * 键为相对 src/ 的模块路径（不带 .js 后缀），按子目录分组：
 *   core/   配置、词典聚合器、翻译引擎
 *   dict/   业务域词条与动态规则
 *   scan/   DOM 扫描与属性通道
 *   panel/  控制面板
 */
export const MODULES = [
  'core/config',
  'core/dictionary',
  'core/user-dict',
  'core/miss-log',
  'dict/nav',
  'dict/project',
  'dict/project-settings',
  'dict/project-general',
  'dict/project-members',
  'dict/env',
  'dict/git',
  'dict/deploy',
  'dict/deployment-protection',
  'dict/common',
  'dict/billing',
  'dict/billing-invoice',
  'dict/billing-items',
  'dict/functions',
  'dict/observe',
  'dict/tracing',
  'dict/cdn',
  'dict/analytics',
  'dict/speed-insights',
  'dict/routing',
  'dict/integrations',
  'dict/coverage-integrations2',
  'dict/site',
  'dict/pricing',
  'dict/checkout',
  'dict/build',
  'dict/domain',
  'dict/product',
  'dict/sandbox-regions',
  'dict/console',
  'dict/input',
  'dict/agent',
  'dict/account',
  'dict/account-danger',
  'dict/longtext',
  'dict/security',
  'dict/docs',
  'dict/patterns',
  'dict/patterns-domain',
  'dict/patterns-activity',
  'dict/patterns-card',
  // 公开页覆盖率回补（取证来源：npm run collect -- --public，见 docs/覆盖率巡检.md）
  'dict/coverage-pricing-1',
  'dict/coverage-pricing-2',
  'dict/coverage-home',
  'dict/coverage-security',
  'dict/coverage-integrations',
  'dict/coverage-docs',
  'dict/coverage-docs2',
  'dict/coverage-enterprise',
  'dict/coverage-round2',
  'core/translator',
  'scan/scanner',
  'scan/scanner-attrs',
  'panel/panel-store',
  'panel/panel-style',
  'panel/panel-move',
  'panel/panel-dict',
  'panel/panel',
  'main',
];
