/**
 * 展示页截图区块
 * path: src/site/app/components/Shots.jsx
 * version: 0.45.20
 */
export default function Shots() {
  return (
    <section id="screenshots">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="heading-screenshots">实际效果</h2>
          <p>面板贴合 Vercel 深色风格，展开与收起都保持轻量、不遮挡页面布局。</p>
        </div>
        <div className="shots" id="shot-grid">
          <figure id="shot-panel">
            <img src="assets/panel.png" width="760" height="428" alt="展开状态的中文控制面板，包含简体中文 / 繁體中文 / English 与翻译开关" />
            <figcaption>展开状态：语言分段控件 + 翻译开关 + 收起按钮</figcaption>
          </figure>
          <figure id="shot-collapsed">
            <img src="assets/panel-collapsed.png" width="360" height="203" alt="收起后的中文控制面板小胶囊" />
            <figcaption>收起状态：收成小胶囊，随时点开</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
