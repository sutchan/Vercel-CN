/**
 * 翻译抽样用例（第 15 部分：安全页覆盖率回补 · 第二轮）
 * path: scripts/samples-security2.mjs
 * version: 0.47.6
 *
 * 由 scripts/samples.mjs 聚合导出；覆盖 dict/coverage-security2 的风险等级标签、FAQ 答句片段与
 * dict/patterns-cert 的 `<认证名> certification` 规则（含认证名原样保留的边界）。
 */
export const SAMPLES_SECURITY2 = [
  ['pull our latest customer export from Snowflake, install the Python packages you need, run a churn analysis, and build a dashboard.', 'zh-CN', '从 Snowflake 拉取我们最新的客户导出数据，安装你需要的 Python 包，运行流失分析，并构建看板。'],
  ['High', 'zh-CN', '高'],
  ['Critical', 'zh-CN', '严重'],
  ['Critical', 'zh-TW', '嚴重'],
  ['Bot', 'zh-CN', '机器人'],
  ['abnormal', 'zh-TW', '異常'],
  ['Vercel Security Review', 'zh-CN', 'Vercel 安全审查'],
  ['subprocessors page', 'zh-CN', '子处理商页面'],
  ['subprocessors page', 'zh-TW', '子處理商頁面'],
  ['Build a customer portal with sign-in and payments', 'zh-CN', '构建带登录与支付的客户门户'],
  ['Build a customer portal with sign-in and payments', 'zh-TW', '建置含登入與付款的客戶入口網站'],
  ['What infrastructure does Vercel use?', 'zh-CN', 'Vercel 使用什么基础设施？'],
  ['Yes, a list of our current subprocessors can be found on our', 'zh-CN', '有，当前子处理商清单见我们的'],
  ['Yes, a list of our current subprocessors can be found on our', 'zh-TW', '有，目前子處理商清單見我們的'],
  ['Yes, Vercel is certified under the DPF. Our public listing is available at', 'zh-CN', '是的，Vercel 已通过 DPF 认证。公开条目见'],
  ['Yes. Data is encrypted at rest (AES-256) and in transit', 'zh-TW', '是的。資料在靜態儲存（AES-256）與傳輸過程中均已加密'],
  ['Yes. Every plan supports', 'zh-CN', '是的。所有套餐均支持'],
  ['Yes. Every plan supports', 'zh-TW', '是的。所有方案均支援'],
  ['risks. This feature is available on Enterprise plans.', 'zh-TW', '風險。此功能僅在 Enterprise 方案中提供。'],
  ['is interpolated into the query. Pass it as a parameter so it can’t run as SQL.', 'zh-CN', '被拼接进查询。请改为参数传入，避免它被当作 SQL 执行。'],
  ['Vercel flags a SQL injection vulnerability on a pull request and replaces the query built from user input with a parameterized query.', 'zh-TW', 'Vercel 在提取請求上標記 SQL 注入漏洞，並把由使用者輸入拼接的查詢替換為參數化查詢。'],

  // `<认证名> certification` 规则：认证名原样保留
  ['SOC 2 certification', 'zh-CN', 'SOC 2 认证'],
  ['ISO 27001 certification', 'zh-CN', 'ISO 27001 认证'],
  ['PCI DSS certification', 'zh-TW', 'PCI DSS 認證'],
  ['DPF certification', 'zh-TW', 'DPF 認證'],
  // 边界：整句不得被当认证名
  ['We finished the certification', 'zh-CN', null],
];
