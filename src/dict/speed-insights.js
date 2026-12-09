/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：Speed Insights 接入引导
 * path: src/dict/speed-insights.js
 * version: 0.45.6
 *
 * Speed Insights「开始使用」页：设备页签、三步接入卡片、文档链接前缀、智能体自动接入长句。
 * 与 Web Analytics 引导页文案相近但关键词（speed-insights / <SpeedInsights/>）不同，独立成模块。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    Desktop: { 'zh-CN': '桌面端', 'zh-TW': '桌面' },
    Mobile: { 'zh-CN': '移动端', 'zh-TW': '行動裝置' },
    'To start collecting performance metrics, follow these steps.': {
      'zh-CN': '要开始收集性能指标，请按以下步骤操作。',
      'zh-TW': '要開始收集效能指標，請依下列步驟操作。',
    },
    'Add the Next.js component': { 'zh-CN': '添加 Next.js 组件', 'zh-TW': '新增 Next.js 元件' },
    'Start by installing @vercel/speed-insights in your existing project.': {
      'zh-CN': '先在现有项目中安装 @vercel/speed-insights。',
      'zh-TW': '先在現有專案中安裝 @vercel/speed-insights。',
    },
    "Import and use the <SpeedInsights/> Next.js component into your app's layout or your main file.": {
      'zh-CN': '在应用布局或主文件中导入并使用 <SpeedInsights/> Next.js 组件。',
      'zh-TW': '在應用程式版面或主檔案中匯入並使用 <SpeedInsights/> Next.js 元件。',
    },
    'Deploy your changes and visit the deployment to collect your first events.': {
      'zh-CN': '部署你的更改并访问部署，以采集首批事件。',
      'zh-TW': '部署你的變更並造訪部署，以採集第一批事件。',
    },
    "If you don't see data after 30 seconds, check for content blockers and try to navigate between pages on your site.": {
      'zh-CN': '若 30 秒后仍看不到数据，请检查内容拦截器，并尝试在站点内切换页面。',
      'zh-TW': '若 30 秒後仍看不到資料，請檢查內容封鎖器，並嘗試在網站內切換頁面。',
    },
    'For full examples and further reference, please refer to our': {
      'zh-CN': '完整示例与更多参考，请参阅我们的',
      'zh-TW': '完整範例與更多參考，請參閱我們的',
    },
    'Automatically generate a pull request with': {
      'zh-CN': '自动生成一个拉取请求，',
      'zh-TW': '自動產生一個拉取請求，',
    },
    'configured for your project — at no charge.': {
      'zh-CN': '已为你的项目配置，完全免费。',
      'zh-TW': '已為你的專案設定，完全免費。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
