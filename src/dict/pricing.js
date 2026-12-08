/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：定价页权益清单
 * path: src/dict-pricing.js
 * version: 0.45.2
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

    // ── Web Analytics 额度与定价文档表 ──
    'Included Events': { 'zh-CN': '已含事件', 'zh-TW': '已含事件' },
    'Additional Events': { 'zh-CN': '额外事件', 'zh-TW': '額外事件' },
    'Included Projects': { 'zh-CN': '已含项目', 'zh-TW': '已含專案' },
    'Reporting Window': { 'zh-CN': '报告窗口', 'zh-TW': '報告窗口' },
    'Properties on Custom Events': { 'zh-CN': '自定义事件属性', 'zh-TW': '自訂事件屬性' },
    'Metric': { 'zh-CN': '指标', 'zh-TW': '指標' },
    'Description': { 'zh-CN': '描述', 'zh-TW': '描述' },
    'Priced': { 'zh-CN': '计费', 'zh-TW': '計費' },
    'Optimize': { 'zh-CN': '优化', 'zh-TW': '最佳化' },
    'FAQ': { 'zh-CN': '常见问题', 'zh-TW': '常見問題' },
    'Billing information': { 'zh-CN': '账单信息', 'zh-TW': '帳單資訊' },
    'Pricing for Web Analytics': { 'zh-CN': 'Web Analytics 定价', 'zh-TW': 'Web Analytics 定價' },
    'Pro with Web Analytics Plus': { 'zh-CN': 'Pro + Web Analytics Plus', 'zh-TW': 'Pro + Web Analytics Plus' },
    'Web Analytics Plus add-on': { 'zh-CN': 'Web Analytics Plus 附加项', 'zh-TW': 'Web Analytics Plus 附加項' },
    'Manage and Optimize pricing': { 'zh-CN': '管理与优化定价', 'zh-TW': '管理與最佳化定價' },
    'None': { 'zh-CN': '无', 'zh-TW': '無' },
    'collected events': { 'zh-CN': '已采集事件', 'zh-TW': '已採集事件' },
    'custom event': { 'zh-CN': '自定义事件', 'zh-TW': '自訂事件' },
    'pause': { 'zh-CN': '暂停', 'zh-TW': '暫停' },
    'trial will end': { 'zh-CN': '试用将结束', 'zh-TW': '試用即將結束' },
    'manage and optimize Observability usage': { 'zh-CN': '管理与优化可观测性用量', 'zh-TW': '管理與最佳化可觀測性用量' },
    'send you notifications': { 'zh-CN': '向你发送通知', 'zh-TW': '向你傳送通知' },
    'set up Spend Management': { 'zh-CN': '设置支出管理', 'zh-TW': '設定支出管理' },
    'using a webhook': { 'zh-CN': '使用 Webhook', 'zh-TW': '使用 Webhook' },
    'will not pay for any additional usage': { 'zh-CN': '不会为任何额外用量付费', 'zh-TW': '不會為任何額外用量付費' },
    'Troubleshooting': { 'zh-CN': '故障排查', 'zh-TW': '疑難排解' },

    // ── Web Analytics 计费 / 试用说明句 ──
    'On every billing cycle, Hobby teams receive the included event allowance listed above.': {
      'zh-CN': '每个账单周期，爱好者团队均可获得上文所列的已含事件额度。',
      'zh-TW': '每個帳單週期，愛好者團隊均可獲得上文所列的已含事件額度。',
    },
    'The number of page views and custom events tracked': {
      'zh-CN': '已追踪的页面浏览量与自定义事件数量',
      'zh-TW': '已追蹤的頁面瀏覽量與自訂事件數量',
    },
    'Web Analytics are free for Hobby users within the usage limits detailed above.': {
      'zh-CN': '在上文所列用量限额内，Web Analytics 对爱好者用户免费。',
      'zh-TW': '在上文所列用量限額內，Web Analytics 對愛好者使用者免費。',
    },
    'Wait 7 days before Vercel will start collecting events again': {
      'zh-CN': '等待 7 天后 Vercel 才会重新开始采集事件',
      'zh-TW': '等待 7 天後 Vercel 才會重新開始採集事件',
    },
    'Upgrade to Pro to capture more events, send custom events, and access an extended reporting window.': {
      'zh-CN': '升级到 Pro 以采集更多事件、发送自定义事件，并使用更长的报告窗口。',
      'zh-TW': '升級至 Pro 以採集更多事件、傳送自訂事件，並使用更長的報告窗口。',
    },
    'You can sign up for Pro and start a trial using the button below.': {
      'zh-CN': '你可以通过下方按钮注册 Pro 并开始试用。',
      'zh-TW': '你可以透過下方按鈕註冊 Pro 並開始試用。',
    },
    'Experience Vercel Pro for free': { 'zh-CN': '免费体验 Vercel Pro', 'zh-TW': '免費體驗 Vercel Pro' },
    'Unlock the full potential of Vercel Pro during your 14-day trial with $20 in credits. Benefit from Pro features like team collaboration and enhanced analytics.': {
      'zh-CN': '在 14 天试用期内使用 $20 额度充分体验 Vercel Pro 的全部能力，享受团队协作、增强分析等 Pro 功能。',
      'zh-TW': '在 14 天試用期內使用 $20 額度充分體驗 Vercel Pro 的全部能力，享受團隊協作、增強分析等 Pro 功能。',
    },
    'Start your free Pro trial': { 'zh-CN': '开始免费 Pro 试用', 'zh-TW': '開始免費 Pro 試用' },
    'Note that while you will not be charged during the time of the trial, once the trial ends, you will be charged for the events collected during the trial': {
      'zh-CN': '请注意，试用期间不会收费，但试用结束后，将对试用期间采集的事件计费',
      'zh-TW': '請注意，試用期間不會收費，但試用結束後，將對試用期間採集的事件計費',
    },
    'Analytics data is not collected while your project is paused, but becomes accessible again once you upgrade to Pro.': {
      'zh-CN': '项目暂停期间不会采集分析数据，但升级到 Pro 后可重新访问。',
      'zh-TW': '專案暫停期間不會採集分析資料，但升級至 Pro 後可重新存取。',
    },
    'When enabled, all projects within the team have access to additional features.': {
      'zh-CN': '启用后，团队内所有项目均可使用额外功能。',
      'zh-TW': '啟用後，團隊內所有專案均可使用額外功能。',
    },
    'To upgrade to Web Analytics Plus:': { 'zh-CN': '升级到 Web Analytics Plus：', 'zh-TW': '升級至 Web Analytics Plus：' },
    "Hobby teams won't be billed beyond their allocation. Instead, collection will be paused after the 3 days grace period.": {
      'zh-CN': '爱好者团队不会超出额度计费；超过后，经过 3 天宽限期将暂停采集。',
      'zh-TW': '愛好者團隊不會超出額度計費；超出後，經過 3 天寬限期將暫停採集。',
    },
    'Pro and Enterprise teams will be billed per collected event.': {
      'zh-CN': 'Pro 与企业版团队按已采集事件逐条计费。',
      'zh-TW': 'Pro 與企業版團隊按已採集事件逐條計費。',
    },

    // ── Web Analytics 开始使用三步引导 ──
    'To start counting visitors and page views, follow these steps.': {
      'zh-CN': '要开始统计访客与页面浏览量，请按以下步骤操作。',
      'zh-TW': '要開始統計訪客與頁面瀏覽量，請依照以下步驟操作。',
    },
    'Install our package': { 'zh-CN': '安装我们的包', 'zh-TW': '安裝我們的套件' },
    'Start by installing @vercel/analytics in your existing project.': {
      'zh-CN': '先在现有项目中安装 @vercel/analytics。',
      'zh-TW': '先在現有專案中安裝 @vercel/analytics。',
    },
    'Add the React component': { 'zh-CN': '添加 React 组件', 'zh-TW': '新增 React 元件' },
    "Import and use the <Analytics> React component into your app's layout.": {
      'zh-CN': '在应用布局中导入并使用 <Analytics> React 组件。',
      'zh-TW': '在應用程式版面配置中匯入並使用 <Analytics> React 元件。',
    },
    'For full examples and further reference, please refer to our Documentation.': {
      'zh-CN': '完整示例与更多参考，请参阅我们的文档。',
      'zh-TW': '完整範例與更多參考，請參閱我們的文件。',
    },
    'Deploy & Visit your Site': { 'zh-CN': '部署并访问你的站点', 'zh-TW': '部署並造訪你的網站' },
    'Deploy your changes and visit the deployment to collect your page views.': {
      'zh-CN': '部署你的更改并访问部署，以采集页面浏览量。',
      'zh-TW': '部署你的變更並造訪部署，以採集頁面瀏覽量。',
    },
    "If you don't see data after 30 seconds, please check for content blockers and try to navigate between pages on your site.": {
      'zh-CN': '若 30 秒后仍看不到数据，请检查内容拦截器，并尝试在站点内切换页面。',
      'zh-TW': '若 30 秒後仍看不到資料，請檢查內容封鎖器，並嘗試在網站內切換頁面。',
    },

    // ── CDN 页说明与升级引导 ──
    "Manage Vercel's global Content Delivery Network.": {
      'zh-CN': '管理 Vercel 全球内容分发网络。',
      'zh-TW': '管理 Vercel 全球內容傳遞網路。',
    },
    'Increase request limits by upgrading to Pro.': {
      'zh-CN': '升级到 Pro 以提高请求额度。',
      'zh-TW': '升級至 Pro 以提高請求額度。',
    },

    // ── Caches 缓存管理页 ──
    'Caches': { 'zh-CN': '缓存', 'zh-TW': '快取' },
    'Review Cache Order': { 'zh-CN': '查看缓存顺序', 'zh-TW': '檢視快取順序' },
    'Purge Cache': { 'zh-CN': '清除缓存', 'zh-TW': '清除快取' },
    'History': { 'zh-CN': '历史记录', 'zh-TW': '歷史記錄' },
    'Cache Tag': { 'zh-CN': '缓存标签', 'zh-TW': '快取標籤' },
    'Source Image': { 'zh-CN': '原始图片', 'zh-TW': '原始圖片' },
    'All content': { 'zh-CN': '全部内容', 'zh-TW': '全部內容' },
    'Purge': { 'zh-CN': '清除', 'zh-TW': '清除' },
    'Vercel caches pages, API responses, and static assets in Vercel Regions close to users to improve performance.': { 'zh-CN': 'Vercel 将页面、API 响应和静态资源缓存在靠近用户的 Vercel 区域，以提升性能。', 'zh-TW': 'Vercel 會將頁面、API 回應和靜態資源快取在靠近使用者的 Vercel 區域，以提升效能。' },
    "Review the cache diagram to learn how Vercel's cache layers work together.": { 'zh-CN': '查看缓存示意图，了解 Vercel 的各缓存层如何协同工作。', 'zh-TW': '檢視快取圖示，了解 Vercel 的各快取層如何協同運作。' },
    'No runtime cache activity in the selected time period': { 'zh-CN': '所选时段内暂无运行时缓存活动。', 'zh-TW': '所選時段內尚無執行階段快取活動。' },
    "Programmatically purge Vercel's caches to force fresh data on the next request.": { 'zh-CN': '通过编程方式清除 Vercel 缓存，以在下次请求时强制获取最新数据。', 'zh-TW': '以程式設計方式清除 Vercel 快取，以便下次請求時強制取得最新資料。' },
    'Which content do you want to purge?': { 'zh-CN': '你想清除哪些内容？', 'zh-TW': '你想清除哪些內容？' },
    'Cached responses associated with a specific user-defined tag.': { 'zh-CN': '与特定用户自定义标签关联的缓存响应。', 'zh-TW': '與特定使用者自訂標籤關聯的快取回應。' },
    'Image optimization transformed images based on original source image URL.': { 'zh-CN': '基于原始图片 URL 经图像优化转换后的图片。', 'zh-TW': '依原始圖片 URL 經圖像最佳化轉換後的圖片。' },
    'Purge all cached data and force revalidation across this entire project.': { 'zh-CN': '清除所有缓存数据，并强制对整个项目重新验证。', 'zh-TW': '清除所有快取資料，並強制對整個專案重新驗證。' },
  });
})((window.VercelCN = window.VercelCN || {}));
