/**
 * 展示页纯常量：可被客户端组件安全打包（不含 Node API）
 * path: src/site/lib/site-constants.mjs
 * version: 0.45.28
 */
export const REPO = 'sutchan/Vercel-CN';
export const INSTALL_URL = `https://github.com/${REPO}/releases/latest/download/vercel-cn.user.js`;
export const REPO_URL = `https://github.com/${REPO}`;
// 展示页正式域名（Vercel 生产站点，仓库 About 的 homepage 同口径）：用于 metadataBase、
// canonical 与 JSON-LD url，避免 Next 在静态导出时把相对地址解析成本机 localhost。
export const SITE_URL = 'https://vercel.appti.cn';
// 社交预览图走仓库绝对地址：静态导出没有域名环境（metadataBase 未设），
// 相对路径在导出时会被 Next 解析成 http://localhost:3000/…，404 页与 RSC 载荷里同样残留。
// 与 docs/index.html 的 OG 口径保持一致，均指向仓库内已提交的 1280×640 图。
export const SOCIAL_IMAGE_URL = `https://raw.githubusercontent.com/${REPO}/main/site/assets/social-preview.png`;
