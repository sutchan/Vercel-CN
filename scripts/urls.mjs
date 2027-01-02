/**
 * Vercel 已知页面 URL 清单（词库采集工具的内置数据源）
 * path: scripts/urls.mjs
 * version: 0.45.28
 *
 * 字段说明：
 * - group: 页面分组（public 可匿名抓取；console / account 为登录态，仅列入清单供截图取证）
 * - path: 站点路径；登录态用 [team] / [project] 占位，不代表真实可访问地址
 * - title: 页面中文说明
 * - auth: 是否需要登录
 * - scope: 对应词典模块归属提示（仅供人工归类参考）
 * - note: 补充说明
 *
 * 取证边界见 docs/项目规范.md §11：登录态内页不做爬取式补词。
 */

const SITE_URLS = [
  // ── 公开站点（可匿名抓取） ──
  { group: 'public', path: '/', title: '首页', auth: false, scope: 'dict/site / dict/longtext' },
  { group: 'public', path: '/pricing', title: '定价与套餐', auth: false, scope: 'dict/billing / dict/longtext' },
  { group: 'public', path: '/enterprise', title: '企业方案', auth: false, scope: 'dict/longtext' },
  { group: 'public', path: '/security', title: '安全', auth: false, scope: 'dict/security / dict/longtext' },
  { group: 'public', path: '/templates', title: '模板库', auth: false, scope: 'dict/project / dict/patterns' },
  { group: 'public', path: '/integrations', title: '集成市场', auth: false, scope: 'dict/integrations' },
  { group: 'public', path: '/docs', title: '文档首页', auth: false, scope: 'dict/docs' },
  { group: 'public', path: '/docs/analytics/limits-and-pricing', title: 'Analytics 额度与定价文档', auth: false, scope: 'dict/docs / dict/pricing' },
  { group: 'public', path: '/changelog', title: '更新日志', auth: false, scope: 'dict/site' },
  { group: 'public', path: '/new', title: '新建项目', auth: false, scope: 'dict/project' },
  { group: 'public', path: '/login', title: '登录', auth: false, scope: 'dict/site' },
  { group: 'public', path: '/signup', title: '注册', auth: false, scope: 'dict/site' },
  { group: 'public', path: '/contact', title: '联系销售', auth: false, scope: 'dict/longtext' },
  // 2027-01-02 扩容：营销页与文档子站点，均实测 200 可匿名抓取
  { group: 'public', path: '/contact/sales', title: '联系销售（表单）', auth: false, scope: 'dict/longtext' },
  { group: 'public', path: '/customers', title: '客户案例', auth: false, scope: 'dict/site' },
  { group: 'public', path: '/blog', title: '博客列表', auth: false, scope: 'dict/site' },
  { group: 'public', path: '/frameworks', title: '框架与模板', auth: false, scope: 'dict/docs' },
  { group: 'public', path: '/ai', title: 'AI 产品页', auth: false, scope: 'dict/longtext' },
  { group: 'public', path: '/agent', title: '智能体产品页', auth: false, scope: 'dict/agent' },
  { group: 'public', path: '/v0', title: 'v0 产品页', auth: false, scope: 'dict/longtext' },
  { group: 'public', path: '/docs/cli', title: 'CLI 文档', auth: false, scope: 'dict/docs' },
  { group: 'public', path: '/docs/rest-api', title: 'REST API 文档', auth: false, scope: 'dict/docs' },
  { group: 'public', path: '/docs/storage', title: '存储文档', auth: false, scope: 'dict/docs' },
  { group: 'public', path: '/domains', title: '域名产品页', auth: false, scope: 'dict/domain' },
  { group: 'public', path: '/deployments', title: '部署产品页', auth: false, scope: 'dict/deploy' },

  // ── 控制台（登录态，仅清单；路径为占位） ──
  { group: 'console', path: '/dashboard', title: '项目列表', auth: true, scope: 'dict/project' },
  { group: 'console', path: '/dashboard/[team]', title: '团队概览', auth: true, scope: 'dict/nav' },
  { group: 'console', path: '/dashboard/[team]/[project]', title: '项目概览', auth: true, scope: 'dict/project' },
  { group: 'console', path: '/dashboard/[team]/[project]/settings', title: '项目设置', auth: true, scope: 'dict/project-settings' },
  { group: 'console', path: '/dashboard/[team]/[project]/deployments', title: '部署列表', auth: true, scope: 'dict/deploy' },
  { group: 'console', path: '/dashboard/[team]/[project]/settings/deployments', title: '部署设置', auth: true, scope: 'dict/deploy' },
  { group: 'console', path: '/dashboard/[team]/[project]/domains', title: '域名', auth: true, scope: 'dict/project' },
  { group: 'console', path: '/dashboard/[team]/[project]/activity', title: '项目活动流', auth: true, scope: 'dict/product / dict/docs / dict/input' },
  { group: 'console', path: '/dashboard/[team]/[project]/integrations', title: '项目集成', auth: true, scope: 'dict/integrations' },
  { group: 'console', path: '/dashboard/[team]/[project]/functions', title: '函数', auth: true, scope: 'dict/functions' },
  { group: 'console', path: '/dashboard/[team]/[project]/observability', title: '可观测性', auth: true, scope: 'dict/observe' },
  { group: 'console', path: '/dashboard/[team]/[project]/webhooks', title: 'Webhook', auth: true, scope: 'dict/integrations' },
  { group: 'console', path: '/dashboard/[team]/[project]/ai-gateway', title: 'AI Gateway 入门', auth: true, scope: 'dict/functions / dict/longtext' },
  { group: 'console', path: '/dashboard/[team]/[project]/token-pass', title: 'Token Pass', auth: true, scope: 'dict/functions / dict/longtext' },
  { group: 'console', path: '/dashboard/[team]/members', title: '团队成员', auth: true, scope: 'dict/account' },
  { group: 'console', path: '/dashboard/[team]/settings', title: '团队设置', auth: true, scope: 'dict/nav' },
  { group: 'console', path: '/dashboard/[team]/settings/billing', title: '套餐与付款', auth: true, scope: 'dict/billing' },
  { group: 'console', path: '/dashboard/[team]/settings/usage', title: '用量与预算', auth: true, scope: 'dict/billing / dict/observe' },
  { group: 'console', path: '/dashboard/[team]/settings/drains', title: '日志导出', auth: true, scope: 'dict/observe' },
  { group: 'console', path: '/dashboard/[team]/security', title: '安全与隐私', auth: true, scope: 'dict/security' },
  { group: 'console', path: '/dashboard/[team]/integrations', title: '连接器与应用', auth: true, scope: 'dict/integrations' },
  { group: 'console', path: '/dashboard/[team]/agents', title: '智能体', auth: true, scope: 'dict/agent' },

  // ── 账户（登录态，仅清单） ──
  { group: 'account', path: '/account', title: '个人资料', auth: true, scope: 'dict/account' },
  { group: 'account', path: '/account/tokens', title: '访问令牌', auth: true, scope: 'dict/account' },
  { group: 'account', path: '/account/sessions', title: '会话', auth: true, scope: 'dict/account' },
  { group: 'account', path: '/account/notifications', title: '通知设置', auth: true, scope: 'dict/account' },
  { group: 'account', path: '/account/security', title: '账户安全', auth: true, scope: 'dict/security' },
];

export const BASE_URL = 'https://vercel.com';

export function filterUrls({ group, path, publicOnly } = {}) {
  return SITE_URLS.filter((item) => {
    if (publicOnly && item.auth) return false;
    if (group && item.group !== group) return false;
    if (path && item.path !== path) return false;
    return true;
  });
}
