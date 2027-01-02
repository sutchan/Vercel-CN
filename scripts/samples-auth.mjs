/**
 * 抽样用例：登录 / 注册 / 新建项目 / 联系页 / 页脚状态条
 * path: scripts/samples-auth.mjs
 */

export const SAMPLES_AUTH = [
  // 登录页
  ['Continue with ChatGPT', 'zh-CN', '使用 ChatGPT 继续'],
  ['Continue with Claude', 'zh-CN', '使用 Claude 继续'],
  ['with Email →', 'zh-CN', '使用邮箱 →'],
  ['By', 'zh-TW', '由'],
  ['with Passkey', 'zh-CN', '使用通行密钥'],
  ['with Passkey', 'zh-TW', '使用通行金鑰'],
  ['with SAML SSO', 'zh-CN', '使用 SAML SSO'],
  ['Vercel logo', 'zh-CN', 'Vercel 徽标'],
  // 注册页
  ['is just a sign-up away.', 'zh-CN', '只差一次注册。'],
  ['continuing with a sign-up method', 'zh-CN', '使用注册方式继续'],
  ['Vercel Terms of Service', 'zh-CN', 'Vercel 服务条款'],
  ['from design to live', 'zh-CN', '从设计到上线'],
  ['to two patent-pending products', 'zh-CN', '到两款待批专利产品'],
  // 新建项目页
  ['continuing with a Git provider', 'zh-CN', '使用 Git 服务商继续'],
  // 联系页与页脚状态条
  ['More ways to connect', 'zh-CN', '更多联系方式'],
  ['Vercel Status: Loading status...', 'zh-CN', 'Vercel 状态：正在加载状态…'],
  ['Vercel Status: All systems operational', 'zh-TW', 'Vercel 狀態：所有系統運作正常'],
  // 边界：别家状态条、品牌与模板名不译
  ['Status: Loading', 'zh-CN', null],
  ['Google', 'zh-CN', null],
  ['Vite + React', 'zh-CN', null],
  ['AWS', 'zh-CN', null],
];
