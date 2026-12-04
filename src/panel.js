/**
 * Vercel 中文翻译油猴脚本 — 控制面板 UI 与持久化模块
 * path: src/panel.js
 * version: 0.7.0
 *
 * 职责：浮动控制面板（开关 + 语言切换）+ localStorage 持久化（枚举校验）。
 * 面板为 position:fixed 独立浮层，不进入页面布局流；全部内联样式，避免与宿主样式冲突。
 * 视觉：深色紧凑卡片 + 分段控件，语言标签单行不换行，贴合 Vercel 控制台风格。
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
      'box-sizing:border-box',
      'width:244px',
      'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif',
      'font-size:12px',
      'color:#ededed',
      'background:#0a0a0a',
      'border:1px solid #2b2b2b',
      'border-radius:12px',
      'box-shadow:0 10px 32px rgba(0,0,0,.42)',
      'padding:10px 10px 11px',
      'display:flex',
      'flex-direction:column',
      'gap:9px',
    ].join(';');

    host.innerHTML = [
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">',
      '  <span style="font-weight:600;font-size:12px;letter-spacing:.2px;white-space:nowrap;">Vercel 中文翻译</span>',
      '  <label style="position:relative;display:inline-flex;align-items:center;gap:7px;cursor:pointer;">',
      '    <span id="vc-status" style="font-size:11px;color:#8f8f8f;">开启</span>',
      '    <span id="vc-track" style="position:relative;display:inline-block;width:30px;height:16px;border-radius:8px;background:#0070f3;transition:background .16s ease;">',
      '      <span id="vc-knob" style="position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff;transition:transform .16s ease;"></span>',
      '    </span>',
      '    <input type="checkbox" id="vc-toggle" aria-label="翻译开关" style="position:absolute;top:0;left:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;">',
      '  </label>',
      '</div>',
      '<div id="vc-lang-group" role="group" aria-label="目标语言" style="display:flex;gap:2px;padding:2px;background:#151515;border:1px solid #262626;border-radius:8px;"></div>',
    ].join('');

    document.body.appendChild(host);

    const toggle = host.querySelector('#vc-toggle');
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
      const host = ns.panel._host;
      if (!host) return;

      const toggle = host.querySelector('#vc-toggle');
      if (toggle) toggle.checked = s.enabled;

      const track = host.querySelector('#vc-track');
      const knob = host.querySelector('#vc-knob');
      const status = host.querySelector('#vc-status');
      if (track) track.style.background = s.enabled ? '#0070f3' : '#3f3f3f';
      if (knob) knob.style.transform = s.enabled ? 'translateX(14px)' : 'translateX(0)';
      if (status) {
        status.textContent = s.enabled ? '开启' : '关闭';
        status.style.color = s.enabled ? '#ededed' : '#8f8f8f';
      }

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
          'flex:1 1 0',
          'min-width:0',
          'padding:6px 4px',
          'border:0',
          'border-radius:6px',
          'background:transparent',
          'color:#a3a3a3',
          'font-family:inherit',
          'font-size:12px',
          'font-weight:500',
          'line-height:1.2',
          'white-space:nowrap',
          'cursor:pointer',
          'transition:background .16s ease,color .16s ease',
        ].join(';');
        b.addEventListener('mouseenter', () => {
          if (b.dataset.active === '0') b.style.background = 'rgba(255,255,255,.07)';
        });
        b.addEventListener('mouseleave', () => {
          if (b.dataset.active === '0') b.style.background = 'transparent';
        });
        b.addEventListener('click', () => {
          const s = ns.panel.getState();
          s.lang = l.code;
          ns.panel.setState(s);
        });
        group.appendChild(b);
      }
    },

    // 按当前语言高亮按钮（选中为白色胶囊，未选中透明）
    _renderLangButtons(activeLang) {
      const group = ns.panel._host && ns.panel._host.querySelector('#vc-lang-group');
      if (!group) return;
      for (const b of group.querySelectorAll('button')) {
        const active = b.dataset.lang === activeLang;
        b.dataset.active = active ? '1' : '0';
        b.style.background = active ? '#fafafa' : 'transparent';
        b.style.color = active ? '#0a0a0a' : '#a3a3a3';
        b.style.fontWeight = active ? '600' : '500';
      }
    },
  };
})((window.VercelCN = window.VercelCN || {}));
