/**
 * DOM 回归测试：动态文本 / 属性二次更新、还原与语言切换
 * path: scripts/dom-test.mjs
 * version: 0.45.2
 *
 * 用 jsdom 加载最小模块集，验证 scanner 对同一节点被页面改写后仍能重译，
 * 以及属性变更监听、关闭开关后的原文还原；并覆盖面板语义化 ID、面板自身不被翻译。
 */
import { strict as assert } from 'node:assert';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { JSDOM } from 'jsdom';
import { MODULES } from './modules.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const dom = new JSDOM(
  '<!doctype html><body><p id="t">2 days ago</p><select id="s"><option>Production</option></select><input id="i" placeholder="Search Projects" title="Find in logs" aria-label="Select connection"><img id="img" alt="Production"><input id="pad" placeholder="  Search Projects  "></body>',
  { url: 'https://vercel.com/', pretendToBeVisual: true, runScripts: 'outside-only' }
);
const { window } = dom;
for (const name of MODULES) {
  if (name === 'main') continue;
  window.eval(await readFile(join(root, 'src', name + '.js'), 'utf8'));
}
const ns = window.VercelCN;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

ns.scanner.enabled = true;
ns.scanner.lang = 'zh-CN';
ns.scanner.translateAll();
ns.scanner.start();

const text = window.document.querySelector('#t');
const input = window.document.querySelector('#i');
const img = window.document.querySelector('#img');
const pad = window.document.querySelector('#pad');
assert.equal(text.textContent, '2 天前');
assert.equal(input.getAttribute('placeholder'), '搜索项目');
// 四类展示属性通道：placeholder / title / aria-label / alt 均参与翻译
assert.equal(input.getAttribute('title'), '在日志中查找');
assert.equal(input.getAttribute('aria-label'), '选择连接');
assert.equal(img.getAttribute('alt'), '生产');
// 属性首尾空白保真（scanner-attrs 只替换正文，前后空格必须原样保留）
assert.equal(pad.getAttribute('placeholder'), '  搜索项目  ');

// 原生 select：select 本体跳过，option 文案参与翻译
const opt = window.document.querySelector('#s').options[0];
assert.equal(opt.textContent, '生产');

// 同一文本节点被页面改写：应重新翻译
text.firstChild.nodeValue = '3 days ago';
await wait(350);
assert.equal(text.textContent, '3 天前');

// 同一元素的属性被页面改写：应重新翻译
input.setAttribute('placeholder', 'Search connectors');
await wait(350);
assert.equal(input.getAttribute('placeholder'), '搜索连接器');

// 关闭开关：还原为页面当前原文，而不是首次翻译时的旧值
ns.scanner.applyState({ enabled: false, lang: 'zh-CN' });
assert.equal(text.textContent, '3 days ago');
assert.equal(opt.textContent, 'Production');
assert.equal(input.getAttribute('placeholder'), 'Search connectors');
assert.equal(input.getAttribute('title'), 'Find in logs');
assert.equal(input.getAttribute('aria-label'), 'Select connection');
assert.equal(img.getAttribute('alt'), 'Production');
// 还原必须拿回带首尾空格的原始串，而不是 trim 后的值
assert.equal(pad.getAttribute('placeholder'), '  Search Projects  ');

// 切换繁体：重新翻译为繁体用词
ns.scanner.applyState({ enabled: true, lang: 'zh-TW' });
assert.equal(text.textContent, '3 天前');
assert.equal(opt.textContent, '正式');
assert.equal(input.getAttribute('placeholder'), '搜尋連接器');
assert.equal(input.getAttribute('title'), '在日誌中尋找');
assert.equal(input.getAttribute('aria-label'), '選擇連線');
assert.equal(img.getAttribute('alt'), '正式');
assert.equal(pad.getAttribute('placeholder'), '  搜尋專案  ');

ns.scanner.stop();

// 面板：语义化 ID、面板自身不参与翻译、收起与开关状态
ns.panel.init();
const host = window.document.getElementById('vercel-cn-panel');
assert.ok(host, '面板宿主应存在');
for (const id of [
  'vercel-cn-panel-head',
  'vercel-cn-panel-title',
  'vercel-cn-panel-collapse',
  'vercel-cn-panel-toggle',
  'vercel-cn-panel-track',
  'vercel-cn-panel-lang-group',
  'vercel-cn-panel-lang-zh-cn',
  'vercel-cn-panel-lang-en',
]) {
  assert.ok(window.document.getElementById(id), '缺少语义化 ID: ' + id);
}

// 注入临时词条「English」：页面文本应被翻译，面板按钮文字必须保持原文
ns.dictionary.add({ English: { 'zh-CN': '英语', 'zh-TW': '英語' } });
ns.translator.clearCache();
const probe = window.document.createElement('p');
probe.id = 'probe-english';
probe.textContent = 'English';
window.document.body.appendChild(probe);
ns.scanner.start();
ns.scanner.applyState({ enabled: true, lang: 'zh-CN' });
assert.equal(probe.textContent, '英语');
assert.equal(window.document.getElementById('vercel-cn-panel-title').textContent, 'Vercel 中文翻译');
assert.equal(window.document.getElementById('vercel-cn-panel-lang-en').textContent, 'English');

// 收起面板：标题缩写、语言组隐藏
window.document.getElementById('vercel-cn-panel-collapse').click();
assert.equal(window.document.getElementById('vercel-cn-panel-title').textContent, 'Vercel 中译');
assert.equal(window.document.getElementById('vercel-cn-panel-lang-group').style.display, 'none');

// 关闭开关：页面文本还原为英文，面板文案不受影响
const toggle = window.document.getElementById('vercel-cn-panel-toggle');
toggle.checked = false;
toggle.dispatchEvent(new window.Event('change'));
assert.equal(probe.textContent, 'English');
assert.equal(window.document.getElementById('vercel-cn-panel-title').textContent, 'Vercel 中译');

// 面板拖动把手：松手后恢复 grab（清空会连 cssText 里的 cursor:grab 一并删掉）
// 同时验证 attach 幂等：重复调用不叠加 window 级监听，一次 pointerup 只落盘一次
const handle = window.document.getElementById('vercel-cn-panel-head');
let saveCount = 0;
const originalSave = ns.panelStore.save;
try {
  ns.panelStore.save = (s) => {
    saveCount += 1;
    return originalSave(s);
  };
  ns.panelMove.attach(host, handle); // 重复 attach，应被幂等 guard 拦截
  handle.dispatchEvent(new window.MouseEvent('pointerdown', {
    button: 0, clientX: 100, clientY: 100, bubbles: true, cancelable: true,
  }));
  assert.equal(handle.style.cursor, 'grabbing', '按下时把手应为 grabbing');
  window.dispatchEvent(new window.Event('pointerup'));
  assert.equal(handle.style.cursor, 'grab', '松手后必须恢复 grab，不能清空 cssText 里的 cursor');
  assert.equal(saveCount, 1, '重复 attach 不应叠加 pointerup 监听（一次只落盘一次）');
} finally {
  ns.panelStore.save = originalSave;
}

ns.scanner.stop();
window.close();
console.log('✓ DOM 回归通过：动态文本 / 属性重译（含首尾空白保真）、还原、语言切换、select 选项翻译、面板语义化 ID、翻译隔离与拖动把手光标/幂等');
