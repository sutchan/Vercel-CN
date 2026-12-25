/**
 * 展示页 FAQ 区块
 * path: src/site/app/components/Faq.jsx
 * version: 0.45.20
 */
const ITEMS = [
  {
    id: 'faq-install',
    open: true,
    q: 'Vercel 界面怎么显示中文？',
    a: '安装 Tampermonkey 后点本页的「一键安装脚本」，油猴会弹出安装确认；装好后刷新 vercel.com 页面，界面文案即变为中文。脚本只在 vercel.com 与子域生效，不影响其他网站。',
  },
  {
    id: 'faq-count',
    q: '安装下载量是怎么统计的？',
    a: '口径是 GitHub Release 中 vercel-cn.user.js 附件的累计下载次数，由 GitHub API 提供并实时读取；仓库 README 上的下载徽章使用同一口径。它统计的是「脚本文件被下载的次数」，不是浏览器里唯一安装设备数。',
    mono: true,
  },
  {
    id: 'faq-offline',
    q: '需要联网吗？会上报我的页面内容吗？',
    a: '脚本运行时不发任何网络请求：词条内置在文件中，不调用翻译接口，也不读取 Cookie 或登录凭据。唯一联网行为是浏览器检查脚本更新。',
  },
  {
    id: 'faq-restore',
    q: '关闭后能完全恢复英文吗？',
    a: '可以。关闭面板开关或切回 English 时，脚本会逐字还原文本与四类展示属性；若页面在此期间改写过同一节点，则保留页面新值，不会被旧译文覆盖。',
  },
  {
    id: 'faq-coverage',
    q: '没覆盖到的文案会怎样？',
    a: '未命中词条的文案保持英文原样，不会出现半中半英的机器翻译；可在 GitHub 提 Issue 附截图，按「截图取证 → 落词条 → 补回归用例」的流程补齐。',
  },
];

export default function Faq() {
  return (
    <section id="faq">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="heading-faq">常见问题</h2>
          <p>安装、统计口径与还原机制都在这里。</p>
        </div>
        <div className="faq" id="faq-list">
          {ITEMS.map((item) => (
            <details id={item.id} key={item.id} open={item.open}>
              <summary>{item.q}</summary>
              <p>{item.mono ? <>口径是 GitHub Release 中 <span className="mono">vercel-cn.user.js</span> 附件的累计下载次数，由 GitHub API 提供并实时读取；仓库 README 上的下载徽章使用同一口径。它统计的是「脚本文件被下载的次数」，不是浏览器里唯一安装设备数。</> : item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
