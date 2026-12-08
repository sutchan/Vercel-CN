/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：分析 / 性能 / 可观测性
 * path: src/dict-observe.js
 * version: 0.45.2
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

    // ── Web Analytics FAQ 概念说明 ──
    'What is an event in Vercel Web Analytics?': {
      'zh-CN': '什么是 Vercel Web Analytics 中的事件？',
      'zh-TW': '什麼是 Vercel Web Analytics 中的事件？',
    },
    '. A page view is a default event that is automatically tracked by our script when a user visits a page on your website. A custom event is any other action that you want to track on your website, such as a button click or form submission.': {
      'zh-CN': '页面浏览是默认事件，当用户访问你网站上的页面时由脚本自动追踪。自定义事件是你想在网站上追踪的其他行为，例如点击按钮或提交表单。',
      'zh-TW': '頁面瀏覽是預設事件，當使用者造訪你網站上的頁面時由腳本自動追蹤。自訂事件是你想在網站上追蹤的其他行為，例如點擊按鈕或提交表單。',
    },
    'What happens when you reach the maximum number of events?': {
      'zh-CN': '达到事件数量上限后会怎样？',
      'zh-TW': '達到事件數量上限後會怎樣？',
    },
    'Is usage shared across projects?': {
      'zh-CN': '用量是否在项目间共享？',
      'zh-TW': '用量是否在專案間共用？',
    },
    'Yes, events are shared across all projects under the same Vercel account in Web Analytics. This means that the events collected by each project count towards the total event limit for your account. Keep in mind that if you have high-traffic websites or multiple projects with heavy event usage, you may need to upgrade to a higher-tier plan to accommodate your needs.': {
      'zh-CN': '是的，Web Analytics 中同一 Vercel 账户下所有项目的事件共享。也就是说，每个项目采集的事件都会计入账户的事件总额上限。请注意，若你有高流量网站或多个事件用量较大的项目，可能需要升级到更高档位套餐以满足需求。',
      'zh-TW': '是的，Web Analytics 中同一 Vercel 帳戶下所有專案的事件共用。也就是說，每個專案採集的事件都會計入帳戶的事件總額上限。請注意，若你有高流量網站或多個事件用量較大的專案，可能需要升級到更高檔位方案以滿足需求。',
    },
    'What is the reporting window?': { 'zh-CN': '什么是报告窗口？', 'zh-TW': '什麼是報告窗口？' },
    'The reporting window in Vercel Web Analytics is the length of time that your analytics data is guaranteed to be stored and viewable for analysis. While only the reporting window is guaranteed to be stored, Vercel may store your data for longer periods to give you the option to upgrade to a bigger plan without losing any data.': {
      'zh-CN': 'Vercel Web Analytics 的报告窗口是保证分析数据被存储并可供查看分析的时长。虽然仅保证在报告窗口内存储，Vercel 可能会更久地保存你的数据，以便你升级到更高套餐时不丢失任何数据。',
      'zh-TW': 'Vercel Web Analytics 的報告窗口是保證分析資料被儲存並可供檢視分析的時長。雖然僅保證在報告窗口內儲存，Vercel 可能會更久地保存你的資料，以便你升級到更高方案時不遺失任何資料。',
    },

    // ── Web Analytics 空态与维度页签 ──
    'Countries': { 'zh-CN': '国家/地区', 'zh-TW': '國家/地區' },
    'Operating System': { 'zh-CN': '操作系统', 'zh-TW': '作業系統' },
    'No data found for selected period.': {
      'zh-CN': '所选时段内暂无数据。',
      'zh-TW': '所選時段內尚無資料。',
    },
    'No flags': { 'zh-CN': '暂无功能开关', 'zh-TW': '尚無功能開關' },
    'Set up custom events to gain a deeper understanding of user behavior on your site.': {
      'zh-CN': '设置自定义事件，以更深入地了解站点上的用户行为。',
      'zh-TW': '設定自訂事件，以更深入地了解網站上的使用者行為。',
    },
    'Upgrade to a Pro team to access this feature.': {
      'zh-CN': '升级到专业版团队即可使用此功能。',
      'zh-TW': '升級至專業版團隊即可使用此功能。',
    },
    'Gain insights into how active feature flags impact user behavior.': {
      'zh-CN': '洞察启用的功能开关如何影响用户行为。',
      'zh-TW': '洞察啟用的功能開關如何影響使用者行為。',
    },
    'Get started by setting up flag tracking.': {
      'zh-CN': '从设置功能开关追踪开始。',
      'zh-TW': '從設定功能開關追蹤開始。',
    },

    // ── CDN 观测指标 ──
    'View Routing Order': { 'zh-CN': '查看路由顺序', 'zh-TW': '檢視路由順序' },
    'CDN Caching': { 'zh-CN': 'CDN 缓存', 'zh-TW': 'CDN 快取' },
    'Hit Rate': { 'zh-CN': '命中率', 'zh-TW': '命中率' },
    'Misses': { 'zh-CN': '缓存未命中', 'zh-TW': '快取未命中' },
    'Bypasses': { 'zh-CN': '绕过缓存', 'zh-TW': '略過快取' },
    'Error Rate (5xx)': { 'zh-CN': '错误率 (5xx)', 'zh-TW': '錯誤率 (5xx)' },
    'TTFB (p90)': { 'zh-CN': 'TTFB (p90)', 'zh-TW': 'TTFB (p90)' },
    'ISR Caching': { 'zh-CN': 'ISR 缓存', 'zh-TW': 'ISR 快取' },
    'Cache Hit Rate': { 'zh-CN': '缓存命中率', 'zh-TW': '快取命中率' },
  },
  [
    // 时间范围下拉（如 Last 5 min / Last hour / Last 6 hours / Last 3 days）
    { test: /^Last (\d+) min$/i, 'zh-CN': '最近 $1 分钟', 'zh-TW': '最近 $1 分鐘' },
    { test: /^Last hour$/i, 'zh-CN': '最近 1 小时', 'zh-TW': '最近 1 小時' },
    { test: /^Last (\d+) hours$/i, 'zh-CN': '最近 $1 小时', 'zh-TW': '最近 $1 小時' },
    { test: /^Last (\d+) days$/i, 'zh-CN': '最近 $1 天', 'zh-TW': '最近 $1 天' },
  ]);
})((window.VercelCN = window.VercelCN || {}));
