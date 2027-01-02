/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：动态规则 · AI Gateway 上线句式
 * path: src/dict/patterns-gateway.js
 * version: 0.47.10
 *
 * 更新日志被 AI Gateway 的上线公告刷屏，句式固定：
 *   `River-1-Base now available on AI Gateway`
 *   `Kimi K3.2 Flash now available on Audited ZDR in AI Gateway`
 *   `Auto Routing is now available in public beta on AI Gateway.`
 * 模型名与功能名是产品名不译，只有句式在变，所以用规则拆成「名字 + 中文句式」。
 * 三条规则从具体到宽泛排列：带 `.` 的 public beta 句必须排在最前，否则不带句号的
 * 规则先命中、句尾句号会被吞掉。`(?: (?:is|are))?` 可选组负责吃掉系动词，
 * 否则 `Auto Routing is now available …` 会译成「Auto Routing is 现已…」。
 * 边界：`Now available on AI Gateway`（无主语）不命中，否则会译成「Now 现已…」。
 */
((ns) => {
  'use strict';

  ns.dictionary.add(null, [
    {
      test: /^(?!Now )(.+?)(?: (?:is|are))? now available in public beta on AI Gateway\.$/,
      'zh-CN': '$1 现已在 AI Gateway 上公测可用。',
      'zh-TW': '$1 現已在 AI Gateway 上公測可用。',
    },
    {
      test: /^(?!Now )(.+?)(?: (?:is|are))? now available on (.+) in AI Gateway$/,
      'zh-CN': '$1 现已在 AI Gateway 的 $2 上可用',
      'zh-TW': '$1 現已在 AI Gateway 的 $2 上可用',
    },
    {
      test: /^(?!Now )(.+?)(?: (?:is|are))? now available on AI Gateway$/,
      'zh-CN': '$1 现已在 AI Gateway 上可用',
      'zh-TW': '$1 現已在 AI Gateway 上可用',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
