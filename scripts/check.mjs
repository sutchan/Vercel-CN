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
  'dict-billing',
  'dict-functions',
  'dict-observe',
  'dict-integrations',
  'dict-site',
  'dict-product',
  'dict-console',
  'dict-patterns',
  'translator',
  'scanner',
  'panel',
  'main',
];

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
    [ns.translator.translate('Serverless Functions', 'zh-CN'), '无服务器函数'],
    [ns.translator.translate('Cache Miss', 'zh-TW'), '快取未命中'],
    [ns.translator.translate('Invoice History', 'zh-CN'), '发票历史'],
    [ns.translator.translate('Last 7 days', 'zh-TW'), '最近 7 天'],
    [ns.translator.translate('Deployed in 1m 30s', 'zh-CN'), '部署耗时 1 分 30 秒'],
    [ns.translator.translate('Built in 45s', 'zh-TW'), '構建耗時 45 秒'],
    [ns.translator.translate('2 days remaining', 'zh-TW'), '剩餘 2 天'],
    [ns.translator.translate('Deployed in 45s', 'zh-CN'), '部署耗时 45 秒'],
    [ns.translator.translate('Built in 1m', 'zh-TW'), '構建耗時 1 分鐘'],
    [ns.translator.translate('Skip to content', 'zh-TW'), '跳至主要內容'],
    [ns.translator.translate('Web Application Firewall', 'zh-CN'), 'Web 应用防火墙'],
    [ns.translator.translate('Dec 3, 2026', 'zh-CN'), '2026年12月3日'],
    [ns.translator.translate('Loading status...', 'zh-TW'), '正在載入狀態…'],
    [ns.translator.translate('yesterday', 'zh-CN'), '昨天'],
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
