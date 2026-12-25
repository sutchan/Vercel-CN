/**
 * 展示页 Hero 区块（含统计卡片挂载）
 * path: src/site/app/components/Hero.jsx
 * version: 0.45.20
 */
import Stats from './Stats.jsx';
import { INSTALL_URL, REPO_URL } from '../../lib/site-constants.mjs';

export default function Hero({ version, entries, patterns }) {
  return (
    <div className="hero" id="top">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <span className="eyebrow" id="site-eyebrow"><span className="dot" />{'v' + version} · MIT 开源 · 零网络请求</span>
            <h1 id="site-title">把 Vercel 控制台<br /><em>变成中文</em></h1>
            <p className="lede" id="site-lede">Vercel-cn 是一个 Tampermonkey 油猴脚本：页面加载后把按钮、菜单、表头、空态说明与设置项实时替换为简体 / 繁体中文，关闭开关即可逐字还原英文。</p>
            <div className="cta" id="site-cta">
              <a className="btn btn-primary" href={INSTALL_URL} id="cta-install">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m0 0 4-4m-4 4-4-4M4 19h16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>
                一键安装脚本
              </a>
              <a className="btn btn-ghost" href={REPO_URL} id="cta-repo">
                <img src="assets/github.svg" width="16" height="16" alt="" aria-hidden="true" />
                查看源码
              </a>
            </div>
          </div>
          <div className="hero-shot" id="site-hero-shot">
            <img src="assets/panel.png" width="640" height="360" alt="Vercel 汉化控制面板（展开状态，含语言切换、开关与收起按钮）" />
            <div className="shot-cap"><span>控制面板 · 展开状态</span><span className="mono">position:fixed</span></div>
          </div>
        </div>
        <Stats entries={entries} patterns={patterns} version={version} />
      </div>
    </div>
  );
}
