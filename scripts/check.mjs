/**
 * 校验脚本：语法检查 + 词典完整性 + 翻译引擎抽样
 * path: scripts/check.mjs
 * version: 0.15.1
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';
import { MODULES } from './modules.mjs';
import { SAMPLES } from './samples.mjs';
import { BANNED_TERMS } from './glossary.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = MODULES;
const MAX_LINES = 200;

// 词典子模块清单（用于跨模块重复词条检测）
const DICT_MODULES = SRC.filter((name) => name.startsWith('dict-'));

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
  } catch {
    /* 尚未构建，跳过 */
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
    for (const f of ['dictionary', name]) {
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

  const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));

  // 2.2) 构建产物版本必须与 package.json 一致（dist 入库）
  try {
    const bundle = await readFile(join(root, 'dist', 'vercel-cn.user.js'), 'utf8');
    const found = bundle.match(/^\/\/ @version\s+(\S+)/m);
    if (!found || found[1] !== pkg.version) {
      console.error(`✗ dist 版本 ${found ? found[1] : '(缺失)'} 与 package.json ${pkg.version} 不一致`);
      errors++;
    }
  } catch {
    console.error('✗ 缺少 dist/vercel-cn.user.js，请先 npm run build');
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
  for (const src of Object.keys(entries)) {
    for (const rule of BANNED_TERMS) {
      const value = entries[src] && entries[src][rule.field];
      if (value && rule.re.test(value)) {
        console.error(`✗ 术语不一致: "${src}" → "${value}"，应改用「${rule.fix}」`);
        errors++;
      }
    }
  }
  const patternSources = new Set();
  patterns.forEach((p, i) => {
    if (Object.prototype.toString.call(p.test) !== '[object RegExp]') {
      console.error(`✗ 规则 #${i} 缺少正则`);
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

  console.log(
    `词典词条: ${entriesCount}, 规则: ${patterns.length}, 版本: ${pkg.version}`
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
