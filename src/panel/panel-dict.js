/**
 * Vercel 中文翻译油猴脚本 — 面板自定义词典区（导入 / 导出 / 清空）
 * path: src/panel/panel-dict.js
 * version: 0.46.0
 *
 * 职责：在面板内提供「自定义词典 · N 条」一行与导入 / 导出 / 待补 / 清空四个按钮。
 * 导入只读用户选中的本地 JSON（FileReader），导出与待补模板用 Blob 下载，全程不发网络请求。
 * 面板自身带 data-vc-skip，本区文案不参与翻译。
 */
((ns) => {
  'use strict';

  const ID = ns.panelIds;
  const CSS = ns.panelStyle;
  const FILE_NAME = 'vercel-cn-user-dict.json';
  const TODO_NAME = 'vercel-cn-todo.json';

  // 本地下载：Blob + 隐藏 <a>，不发网络请求
  function download(text, name) {
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  function el(tag, css, attrs) {
    const node = document.createElement(tag);
    if (css) node.style.cssText = css;
    if (attrs) {
      for (const key of Object.keys(attrs)) {
        if (key === 'text') node.textContent = attrs[key];
        else node.setAttribute(key, attrs[key]);
      }
    }
    return node;
  }

  // 导入 / 清空后按当前状态重译一次，让新词条立即生效（原文仍可逐字还原）
  function refreshPage() {
    ns.translator.clearCache();
    const state = ns.panel.getState();
    if (state) ns.scanner.applyState(state);
    ns.panelDict.renderCount();
  }

  ns.panelDict = {
    _ui: null,
    _timer: null,

    mount(host) {
      const row = el('div', CSS.dictRow, { id: ID.dict, 'data-vc-role': 'user-dict' });
      const count = el('span', CSS.dictCount, { id: ID.dictCount, text: '自定义词典 · 0 条' });
      const importBtn = el('button', CSS.dictBtn, {
        id: ID.dictImport,
        type: 'button',
        title: '导入 JSON 自定义词典',
        'aria-label': '导入自定义词典',
        text: '导入',
      });
      const exportBtn = el('button', CSS.dictBtn, {
        id: ID.dictExport,
        type: 'button',
        title: '导出当前自定义词典为 JSON',
        'aria-label': '导出自定义词典',
        text: '导出',
      });
      const clearBtn = el('button', CSS.dictBtn, {
        id: ID.dictClear,
        type: 'button',
        title: '清空自定义词典',
        'aria-label': '清空自定义词典',
        text: '清空',
      });
      const todoBtn = el('button', CSS.dictBtn, {
        id: ID.dictTodo,
        type: 'button',
        title: '导出本页未翻译文案为待补模板',
        'aria-label': '导出待补模板',
        text: '待补',
      });
      const file = el('input', CSS.dictFile, {
        id: ID.dictFile,
        type: 'file',
        accept: '.json,application/json',
        'aria-hidden': 'true',
        tabindex: '-1',
      });

      row.append(count, importBtn, exportBtn, todoBtn, clearBtn, file);
      host.appendChild(row);

      importBtn.addEventListener('click', () => file.click());
      file.addEventListener('change', () => {
        const picked = file.files && file.files[0];
        if (!picked) return;
        const reader = new FileReader();
        reader.onload = () => {
          const res = ns.userDict.importText(String(reader.result || ''));
          if (res.ok) {
            ns.panelDict.flash(`已导入 ${res.added} 条` + (res.skipped ? `（跳过 ${res.skipped}）` : ''));
            refreshPage();
          } else {
            ns.panelDict.flash('导入失败：' + res.error);
          }
          file.value = '';
        };
        reader.onerror = () => {
          ns.panelDict.flash('导入失败：读取文件出错');
          file.value = '';
        };
        reader.readAsText(picked);
      });

      exportBtn.addEventListener('click', () => {
        const text = ns.userDict.exportJson();
        try {
          download(text, FILE_NAME);
          ns.panelDict.flash('已导出 ' + ns.userDict.count() + ' 条');
        } catch (e) {
          ns.panelDict.flash('导出失败：' + e.message);
        }
      });

      todoBtn.addEventListener('click', () => {
        const miss = ns.missLog;
        if (!miss || !miss.count()) {
          ns.panelDict.flash('本页没有待补文案');
          return;
        }
        try {
          download(miss.template(), TODO_NAME);
          ns.panelDict.flash('已导出 ' + miss.count() + ' 条待补');
        } catch (e) {
          ns.panelDict.flash('导出失败：' + e.message);
        }
      });

      clearBtn.addEventListener('click', () => {
        if (!ns.userDict.count()) return;
        const ok = typeof window.confirm === 'function' ? window.confirm('清空自定义词典？清空后这些词条立即失效。') : true;
        if (!ok) return;
        ns.userDict.clear();
        ns.panelDict.flash('已清空');
        refreshPage();
      });

      ns.panelDict._ui = { row, count };
      ns.panelDict.renderCount();
      return row;
    },

    // 条数展示（同时是错误提示的锚点）
    renderCount() {
      const ui = ns.panelDict._ui;
      if (!ui || ns.panelDict._timer) return;
      ui.count.textContent = `自定义词典 · ${ns.userDict.count()} 条`;
      ui.count.style.color = '#8f8f8f';
    },

    // 临时提示，3 秒后回到条数
    flash(msg) {
      const ui = ns.panelDict._ui;
      if (!ui) return;
      if (ns.panelDict._timer) clearTimeout(ns.panelDict._timer);
      ui.count.textContent = msg;
      ui.count.style.color = /失败/.test(msg) ? '#f5a623' : '#50a14f';
      ns.panelDict._timer = setTimeout(() => {
        ns.panelDict._timer = null;
        ns.panelDict.renderCount();
      }, 3000);
    },

    // 收起面板时与语言组一并隐藏
    setCollapsed(collapsed) {
      const ui = ns.panelDict._ui;
      if (ui) ui.row.style.display = collapsed ? 'none' : 'flex';
    },
  };
})((window.VercelCN = window.VercelCN || {}));
