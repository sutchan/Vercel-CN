/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：项目设置 · 项目成员（Project Members）
 * path: src/dict/project-members.js
 * version: 0.45.24
 *
 * 覆盖项目成员页的分配项目角色说明、表单标签与项目角色下拉选项。
 * 取证来源：用户提供的登录态截图（/sut/github-cn/settings/project-members）。
 * 术语对齐 nav.js / console.js：Viewer = 查看者 / 檢視者，Access Groups = 访问组 / 存取群組，
 * Developer = 开发者 / 開發者，Contributor = 贡献者 / 貢獻者。
 * 除整句外，同时覆盖链接（Team settings / Developer / Contributor）拆分后的文本片段。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 页面说明 ──
    'Manage and assign roles on this project. Team members can be managed from Team settings.': {
      'zh-CN': '管理并分配此项目的角色。团队成员可在团队设置中管理。',
      'zh-TW': '管理並指派此專案的角色。團隊成員可在團隊設定中管理。',
    },
    'Manage and assign roles on this project. Team members can be managed from': {
      'zh-CN': '管理并分配此项目的角色。团队成员管理请前往',
      'zh-TW': '管理並指派此專案的角色。團隊成員管理請前往',
    },

    // ── 分配项目角色区块 ──
    'Assign project role': { 'zh-CN': '分配项目角色', 'zh-TW': '指派專案角色' },
    'Team members with the Developer or Contributor role can have Project Roles assigned. You can also map Access Groups to this project and invite new team members with access to only this project as Contributors.': {
      'zh-CN': '拥有开发者或贡献者角色的团队成员可被分配项目角色。你还可以将访问组映射到该项目，并以贡献者身份邀请仅可访问此项目的新团队成员。',
      'zh-TW': '擁有開發者或貢獻者角色的團隊成員可被指派專案角色。你還可以將存取群組對應到此專案，並以貢獻者身分邀請僅可存取此專案的新團隊成員。',
    },
    // 链接拆分片段：Developer / Contributor 为独立链接，前后文本节点单独匹配
    'Team members with the': { 'zh-CN': '拥有', 'zh-TW': '擁有' },
    'or': { 'zh-CN': '或', 'zh-TW': '或' },
    'role can have Project Roles assigned. You can also map Access Groups to this project and invite new team members with access to only this project as Contributors.': {
      'zh-CN': '角色的团队成员可被分配项目角色。你还可以将访问组映射到该项目，并以贡献者身份邀请仅可访问此项目的新团队成员。',
      'zh-TW': '角色的團隊成員可被指派專案角色。你還可以將存取群組對應到此專案，並以貢獻者身分邀請僅可存取此專案的新團隊成員。',
    },

    // ── 表单标签与项目角色下拉 ──
    'Team Member, Access Group or Email': {
      'zh-CN': '团队成员、访问组或邮箱',
      'zh-TW': '團隊成員、存取群組或電子郵件',
    },
    'Project Role': { 'zh-CN': '项目角色', 'zh-TW': '專案角色' },
    'Project Viewer': { 'zh-CN': '项目查看者', 'zh-TW': '專案檢視者' },
  });
})((window.VercelCN = window.VercelCN || {}));
