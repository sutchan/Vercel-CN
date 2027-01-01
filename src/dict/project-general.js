/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：项目设置 · 通用（General）
 * path: src/dict/project-general.js
 * version: 0.45.28
 *
 * 覆盖项目设置通用页（/settings/general）中因内联链接 / 代码元素拆分或文案更新而漏译的部分：
 * 工具栏下拉值、工具栏提示长句与底部链接、自定义域名后缀标题 / 说明 / 价格、数据偏好开关与团队层级禁用提示。
 * 取证来源：用户提供的登录态截图（/sut/rust-fancyzones/settings/general）。
 * project-settings.js 已满 200 行上限，故按业务域另立模块；旧词条保留兼容旧页面。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 工具栏下拉值（team 为独立链接节点） ──
    'Default (controlled at the': { 'zh-CN': '默认（在', 'zh-TW': '預設（在' },
    'level)': { 'zh-CN': '层级控制）', 'zh-TW': '層級控制）' },

    // ── 工具栏提示长句（Chrome extension / toolbar in production 为链接） ──
    'or to enable the toolbar for that domain in the toolbar menu. Learn more about using the': {
      'zh-CN': '或在工具栏菜单中为该域名启用工具栏。了解如何使用',
      'zh-TW': '或在工具列選單中為該網域啟用工具列。進一步瞭解使用',
    },

    // ── 工具栏底部链接（Vercel Toolbar 为链接） ──
    'Learn more about the': { 'zh-CN': '了解', 'zh-TW': '進一步瞭解' },

    // ── 自定义域名后缀 ──
    'Custom Domain Suffix (formerly Preview Deployment Suffix)': {
      'zh-CN': '自定义域名后缀（原预览部署后缀）',
      'zh-TW': '自訂網域後綴（原預覽部署後綴）',
    },
    // 前接 .vercel.app 代码元素，整段为同一文本节点
    '. This setting allows you to choose your own custom domain in place of this suffix. This takes precedence over the team-level custom domain suffix.': {
      'zh-CN': '结尾。可在此选择自定义域名替代此后缀。此设置优先于团队层级的自定义域名后缀。',
      'zh-TW': '結尾。可在此選擇自訂網域取代此後綴。此設定優先於團隊層級的自訂網域後綴。',
    },
    'This takes precedence over the team-level custom domain suffix.': {
      'zh-CN': '此设置优先于团队层级的自定义域名后缀。',
      'zh-TW': '此設定優先於團隊層級的自訂網域後綴。',
    },
    // 价格被拆分为「for $100」与「per month」两个文本节点
    'for $100': { 'zh-CN': '费用 $100', 'zh-TW': '費用 $100' },

    // ── 数据偏好 ──
    // 弯引号变体（页面使用 U+2019）
    'Improve models with this project’s data': {
      'zh-CN': '使用此项目的数据改进模型',
      'zh-TW': '使用此專案的資料改進模型',
    },
    // Team Settings 为链接节点
    'Disabled globally at Team level. To manage, open': {
      'zh-CN': '已在团队层级全局禁用。如需管理，请打开',
      'zh-TW': '已在團隊層級全域停用。如需管理，請開啟',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
