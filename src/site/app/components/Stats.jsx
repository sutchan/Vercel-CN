/**
 * 展示页统计卡片：GitHub Release 附件下载量 / Stars + localStorage 缓存
 * path: src/site/app/components/Stats.jsx
 * version: 0.45.20
 */
'use client';

import { useEffect, useState } from 'react';
import { REPO } from '../../lib/site-constants.mjs';

const API = `https://api.github.com/repos/${REPO}`;
const CACHE_KEY = 'vercel-cn:site-stats';
const CACHE_TTL = 10 * 60 * 1000;

function fmt(n) {
  return typeof n === 'number' ? n.toLocaleString('zh-CN') : '—';
}

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const box = JSON.parse(raw);
    if (!box || !box.at || Date.now() - box.at > CACHE_TTL) return null;
    return box.data;
  } catch (e) {
    return null;
  }
}

function writeCache(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch (e) {
    /* 隐私模式下静默失败 */
  }
}

export default function Stats({ entries, patterns, version }) {
  const [downloads, setDownloads] = useState(null);
  const [stars, setStars] = useState(null);
  const [updated, setUpdated] = useState('数据来自 GitHub API');

  useEffect(() => {
    const paint = (data) => {
      if (!data) return;
      if (typeof data.downloads === 'number') setDownloads(data.downloads);
      if (typeof data.stars === 'number') setStars(data.stars);
      setUpdated(`统计更新于 ${new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`);
    };
    const cached = readCache();
    if (cached) paint(cached);
    Promise.all([
      fetch(API, { headers: { Accept: 'application/vnd.github+json' } }).then((r) => (r.ok ? r.json() : null)),
      fetch(`${API}/releases`, { headers: { Accept: 'application/vnd.github+json' } }).then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([repo, releases]) => {
        if (!repo && !releases) return;
        let total = 0;
        if (Array.isArray(releases)) {
          releases.forEach((rel) => {
            (rel.assets || []).forEach((asset) => {
              if (asset && asset.name === 'vercel-cn.user.js') total += asset.download_count || 0;
            });
          });
        }
        const data = {
          downloads: total,
          stars: repo && typeof repo.stargazers_count === 'number' ? repo.stargazers_count : undefined,
        };
        writeCache(data);
        paint(data);
      })
      .catch(() => {
        /* 离线或限流时保留缓存值 */
      });
  }, []);

  return (
    <div className="stats" id="site-stats" aria-live="polite">
      <div className="stat">
        <div className="k">安装下载量</div>
        <div className="v"><span id="stat-downloads">{fmt(downloads)}</span><small>次</small></div>
        <div className="sub" id="stat-downloads-sub">GitHub Release 附件口径</div>
      </div>
      <div className="stat">
        <div className="k">GitHub Stars</div>
        <div className="v"><span id="stat-stars">{fmt(stars)}</span><small>★</small></div>
        <div className="sub">开源收藏数</div>
      </div>
      <div className="stat">
        <div className="k">离线词条</div>
        <div className="v"><span id="stat-entries">{entries}</span><small>条</small></div>
        <div className="sub">{'动态规则 ' + patterns + ' 条'}</div>
      </div>
      <div className="stat">
        <div className="k">当前版本</div>
        <div className="v" id="stat-version">{'v' + version}</div>
        <div className="sub" id="stats-updated">{updated}</div>
      </div>
    </div>
  );
}
