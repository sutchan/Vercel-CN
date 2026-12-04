/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：集成 / 市场 / 存储接入
 * path: src/dict-integrations.js
 * version: 0.6.0
 *
 * 覆盖 Integration Marketplace、Git 服务商、数据库与对象存储接入字段。
 * 品牌名（GitHub / Slack / Postgres 等）保持原文，不纳入词条。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 集成市场 ──
    'Integration': { 'zh-CN': '集成', 'zh-TW': '整合' },
    'Marketplace': { 'zh-CN': '应用市场', 'zh-TW': '應用市場' },
    'Browse Marketplace': { 'zh-CN': '浏览应用市场', 'zh-TW': '瀏覽應用市場' },
    'Add Integration': { 'zh-CN': '添加集成', 'zh-TW': '新增整合' },
    'Install': { 'zh-CN': '安装', 'zh-TW': '安裝' },
    'Installed': { 'zh-CN': '已安装', 'zh-TW': '已安裝' },
    'Uninstall': { 'zh-CN': '卸载', 'zh-TW': '解除安裝' },
    'Scopes': { 'zh-CN': '权限范围', 'zh-TW': '權限範圍' },
    'Git Provider': { 'zh-CN': 'Git 服务商', 'zh-TW': 'Git 服務商' },
    'Git Providers': { 'zh-CN': 'Git 服务商', 'zh-TW': 'Git 服務商' },

    // ── 存储接入 ──
    'Store': { 'zh-CN': '存储库', 'zh-TW': '儲存庫' },
    'Object Storage': { 'zh-CN': '对象存储', 'zh-TW': '物件儲存' },
    'Bucket': { 'zh-CN': '存储桶', 'zh-TW': '儲存桶' },
    'Table': { 'zh-CN': '数据表', 'zh-TW': '資料表' },
    'Schema': { 'zh-CN': '架构', 'zh-TW': '結構描述' },
    'Query': { 'zh-CN': '查询', 'zh-TW': '查詢' },
    'Rows': { 'zh-CN': '行', 'zh-TW': '資料列' },
    'Connection': { 'zh-CN': '连接', 'zh-TW': '連線' },
    'Endpoint': { 'zh-CN': '端点', 'zh-TW': '端點' },
    'Credentials': { 'zh-CN': '凭据', 'zh-TW': '認證資訊' },
    'Access Key': { 'zh-CN': '访问密钥', 'zh-TW': '存取金鑰' },
    'Secret Key': { 'zh-CN': '密钥', 'zh-TW': '密鑰' },

    // ── API / Webhook ──
    'API Key': { 'zh-CN': 'API 密钥', 'zh-TW': 'API 金鑰' },
    'API Keys': { 'zh-CN': 'API 密钥', 'zh-TW': 'API 金鑰' },
    'Token': { 'zh-CN': '令牌', 'zh-TW': '權杖' },
    'Webhook': { 'zh-CN': 'Webhook', 'zh-TW': 'Webhook' },
    'Webhooks': { 'zh-CN': 'Webhook', 'zh-TW': 'Webhook' },
  });
})((window.VercelCN = window.VercelCN || {}));
