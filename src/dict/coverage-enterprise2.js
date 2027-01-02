/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：企业方案页覆盖率回补
 * path: src/dict/coverage-enterprise2.js
 * version: 0.47.8
 *
 * 取证来源：https://vercel.com/enterprise 公开页抓取（npm run collect -- --url /enterprise，2027-01-02），
 * 58 条待补候选里只收界面文案。客户 logo 名（Adobe、Databricks、Instacart、Nintendo、Sonos、
 * United Airlines、Johnson & Johnson…）、产品名（Vercel Passport、Vercel Blob…）、SQL 关键字与字段名
 * （`GROUP BY`、`SUM`、`WHERE`、`MAX`、`AVG`、`source_path`、`inherited`、`bandwidth_incoming`）、
 * 示例域名（`campaign.acme.com` 等）与真实人名一律不收。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 企业版能力分组标题 ──
    'Enterprise Governance': { 'zh-CN': '企业级治理', 'zh-TW': '企業級治理' },
    'Enterprise Performance': { 'zh-CN': '企业级性能', 'zh-TW': '企業級效能' },
    'Enterprise Support': { 'zh-CN': '企业级支持', 'zh-TW': '企業級支援' },
    'Enterprise-grade compliance': { 'zh-CN': '企业级合规', 'zh-TW': '企業級合規' },
    '24/7/365 SLA response times': { 'zh-CN': '7×24×365 的 SLA 响应时限', 'zh-TW': '7×24×365 的 SLA 回應時限' },

    // ── 描述片段与常见词 ──
    'built into every deployment': { 'zh-CN': '内置在每次部署中', 'zh-TW': '內建在每次部署中' },
    'Enterprise control,': { 'zh-CN': '企业级管控，', 'zh-TW': '企業級控管，' },
    'guardrails': { 'zh-CN': '护栏', 'zh-TW': '護欄' },
    'inherited': { 'zh-CN': '继承自', 'zh-TW': '繼承自' },
    'How can we help?': { 'zh-CN': '我们能帮你什么？', 'zh-TW': '我們能幫你什麼？' },
    'Software Engineering Manager': { 'zh-CN': '软件工程经理', 'zh-TW': '軟體工程經理' },
  });
})((window.VercelCN = window.VercelCN || {}));
