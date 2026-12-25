/**
 * 展示页导航与深色 / 浅色主题切换（客户端组件）
 * path: src/site/app/components/SiteNav.jsx
 * version: 0.45.20
 */
'use client';

import { useEffect, useState } from 'react';
import { INSTALL_URL, REPO_URL } from '../../lib/site-constants.mjs';

export default function SiteNav() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const root = document.documentElement;
    const current = () => (root.dataset.theme === 'light' ? 'light' : 'dark');
    const apply = (next) => {
      root.dataset.theme = next;
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', next === 'light' ? '#ffffff' : '#0a0a0a');
    };
    setTheme(current());
    const btn = document.getElementById('site-theme-toggle');
    const onClick = () => {
      const next = current() === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('vercel-cn:theme', next); } catch (e) { /* 隐私模式静默 */ }
      apply(next);
      setTheme(next);
    };
    const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
    const onChange = (e) => {
      let saved = null;
      try { saved = localStorage.getItem('vercel-cn:theme'); } catch (err) { /* 忽略 */ }
      if (!saved) {
        apply(e.matches ? 'light' : 'dark');
        setTheme(e.matches ? 'light' : 'dark');
      }
    };
    if (btn) btn.addEventListener('click', onClick);
    if (mq) mq.addEventListener('change', onChange);
    return () => {
      if (btn) btn.removeEventListener('click', onClick);
      if (mq) mq.removeEventListener('change', onChange);
    };
  }, []);

  const light = theme === 'light';

  return (
    <header className="nav" id="site-nav">
      <div className="nav-inner">
        <a className="brand" href="#top" id="site-brand">
          <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 8 58 52H6z" fill="currentColor" /></svg>
          <span>Vercel 汉化脚本</span>
        </a>
        <nav className="nav-links" id="site-nav-links" aria-label="主导航">
          <a href="#features" id="nav-features">功能</a>
          <a href="#screenshots" id="nav-screenshots">截图</a>
          <a href="#install" id="nav-install">安装</a>
          <a href="#faq" id="nav-faq">常见问题</a>
          <a href={REPO_URL} id="nav-github">GitHub</a>
        </nav>
        <div className="nav-actions" id="site-nav-actions">
          <button type="button" className="theme-toggle" id="site-theme-toggle" aria-label={light ? '切换到深色主题' : '切换到浅色主题'} title="切换主题">
            <svg className="ico-moon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" hidden={light}><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
            <svg className="ico-sun" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" hidden={!light}><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
          <a className="nav-cta" href={INSTALL_URL} id="nav-install-cta">
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 3v11m0 0 4-4m-4 4-4-4M4 19h16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>
            安装脚本
          </a>
        </div>
      </div>
    </header>
  );
}
