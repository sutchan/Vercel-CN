/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：认证徽标动态规则
 * path: src/dict/patterns-cert.js
 * version: 0.47.6
 *
 * 安全页的合规徽标 alt 统一写作 `<认证名> certification`（SOC 2 / ISO 27001 / ISO 42001 /
 * PCI DSS / HIPAA / GDPR / DPF），逐条列举既不必要也跟不上新增认证，改用一条规则。
 * 认证名本身（含数字与空格）原样保留，只译末尾的 certification。
 * 认证名限定为「全大写字母与数字组成的片段」（SOC 2 / ISO 27001 / PCI DSS / HIPAA / GDPR / DPF），
 * 这样 `We finished the certification` 这类整句不会被误译成「We finished the 认证」。
 */
((ns) => {
  'use strict';

  ns.dictionary.add(null, [
    {
      test: /^([A-Z0-9][A-Z0-9 ]{0,24}?) certification$/,
      'zh-CN': '$1 认证',
      'zh-TW': '$1 認證',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
