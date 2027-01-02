/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：智能体产品页覆盖率回补
 * path: src/dict/coverage-agent2.js
 * version: 0.47.16
 *
 * 取证来源：npm run collect -- --url /agent（2027-01-02，新增公开页）
 * 该页是 Vercel Agent 的营销落地页，含演示对话、FAQ 与操作按钮；整句逐条收录，
 * 时间戳（`6:51 PM`）、commit 哈希、文件名、人名由 no-translate 分类归档，不入本文件。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 首屏 ──
    'AI that answers questions, investigates production issues, takes approved actions, and reviews code. Available anywhere you work.': {
      'zh-CN': '能回答问题、排查生产问题、执行已批准操作并审查代码的 AI。在你工作的任何地方都可用。',
      'zh-TW': '能回答問題、排查生產問題、執行已批准操作並審查程式碼的 AI。在你工作的任何地方都可用。',
    },
    'Agent turns every request into a visible plan you explicitly approve, adjust, or stop. It works as an extension of your team, inside the boundaries you set.': {
      'zh-CN': '智能体会把每个请求变成一份可见的计划，由你明确批准、调整或中止。它像团队的延伸，在你设定的边界内工作。',
      'zh-TW': '智慧代理會把每個請求變成一則可見的計畫，由你明確批准、調整或中止。它像團隊的延伸，在你設定的邊界內工作。',
    },
    'Production issues, resolved before you touch them': {
      'zh-CN': '生产问题，在你动手之前就已解决',
      'zh-TW': '生產問題，在你動手之前就已解決',
    },
    'Human-in-the-loop, always': { 'zh-CN': '始终人在回路', 'zh-TW': '始終人在迴路' },
    'Operate with confidence': { 'zh-CN': '放心运营', 'zh-TW': '放心營運' },
    'Agent Investigation': { 'zh-CN': '智能体调查', 'zh-TW': '智慧代理調查' },
    'Diagnose issues faster': { 'zh-CN': '更快诊断问题', 'zh-TW': '更快診斷問題' },
    'Code alongside your team': { 'zh-CN': '与你的团队并肩写代码', 'zh-TW': '與你的團隊並肩寫程式' },
    'Cost-saving code changes': { 'zh-CN': '节省成本的代码改动', 'zh-TW': '節省成本的程式碼改動' },
    'Signal-to-noise reduction': { 'zh-CN': '降低噪声', 'zh-TW': '降低雜訊' },
    'Vercel in your conversations': { 'zh-CN': '对话里的 Vercel', 'zh-TW': '對話裡的 Vercel' },
    'Scoped, fine-grained access': { 'zh-CN': '范围受限的细粒度访问', 'zh-TW': '範圍受限的細粒度存取' },
    'Review requested actions before approving': {
      'zh-CN': '批准前先审查所请求的操作',
      'zh-TW': '批准前先審查所請求的操作',
    },
    'Confident approvals start with context': {
      'zh-CN': '有把握的批准从上下文开始',
      'zh-TW': '有把握的批准從脈絡開始',
    },

    // ── 能力细节段落 ──
    'Investigates alerts, logs, metrics, deployments, and build output to separate real incidents from routine activity.': {
      'zh-CN': '调查告警、日志、指标、部署与构建输出，把真实事件与日常活动区分开。',
      'zh-TW': '調查告警、日誌、指標、部署與建置輸出，把真實事件與日常活動區分開。',
    },
    'Correlates evidence across your stack to pinpoint the exact line, dependency, or configuration behind the failure.': {
      'zh-CN': '跨整个技术栈关联证据，精确定位失败背后的具体代码行、依赖或配置。',
      'zh-TW': '跨整個技術堆疊關聯證據，精確定位失敗背後的具體程式碼行、相依性或設定。',
    },
    'Every production issue becomes a complete investigation, helping your team move from alert to resolution faster with less manual debugging.': {
      'zh-CN': '每个生产问题都会变成一次完整调查，帮助团队更快从告警走到解决，更少手工排查。',
      'zh-TW': '每個生產問題都會變成一次完整調查，幫助團隊更快從告警走到解決，更少手動除錯。',
    },
    'Hand a decision to the agent and it drafts a plan for your approval: roll back deployments, update configuration, and act from the same platform that runs your apps.': {
      'zh-CN': '把决定交给智能体，它会起草一份计划供你批准：回滚部署、更新配置，并在运行你应用的同一平台上执行。',
      'zh-TW': '把決定交給智慧代理，它會起草一則計畫供你批准：回復部署、更新設定，並在執行你應用的同一平台上執行。',
    },
    'It generates patches, runs them in secure Sandboxes, and executes your real builds, tests, and linters. Only validated suggestions appear in your PR.': {
      'zh-CN': '它会生成补丁，在安全沙箱中运行，并执行你真实的构建、测试与代码检查。只有验证通过的建议才会出现在你的 PR 中。',
      'zh-TW': '它會生成補丁，在安全沙箱中執行，並執行你真實的建置、測試與程式碼檢查。只有驗證通過的建議才會出現在你的 PR 中。',
    },
    'Validates the fix in a Sandbox before opening a PR or queueing a redeploy for your approval.': {
      'zh-CN': '在打开 PR 或排队等待你批准重新部署之前，先在沙箱中验证修复。',
      'zh-TW': '在開啟 PR 或排入佇列等待你批准重新部署之前，先在沙箱中驗證修復。',
    },
    'Sandboxed execution keeps experimentation safe, and any impactful change only goes live with your explicit approval.': {
      'zh-CN': '沙箱执行让试验安全可控，任何有影响的改动只有经你明确批准才会生效。',
      'zh-TW': '沙箱執行讓試驗安全可控，任何有影響的改動只有經你明確批准才會生效。',
    },
    'Update or build a feature, make fixes for failing builds and CI, review PRs, turn a decision into a tested pull request.': {
      'zh-CN': '更新或实现功能、修复失败的构建与 CI、审查 PR，把一项决定变成经过测试的拉取请求。',
      'zh-TW': '更新或實作功能、修復失敗的建置與 CI、審查 PR，把一項決定變成經過測試的拉取請求。',
    },
    'Permissions are tailored to your specific request, limited to the relevant teams, projects, and tools, and nothing more.': {
      'zh-CN': '权限按你的具体请求定制，仅限相关的团队、项目与工具，不涉其他。',
      'zh-TW': '權限依你的具體請求量身打造，僅限相關的團隊、專案與工具，不涉其他。',
    },
    'Ask about an incident and the agent answers in the thread, with insight into your deployments, logs, metrics, and usage.': {
      'zh-CN': '在会话中询问某个事件，智能体会结合你的部署、日志、指标与用量给出解答。',
      'zh-TW': '在會話中詢問某個事件，智慧代理會結合你的部署、日誌、指標與用量給出解答。',
    },
    'Detects unexpected changes in spend, separating normal usage patterns from issues that deserve attention.': {
      'zh-CN': '检测费用的意外变化，把正常用量模式与值得关注的问题区分开。',
      'zh-TW': '偵測費用的意外變化，把正常用量模式與值得關注的問題區分開。',
    },
    "Infrastructure costs shouldn't be a mystery. Agent helps you understand where your bill comes from, why it changed, and where you can optimize spend before it becomes a problem.": {
      'zh-CN': '基础设施成本不该是个谜。智能体帮你弄清账单从哪来、为什么变化，以及在哪里可以在成为问题前优化开支。',
      'zh-TW': '基礎設施成本不該是個謎。智慧代理幫你弄清帳單從哪來、為什麼變化，以及在哪裡可以在成為問題前最佳化開支。',
    },
    'Identifies inefficient code paths and proposes PRs that reduce unnecessary infrastructure costs.': {
      'zh-CN': '识别低效的代码路径，并提交可减少不必要基础设施成本的 PR。',
      'zh-TW': '辨識低效的程式碼路徑，並提交可減少不必要基礎設施成本的 PR。',
    },
    "Know exactly what's driving your bill": {
      'zh-CN': '搞清到底是什么在推高你的账单',
      'zh-TW': '搞清到底是什麼在推高你的帳單',
    },
    'Validated fix, ready to ship': { 'zh-CN': '已验证的修复，可以发布', 'zh-TW': '已驗證的修復，可以發布' },
    'Verify on preview': { 'zh-CN': '在预览环境验证', 'zh-TW': '在預覽環境驗證' },
    'View full analysis': { 'zh-CN': '查看完整分析', 'zh-TW': '查看完整分析' },
    'Root-cause analysis': { 'zh-CN': '根因分析', 'zh-TW': '根因分析' },
    'Anomaly detection': { 'zh-CN': '异常检测', 'zh-TW': '異常偵測' },
    'Investigating': { 'zh-CN': '正在调查', 'zh-TW': '正在調查' },
    'Reasoning': { 'zh-CN': '推理过程', 'zh-TW': '推理過程' },
    'Worked with 2 tools': { 'zh-CN': '使用了 2 个工具', 'zh-TW': '使用了 2 個工具' },
    'Build Failed': { 'zh-CN': '构建失败', 'zh-TW': '建置失敗' },
    'Build output shows cloning': { 'zh-CN': '构建输出显示克隆', 'zh-TW': '建置輸出顯示複製' },

    // ── 演示对话与操作 ──
    'Approve': { 'zh-CN': '批准', 'zh-TW': '批准' },
    'Approve Plan': { 'zh-CN': '批准计划', 'zh-TW': '批准計畫' },
    'Cancel Plan': { 'zh-CN': '取消计划', 'zh-TW': '取消計畫' },
    'Approving authorizes Agent to act and is billed on demand.': {
      'zh-CN': '批准即授权智能体执行，并按用量计费。',
      'zh-TW': '批准即授權智慧代理執行，並按用量計費。',
    },
    'Ask a follow-up…': { 'zh-CN': '继续追问…', 'zh-TW': '繼續追問…' },
    'Ask anything...': { 'zh-CN': '随便问点什么…', 'zh-TW': '隨便問點什麼…' },
    'Mention': { 'zh-CN': '提及', 'zh-TW': '提及' },
    'Replay': { 'zh-CN': '重放', 'zh-TW': '重播' },
    'Replay approval animation': { 'zh-CN': '重放批准动画', 'zh-TW': '重播批准動畫' },
    'Requested access': { 'zh-CN': '已请求访问权限', 'zh-TW': '已請求存取權限' },
    'Requesting access': { 'zh-CN': '正在请求访问权限', 'zh-TW': '正在請求存取權限' },
    'Purge the CDN cache': { 'zh-CN': '清除 CDN 缓存', 'zh-TW': '清除 CDN 快取' },
    'Please purge CDN cache for vercel-site': {
      'zh-CN': '请为 vercel-site 清除 CDN 缓存',
      'zh-TW': '請為 vercel-site 清除 CDN 快取',
    },
    "I'll confirm the current cache-purge command shape, then request approval to purge": {
      'zh-CN': '我会先确认当前缓存清除命令的形式，然后请求批准执行清除',
      'zh-TW': '我會先確認目前快取清除指令的形式，然後請求批准執行清除',
    },
    'Cache inventory response': { 'zh-CN': '缓存库存响应', 'zh-TW': '快取庫存回應' },
    'Cache the inventory result per session with a short TTL, so repeat renders read from cache.': {
      'zh-CN': '按会话把库存结果缓存一小段时间（TTL），让重复渲染直接读缓存。',
      'zh-TW': '按工作階段把庫存結果快取一小段時間（TTL），讓重複渲染直接讀快取。',
    },
    'Debounce inventory check': { 'zh-CN': '为库存检查加防抖', 'zh-TW': '為庫存檢查加防抖' },
    'Fix checkout latency regression': { 'zh-CN': '修复结账延迟回归', 'zh-TW': '修復結帳延遲回歸' },
    'Checkout: recover stalled cart sessions during peak traffic': {
      'zh-CN': '结账：在流量高峰恢复停滞的购物车会话',
      'zh-TW': '結帳：在流量高峰恢復停滯的購物車工作階段',
    },
    'Clone acme/storefront at the current PR branch, locate the cart update handler, and debounce the inventory call so it fires once per cart change.': {
      'zh-CN': '在当前 PR 分支克隆 acme/storefront，定位购物车更新处理函数，并对库存调用做防抖，使每次购物车变更只触发一次。',
      'zh-TW': '在目前 PR 分支複製 acme/storefront，定位購物車更新處理函式，並對庫存呼叫做防抖，使每次購物車變更只觸發一次。',
    },
    'Publish the change to a preview deployment and confirm p95 checkout latency returns to baseline.': {
      'zh-CN': '把改动发布到预览部署，并确认结账 p95 延迟回到基线。',
      'zh-TW': '把改動發布到預覽部署，並確認結帳 p95 延遲回到基準線。',
    },
    'Authorize Vercel Agent to execute this plan for the Acme team.': {
      'zh-CN': '授权 Vercel 智能体为 Acme 团队执行此计划。',
      'zh-TW': '授權 Vercel 智慧代理為 Acme 團隊執行此計畫。',
    },
    'Confirm the vercel-site project': { 'zh-CN': '确认 vercel-site 项目', 'zh-TW': '確認 vercel-site 專案' },
    'GitHub repository cloning failed before the acme-store build began.': {
      'zh-CN': 'acme-store 构建开始前，GitHub 仓库克隆失败。',
      'zh-TW': 'acme-store 建置開始前，GitHub 儲存庫複製失敗。',
    },
    'GitHub: acme/storefront — Write Pull Requests': {
      'zh-CN': 'GitHub：acme/storefront — 写入拉取请求',
      'zh-TW': 'GitHub：acme/storefront — 寫入拉取請求',
    },
    'Vercel Token Rate plus provider inference costs.': {
      'zh-CN': 'Vercel 令牌费率加上提供商推理成本。',
      'zh-TW': 'Vercel 權杖費率加上供應商推理成本。',
    },

    // ── FAQ ──
    'Does it require a seat license?': { 'zh-CN': '是否需要席位授权？', 'zh-TW': '是否需要席位授權？' },
    'No. Available to all members of your team on Pro and Enterprise plans.': {
      'zh-CN': '不需要。Pro 与 Enterprise 套餐的所有团队成员均可使用。',
      'zh-TW': '不需要。Pro 與 Enterprise 方案的所有團隊成員皆可使用。',
    },
    'Does it train on my code?': { 'zh-CN': '会用我的代码训练吗？', 'zh-TW': '會用我的程式碼訓練嗎？' },
    "Vercel Agent never trains on customer code if your Vercel Team's data sharing settings are set to 'off' or you are on an Enterprise plan.": {
      'zh-CN': '如果你的 Vercel 团队数据共享设置为「关闭」，或你使用 Enterprise 套餐，Vercel 智能体绝不会用客户代码训练。',
      'zh-TW': '如果你的 Vercel 團隊資料共享設定為「關閉」，或你使用 Enterprise 方案，Vercel 智慧代理絕不會用客戶程式碼訓練。',
    },
    'Does it work with my framework?': { 'zh-CN': '支持我的框架吗？', 'zh-TW': '支援我的框架嗎？' },
    "Yes. It's tuned for popular frameworks like Next.js, React, Nuxt, Svelte, but not limited to those.": {
      'zh-CN': '支持。它针对 Next.js、React、Nuxt、Svelte 等主流框架调优，但不限于这些。',
      'zh-TW': '支援。它針對 Next.js、React、Nuxt、Svelte 等主流框架調校，但不限於這些。',
    },
    'How is it priced?': { 'zh-CN': '如何计费？', 'zh-TW': '如何計費？' },
    'How does Vercel Agent validate improvements?': {
      'zh-CN': 'Vercel 智能体如何验证改进？',
      'zh-TW': 'Vercel 智慧代理如何驗證改進？',
    },
    'Where can I access Vercel Agent?': {
      'zh-CN': '在哪里可以使用 Vercel 智能体？',
      'zh-TW': '在哪裡可以使用 Vercel 智慧代理？',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
