/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：部署详情页
 * path: src/dict-deploy.js
 * version: 0.13.0
 *
 * 覆盖部署详情页（Deployment Details）的摘要、静态资源、部署检查、
 * 自定义域名提示与底部能力卡片。带计数的资源徽标由 dict-patterns 规则处理。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 页头与摘要 ──
    'Deployment Details': { 'zh-CN': '部署详情', 'zh-TW': '部署詳情' },
    'Latest': { 'zh-CN': '最新', 'zh-TW': '最新' },
    'Current': { 'zh-CN': '当前', 'zh-TW': '目前' },
    'Deployment Summary': { 'zh-CN': '部署摘要', 'zh-TW': '部署摘要' },
    'Static Assets': { 'zh-CN': '静态资源', 'zh-TW': '靜態資源' },

    // ── 部署检查 ──
    'Deployment Checks': { 'zh-CN': '部署检查', 'zh-TW': '部署檢查' },
    'No checks configured': { 'zh-CN': '未配置检查', 'zh-TW': '尚未設定檢查' },
    'Use events or statuses from your checks provider to determine when a deployment is promoted to Production.': {
      'zh-CN': '使用检查服务商的事件或状态，判断部署何时升级到正式环境。',
      'zh-TW': '使用檢查服務商的事件或狀態，判斷部署何時升級至正式環境。',
    },
    'Add Checks': { 'zh-CN': '添加检查', 'zh-TW': '新增檢查' },
    'Not Enabled': { 'zh-CN': '未启用', 'zh-TW': '未啟用' },

    // ── 自定义域名 ──
    'Assigning Custom Domains': { 'zh-CN': '分配自定义域名', 'zh-TW': '指派自訂網域' },

    // ── 底部能力卡片 ──
    'View and debug runtime logs & errors': { 'zh-CN': '查看并调试运行时日志与错误', 'zh-TW': '檢視並偵錯執行階段日誌與錯誤' },
    'Monitor app health & performance': { 'zh-CN': '监控应用健康与性能', 'zh-TW': '監控應用程式健康與效能' },
    'Performance metrics from real users': { 'zh-CN': '来自真实用户的性能指标', 'zh-TW': '來自真實使用者的效能指標' },
    'Analyze visitors & traffic in real-time': { 'zh-CN': '实时分析访客与流量', 'zh-TW': '即時分析訪客與流量' },
  });
})((window.VercelCN = window.VercelCN || {}));
