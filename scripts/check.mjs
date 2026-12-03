/**
 * 校验脚本：语法检查 + 词典完整性 + 翻译引擎抽样
 * path: scripts/check.mjs
 * version: 0.1.0
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const SRC = [
  'config',
  'dictionary',
  'dict-nav',
  'dict-project',
  'dict-common',
  'dict-patterns',
  'translator',
  'scanner',
  'panel',
  'main',
];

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

  const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));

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
  patterns.forEach((p, i) => {
    if (Object.prototype.toString.call(p.test) !== '[object RegExp]') {
      console.error(`✗ 规则 #${i} 缺少正则`);
      errors++;
    }
    for (const lang of ['zh-CN', 'zh-TW']) {
      if (!p[lang]) {
        console.error(`✗ 规则 #${i} 缺少 ${lang} 模板`);
        errors++;
      }
    }
  });

  // 3) 翻译引擎抽样
  const cases = [
    [ns.translator.translate('Dashboard', 'zh-CN'), '仪表盘'],
    [ns.translator.translate('Settings', 'zh-TW'), '設定'],
    [ns.translator.translate('just now', 'zh-CN'), '刚刚'],
    [ns.translator.translate('3 minutes ago', 'zh-TW'), '3 分鐘前'],
    [ns.translator.translate('Two-Factor Authentication', 'zh-CN'), '双重身份验证'],
    [ns.translator.translate('Rollback', 'zh-TW'), '復原'],
    [ns.translator.translate('Payment Method', 'zh-CN'), '付款方式'],
    [ns.translator.translate('2 weeks ago', 'zh-TW'), '2 週前'],
    [ns.translator.translate('5 months ago', 'zh-CN'), '5 个月前'],
    [ns.translator.translate('less than a minute ago', 'zh-TW'), '不到一分鐘前'],
  ];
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
