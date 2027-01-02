/**
 * 抽样用例：更新日志页词条与 AI Gateway 上线句式
 * path: scripts/samples-changelog.mjs
 */

export const SAMPLES_CHANGELOG = [
  // 单发标题
  ['Vercel Drives are now accessible without a Sandbox', 'zh-CN', 'Vercel Drives 现在无需 Sandbox 也可访问'],
  ['MCP Observability now shows response sizes', 'zh-TW', 'MCP 可觀測性現在顯示回應大小'],
  // 职位 / 空态 / 主题
  ['Member of Technical Staff', 'zh-CN', '技术人员'],
  ['Software Engineer', 'zh-CN', '软件工程师'],
  ['Search results', 'zh-CN', '搜索结果'],
  ['system', 'zh-TW', '系統'],
  // AI Gateway 句式
  ['Auto Routing is now available in public beta on AI Gateway.', 'zh-CN', 'Auto Routing 现已在 AI Gateway 上公测可用。'],
  ['Kimi K3.2 Flash now available on Audited ZDR in AI Gateway', 'zh-CN', 'Kimi K3.2 Flash 现已在 AI Gateway 的 Audited ZDR 上可用'],
  ['Kimi K3.2 Flash now available on Audited ZDR in AI Gateway', 'zh-TW', 'Kimi K3.2 Flash 現已在 AI Gateway 的 Audited ZDR 上可用'],
  ['River-1-Base now available on AI Gateway', 'zh-CN', 'River-1-Base 现已在 AI Gateway 上可用'],
  // 边界：无主语、或句式不完整时不得命中
  ['Now available on AI Gateway', 'zh-CN', null],
  // 少了句尾句号也命中不了（` now available` 只出现一次），宁可不译
  ['Auto Routing is now available in public beta on AI Gateway', 'zh-CN', null],
  ['the feature is now available on AI Gateway in a beta', 'zh-CN', null],
];
