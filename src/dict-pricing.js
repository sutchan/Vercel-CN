/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：定价页权益清单
 * path: src/dict-pricing.js
 * version: 0.34.0
 *
 * 覆盖 vercel.com 定价卡的「What's included」标题、各功能副标与页脚链接；
 * 功能标题（固定费率 CDN / 免费域名 等）已在 dict-billing 覆盖，此处只补副标。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 权益清单标题与副标 ──
    "What's included": { 'zh-CN': '包含内容', 'zh-TW': '包含內容' },
    'Protection from unexpected traffic spikes': {
      'zh-CN': '防御意外的流量峰值',
      'zh-TW': '防禦意外的流量尖峰',
    },
    'Claim one domain from select TLDs': {
      'zh-CN': '可从指定后缀中免费领取一个域名',
      'zh-TW': '可從指定後綴中免費領取一個網域',
    },
    'Investigate issues and manage your infrastructure': {
      'zh-CN': '排查问题并管理你的基础设施',
      'zh-TW': '排查問題並管理你的基礎設施',
    },
    'Cold start prevention and skew protection': {
      'zh-CN': '冷启动预防与版本偏差保护',
      'zh-TW': '冷啟動預防與版本偏差保護',
    },
    'Advanced monitoring and longer retention': {
      'zh-CN': '高级监控与更长的数据保留期',
      'zh-TW': '進階監控與更長的資料保留期',
    },
    'Custom rules and rate limiting': {
      'zh-CN': '自定义规则与速率限制',
      'zh-TW': '自訂規則與速率限制',
    },
    'No build queuing by default': {
      'zh-CN': '默认无需排队构建',
      'zh-TW': '預設無需排隊建置',
    },
    'Faster builds that dynamically scale to your needs': {
      'zh-CN': '按需动态扩容的更快构建',
      'zh-TW': '依需求動態擴充的更快速建置',
    },
    'Collaborate with your team': { 'zh-CN': '与团队协作', 'zh-TW': '與團隊協作' },
    'SAML SSO, HIPAA BAA, and more': {
      'zh-CN': 'SAML 单点登录、HIPAA BAA 等',
      'zh-TW': 'SAML 單一登入、HIPAA BAA 等',
    },
    'Learn more about pricing': { 'zh-CN': '了解定价详情', 'zh-TW': '進一步瞭解定價' },
  });
})((window.VercelCN = window.VercelCN || {}));
