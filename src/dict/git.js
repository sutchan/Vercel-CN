/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：项目设置 · Git
 * path: src/dict/git.js
 * version: 0.45.21
 *
 * 覆盖项目设置 Git 页（Connected Git Repository / Git Commits / Git LFS / Deploy Hooks）：
 * 已连接仓库标题与说明、代码与安全审查卡片、Git 提交状态开关、LFS 说明、部署钩子空态与创建表单。
 * 取证来源：用户提供的登录态截图（/sut/dns-shield/settings/git）。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 已连接 Git 仓库 ──
    'Connected Git Repository': { 'zh-CN': '已连接的 Git 仓库', 'zh-TW': '已連線的 Git 儲存庫' },
    'Seamlessly create Deployments for any commits pushed to your Git repository.': {
      'zh-CN': '为推送到 Git 仓库的任意提交无缝创建部署。',
      'zh-TW': '為推送到 Git 儲存庫的任意提交無縫建立部署。',
    },
    'Automatic code and security reviews': { 'zh-CN': '自动代码与安全审查', 'zh-TW': '自動程式碼與安全審查' },
    'Vercel Agent reviews every pull request and push, and suggests tested fixes.': {
      'zh-CN': 'Vercel Agent 会审查每次拉取请求和推送，并给出经过测试的修复建议。',
      'zh-TW': 'Vercel Agent 會審查每次拉取請求與推送，並提供經過測試的修正建議。',
    },
    'Available on Pro and Enterprise plans.': {
      'zh-CN': '适用于 Pro 和 Enterprise 套餐。',
      'zh-TW': '適用於 Pro 與 Enterprise 方案。',
    },
    'Pull Request Comments': { 'zh-CN': '拉取请求评论', 'zh-TW': '拉取請求留言' },
    'Commit Comments': { 'zh-CN': '提交评论', 'zh-TW': '提交留言' },
    'Manage projects': { 'zh-CN': '管理项目', 'zh-TW': '管理專案' },

    // ── Git 提交 ──
    'Git Commits': { 'zh-CN': 'Git 提交', 'zh-TW': 'Git 提交' },
    'Control how Vercel handles commits in your connected Git repository.': {
      'zh-CN': '控制 Vercel 如何处理已连接 Git 仓库中的提交。',
      'zh-TW': '控制 Vercel 如何處理已連線 Git 儲存庫中的提交。',
    },
    'Commit Status': { 'zh-CN': '提交状态', 'zh-TW': '提交狀態' },
    'Consolidated Commit Status': { 'zh-CN': '合并提交状态', 'zh-TW': '合併提交狀態' },
    'With Soft Failures': { 'zh-CN': '允许软失败', 'zh-TW': '允許軟失敗' },
    'Inherit from Team (Disabled)': { 'zh-CN': '继承自团队（已禁用）', 'zh-TW': '繼承自團隊（已停用）' },

    // ── Git Large File Storage (LFS) ──
    'Git Large File Storage (LFS)': { 'zh-CN': 'Git 大文件存储 (LFS)', 'zh-TW': 'Git 大型檔案儲存 (LFS)' },
    'Git LFS replaces large files such as audio samples, videos, datasets, and graphics with text pointers inside Git, while storing the file contents on a remote server like GitHub.com or GitHub Enterprise.': {
      'zh-CN': 'Git LFS 会用 Git 内的文本指针替换音频样本、视频、数据集和图形等大文件，同时将文件内容存储在 GitHub.com 或 GitHub Enterprise 等远程服务器上。',
      'zh-TW': 'Git LFS 會以 Git 內的文字指標取代音訊樣本、影片、資料集與圖形等大型檔案，同時將檔案內容儲存在 GitHub.com 或 GitHub Enterprise 等遠端伺服器上。',
    },

    // ── 部署钩子 ──
    'Deploy Hooks': { 'zh-CN': '部署钩子', 'zh-TW': '部署鉤子' },
    'Deploy hooks are unique URLs that allow you to trigger a deployment of a given branch.': {
      'zh-CN': '部署钩子是唯一的 URL，可用于触发指定分支的部署。',
      'zh-TW': '部署鉤子是唯一的 URL，可用於觸發指定分支的部署。',
    },
    'This project does not have any deploy hooks.': {
      'zh-CN': '此项目没有任何部署钩子。',
      'zh-TW': '此專案沒有任何部署鉤子。',
    },
    'Name': { 'zh-CN': '名称', 'zh-TW': '名稱' },
    'Create Hook': { 'zh-CN': '创建钩子', 'zh-TW': '建立鉤子' },
  });
})((window.VercelCN = window.VercelCN || {}));
