/**
 * 性能基线：词典规模增长后，首屏翻译与缓存命中是否仍在可接受量级
 * path: scripts/perf.mjs
 * version: 0.47.3
 *
 * 目的：2429 词条 / 78 规则 / 47 子模块之后，任何一轮补词都应能回答「翻译变慢了吗」。
 * 只测纯翻译链路（不挂 MutationObserver、不用 jsdom）：用 vm 沙箱加载核心模块，
 * 拼出 1200 条文本节点量的工作集，分别测冷缓存与热缓存。
 *
 * 用法：npm run perf ｜ npm run perf -- --json
 * 退出码：0 通过｜1 超阈值（量级退化，非毫秒级抖动）
 * 阈值刻意宽松（冷缓存 ≤ 6000 ms / 热缓存 ≤ 1500 ms，均对应 1200 次查询）：
 * CI 与本机速度差异大，这里只拦「算法退化到 O(n²)」这类问题，不做微观性能门禁。
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';
import { MODULES } from './modules.mjs';
import { SAMPLES } from './samples.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const NODES = 1200;
const LIMIT_COLD_MS = 6000;
const LIMIT_WARM_MS = 1500;

async function loadNamespace() {
  const sandbox = { window: {}, console };
  vm.createContext(sandbox);
  for (const name of MODULES) {
    if (name === 'main') continue; // main 会触 DOM
    const code = await readFile(join(root, 'src', name + '.js'), 'utf8');
    vm.runInContext(code, sandbox, { filename: name + '.js' });
  }
  return sandbox.window.VercelCN;
}

// 工作集：抽样用例（真实词典命中）与未命中长句交替，贴近真实页面的命中率
function buildWorkload() {
  const hit = SAMPLES.map((s) => s[0]);
  const miss = [
    'A deployment that was created by a teammate several minutes ago is still building.',
    'This project has no production deployment in the selected environment yet.',
    'Connect a Git repository to enable automatic deployments on every push.',
  ];
  const out = [];
  for (let i = 0; i < NODES; i += 1) {
    out.push(i % 3 === 2 ? miss[i % miss.length] : hit[i % hit.length]);
  }
  return out;
}

const time = (fn) => {
  const t0 = process.hrtime.bigint();
  const value = fn();
  return { ms: Number(process.hrtime.bigint() - t0) / 1e6, value };
};

async function main() {
  const wantJson = process.argv.includes('--json');
  const ns = await loadNamespace();
  const workload = buildWorkload();
  const result = {};

  // 词条规模（口径与 check 一致）
  result.entries = Object.keys(ns.dictionary.entries).length;
  result.patterns = ns.dictionary.patterns.length;

  // 冷缓存：索引懒构建 + 首次全量查询
  result.indexBuild = time(() => ns.translator.translate(workload[0], 'zh-CN')).ms;
  ns.translator.clearCache();
  const cold = time(() => workload.map((src) => ns.translator.translate(src, 'zh-CN')));
  result.cold = cold.ms;
  result.coldHits = cold.value.filter(Boolean).length;

  // 热缓存：同一批文本再查一遍，应只走 Map 命中
  const warm = time(() => workload.map((src) => ns.translator.translate(src, 'zh-CN')));
  result.warm = warm.ms;

  result.perNodeCold = result.cold / NODES;
  result.perNodeWarm = result.warm / NODES;
  result.ok = result.cold <= LIMIT_COLD_MS && result.warm <= LIMIT_WARM_MS;

  if (wantJson) {
    console.log(JSON.stringify(result, null, 2));
    process.exit(result.ok ? 0 : 1);
  }

  const pad = (v, n = 8) => String(v).padStart(n);
  console.log(`词条 ${result.entries} 条 / 规则 ${result.patterns} 条 / 工作集 ${NODES} 次查询`);
  console.log(`冷缓存      ${pad(result.cold.toFixed(1))} ms  ${pad(result.perNodeCold.toFixed(3))} ms/次  命中 ${result.coldHits}`);
  console.log(`热缓存      ${pad(result.warm.toFixed(1))} ms  ${pad(result.perNodeWarm.toFixed(3))} ms/次`);
  if (!result.ok) {
    console.error(`✗ 超出量级阈值：冷缓存 ≤ ${LIMIT_COLD_MS} ms、热缓存 ≤ ${LIMIT_WARM_MS} ms`);
    process.exit(1);
  }
  console.log('✓ 性能基线通过（阈值只拦量级退化，不做毫秒级门禁）');
}

main().catch((e) => {
  console.error('[perf] 失败:', e.message);
  process.exit(1);
});
