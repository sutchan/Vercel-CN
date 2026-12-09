/**
 * 校验脚本：语法检查 + 词典完整性 + 翻译引擎抽样
 * path: scripts/check.mjs
 * version: 0.45.15
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';
import { MODULES } from './modules.mjs';
import { SAMPLES, runRuleIndexRegression, runCacheKeyRegression } from './samples.mjs';
import { BANNED_TERMS } from './glossary.mjs';
import { readVersionFile, checkVersionConsistency } from './version.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = MODULES;
const MAX_LINES = 200;

// 词典子模块清单（用于跨模块重复词条检测）
const DICT_MODULES = SRC.filter((name) => name.startsWith('dict/'));

// 仅做语法解析（不执行），new Function 构造失败即存在语法错误
function syntaxCheck(code, name) {
  try {
    // eslint-disable-next-line no-new-func
    new Function(code);
  } catch (e) {
    throw new Error(`${name}: ${e.message}`);
  }
}

// 在隔离沙箱中加载 config/dictionary/translator（均为加载安全，不触 DOM）
function loadNamespace() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  const load = async (name) => {
    const code = await readFile(join(root, 'src', name + '.js'), 'utf8');
    vm.runInContext(code, sandbox, { filename: name + '.js' });
  };
  return { load, sandbox };
}

async function main() {
  let errors = 0;

  // 1) 语法检查（全部源文件 + 构建产物）
  for (const name of SRC) {
    try {
      const code = await readFile(join(root, 'src', name + '.js'), 'utf8');
      syntaxCheck(code, 'src/' + name + '.js');
      const lines = code.replace(/\r/g, '').replace(/\n$/, '').split('\n').length;
      if (lines > MAX_LINES) {
        console.error(`✗ src/${name}.js 共 ${lines} 行，超过 ${MAX_LINES} 行上限`);
        errors++;
      }
    } catch (e) {
      console.error('✗', e.message);
      errors++;
    }
  }
  try {
    const bundle = await readFile(join(root, 'dist', 'vercel-cn.user.js'), 'utf8');
    syntaxCheck(bundle, 'dist/vercel-cn.user.js');
  } catch (e) {
    // 仅当产物尚未生成时跳过；已存在产物若语法错误必须计入失败，
    // 否则损坏的 dist 会在 check 阶段被静默放过。
    if (e.code === 'ENOENT') {
      /* 尚未构建，跳过 */
    } else {
      console.error('✗', e.message);
      errors++;
    }
  }

  // 1.1) 安全与 ID 基线：源码禁用内联执行面；元素 id 统一 vercel-cn- 前缀
  // 正则统一允许标识符与括号之间存在空白（new Function (…) / eval (…)），
  // 并覆盖 += 等复合赋值与 outerHTML，避免只写标准写法就能绕过门禁。
  const FORBIDDEN = [
    { re: /\.(?:inner|outer)HTML\s*(?:[+\-*/]?=)/, hint: 'innerHTML / outerHTML 赋值（改用 createElement / textContent）' },
    { re: /insertAdjacentHTML\s*\(/, hint: 'insertAdjacentHTML' },
    { re: /document\.write(?:ln)?\s*\(/, hint: 'document.write' },
    { re: /\beval\s*\(/, hint: 'eval' },
    { re: /new\s+Function\s*\(/, hint: 'new Function' },
  ];
  const ID_PATTERN = /id:\s*['"]([^'"]+)['"]/g;
  for (const name of SRC) {
    const code = await readFile(join(root, 'src', name + '.js'), 'utf8');
    for (const rule of FORBIDDEN) {
      if (rule.re.test(code)) {
        console.error(`✗ src/${name}.js 命中禁用写法：${rule.hint}`);
        errors++;
      }
    }
    for (const m of code.matchAll(ID_PATTERN)) {
      if (!m[1].startsWith('vercel-cn-')) {
        console.error(`✗ src/${name}.js 元素 id "${m[1]}" 未使用 vercel-cn- 前缀`);
        errors++;
      }
    }
  }

  // 2) 加载 config + 词典子模块 + translator（main 会触 DOM，不执行）
  const { load, sandbox } = loadNamespace();
  for (const name of SRC) {
    if (name === 'main') continue;
    await load(name);
  }
  const ns = sandbox.window.VercelCN;

  // 2.1) 跨模块重复词条检测：逐模块独立加载，避免 Object.assign 静默覆盖
  const owners = new Map();
  for (const name of DICT_MODULES) {
    const box = { window: {} };
    vm.createContext(box);
    for (const f of ['core/dictionary', name]) {
      vm.runInContext(await readFile(join(root, 'src', f + '.js'), 'utf8'), box, {
        filename: f + '.js',
      });
    }
    for (const key of Object.keys(box.window.VercelCN.dictionary.entries)) {
      const low = key.toLowerCase();
      const prev = owners.get(low);
      if (prev) {
        console.error(`✗ 跨模块重复词条: "${key}"（${prev} 与 ${name}）`);
        errors++;
      } else {
        owners.set(low, name);
      }
    }
  }

  const version = await readVersionFile();

  // 2.2) 所有受管版本槽位必须与根目录 VERSION 一致（dist 入库）
  const versionErrors = await checkVersionConsistency();
  for (const versionError of versionErrors) {
    console.error(`✗ ${versionError}`);
    errors++;
  }

  const entries = ns.dictionary.entries || {};
  const seen = new Set();
  let entriesCount = 0;
  for (const [src, t] of Object.entries(entries)) {
    entriesCount++;
    const low = src.toLowerCase();
    if (seen.has(low)) {
      console.error(`✗ 词典键大小写冲突: "${src}"`);
      errors++;
    }
    seen.add(low);
    for (const lang of ['zh-CN', 'zh-TW']) {
      if (!t[lang] || !String(t[lang]).trim()) {
        console.error(`✗ 词条 "${src}" 缺少 ${lang} 译文`);
        errors++;
      }
    }
  }

  const patterns = ns.dictionary.patterns || [];

  // 2.5) 术语一致性（见 docs/术语表.md 与 scripts/glossary.mjs）
  // 词条与动态规则模板同检：规则译文同样可能写错术语，此前只覆盖词条。
  const checkTerms = (label, record) => {
    for (const rule of BANNED_TERMS) {
      const value = record && record[rule.field];
      if (value && rule.re.test(value)) {
        console.error(`✗ 术语不一致: "${label}" → "${value}"，应改用「${rule.fix}」`);
        errors++;
      }
    }
  };
  for (const src of Object.keys(entries)) checkTerms(src, entries[src]);
  patterns.forEach((p, i) => checkTerms(`规则 #${i}`, p));
  const patternSources = new Set();
  patterns.forEach((p, i) => {
    if (Object.prototype.toString.call(p.test) !== '[object RegExp]') {
      console.error(`✗ 规则 #${i} 缺少正则`);
      errors++;
    } else if (p.test.global || p.test.sticky) {
      console.error(`✗ 规则 #${i} 带 g / y 标记：test / replace 会保留 lastIndex，导致间歇性不命中`);
      errors++;
    } else if (patternSources.has(p.test.source)) {
      console.error(`✗ 规则 #${i} 与已有规则正则重复: ${p.test.source}`);
      errors++;
    } else {
      patternSources.add(p.test.source);
    }
    for (const lang of ['zh-CN', 'zh-TW']) {
      if (!p[lang]) {
        console.error(`✗ 规则 #${i} 缺少 ${lang} 模板`);
        errors++;
      }
    }
  });

  // 3) 翻译引擎抽样（用例见 scripts/samples.mjs）
  const cases = SAMPLES.map(([text, lang, want]) => [
    ns.translator.translate(text, lang),
    want,
  ]);
  for (const [got, want] of cases) {
    if (got !== want) {
      console.error(`✗ 翻译抽样不符: 期望 "${want}"，实际 "${got}"`);
      errors++;
    }
  }
  if (ns.translator.translate('ThisDoesNotExistXYZ', 'zh-CN') !== null) {
    console.error('✗ 未命中词条应返回 null');
    errors++;
  }

  // 3.1) 动态规则首字符索引回归（规范 §9.6：修 bug 必补回归）
  // 由 samples.mjs 注入临时规则并在 finally 中移除、clearCache，规则计数不受影响。
  for (const msg of runRuleIndexRegression(ns)) {
    console.error(`✗ ${msg}`);
    errors++;
  }

  // 3.2) 缓存键大小写回归：大小写敏感规则不得被另一种大小写的缓存结果命中
  for (const msg of runCacheKeyRegression(ns)) {
    console.error(`✗ ${msg}`);
    errors++;
  }

  console.log(
    `词典词条: ${entriesCount}, 规则: ${patterns.length}, 版本: ${version}`
  );
  if (errors === 0) {
    console.log('✓ 校验通过');
  } else {
    console.error(`✗ 发现 ${errors} 个问题`);
    process.exit(1);
  }
}

main().catch((e) => {
  console.error('[check] 失败:', e.message);
  process.exit(1);
});
