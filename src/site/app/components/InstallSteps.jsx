/**
 * 展示页三步安装区块
 * path: src/site/app/components/InstallSteps.jsx
 * version: 0.45.20
 */
export default function InstallSteps() {
  return (
    <section id="install">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="heading-install">三步安装</h2>
          <p>Chrome / Edge / Firefox / Safari 均可，前提是已安装 Tampermonkey（或兼容的油猴管理器）。</p>
        </div>
        <div className="steps" id="install-steps">
          <div className="step">
            <span className="no">1</span>
            <h3>安装 Tampermonkey</h3>
            <p>在浏览器扩展商店安装 Tampermonkey，并在扩展列表里确认它处于启用状态。</p>
          </div>
          <div className="step">
            <span className="no">2</span>
            <h3>点「一键安装脚本」</h3>
            <p>页面会跳到 GitHub Release 的脚本附件，油猴识别后弹出安装确认，点「安装」即可。</p>
            <code className="mono">releases/latest/download/vercel-cn.user.js</code>
          </div>
          <div className="step">
            <span className="no">3</span>
            <h3>刷新 Vercel 页面</h3>
            <p>打开 vercel.com 或任一项目控制台并刷新，界面即变中文；脚本更新后会自动提示升级。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
