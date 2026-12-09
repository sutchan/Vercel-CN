/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：路由规则（Routing Rules）
 * path: src/dict/routing.js
 * version: 0.45.4
 *
 * CDN 边缘路由规则页：页面说明、路由顺序提示条、路由用量、搜索占位、新建按钮与空态长句。
 */
((ns) => {
  'use strict';

  ns.dictionary.add(
    {
      'Manage CDN routing rules that execute at the edge. These rules override any rules defined in the deployment.': {
        'zh-CN': '管理在边缘执行的 CDN 路由规则。这些规则会覆盖部署中定义的任何规则。',
        'zh-TW': '管理在邊緣執行的 CDN 路由規則。這些規則會覆寫部署中定義的任何規則。',
      },
      'View the full routing order to understand how routing rules are evaluated.': {
        'zh-CN': '查看完整的路由顺序，了解路由规则是如何被评估的。',
        'zh-TW': '檢視完整的路由順序，了解路由規則是怎麼被評估的。',
      },
      'Search by name, description, or path...': {
        'zh-CN': '按名称、描述或路径搜索...',
        'zh-TW': '依名稱、描述或路徑搜尋...',
      },
      'Create Route': { 'zh-CN': '创建路由', 'zh-TW': '新增路由' },
      'No Routing Rules': { 'zh-CN': '暂无路由规则', 'zh-TW': '尚無路由規則' },
      'There are no routes defined yet for this project. Get started by creating a route and defining your traffic rules.': {
        'zh-CN': '此项目尚未定义任何路由。先创建一条路由并设置流量规则即可开始。',
        'zh-TW': '此專案尚未定義任何路由。先建立一條路由並設定流量規則即可開始。',
      },
    },
    [
      {
        test: /^Routes usage: (\d+) of (\d+)$/i,
        'zh-CN': '路由用量：$1 / $2',
        'zh-TW': '路由用量：$1 / $2',
      },
    ]
  );
})((window.VercelCN = window.VercelCN || {}));
