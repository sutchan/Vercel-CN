/**
 * 展示页全局布局：metadata、双主题防闪烁、JSON-LD 与 GA4
 * path: src/site/app/layout.jsx
 * version: 0.45.28
 */
import './globals.css';
import { getSiteFacts } from '../lib/site-facts.mjs';
import { INSTALL_URL, REPO_URL, SITE_URL, SOCIAL_IMAGE_URL } from '../lib/site-constants.mjs';

const GA_ID = 'G-6ZZP0MDG2R';
const FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230a0a0a'/%3E%3Cpath d='M32 14 50 44H14z' fill='%23fff'/%3E%3C/svg%3E";

const ANTI_FLASH = `(function () {
  try {
    var saved = localStorage.getItem('vercel-cn:theme');
    var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    document.documentElement.dataset.theme = saved || (prefersLight ? 'light' : 'dark');
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
  }
})();`;

const GA_INIT = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });`;

export async function generateMetadata() {
  const { version, entries, patterns } = await getSiteFacts();
  const title = `Vercel 汉化脚本（离线词典·简繁英切换）· 油猴脚本（Vercel-cn）— 官方展示页`;
  const description = `Vercel-cn：把 vercel.com 与 Vercel 控制台实时翻译成简体 / 繁体中文的 Tampermonkey 油猴脚本。${entries} 条离线词条、${patterns} 条动态规则、零网络请求、一键还原，MIT 开源。`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: 'Vercel 中文, Vercel 汉化, Vercel 翻译, Vercel 中文插件, 离线词典, 简繁英切换, Tampermonkey, 油猴脚本, 界面本地化',
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    icons: { icon: FAVICON },
    alternates: { canonical: SITE_URL },
    other: { 'theme-color': '#0a0a0a', 'vercel-cn-version': version },
    openGraph: {
      type: 'website',
      siteName: 'Vercel-cn',
      url: SITE_URL,
      title: `Vercel 汉化脚本（离线词典·简繁英切换）（Vercel-cn）`,
      description: `实时把 Vercel 控制台翻译成中文：${entries} 条离线词条、零请求、可一键还原。`,
      images: [{ url: SOCIAL_IMAGE_URL, width: 1280, height: 640 }],
    },
    twitter: {
      card: 'summary_large_image',
      images: [SOCIAL_IMAGE_URL],
      description: `实时把 Vercel 控制台翻译成中文：${entries} 条离线词条、零请求、可一键还原。`,
    },
  };
}

export default async function RootLayout({ children }) {
  const { version, entries, patterns } = await getSiteFacts();
  const softwareLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Vercel 汉化脚本（离线词典·简繁英切换）（Vercel-cn）',
    alternateName: ['Vercel 汉化油猴脚本', 'Vercel Chinese Translator'],
    applicationCategory: 'BrowserApplication',
    operatingSystem: 'Chrome, Edge, Firefox, Safari（需 Tampermonkey）',
    description: `把 vercel.com 与 Vercel 控制台界面实时本地化为简体 / 繁体中文的 Tampermonkey 油猴脚本，内置 ${entries} 条离线词条与 ${patterns} 条动态规则，零网络请求，可一键完整还原。`,
    softwareVersion: version,
    url: SITE_URL,
    license: 'https://opensource.org/licenses/MIT',
    codeRepository: REPO_URL,
    downloadUrl: INSTALL_URL,
    author: { '@type': 'Person', name: 'sutchan', url: 'https://github.com/sutchan' },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
    inLanguage: ['zh-CN', 'zh-TW'],
    featureList: [
      'Vercel 控制台实时中文化',
      '简体 / 繁体 / English 一键切换',
      '离线词典，零网络请求',
      '关闭开关即完整还原英文原文',
      '跳过代码块与表单，不破坏可复制内容',
      '支持导入本地自定义词典与导出本页待补模板',
    ],
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: 'Vercel 界面怎么显示中文？', acceptedAnswer: { '@type': 'Answer', text: '安装 Tampermonkey 后打开展示页的安装按钮即可；脚本只在 vercel.com 与其子域生效，刷新页面后界面文案自动变为中文。' } },
      { '@type': 'Question', name: '安装下载量是怎么统计的？', acceptedAnswer: { '@type': 'Answer', text: '以 GitHub Release 中 vercel-cn.user.js 附件的下载次数为口径，由 GitHub API 提供并显示在本页；仓库 README 同步展示同口径徽章。' } },
      { '@type': 'Question', name: '这个脚本需要联网吗？', acceptedAnswer: { '@type': 'Answer', text: '不需要。词条内置在脚本文件中，运行时不发任何网络请求，也不读取登录凭据。' } },
      { '@type': 'Question', name: '关闭翻译后能完全恢复英文吗？', acceptedAnswer: { '@type': 'Answer', text: '可以。关闭面板开关或切回 English 时，脚本逐字还原文本与 placeholder / title / aria-label / alt 四类展示属性，页面新写入的内容不会被误覆盖。' } },
    ],
  };

  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ANTI_FLASH }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <script dangerouslySetInnerHTML={{ __html: GA_INIT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
