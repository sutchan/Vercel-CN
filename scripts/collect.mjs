/**
 * 字符串采集 CLI：按内置 URL 清单抓取公开页文案，与现有词典比对，输出待补候选
 * path: scripts/collect.mjs
 * version: 0.45.2
 *
 * 用法：
 *   npm run collect -- --list                 仅列出内置 URL 清单，不联网
 *   npm run collect -- --public                只采集可匿名访问的公开页
 *   npm run collect -- --group public          按分组过滤
 *   npm run collect -- --url /pricing          采集单个路径
 *   npm run collect -- --out .tmp/collected    指定报告输出目录
 *
 * 登录态页面只列入清单，不抓取；候选词条需人工对照截图 / 官方文档取证后再入词典。
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { BASE_URL, filterUrls } from './urls.mjs';
import { extractStrings } from './extract.mjs';
import { loadDictionaryKeySet } from './dict-store.mjs';
import { classifyDoNotTranslate } from './no-translate.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function parseArgs(argv) {
  const args = { flags: new Set() };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token.startsWith('--')) {
      const key = token.slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith('--')) {
        args[key] = next;
        i += 1;
      } else {
        args.flags.add(key);
      }
    }
  }
  return args;
}

function fullUrl(item) {
  return BASE_URL + item.path;
}

function escapeCell(value) {
  return String(value).replace(/\|/g, '\\|').replace(/\n/g, ' ');
}

async function fetchHtml(item) {
  const res = await fetch(fullUrl(item), {
    headers: { 'Accept-Language': 'en-US,en;q=0.9' },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const urls = filterUrls({
    group: args.group,
    path: args.url,
    publicOnly: args.flags.has('public'),
  });

  if (args.flags.has('list')) {
    for (const item of urls) {
      const tag = item.auth ? '登录态' : '公开';
      console.log(`[${item.group}/${tag}] ${item.path} — ${item.title}（归属：${item.scope}）`);
    }
    console.log(`\n共 ${urls.length} 个页面。`);
    return;
  }

  const dictKeys = await loadDictionaryKeySet();
  const candidates = new Map();
  const scanned = [];
  const skippedAuth = [];
  const errors = [];

  for (const item of urls) {
    if (item.auth) {
      skippedAuth.push(item);
      continue;
    }
    try {
      const html = await fetchHtml(item);
      const strings = extractStrings(html, fullUrl(item));
      scanned.push({ ...item, strings: strings.size });
      for (const [key, entry] of strings) {
        const hit = candidates.get(key) || { text: entry.text, attrs: [], sources: [] };
        hit.attrs = [...new Set([...hit.attrs, ...entry.attrs])];
        hit.sources.push(item.path);
        candidates.set(key, hit);
      }
    } catch (e) {
      errors.push({ path: item.path, message: e.message });
    }
  }

  const pending = [];
  const covered = [];
  const skipped = [];
  for (const [key, entry] of candidates) {
    if (dictKeys.has(key)) {
      covered.push(entry);
      continue;
    }
    const reason = classifyDoNotTranslate(entry.text);
    if (reason) {
      entry.reason = reason;
      skipped.push(entry);
      continue;
    }
    pending.push(entry);
  }
  pending.sort((a, b) => a.text.localeCompare(b.text, 'en'));
  skipped.sort((a, b) => a.text.localeCompare(b.text, 'en'));

  const outDir = args.out || join(root, '.tmp', 'collected');
  await mkdir(outDir, { recursive: true });

  const report = {
    generatedAt: new Date().toISOString(),
    baseUrl: BASE_URL,
    summary: {
      total: urls.length,
      scanned: scanned.length,
      skippedAuth: skippedAuth.length,
      collected: candidates.size,
      covered: covered.length,
      pending: pending.length,
      skipped: skipped.length,
      errors: errors.length,
    },
    scanned,
    skippedAuth,
    errors,
    pending,
    skipped: skipped.map((s) => ({ text: s.text, reason: s.reason, sources: [...new Set(s.sources)] })),
  };

  await writeFile(join(outDir, 'strings.json'), `${JSON.stringify(report, null, 2)}\n`, 'utf8');

  const md = [
    '# 待补词条候选（采集报告）',
    '',
    `- 生成时间：${report.generatedAt}`,
    `- 数据源：${BASE_URL}`,
    `- 扫描公开页：${scanned.length}；登录态跳过：${skippedAuth.length}`,
    `- 采集字符串：${candidates.size}；已收录：${covered.length}；待补候选：${pending.length}；已知不译：${skipped.length}`,
    '',
    '## 登录态页面清单（需截图取证，不做爬取式补词）',
    '',
    '| 路径 | 说明 | 归属 |',
    '| --- | --- | --- |',
    ...skippedAuth.map((i) => `| ${escapeCell(i.path)} | ${escapeCell(i.title)} | ${escapeCell(i.scope)} |`),
    '',
    '## 待补候选（未命中词典，需人工复核）',
    '',
    '| 原文 | 属性 | 来源页面 |',
    '| --- | --- | --- |',
    ...pending.map((p) => `| ${escapeCell(p.text)} | ${escapeCell(p.attrs.join(', '))} | ${escapeCell([...new Set(p.sources)].join(', '))} |`),
    '',
    '## 已知不译（按既有口径不入词典，仅记录以免重复复核）',
    '',
    '| 原文 | 归类 | 来源页面 |',
    '| --- | --- | --- |',
    ...skipped.map((s) => `| ${escapeCell(s.text)} | ${s.reason} | ${escapeCell([...new Set(s.sources)].join(', '))} |`),
    '',
  ].join('\n');
  await writeFile(join(outDir, 'strings.md'), md, 'utf8');

  console.log(`[collect] 扫描 ${scanned.length} 页，跳过登录态 ${skippedAuth.length} 页`);
  console.log(`[collect] 采集 ${candidates.size} 条，已收录 ${covered.length}，待补候选 ${pending.length}，已知不译 ${skipped.length}`);
  if (errors.length) console.log(`[collect] ${errors.length} 个页面抓取失败：${errors.map((e) => e.path).join(', ')}`);
  console.log(`[collect] 报告已写入：${outDir}`);
}

main().catch((e) => {
  console.error('[collect] 失败:', e.message);
  process.exit(1);
});
