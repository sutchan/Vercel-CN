/**
 * 词典覆盖率巡检：抓公开页 → 与现有词典比对 → 按页面排出待补候选 Top N
 * path: scripts/coverage.mjs
 * version: 0.45.19
 *
 * 与 collect.mjs 的分工：collect 输出「逐条候选」全量清单（取证用），
 * 本脚本输出「按页面排序」的巡检结论（排期用），回答“下一轮先补哪几页”。
 *
 * 用法：
 *   npm run coverage                    只巡公开页，Top 10 打到终端
 *   npm run coverage -- --top 20        改输出条数
 *   npm run coverage -- --group public  按分组过滤（与 collect 同一清单）
 *   npm run coverage -- --url /pricing  只巡单个页面
 *   npm run coverage -- --save          额外写入 docs/覆盖率巡检.md（默认只写 .tmp，不入库）
 *
 * 巡检是人工触发的周期动作，不进 CI：抓 vercel.com 受网络与反爬影响，
 * 放进门禁会让每次 push 变成随机失败。
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { BASE_URL, filterUrls } from './urls.mjs';
import { extractStrings } from './extract.mjs';
import { loadDictionaryKeySet } from './dict-store.mjs';
import { classifyDoNotTranslate } from './no-translate.mjs';
import { toKey } from './text-key.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const STOP = new Set(
  ('a an the and or but if then than that this these those of to in on at by for from with without ' +
    'as is are was were be been being it its it’s you your we our us they them their i my me ' +
    'not no all any can could may might must shall should will would do does did done have has had ' +
    'more most less least up down out over under into about after before new via per').split(' ')
);

function parseArgs(argv) {
  const args = { flags: new Set() };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (next && !next.startsWith('--')) {
      args[key] = next;
      i += 1;
    } else {
      args.flags.add(key);
    }
  }
  return args;
}

// 采集到的句子碎片常带尾随标点（"Serverless,"），词典键没有，比对前先归一；
// 归一实现放在 text-key.mjs，与 dict-store 共用，避免两边口径漂移
function lookupKey(text) {
  return toKey(text);
}

// 纯符号 / 纯数字 / 单字符 / 虚词不构成待补词条，避免把图标、计数、and 算成覆盖率缺口
function worthPending(key) {
  if (!key || STOP.has(key)) return false;
  if (!/[A-Za-z]{2,}/.test(key)) return false;
  return key.replace(/[^A-Za-z]/g, '').length >= 3;
}

async function scan(item) {
  const res = await fetch(BASE_URL + item.path, {
    headers: { 'Accept-Language': 'en-US,en;q=0.9' },
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const strings = extractStrings(await res.text(), BASE_URL + item.path);
  return [...strings.values()].map((e) => e.text);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const topN = Number(args.top) || 10;
  const urls = filterUrls({ group: args.group, path: args.url, publicOnly: true });

  const dictKeys = await loadDictionaryKeySet();
  const rows = [];
  const errors = [];

  for (const item of urls) {
    if (item.auth) continue;
    try {
      const texts = await scan(item);
      const seen = new Map();
      let coveredCount = 0;
      let skipCount = 0;
      for (const text of texts) {
        const key = lookupKey(text);
        if (dictKeys.has(key)) {
          coveredCount += 1;
          continue;
        }
        if (!worthPending(key)) {
          skipCount += 1;
          continue;
        }
        // 品牌名 / SQL / 域名 / 句中片段 / 规则已覆盖：不算缺口，也不进分母
        if (classifyDoNotTranslate(text)) {
          skipCount += 1;
          continue;
        }
        if (seen.has(key)) continue;
        seen.set(key, text);
      }
      const denom = Math.max(0, texts.length - skipCount);
      rows.push({
        path: item.path,
        title: item.title,
        scope: item.scope,
        total: texts.length,
        covered: coveredCount,
        skipped: skipCount,
        rate: denom ? Math.round((coveredCount / denom) * 1000) / 10 : 100,
        pending: seen,
        samples: [],
        own: 0,
      });
    } catch (e) {
      errors.push({ path: item.path, message: e.message });
    }
  }

  // 出现在半数以上页面的词条是导航/页脚通用文案：单列一节，不再逐页重复报
  const freq = new Map();
  for (const r of rows) for (const key of r.pending.keys()) freq.set(key, (freq.get(key) || 0) + 1);
  const sharedThreshold = Math.max(3, Math.ceil(rows.length * 0.5));
  const sharedKeys = new Set([...freq].filter(([, n]) => n >= sharedThreshold).map(([k]) => k));

  for (const r of rows) {
    const own = [...r.pending].filter(([key]) => !sharedKeys.has(key));
    r.own = own.length;
    r.samples = own.slice(0, 5).map(([, text]) => text);
  }

  rows.sort((a, b) => b.own - a.own);
  const totalPending = rows.reduce((sum, r) => sum + r.pending.size, 0);
  const shared = [...sharedKeys]
    .map((key) => [key, freq.get(key)])
    .sort((a, b) => b[1] - a[1]);

  console.log(`[coverage] 巡检公开页 ${rows.length} 页，待补 ${totalPending} 条，其中全站通用 ${shared.length} 条`);
  const overallCovered = rows.reduce((s, r) => s + r.covered, 0);
  const overallSkip = rows.reduce((s, r) => s + r.skipped, 0);
  const overallTotal = rows.reduce((s, r) => s + r.total, 0);
  const overallDenom = Math.max(0, overallTotal - overallSkip);
  const overallRate = overallDenom ? Math.round((overallCovered / overallDenom) * 1000) / 10 : 100;
  console.log(`[coverage] 可译串覆盖率 ${overallCovered}/${overallDenom} = ${overallRate}%（已剔除不译 ${overallSkip} 条）`);
  if (errors.length) {
    console.log(`[coverage] ${errors.length} 页抓取失败：${errors.map((e) => `${e.path}(${e.message})`).join(', ')}`);
  }
  console.log('');
  for (const [i, r] of rows.slice(0, topN).entries()) {
    console.log(`${String(i + 1).padStart(2)}. ${r.path}（${r.title}）专属待补 ${r.own}/${r.total}`);
    if (r.samples.length) console.log(`    例：${r.samples.map((s) => JSON.stringify(s)).join('、')}`);
  }
  if (shared.length) {
    console.log(`\n全站通用（≥${sharedThreshold} 页出现，优先补导航/页脚）：`);
    console.log(`    ${shared.slice(0, 12).map(([k, n]) => `${k}(${n})`).join('、')}`);
  }

  const cell = (v) => String(v).replace(/\|/g, '\\|');
  const md = [
    '# 词典覆盖率巡检',
    '',
    '> 由 `npm run coverage -- --save` 生成，**请勿手改**；下一轮补词从这里挑页面。',
    `> 生成时间：${new Date().toISOString()}　数据源：${BASE_URL}`,
    `> 巡检 ${rows.length} 页，待补 ${totalPending} 条（全站通用 ${shared.length} 条）；抓取失败 ${errors.length} 页。`,
    `> 可译串覆盖率 ${overallCovered}/${overallDenom} = **${overallRate}%**（分母已剔除品牌名 / SQL / 域名 / 句中片段 / 规则可覆盖等 ${overallSkip} 条不译串）。`,
    '> 「专属」= 剔除全站通用后的页面自身缺口，按它排序决定补词顺序。',
    '',
    '| # | 路径 | 页面 | 归属模块 | 覆盖率 | 专属待补 / 采集 | 样例原文 |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...rows.map((r, i) => {
      const samples = r.samples.length ? r.samples.map((s) => `\`${cell(s)}\``).join(' ') : '—';
      return `| ${i + 1} | \`${r.path}\` | ${cell(r.title)} | ${cell(r.scope)} | ${r.rate}% | ${r.own} / ${r.total} | ${samples} |`;
    }),
    '',
    '## 全站通用词条',
    '',
    '出现在半数以上页面的文案，多为顶部导航与页脚，补一次即覆盖全站。',
    '',
    '| 原文 | 出现页数 |',
    '| --- | --- |',
    ...shared.map(([key, n]) => `| \`${cell(key)}\` | ${n} / ${rows.length} |`),
    '',
    errors.length ? '## 抓取失败' : '',
    ...(errors.length
      ? ['', '| 路径 | 原因 |', '| --- | --- |', ...errors.map((e) => `| \`${e.path}\` | ${e.message} |`)]
      : []),
    '',
  ]
    .filter((line, i, arr) => !(line === '' && arr[i - 1] === ''))
    .join('\n');

  const tmpDir = join(root, '.tmp', 'coverage');
  await mkdir(tmpDir, { recursive: true });
  await writeFile(join(tmpDir, 'coverage.md'), md, 'utf8');

  if (args.flags.has('save')) {
    await writeFile(join(root, 'docs', '覆盖率巡检.md'), md, 'utf8');
    console.log(`\n[coverage] 已写入 docs/覆盖率巡检.md`);
  } else {
    console.log(`\n[coverage] 报告已写入 .tmp/coverage/coverage.md（加 --save 写入 docs/）`);
  }

  // 抓取全失败说明网络或站点异常，此时退出码非零，避免把「0 待补」误当成已覆盖
  if (rows.length === 0) {
    console.error('[coverage] 没有任何页面采集成功，请检查网络后再跑');
    process.exit(1);
  }
}

main().catch((e) => {
  console.error('[coverage] 失败:', e.message);
  process.exit(1);
});