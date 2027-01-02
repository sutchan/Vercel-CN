/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：模板库覆盖率回补
 * path: src/dict/coverage-templates.js
 * version: 0.47.8
 *
 * 取证来源：https://vercel.com/templates 公开页抓取（npm run collect -- --url /templates，2027-01-02），
 * 48 条待补候选里模板名与 `<模板名> thumbnail` 的 alt 占 42 条——模板名是产品名不译，
 * 只有后缀 `thumbnail` 该译，交给 dict/patterns-thumb.js 的规则统一处理；本文件只收 4 条整句描述。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    'Build a Slack knowledge assistant with eve. Connect company sources, get cited answers, save notes, and schedule recurring work.': {
      'zh-CN': '用 eve 构建 Slack 知识助手：接入公司内部资料、给出带引用的回答、保存笔记并安排周期性任务。',
      'zh-TW': '用 eve 建置 Slack 知識助理：接入公司內部資料、給出附引用的回答、儲存筆記並安排週期性任務。',
    },
    'Build an eve chat app with Next.js, browser-saved conversations, and password access. Add individual accounts when needed.': {
      'zh-CN': '用 Next.js 构建 eve 聊天应用，对话保存在浏览器本地，并支持密码访问；需要时可再增加独立账号。',
      'zh-TW': '用 Next.js 建置 eve 聊天應用程式，對話儲存在瀏覽器本機，並支援密碼存取；需要時可再加入獨立帳號。',
    },
    'Build an eve coding agent for Slack and GitHub that investigates bugs, edits code in Vercel Sandbox, and opens pull requests.': {
      'zh-CN': '构建面向 Slack 与 GitHub 的 eve 编码智能体：排查缺陷、在 Vercel Sandbox 中修改代码并提交拉取请求。',
      'zh-TW': '建置面向 Slack 與 GitHub 的 eve 編碼智慧代理：排查缺陷、在 Vercel Sandbox 中修改程式碼並提出提取請求。',
    },
    'Next.js template for building multi-tenant applications with the App Router and Redis.': {
      'zh-CN': '用 App Router 与 Redis 构建多租户应用的 Next.js 模板。',
      'zh-TW': '用 App Router 與 Redis 建置多租戶應用程式的 Next.js 範本。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
