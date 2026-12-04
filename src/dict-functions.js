/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：函数 / 运行时 / 构建限制
 * path: src/dict-functions.js
 * version: 0.6.0
 *
 * 覆盖 Serverless / Edge Functions、执行与请求指标、构建配置等。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 函数类型 ──
    'Functions': { 'zh-CN': '函数', 'zh-TW': '函式' },
    'Function': { 'zh-CN': '函数', 'zh-TW': '函式' },
    'Serverless': { 'zh-CN': '无服务器', 'zh-TW': '無伺服器' },
    'Serverless Functions': { 'zh-CN': '无服务器函数', 'zh-TW': '無伺服器函式' },
    'Serverless Function': { 'zh-CN': '无服务器函数', 'zh-TW': '無伺服器函式' },
    'Edge Functions': { 'zh-CN': '边缘函数', 'zh-TW': '邊緣函式' },
    'Edge Function': { 'zh-CN': '边缘函数', 'zh-TW': '邊緣函式' },
    'Middleware': { 'zh-CN': '中间件', 'zh-TW': '中介層' },
    'Streaming': { 'zh-CN': '流式传输', 'zh-TW': '串流' },

    // ── 执行与指标 ──
    'Runtime': { 'zh-CN': '运行时', 'zh-TW': '執行階段' },
    'Execution': { 'zh-CN': '执行', 'zh-TW': '執行' },
    'Timeout': { 'zh-CN': '超时', 'zh-TW': '逾時' },
    'Max Duration': { 'zh-CN': '最长执行时间', 'zh-TW': '最長執行時間' },
    'Concurrency': { 'zh-CN': '并发', 'zh-TW': '並行' },
    'Cold Start': { 'zh-CN': '冷启动', 'zh-TW': '冷啟動' },
    'Memory': { 'zh-CN': '内存', 'zh-TW': '記憶體' },
    'Invocations': { 'zh-CN': '调用次数', 'zh-TW': '呼叫次數' },
    'Invocation': { 'zh-CN': '调用', 'zh-TW': '呼叫' },
    'Function Invocations': { 'zh-CN': '函数调用', 'zh-TW': '函式呼叫' },
    'Function Duration': { 'zh-CN': '函数耗时', 'zh-TW': '函式耗時' },
    'Limits': { 'zh-CN': '限制', 'zh-TW': '限制' },

    // ── 请求 / 响应 ──
    'Request': { 'zh-CN': '请求', 'zh-TW': '請求' },
    'Response': { 'zh-CN': '响应', 'zh-TW': '回應' },
    'Headers': { 'zh-CN': '标头', 'zh-TW': '標頭' },
    'Status Code': { 'zh-CN': '状态码', 'zh-TW': '狀態碼' },
    'Payload': { 'zh-CN': '载荷', 'zh-TW': '承載資料' },

    // ── 区域与网络 ──
    'Edge': { 'zh-CN': '边缘', 'zh-TW': '邊緣' },
    'Edge Network': { 'zh-CN': '边缘网络', 'zh-TW': '邊緣網路' },
    'Region': { 'zh-CN': '区域', 'zh-TW': '區域' },
    'Regions': { 'zh-CN': '区域', 'zh-TW': '區域' },
    'Primary Region': { 'zh-CN': '主区域', 'zh-TW': '主要區域' },
    'Function Region': { 'zh-CN': '函数区域', 'zh-TW': '函式區域' },

    // ── 构建与缓存 ──
    'Build': { 'zh-CN': '构建', 'zh-TW': '構建' },
    'Build & Deployment': { 'zh-CN': '构建与部署', 'zh-TW': '構建與部署' },
    'Monorepo': { 'zh-CN': '单一仓库', 'zh-TW': '單一儲存庫' },
    'Package Manager': { 'zh-CN': '包管理器', 'zh-TW': '套件管理器' },
    'Dependencies': { 'zh-CN': '依赖', 'zh-TW': '相依套件' },
    'Lockfile': { 'zh-CN': '锁文件', 'zh-TW': '鎖定檔' },
    'Cache': { 'zh-CN': '缓存', 'zh-TW': '快取' },
    'Cache Hit': { 'zh-CN': '缓存命中', 'zh-TW': '快取命中' },
    'Cache Miss': { 'zh-CN': '缓存未命中', 'zh-TW': '快取未命中' },
    'Data Cache': { 'zh-CN': '数据缓存', 'zh-TW': '資料快取' },
  });
})((window.VercelCN = window.VercelCN || {}));
