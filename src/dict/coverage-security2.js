/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：安全页覆盖率回补 · 第二轮
 * path: src/dict/coverage-security2.js
 * version: 0.47.6
 *
 * 取证来源：https://vercel.com/security 公开页抓取（npm run collect -- --url /security，2027-01-02），
 * 73 条待补候选里只收界面文案。认证与合规名（SOC 2、ISO 27001、ISO 42001、PCI DSS、HIPAA、GDPR、
 * DPF、OWASP Top 10、OIDC Federation、S3）、厂商名（Datadog、Splunk、Socket、Arcjet、Snyk、Wiz、
 * Panther）、SDK / 框架名与示例域名 / 文件名（churn.ipynb、churn.vercel.app、SYN3TM.）一律不收。
 * `X certification` 这类组合式 aria-label 由 dict/patterns-cert.js 的动态规则统一处理。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    'pull our latest customer export from Snowflake, install the Python packages you need, run a churn analysis, and build a dashboard.': {
      'zh-CN': '从 Snowflake 拉取我们最新的客户导出数据，安装你需要的 Python 包，运行流失分析，并构建看板。',
      'zh-TW': '從 Snowflake 取得我們最新的客戶匯出資料，安裝你需要的 Python 套件，執行流失分析，並建置儀表板。',
    },
    // ── 风险等级标签（安全评审表格里成列出现）──
    'High': { 'zh-CN': '高', 'zh-TW': '高' },
    'Critical': { 'zh-CN': '严重', 'zh-TW': '嚴重' },
    'Bot': { 'zh-CN': '机器人', 'zh-TW': '機器人' },
    'abnormal': { 'zh-CN': '异常', 'zh-TW': '異常' },

    // ── 区块标题与入口 ──
    'Vercel Security Review': { 'zh-CN': 'Vercel 安全审查', 'zh-TW': 'Vercel 安全審查' },
    'subprocessors page': { 'zh-CN': '子处理商页面', 'zh-TW': '子處理商頁面' },
    'Build a customer portal with sign-in and payments': {
      'zh-CN': '构建带登录与支付的客户门户',
      'zh-TW': '建置含登入與付款的客戶入口網站',
    },
    'What infrastructure does Vercel use?': { 'zh-CN': 'Vercel 使用什么基础设施？', 'zh-TW': 'Vercel 使用什麼基礎設施？' },

    // ── FAQ 答句：页面把 <a> 内联在句中，抓取时被切成前后两段，逐段独立成立才收 ──
    'Yes, a list of our current subprocessors can be found on our': {
      'zh-CN': '有，当前子处理商清单见我们的',
      'zh-TW': '有，目前子處理商清單見我們的',
    },
    'Yes, Vercel is certified under the DPF. Our public listing is available at': {
      'zh-CN': '是的，Vercel 已通过 DPF 认证。公开条目见',
      'zh-TW': '是的，Vercel 已通過 DPF 認證。公開條目見',
    },
    'Yes. Data is encrypted at rest (AES-256) and in transit': {
      'zh-CN': '是的。数据在静态存储（AES-256）与传输过程中均已加密',
      'zh-TW': '是的。資料在靜態儲存（AES-256）與傳輸過程中均已加密',
    },
    'Yes. Every plan supports': { 'zh-CN': '是的。所有套餐均支持', 'zh-TW': '是的。所有方案均支援' },
    'Yes. Vercel has a public HackerOne bug bounty program that rewards researchers for finding and reporting security vulnerabilities. To report a vulnerability, please submit through our': {
      'zh-CN':
        '是的。Vercel 有公开的 HackerOne 漏洞赏金计划，奖励发现并上报安全漏洞的研究者。如需上报漏洞，请通过我们的',
      'zh-TW':
        '是的。Vercel 有公開的 HackerOne 漏洞賞金計畫，獎勵發現並回報安全漏洞的研究者。如需回報漏洞，請透過我們的',
    },
    'risks. This feature is available on Enterprise plans.': {
      'zh-CN': '风险。此功能仅在 Enterprise 套餐中提供。',
      'zh-TW': '風險。此功能僅在 Enterprise 方案中提供。',
    },
    'is interpolated into the query. Pass it as a parameter so it can’t run as SQL.': {
      'zh-CN': '被拼接进查询。请改为参数传入，避免它被当作 SQL 执行。',
      'zh-TW': '被拼接進查詢。請改為參數傳入，避免它被當作 SQL 執行。',
    },
    'Vercel flags a SQL injection vulnerability on a pull request and replaces the query built from user input with a parameterized query.': {
      'zh-CN': 'Vercel 在拉取请求上标记 SQL 注入漏洞，并把由用户输入拼接的查询替换为参数化查询。',
      'zh-TW': 'Vercel 在提取請求上標記 SQL 注入漏洞，並把由使用者輸入拼接的查詢替換為參數化查詢。',
    },
    'Vercel.com uses Azure CosmosDB to store and globally replicate data, which is different than our CDN. This is an additional step taken to ensure uptime for applications on our platform.': {
      'zh-CN':
        'Vercel.com 使用 Azure CosmosDB 存储并在全球复制数据，这与我们的 CDN 是两套体系。这是为保障平台上应用可用性而额外采取的一步。',
      'zh-TW':
        'Vercel.com 使用 Azure CosmosDB 儲存並在全球複製資料，這與我們的 CDN 是兩套體系。這是為保障平台上應用程式可用性而額外採取的一步。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
