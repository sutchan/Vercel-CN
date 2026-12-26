/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：项目设置 · 追踪（Tracing）
 * path: src/dict/tracing.js
 * version: 0.45.23
 *
 * 覆盖项目设置 Tracing 页：采样与收集说明、空态、按环境或路径前缀设置采样率与添加采样规则按钮。
 * 取证来源：用户提供的登录态截图（/sut/github-cn/settings/tracing）。
 * 术语对齐 src/dict/observe.js：Traces = 追踪记录 / 追蹤紀錄，Sampling = 采样 / 取樣。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    'Configure how traces are sampled and collected for this project.': {
      'zh-CN': '配置此项目的追踪记录如何采样与收集。',
      'zh-TW': '設定此專案的追蹤紀錄如何取樣與收集。',
    },
    'No sampling rules configured': {
      'zh-CN': '未配置采样规则',
      'zh-TW': '尚未設定取樣規則',
    },
    'Configure rules to set sampling rates by environment or path prefix.': {
      'zh-CN': '配置规则，按环境或路径前缀设置采样率。',
      'zh-TW': '設定規則，依環境或路徑前綴設定取樣率。',
    },
    'Add Sampling Rule': {
      'zh-CN': '添加采样规则',
      'zh-TW': '新增取樣規則',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
