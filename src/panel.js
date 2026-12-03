/**
 * Vercel 中文翻译油猴脚本 — 控制面板 UI 与持久化模块
 * path: src/panel.js
 * version: 0.1.0
 *
 * 职责：浮动控制面板（开关 + 语言切换）+ localStorage 持久化（枚举校验）。
 * 面板为 position:fixed 独立浮层，不进入页面布局流；全部内联样式，避免与宿主样式冲突。
 */
((ns) => {
  'use strict';

  // 读取持久化设置（带枚举校验，异常回退默认）
  function loadSettings() {
    const def = { enabled: true, lang: ns.config.DEFAULT_LANG };
    try {
      const raw = localStorage.getItem(ns.config.STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      const lang = ns.config.LANGUAGES.some((l) => l.code === parsed.lang)
        ? parsed.lang
        : def.lang;
      return {
        enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : def.enabled,
        lang,
      };
    } catch (e) {
      return def;
    }
  }

  function saveSettings(s) {
    try {
      localStorage.setItem(ns.config.STORAGE_KEY, JSON.stringify(s));
    } catch (e) {
      /* 隐私模式等场景下静默失败 */
    }
  }

  // 构建面板 DOM
  function buildPanel(state) {
    const host = document.createElement('div');
    host.id = ns.config.PANEL_ID;
    host.style.cssText = [
      'position:fixed',
      'right:16px',
      'bottom:16px',
      'z-index:' + ns.config.PANEL_Z_INDEX,
      'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif',
      'font-size:13px',
      'color:#171717',
      'background:#ffffff',
      'border:1px solid #e5e5e5',
      'border-radius:10px',
      'box-shadow:0 8px 24px rgba(0,0,0,.12)',
      'padding:12px',
      'display:flex',
      'flex-direction:column',
      'gap:10px',
      'min-width:188px',
    ].join(';');

    host.innerHTML = [
      '<div style="display:flex;align-items:center;justify-content:space-between;">',
      '  <span style="font-weight:600;">Vercel 中文翻译</span>',
      '  <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">',
      '    <input type="checkbox" id="vc-toggle" style="width:14px;height:14px;cursor:pointer;">',
      '    <span>开启</span>',
      '  </label>',
      '</div>',
      '<div id="vc-lang-group" style="display:flex;gap:6px;"></div>',
    ].join('');

    document.body.appendChild(host);

    const toggle = host.querySelector('#vc-toggle');
    toggle.checked = state.enabled;
    toggle.addEventListener('change', () => {
      const s = ns.panel.getState();
      s.enabled = toggle.checked;
      ns.panel.setState(s);
    });

    ns.panel._buildLangButtons(host.querySelector('#vc-lang-group'));
    return host;
  }

  ns.panel = {
    _state: null,
    _host: null,

    getState() {
      return ns.panel._state;
    },

    // 初始化面板并应用初始状态
    init() {
      if (ns.panel._host) return;
      ns.panel._state = loadSettings();
      ns.panel._host = buildPanel(ns.panel._state);
      ns.panel.apply(ns.panel._state);
    },

    // 更新状态（持久化 + 应用）
    setState(s) {
      ns.panel._state = s;
      saveSettings(s);
      ns.panel.apply(s);
    },

    // 应用状态：通知 scanner 并刷新 UI 高亮
    apply(s) {
      ns.scanner.applyState(s);
      const toggle = ns.panel._host && ns.panel._host.querySelector('#vc-toggle');
      if (toggle) toggle.checked = s.enabled;
      ns.panel._renderLangButtons(s.lang);
    },

    // 生成语言按钮
    _buildLangButtons(group) {
      group.textContent = '';
      for (const l of ns.config.LANGUAGES) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = l.label;
        b.dataset.lang = l.code;
        b.style.cssText = [
          'flex:1',
          'padding:5px 8px',
          'border-radius:6px',
          'border:1px solid #e5e5e5',
          'background:#fff',
          'color:#171717',
          'cursor:pointer',
        ].join(';');
        b.addEventListener('click', () => {
          const s = ns.panel.getState();
          s.lang = l.code;
          ns.panel.setState(s);
        });
        group.appendChild(b);
      }
    },

    // 按当前语言高亮按钮
    _renderLangButtons(activeLang) {
      const group = ns.panel._host && ns.panel._host.querySelector('#vc-lang-group');
      if (!group) return;
      for (const b of group.querySelectorAll('button')) {
        const active = b.dataset.lang === activeLang;
        b.style.background = active ? '#171717' : '#fff';
        b.style.color = active ? '#fff' : '#171717';
        b.style.borderColor = active ? '#171717' : '#e5e5e5';
      }
    },
  };
})((window.VercelCN = window.VercelCN || {}));
