/**
 * 展示页页脚
 * path: src/site/app/components/SiteFooter.jsx
 * version: 0.45.20
 */
import { REPO_URL } from '../../lib/site-constants.mjs';

export default function SiteFooter() {
  return (
    <footer id="site-footer">
      <div className="wrap foot-inner">
        <span>非 Vercel 官方项目，与 Vercel Inc. 无隶属关系；Vercel 是其所有者的商标。本项目仅做界面中文化。</span>
        <span>
          <a href={REPO_URL} id="footer-github">GitHub</a> ·
          <a href={`${REPO_URL}/blob/main/LICENSE`} id="footer-license">MIT</a> ·
          <a href={`${REPO_URL}/releases`} id="footer-releases">Releases</a>
        </span>
      </div>
    </footer>
  );
}
