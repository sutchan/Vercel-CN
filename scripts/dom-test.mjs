/**
 * DOM 回归测试：动态文本 / 属性二次更新、还原与语言切换
 * path: scripts/dom-test.mjs
 * version: 0.15.1
 *
 * 用 jsdom 加载最小模块集，验证 scanner 对同一节点被页面改写后仍能重译，
 * 以及属性变更监听、关闭开关后的原文还原。
 */
import { strict as assert } from 'node:assert';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { JSDOM } from 'jsdom';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const MODULES = ['config', 'dictionary', 'dict-patterns', 'dict-input', 'translator', 'scanner', 'scanner-attrs'];

const dom = new JSDOM(
  '<!doctype html><body><p id="t">2 days ago</p><input id="i" placeholder="Search Projects"></body>',
  { url: 'https://vercel.com/', pretendToBeVisual: true, runScripts: 'outside-only' }
);
const { window } = dom;
for (const name of MODULES) {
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
assert.equal(text.textContent, '2 天前');
assert.equal(input.getAttribute('placeholder'), '搜索项目');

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
assert.equal(input.getAttribute('placeholder'), 'Search connectors');

// 切换繁体：重新翻译为繁体用词
ns.scanner.applyState({ enabled: true, lang: 'zh-TW' });
assert.equal(text.textContent, '3 天前');
assert.equal(input.getAttribute('placeholder'), '搜尋連接器');

ns.scanner.stop();
console.log('✓ DOM 回归通过：动态文本 / 属性重译、还原与语言切换');
