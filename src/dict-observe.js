/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：分析 / 性能 / 可观测性
 * path: src/dict-observe.js
 * version: 0.32.0
 *
 * 覆盖 Analytics、Speed Insights、Observability 与告警、日志导出。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 流量分析 ──
    'Visitors': { 'zh-CN': '访客', 'zh-TW': '訪客' },
    'Unique Visitors': { 'zh-CN': '独立访客', 'zh-TW': '不重複訪客' },
    'Page Views': { 'zh-CN': '页面浏览量', 'zh-TW': '頁面瀏覽量' },
    'Top Pages': { 'zh-CN': '热门页面', 'zh-TW': '熱門頁面' },
    'Top Referrers': { 'zh-CN': '主要来源', 'zh-TW': '主要來源' },
    'Top Countries': { 'zh-CN': '主要国家/地区', 'zh-TW': '主要國家/地區' },
    'Devices': { 'zh-CN': '设备', 'zh-TW': '裝置' },
    'Browsers': { 'zh-CN': '浏览器', 'zh-TW': '瀏覽器' },
    'Operating Systems': { 'zh-CN': '操作系统', 'zh-TW': '作業系統' },
    'Audience': { 'zh-CN': '受众', 'zh-TW': '受眾' },
    'Traffic': { 'zh-CN': '流量', 'zh-TW': '流量' },
    'Events': { 'zh-CN': '事件', 'zh-TW': '事件' },
    'Custom Events': { 'zh-CN': '自定义事件', 'zh-TW': '自訂事件' },
    'Conversion': { 'zh-CN': '转化', 'zh-TW': '轉換' },
    'Retention': { 'zh-CN': '留存', 'zh-TW': '留存' },
    'Bounce Rate': { 'zh-CN': '跳出率', 'zh-TW': '跳出率' },
    'Pages': { 'zh-CN': '页面', 'zh-TW': '頁面' },
    'Routes': { 'zh-CN': '路由', 'zh-TW': '路由' },
    'Hostnames': { 'zh-CN': '主机名', 'zh-TW': '主機名' },
    'Referrers': { 'zh-CN': '来源', 'zh-TW': '來源' },
    'Demo Data': { 'zh-CN': '示例数据', 'zh-TW': '範例資料' },
    'Limits & Pricing': { 'zh-CN': '额度与定价', 'zh-TW': '額度與定價' },
    'Real-time insights into your traffic': { 'zh-CN': '实时洞察流量', 'zh-TW': '即時掌握流量' },
    'Deeper insights with custom events': { 'zh-CN': '借助自定义事件获得更深洞察', 'zh-TW': '藉由自訂事件取得更深洞察' },
    'Respects visitor privacy': { 'zh-CN': '尊重访客隐私', 'zh-TW': '尊重訪客隱私' },

    // ── 时间范围 ──
    'Real-time': { 'zh-CN': '实时', 'zh-TW': '即時' },
    'Last 24 hours': { 'zh-CN': '最近 24 小时', 'zh-TW': '最近 24 小時' },
    'Last 7 days': { 'zh-CN': '最近 7 天', 'zh-TW': '最近 7 天' },
    'Last 30 days': { 'zh-CN': '最近 30 天', 'zh-TW': '最近 30 天' },
    'Time Range': { 'zh-CN': '时间范围', 'zh-TW': '時間範圍' },
    'Compare': { 'zh-CN': '对比', 'zh-TW': '比較' },
    'Filter by': { 'zh-CN': '筛选条件', 'zh-TW': '篩選條件' },

    // ── 性能指标 ──
    'Performance': { 'zh-CN': '性能', 'zh-TW': '效能' },
    'Real Experience Score': { 'zh-CN': '真实体验评分', 'zh-TW': '真實體驗分數' },
    'Core Web Vitals': { 'zh-CN': '核心网页指标', 'zh-TW': '核心網頁指標' },
    'Needs Improvement': { 'zh-CN': '需要改进', 'zh-TW': '需要改善' },
    'Poor': { 'zh-CN': '较差', 'zh-TW': '較差' },
    'Good': { 'zh-CN': '良好', 'zh-TW': '良好' },
    'Slow': { 'zh-CN': '慢', 'zh-TW': '慢' },
    'Fast': { 'zh-CN': '快', 'zh-TW': '快' },
    'Monitor your website performance with Core Web Vitals and real user data': {
      'zh-CN': '通过核心网页指标与真实用户数据监控网站性能',
      'zh-TW': '透過核心網頁指標與真實使用者資料監控網站效能',
    },
    'Receive instant updates with alerts on desktop or mobile.': {
      'zh-CN': '在桌面端或移动端接收即时更新提醒。',
      'zh-TW': '在桌面或行動裝置接收即時更新通知。',
    },

    // ── 可观测性 ──
    'Tracing': { 'zh-CN': '追踪', 'zh-TW': '追蹤' },
    'Traces': { 'zh-CN': '追踪记录', 'zh-TW': '追蹤紀錄' },
    'Spans': { 'zh-CN': '跨度', 'zh-TW': '跨度' },
    'Latency': { 'zh-CN': '延迟', 'zh-TW': '延遲' },
    'Throughput': { 'zh-CN': '吞吐量', 'zh-TW': '輸送量' },
    'Error Rate': { 'zh-CN': '错误率', 'zh-TW': '錯誤率' },
    'Requests': { 'zh-CN': '请求数', 'zh-TW': '請求數' },
    'Queries': { 'zh-CN': '查询', 'zh-TW': '查詢' },

    // ── 运行时日志空态 ──
    'No Runtime Logs in the Last 30 Minutes': {
      'zh-CN': '最近 30 分钟内无运行日志',
      'zh-TW': '最近 30 分鐘內無運行日誌',
    },
    'Runtime logs show console output and errors from your Functions and services.': {
      'zh-CN': '运行日志显示函数和服务的控制台输出及错误。',
      'zh-TW': '運行日誌顯示函式與服務的主控台輸出及錯誤。',
    },
    'Other Data Sources': { 'zh-CN': '其他数据源', 'zh-TW': '其他資料來源' },
    'Function duration and memory': { 'zh-CN': '函数耗时与内存', 'zh-TW': '函式耗時與記憶體' },
    'HTTP traffic served by Vercel': { 'zh-CN': '由 Vercel 提供的 HTTP 流量', 'zh-TW': '由 Vercel 服務的 HTTP 流量' },
    'Request Logs': { 'zh-CN': '请求日志', 'zh-TW': '請求日誌' },
    'Logs grouped by request': { 'zh-CN': '按请求分组的日志', 'zh-TW': '依請求分組的日誌' },

    // ── 告警 / 日志导出 ──
    'Alerts': { 'zh-CN': '告警', 'zh-TW': '警示' },
    'Alert Rules': { 'zh-CN': '告警规则', 'zh-TW': '警示規則' },
    'Create Alert': { 'zh-CN': '创建告警', 'zh-TW': '建立警示' },
    'Log Drains': { 'zh-CN': '日志导出', 'zh-TW': '日誌匯出' },
    'Add Drain': { 'zh-CN': '添加日志导出', 'zh-TW': '新增日誌匯出' },
    'Drains': { 'zh-CN': '日志导出', 'zh-TW': '日誌匯出' },
    'Forward Vercel data to third-party providers or your own custom endpoints.': { 'zh-CN': '将 Vercel 数据转发到第三方服务商或你自己的自定义端点。', 'zh-TW': '將 Vercel 資料轉發至第三方服務供應商或自訂端點。' },
    'Get started with Drains': { 'zh-CN': '开始使用日志导出', 'zh-TW': '開始使用日誌匯出' },
    'Upgrade to Pro to create your first Drain.': { 'zh-CN': '升级到 Pro 以创建第一个日志导出。', 'zh-TW': '升級至 Pro 以建立第一個日誌匯出。' },
    'Sampling': { 'zh-CN': '采样', 'zh-TW': '取樣' },

    // ── 函数性能与规格 ──
    "Enable fluid compute for your Vercel Functions to automatically manage concurrency and optimize performance. Vercel will handle the defaults to ensure the best experience for your workload.": {
      'zh-CN': '为 Vercel 函数启用 Fluid Compute，可自动管理并发并优化性能。Vercel 将处理默认配置，确保为你的负载提供最佳体验。',
      'zh-TW': '為 Vercel 函式啟用 Fluid Compute，可自動管理並行並最佳化效能。Vercel 將處理預設設定，確保為你的負載提供最佳體驗。',
    },
    'View Fluid compute metrics': { 'zh-CN': '查看 Fluid 计算指标', 'zh-TW': '檢視 Fluid 運算指標' },
    'This controls the maximum amount of CPU utilization your Vercel Functions can use while executing. Standard is optimal for most frontend workloads.': {
      'zh-CN': '控制函数执行时可使用的最大 CPU 利用率。标准档最适合大多数前端负载。',
      'zh-TW': '控制函式執行時可使用的最大 CPU 利用率。標準檔最適合大多數前端負載。',
    },
    'You currently have 1 vCPU and 2 GB Memory on the Hobby plan. Upgrade to get faster CPU and more memory.': {
      'zh-CN': '当前 Hobby 套餐为 1 vCPU 与 2 GB 内存。升级可获得更快的 CPU 与更多内存。',
      'zh-TW': '目前 Hobby 方案為 1 vCPU 與 2 GB 記憶體。升級可獲得更快的 CPU 與更多記憶體。',
    },
    'Predictable performance for production workloads': {
      'zh-CN': '为生产负载提供可预测的性能',
      'zh-TW': '為生產負載提供可預測的效能',
    },
    'Increased performance for latency-sensitive applications and SSR workloads': {
      'zh-CN': '为延迟敏感型应用与 SSR 负载提升性能',
      'zh-TW': '為延遲敏感型應用與 SSR 負載提升效能',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
