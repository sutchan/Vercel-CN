// ==UserScript==
// @name         Vercel 中文翻译
// @namespace    https://github.com/vercel-cn/vercel-cn
// @version      0.2.0
// @description  将 vercel.com 的英文界面实时翻译为中文（支持简体/繁体/英文切换，可开关）
// @author       Vercel CN
// @match        https://vercel.com/*
// @match        https://*.vercel.com/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==

/* ============================================================
 * 本文件由 scripts/build.mjs 自动生成，请勿直接编辑。
 * 源码位于 src/ 目录，修改后运行 npm run build 重新生成。
 * ============================================================ */

/**
 * Vercel 中文翻译油猴脚本 — 配置与常量模块
 * path: src/config.js
 * version: 0.1.0
 */
((ns) => {
  'use strict';

  ns.config = {
    // 目标语言（顺序即语言优先级：简中 → 繁中 → 英文）
    LANGUAGES: [
      { code: 'zh-CN', label: '简体中文' },
      { code: 'zh-TW', label: '繁體中文' },
      { code: 'en', label: 'English' },
    ],

    // 默认目标语言
    DEFAULT_LANG: 'zh-CN',

    // localStorage 键
    STORAGE_KEY: 'vercel-cn:settings',

    // 动态监听防抖（毫秒）
    OBSERVE_DEBOUNCE_MS: 200,

    // 不翻译的宿主元素（其内部文本保持原文，避免破坏代码/输入/富文本）
    SKIP_SELECTORS: [
      'script',
      'style',
      'noscript',
      'template',
      'textarea',
      'input',
      'select',
      'code',
      'pre',
      'kbd',
      'samp',
      'var',
      '[contenteditable="true"]',
      '[data-vc-skip]',
    ],

    // 控制面板配置
    PANEL_ID: 'vercel-cn-panel',
    PANEL_Z_INDEX: 2147483000,
  };
})((window.VercelCN = window.VercelCN || {}));

/**
 * Vercel 中文翻译油猴脚本 — 词典聚合器
 * path: src/dictionary.js
 * version: 0.2.0
 *
 * 各业务域词条由 dict-*.js 子模块通过 add() 注册，保持单文件 ≤200 行。
 * 公开契约不变：ns.dictionary.entries / ns.dictionary.patterns。
 */
((ns) => {
  'use strict';

  ns.dictionary = {
    entries: {},
    patterns: [],

    // 合并词条与规则（供各词典子模块调用）
    add(entries, patterns) {
      Object.assign(ns.dictionary.entries, entries);
      if (patterns && patterns.length) {
        ns.dictionary.patterns.push(...patterns);
      }
    },
  };
})((window.VercelCN = window.VercelCN || {}));

/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：导航 / 账号 / 团队角色
 * path: src/dict-nav.js
 * version: 0.2.0
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 导航 / 账号（原有） ──
    'Dashboard': { 'zh-CN': '仪表盘', 'zh-TW': '儀表板' },
    'Projects': { 'zh-CN': '项目', 'zh-TW': '專案' },
    'Settings': { 'zh-CN': '设置', 'zh-TW': '設定' },
    'Account': { 'zh-CN': '账户', 'zh-TW': '帳戶' },
    'Account Settings': { 'zh-CN': '账户设置', 'zh-TW': '帳戶設定' },
    'Personal Account': { 'zh-CN': '个人账户', 'zh-TW': '個人帳戶' },
    'Team': { 'zh-CN': '团队', 'zh-TW': '團隊' },
    'Members': { 'zh-CN': '成员', 'zh-TW': '成員' },
    'Log out': { 'zh-CN': '退出登录', 'zh-TW': '登出' },
    'Log in': { 'zh-CN': '登录', 'zh-TW': '登入' },
    'Sign in': { 'zh-CN': '登录', 'zh-TW': '登入' },
    'Sign up': { 'zh-CN': '注册', 'zh-TW': '註冊' },
    'Login': { 'zh-CN': '登录', 'zh-TW': '登入' },
    'Create Team': { 'zh-CN': '创建团队', 'zh-TW': '建立團隊' },
    'Join': { 'zh-CN': '加入', 'zh-TW': '加入' },

    // ── 导航 / 账号（新增） ──
    'Home': { 'zh-CN': '首页', 'zh-TW': '首頁' },
    'Profile': { 'zh-CN': '个人资料', 'zh-TW': '個人資料' },
    'Notifications': { 'zh-CN': '通知', 'zh-TW': '通知' },
    'Search': { 'zh-CN': '搜索', 'zh-TW': '搜尋' },
    'Preferences': { 'zh-CN': '偏好设置', 'zh-TW': '偏好設定' },
    'Theme': { 'zh-CN': '主题', 'zh-TW': '主題' },
    'Language': { 'zh-CN': '语言', 'zh-TW': '語言' },
    'Keyboard Shortcuts': { 'zh-CN': '键盘快捷键', 'zh-TW': '鍵盤快捷鍵' },
    'Command Menu': { 'zh-CN': '命令菜单', 'zh-TW': '命令選單' },
    'Switch Team': { 'zh-CN': '切换团队', 'zh-TW': '切換團隊' },
    'Manage Teams': { 'zh-CN': '管理团队', 'zh-TW': '管理團隊' },
    'Team Settings': { 'zh-CN': '团队设置', 'zh-TW': '團隊設定' },
    'Team Name': { 'zh-CN': '团队名称', 'zh-TW': '團隊名稱' },
    'Invite Member': { 'zh-CN': '邀请成员', 'zh-TW': '邀請成員' },
    'Remove Member': { 'zh-CN': '移除成员', 'zh-TW': '移除成員' },
    'Member': { 'zh-CN': '成员', 'zh-TW': '成員' },
    'Developer': { 'zh-CN': '开发者', 'zh-TW': '開發者' },
    'Viewer': { 'zh-CN': '查看者', 'zh-TW': '檢視者' },
    'Contributor': { 'zh-CN': '贡献者', 'zh-TW': '貢獻者' },
    'Invite': { 'zh-CN': '邀请', 'zh-TW': '邀請' },
    'Role': { 'zh-CN': '角色', 'zh-TW': '角色' },
    'Owner': { 'zh-CN': '所有者', 'zh-TW': '擁有者' },
    'Add Member': { 'zh-CN': '添加成员', 'zh-TW': '新增成員' },
    'Members List': { 'zh-CN': '成员列表', 'zh-TW': '成員清單' },

    // ── 登录 / 安全 ──
    'Authentication': { 'zh-CN': '身份验证', 'zh-TW': '身份驗證' },
    'Two-Factor Authentication': { 'zh-CN': '双重身份验证', 'zh-TW': '雙重身份驗證' },
    'Single Sign-On': { 'zh-CN': '单点登录', 'zh-TW': '單一登入' },
    'Sessions': { 'zh-CN': '会话', 'zh-TW': '工作階段' },
    'Access Tokens': { 'zh-CN': '访问令牌', 'zh-TW': '存取權杖' },
    'Create Token': { 'zh-CN': '创建令牌', 'zh-TW': '建立權杖' },
    'Token Name': { 'zh-CN': '令牌名称', 'zh-TW': '權杖名稱' },
    'Security': { 'zh-CN': '安全', 'zh-TW': '安全性' },
    'Connect GitHub': { 'zh-CN': '连接 GitHub', 'zh-TW': '連線 GitHub' },
    'Disconnect': { 'zh-CN': '断开连接', 'zh-TW': '中斷連線' },
  });
})((window.VercelCN = window.VercelCN || {}));

/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：项目 / 部署 / 域名 / 存储
 * path: src/dict-project.js
 * version: 0.2.0
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 项目概览（原有） ──
    'Overview': { 'zh-CN': '概览', 'zh-TW': '概覽' },
    'Deployments': { 'zh-CN': '部署', 'zh-TW': '部署' },
    'Domains': { 'zh-CN': '域名', 'zh-TW': '網域' },
    'Analytics': { 'zh-CN': '分析', 'zh-TW': '分析' },
    'Speed Insights': { 'zh-CN': '速度分析', 'zh-TW': '速度分析' },
    'Web Analytics': { 'zh-CN': '网站分析', 'zh-TW': '網站分析' },
    'Logs': { 'zh-CN': '日志', 'zh-TW': '日誌' },
    'Storage': { 'zh-CN': '存储', 'zh-TW': '儲存' },
    'Cron Jobs': { 'zh-CN': '定时任务', 'zh-TW': '定時任務' },
    'Environment Variables': { 'zh-CN': '环境变量', 'zh-TW': '環境變數' },
    'Integrations': { 'zh-CN': '集成', 'zh-TW': '整合' },
    'Firewall': { 'zh-CN': '防火墙', 'zh-TW': '防火牆' },
    'Edge Config': { 'zh-CN': '边缘配置', 'zh-TW': '邊緣配置' },
    'Observability': { 'zh-CN': '可观测性', 'zh-TW': '可觀測性' },
    'Usage': { 'zh-CN': '用量', 'zh-TW': '用量' },
    'Activity': { 'zh-CN': '活动', 'zh-TW': '活動' },

    // ── 项目概览（新增） ──
    'Project Settings': { 'zh-CN': '项目设置', 'zh-TW': '專案設定' },
    'Project Name': { 'zh-CN': '项目名称', 'zh-TW': '專案名稱' },
    'New Project': { 'zh-CN': '新建项目', 'zh-TW': '新建專案' },
    'Import Git Repository': { 'zh-CN': '导入 Git 仓库', 'zh-TW': '匯入 Git 儲存庫' },
    'Connect Git Repository': { 'zh-CN': '连接 Git 仓库', 'zh-TW': '連線 Git 儲存庫' },
    'Root Directory': { 'zh-CN': '根目录', 'zh-TW': '根目錄' },
    'Output Directory': { 'zh-CN': '输出目录', 'zh-TW': '輸出目錄' },
    'Build Command': { 'zh-CN': '构建命令', 'zh-TW': '構建命令' },
    'Install Command': { 'zh-CN': '安装命令', 'zh-TW': '安裝命令' },
    'Node.js Version': { 'zh-CN': 'Node.js 版本', 'zh-TW': 'Node.js 版本' },
    'Framework Preset': { 'zh-CN': '框架预设', 'zh-TW': '框架預設' },

    // ── 部署状态（原有） ──
    'Production': { 'zh-CN': '生产', 'zh-TW': '正式' },
    'Preview': { 'zh-CN': '预览', 'zh-TW': '預覽' },
    'Development': { 'zh-CN': '开发', 'zh-TW': '開發' },
    'Building': { 'zh-CN': '构建中', 'zh-TW': '構建中' },
    'Queued': { 'zh-CN': '排队中', 'zh-TW': '佇列中' },
    'Ready': { 'zh-CN': '就绪', 'zh-TW': '就緒' },
    'Error': { 'zh-CN': '错误', 'zh-TW': '錯誤' },
    'Failed': { 'zh-CN': '失败', 'zh-TW': '失敗' },
    'Canceled': { 'zh-CN': '已取消', 'zh-TW': '已取消' },
    'Skipped': { 'zh-CN': '已跳过', 'zh-TW': '已略過' },
    'Running': { 'zh-CN': '运行中', 'zh-TW': '運行中' },
    'Redeploy': { 'zh-CN': '重新部署', 'zh-TW': '重新部署' },
    'Deploy': { 'zh-CN': '部署', 'zh-TW': '部署' },
    'View build': { 'zh-CN': '查看构建', 'zh-TW': '查看構建' },
    'View Logs': { 'zh-CN': '查看日志', 'zh-TW': '查看日誌' },
    'Source': { 'zh-CN': '来源', 'zh-TW': '來源' },
    'Branch': { 'zh-CN': '分支', 'zh-TW': '分支' },
    'Commit': { 'zh-CN': '提交', 'zh-TW': '提交' },
    'Framework': { 'zh-CN': '框架', 'zh-TW': '框架' },

    // ── 部署（新增） ──
    'Deployment': { 'zh-CN': '部署', 'zh-TW': '部署' },
    'Deployment Settings': { 'zh-CN': '部署设置', 'zh-TW': '部署設定' },
    'Build Logs': { 'zh-CN': '构建日志', 'zh-TW': '構建日誌' },
    'Runtime Logs': { 'zh-CN': '运行日志', 'zh-TW': '運行日誌' },
    'Function Logs': { 'zh-CN': '函数日志', 'zh-TW': '函式日誌' },
    'Rollback': { 'zh-CN': '回滚', 'zh-TW': '復原' },
    'Promote to Production': { 'zh-CN': '提升到生产环境', 'zh-TW': '提升至正式環境' },
    'Assign Domain': { 'zh-CN': '分配域名', 'zh-TW': '指派網域' },
    'Deployment URL': { 'zh-CN': '部署地址', 'zh-TW': '部署網址' },

    // ── 域名 ──
    'Add Domain': { 'zh-CN': '添加域名', 'zh-TW': '新增網域' },
    'Domain Name': { 'zh-CN': '域名', 'zh-TW': '網域名稱' },
    'DNS': { 'zh-CN': 'DNS', 'zh-TW': 'DNS' },
    'DNS Records': { 'zh-CN': 'DNS 记录', 'zh-TW': 'DNS 記錄' },
    'Nameservers': { 'zh-CN': '名称服务器', 'zh-TW': '名稱伺服器' },
    'Certificate': { 'zh-CN': '证书', 'zh-TW': '憑證' },
    'HTTPS': { 'zh-CN': 'HTTPS', 'zh-TW': 'HTTPS' },
    'Redirect': { 'zh-CN': '重定向', 'zh-TW': '重新導向' },
    'Wildcard': { 'zh-CN': '通配符', 'zh-TW': '萬用字元' },
    'Subdomain': { 'zh-CN': '子域名', 'zh-TW': '子網域' },
    'Verify': { 'zh-CN': '验证', 'zh-TW': '驗證' },
    'Verified': { 'zh-CN': '已验证', 'zh-TW': '已驗證' },
    'Invalid': { 'zh-CN': '无效', 'zh-TW': '無效' },
    'Valid': { 'zh-CN': '有效', 'zh-TW': '有效' },

    // ── 存储 / 环境变量 ──
    'Database': { 'zh-CN': '数据库', 'zh-TW': '資料庫' },
    'Connection String': { 'zh-CN': '连接字符串', 'zh-TW': '連線字串' },
    'Key': { 'zh-CN': '键', 'zh-TW': '索引鍵' },
    'Value': { 'zh-CN': '值', 'zh-TW': '值' },
    'Environment': { 'zh-CN': '环境', 'zh-TW': '環境' },
    'Add Variable': { 'zh-CN': '添加变量', 'zh-TW': '新增變數' },
    'Encrypt': { 'zh-CN': '加密', 'zh-TW': '加密' },
    'Sensitive': { 'zh-CN': '敏感', 'zh-TW': '敏感' },
    'Show Value': { 'zh-CN': '显示值', 'zh-TW': '顯示值' },
    'Hide Value': { 'zh-CN': '隐藏值', 'zh-TW': '隱藏值' },
  });
})((window.VercelCN = window.VercelCN || {}));

/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：通用操作 / 状态 / 账单 / 提示
 * path: src/dict-common.js
 * version: 0.2.0
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 通用操作（原有） ──
    'Create': { 'zh-CN': '创建', 'zh-TW': '建立' },
    'Delete': { 'zh-CN': '删除', 'zh-TW': '刪除' },
    'Edit': { 'zh-CN': '编辑', 'zh-TW': '編輯' },
    'Save': { 'zh-CN': '保存', 'zh-TW': '儲存' },
    'Cancel': { 'zh-CN': '取消', 'zh-TW': '取消' },
    'Confirm': { 'zh-CN': '确认', 'zh-TW': '確認' },
    'Add': { 'zh-CN': '添加', 'zh-TW': '新增' },
    'Remove': { 'zh-CN': '移除', 'zh-TW': '移除' },
    'Copy': { 'zh-CN': '复制', 'zh-TW': '複製' },
    'Copied': { 'zh-CN': '已复制', 'zh-TW': '已複製' },
    'Filter': { 'zh-CN': '筛选', 'zh-TW': '篩選' },
    'View': { 'zh-CN': '查看', 'zh-TW': '檢視' },
    'Continue': { 'zh-CN': '继续', 'zh-TW': '繼續' },
    'Back': { 'zh-CN': '返回', 'zh-TW': '返回' },
    'Next': { 'zh-CN': '下一步', 'zh-TW': '下一步' },
    'Skip': { 'zh-CN': '跳过', 'zh-TW': '略過' },
    'Finish': { 'zh-CN': '完成', 'zh-TW': '完成' },
    'Close': { 'zh-CN': '关闭', 'zh-TW': '關閉' },
    'Refresh': { 'zh-CN': '刷新', 'zh-TW': '重新整理' },
    'More': { 'zh-CN': '更多', 'zh-TW': '更多' },

    // ── 通用操作（新增） ──
    'Open': { 'zh-CN': '打开', 'zh-TW': '開啟' },
    'Upload': { 'zh-CN': '上传', 'zh-TW': '上傳' },
    'Download': { 'zh-CN': '下载', 'zh-TW': '下載' },
    'Import': { 'zh-CN': '导入', 'zh-TW': '匯入' },
    'Export': { 'zh-CN': '导出', 'zh-TW': '匯出' },
    'Rename': { 'zh-CN': '重命名', 'zh-TW': '重新命名' },
    'Duplicate': { 'zh-CN': '复制', 'zh-TW': '複製' },
    'Restore': { 'zh-CN': '恢复', 'zh-TW': '還原' },
    'Archive': { 'zh-CN': '归档', 'zh-TW': '封存' },
    'Reset': { 'zh-CN': '重置', 'zh-TW': '重設' },
    'Update': { 'zh-CN': '更新', 'zh-TW': '更新' },
    'Apply': { 'zh-CN': '应用', 'zh-TW': '套用' },
    'Discard': { 'zh-CN': '放弃', 'zh-TW': '捨棄' },
    'Publish': { 'zh-CN': '发布', 'zh-TW': '發布' },
    'Share': { 'zh-CN': '分享', 'zh-TW': '分享' },
    'Select': { 'zh-CN': '选择', 'zh-TW': '選擇' },
    'Select All': { 'zh-CN': '全选', 'zh-TW': '全選' },
    'Sort by': { 'zh-CN': '排序方式', 'zh-TW': '排序方式' },
    'Show': { 'zh-CN': '显示', 'zh-TW': '顯示' },
    'Hide': { 'zh-CN': '隐藏', 'zh-TW': '隱藏' },
    'Retry': { 'zh-CN': '重试', 'zh-TW': '重試' },
    'Done': { 'zh-CN': '完成', 'zh-TW': '完成' },

    // ── 状态 / 其他（原有） ──
    'Loading': { 'zh-CN': '加载中', 'zh-TW': '載入中' },
    'No results': { 'zh-CN': '无结果', 'zh-TW': '無結果' },
    'No results found': { 'zh-CN': '未找到结果', 'zh-TW': '未找到結果' },
    'Enabled': { 'zh-CN': '已启用', 'zh-TW': '已啟用' },
    'Disabled': { 'zh-CN': '已禁用', 'zh-TW': '已停用' },
    'Active': { 'zh-CN': '活跃', 'zh-TW': '作用中' },
    'Paused': { 'zh-CN': '已暂停', 'zh-TW': '已暫停' },
    'Upgrade': { 'zh-CN': '升级', 'zh-TW': '升級' },
    'Downgrade': { 'zh-CN': '降级', 'zh-TW': '降級' },
    'Plan': { 'zh-CN': '套餐', 'zh-TW': '方案' },
    'Billing': { 'zh-CN': '账单', 'zh-TW': '帳單' },
    'Invoice': { 'zh-CN': '发票', 'zh-TW': '發票' },
    'Free': { 'zh-CN': '免费', 'zh-TW': '免費' },
    'Pro': { 'zh-CN': '专业版', 'zh-TW': '專業版' },
    'Enterprise': { 'zh-CN': '企业版', 'zh-TW': '企業版' },
    'Hobby': { 'zh-CN': '爱好者', 'zh-TW': '愛好者' },
    'Last updated': { 'zh-CN': '最后更新', 'zh-TW': '最後更新' },
    'Updated': { 'zh-CN': '已更新', 'zh-TW': '已更新' },
    'Created': { 'zh-CN': '已创建', 'zh-TW': '已建立' },
    'Learn more': { 'zh-CN': '了解更多', 'zh-TW': '了解更多' },
    'Read the docs': { 'zh-CN': '阅读文档', 'zh-TW': '閱讀文件' },
    'Documentation': { 'zh-CN': '文档', 'zh-TW': '文件' },
    'Support': { 'zh-CN': '支持', 'zh-TW': '支援' },
    'Help': { 'zh-CN': '帮助', 'zh-TW': '說明' },
    'Status': { 'zh-CN': '状态', 'zh-TW': '狀態' },
    'Changelog': { 'zh-CN': '更新日志', 'zh-TW': '更新日誌' },
    'Contact': { 'zh-CN': '联系', 'zh-TW': '聯絡' },
    'Are you sure?': { 'zh-CN': '确定吗？', 'zh-TW': '確定嗎？' },
    'This action cannot be undone.': {
      'zh-CN': '此操作无法撤销。',
      'zh-TW': '此操作無法復原。',
    },
    'All': { 'zh-CN': '全部', 'zh-TW': '全部' },

    // ── 状态 / 账单（新增） ──
    'Success': { 'zh-CN': '成功', 'zh-TW': '成功' },
    'Warning': { 'zh-CN': '警告', 'zh-TW': '警告' },
    'Info': { 'zh-CN': '信息', 'zh-TW': '資訊' },
    'Empty': { 'zh-CN': '空', 'zh-TW': '空' },
    'Pending': { 'zh-CN': '待处理', 'zh-TW': '待處理' },
    'Coming soon': { 'zh-CN': '即将推出', 'zh-TW': '即將推出' },
    'Beta': { 'zh-CN': '测试版', 'zh-TW': '測試版' },
    'New': { 'zh-CN': '新', 'zh-TW': '新增' },
    'Deprecated': { 'zh-CN': '已弃用', 'zh-TW': '已淘汰' },
    'Something went wrong': { 'zh-CN': '出错了', 'zh-TW': '發生錯誤' },
    'Please try again': { 'zh-CN': '请重试', 'zh-TW': '請再試一次' },
    'Not found': { 'zh-CN': '未找到', 'zh-TW': '找不到' },
    'Billing Settings': { 'zh-CN': '账单设置', 'zh-TW': '帳單設定' },
    'Payment Method': { 'zh-CN': '付款方式', 'zh-TW': '付款方式' },
    'Subscription': { 'zh-CN': '订阅', 'zh-TW': '訂閱' },
    'Receipt': { 'zh-CN': '收据', 'zh-TW': '收據' },
    'Cancel Subscription': { 'zh-CN': '取消订阅', 'zh-TW': '取消訂閱' },
  });
})((window.VercelCN = window.VercelCN || {}));

/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：动态规则
 * path: src/dict-patterns.js
 * version: 0.2.0
 *
 * 规则模板用 $1/$2 占位；顺序：具体 → 宽泛，避免宽泛规则抢先匹配。
 */
((ns) => {
  'use strict';

  ns.dictionary.add(null, [
    { test: /^just now$/i, 'zh-CN': '刚刚', 'zh-TW': '剛剛' },
    { test: /^less than a minute ago$/i, 'zh-CN': '不到一分钟前', 'zh-TW': '不到一分鐘前' },
    { test: /^a minute ago$/i, 'zh-CN': '一分钟前', 'zh-TW': '一分鐘前' },
    { test: /^an hour ago$/i, 'zh-CN': '一小时前', 'zh-TW': '一小時前' },
    { test: /^a day ago$/i, 'zh-CN': '一天前', 'zh-TW': '一天前' },
    {
      test: /^(\d+)\s*(?:s|secs?|seconds?)(?:\s+ago)?$/i,
      'zh-CN': '$1 秒前',
      'zh-TW': '$1 秒前',
    },
    {
      test: /^(\d+)\s*(?:m|mins?|minutes?)(?:\s+ago)?$/i,
      'zh-CN': '$1 分钟前',
      'zh-TW': '$1 分鐘前',
    },
    {
      test: /^(\d+)\s*(?:h|hrs?|hours?)(?:\s+ago)?$/i,
      'zh-CN': '$1 小时前',
      'zh-TW': '$1 小時前',
    },
    {
      test: /^(\d+)\s*(?:d|days?)(?:\s+ago)?$/i,
      'zh-CN': '$1 天前',
      'zh-TW': '$1 天前',
    },
    {
      test: /^(\d+)\s*(?:w|weeks?)(?:\s+ago)?$/i,
      'zh-CN': '$1 周前',
      'zh-TW': '$1 週前',
    },
    {
      test: /^(\d+)\s*(?:mo|mos|months?)(?:\s+ago)?$/i,
      'zh-CN': '$1 个月前',
      'zh-TW': '$1 個月前',
    },
    {
      test: /^(\d+)\s*(?:y|yrs?|years?)(?:\s+ago)?$/i,
      'zh-CN': '$1 年前',
      'zh-TW': '$1 年前',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));

/**
 * Vercel 中文翻译油猴脚本 — 翻译引擎模块
 * path: src/translator.js
 * version: 0.1.0
 *
 * 职责：词典/规则查询 + 命中缓存 + 外部 API 扩展点。
 * 仅做同步查词典（当前版本），异步 API 兜底作为扩展预留。
 */
((ns) => {
  'use strict';

  const cache = new Map(); // "源文本\0lang" -> 译文（仅缓存命中项）
  let lowerEntries = null; // 小写 -> 词条对象（大小写不敏感查找）

  // 构建小写索引（懒加载，仅一次）
  function ensureLowerEntries() {
    if (lowerEntries) return;
    lowerEntries = new Map();
    const entries = ns.dictionary.entries || {};
    for (const src of Object.keys(entries)) {
      lowerEntries.set(src.toLowerCase(), entries[src]);
    }
  }

  ns.translator = {
    // 外部翻译 API 扩展点：签名 (text, lang) => Promise<string|null>，默认不启用
    apiProvider: null,

    /**
     * 同步查询词典/规则。
     * @param {string} text 待翻译文本
     * @param {string} lang 目标语言（en 表示原文，直接返回 null）
     * @returns {string|null} 命中返回译文，未命中返回 null
     */
    translate(text, lang) {
      if (!text || lang === 'en') return null;
      const src = text.trim();
      if (!src) return null;

      const key = src.toLowerCase();
      const cacheKey = key + '\u0000' + lang;
      if (cache.has(cacheKey)) return cache.get(cacheKey);

      let result = null;

      // 1) 精确 / 大小写不敏感词条
      ensureLowerEntries();
      const entry = lowerEntries.get(key);
      if (entry && entry[lang]) result = entry[lang];

      // 2) 动态规则（带变量，如时间/数量）
      if (result === null) {
        const patterns = ns.dictionary.patterns || [];
        for (const p of patterns) {
          if (p.test.test(src)) {
            const tpl = p[lang];
            if (tpl) result = src.replace(p.test, tpl);
            break;
          }
        }
      }

      if (result !== null) cache.set(cacheKey, result);
      return result;
    },

    /**
     * 异步翻译（API 兜底扩展点）。
     * 当前版本：词典未命中且未配置 apiProvider 时返回 null（保持原文）。
     */
    async translateAsync(text, lang) {
      const sync = ns.translator.translate(text, lang);
      if (sync !== null) return sync;
      if (typeof ns.translator.apiProvider === 'function') {
        try {
          return await ns.translator.apiProvider(text, lang);
        } catch (e) {
          return null;
        }
      }
      return null;
    },

    // 清空缓存（词典热更新时使用）
    clearCache() {
      cache.clear();
    },
  };
})((window.VercelCN = window.VercelCN || {}));

/**
 * Vercel 中文翻译油猴脚本 — DOM 扫描与动态监听模块
 * path: src/scanner.js
 * version: 0.1.0
 *
 * 职责：遍历文本节点翻译 / 还原；MutationObserver 监听动态内容增量翻译。
 * 布局安全：仅改写 Text.nodeValue，不改变 DOM 结构。
 */
((ns) => {
  'use strict';

  const SKIP = ns.config.SKIP_SELECTORS;

  ns.scanner = {
    enabled: false,
    lang: ns.config.DEFAULT_LANG,
    originals: new WeakMap(), // Text 节点 -> 原文（用于还原）
    _observer: null,
    _timer: null,
    _pending: new Set(),

    // 文本节点是否属于跳过区域
    _isSkipped(node) {
      const el = node.parentElement;
      if (!el) return true;
      return !!el.closest(SKIP.join(','));
    },

    // 是否为可翻译的文本节点（未翻译、非空、非跳过）
    _isTranslatable(node) {
      if (node.nodeType !== Node.TEXT_NODE) return false;
      const v = node.nodeValue;
      if (!v || !v.trim()) return false;
      if (ns.scanner.originals.has(node)) return false; // 已翻译，跳过（防 observer 回环）
      if (ns.scanner._isSkipped(node)) return false;
      return true;
    },

    // 翻译单个文本节点（保留首尾空白）
    translateNode(node) {
      if (!ns.scanner._isTranslatable(node)) return;
      const original = node.nodeValue;
      const trimmed = original.trim();
      const idx = original.indexOf(trimmed);
      const leading = original.slice(0, idx);
      const trailing = original.slice(idx + trimmed.length);
      const translated = ns.translator.translate(trimmed, ns.scanner.lang);
      if (translated === null || translated === trimmed) return;
      ns.scanner.originals.set(node, original);
      node.nodeValue = leading + translated + trailing;
    },

    // 还原单个文本节点
    restoreNode(node) {
      const original = ns.scanner.originals.get(node);
      if (original === undefined) return;
      node.nodeValue = original;
      ns.scanner.originals.delete(node);
    },

    // 翻译整棵子树
    translateSubtree(root) {
      if (!root || !ns.scanner.enabled) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) =>
          ns.scanner._isTranslatable(node)
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_REJECT,
      });
      let node;
      while ((node = walker.nextNode())) ns.scanner.translateNode(node);
    },

    // 还原整棵子树
    restoreSubtree(root) {
      if (!root) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) ns.scanner.restoreNode(node);
    },

    // 全量翻译 / 还原
    translateAll() {
      ns.scanner.translateSubtree(document.body);
    },
    restoreAll() {
      ns.scanner.restoreSubtree(document.body);
    },

    // 应用状态（开关 / 语言切换）：先还原再按新状态重译
    applyState(state) {
      const enabled = !!state.enabled;
      const lang = state.lang || ns.config.DEFAULT_LANG;
      ns.scanner.restoreAll();
      ns.scanner.enabled = enabled;
      ns.scanner.lang = lang;
      if (enabled) ns.scanner.translateAll();
    },

    // 启动动态监听
    start() {
      if (ns.scanner._observer) return;
      ns.scanner._observer = new MutationObserver((records) => {
        for (const r of records) {
          if (r.type === 'characterData') ns.scanner._pending.add(r.target);
          else if (r.type === 'childList') {
            for (const n of r.addedNodes) ns.scanner._pending.add(n);
          }
        }
        if (ns.scanner._timer) clearTimeout(ns.scanner._timer);
        ns.scanner._timer = setTimeout(
          ns.scanner._flush,
          ns.config.OBSERVE_DEBOUNCE_MS
        );
      });
      ns.scanner._observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    },

    // 防抖回调：增量翻译待处理节点
    _flush() {
      ns.scanner._timer = null;
      if (!ns.scanner.enabled) {
        ns.scanner._pending.clear();
        return;
      }
      for (const node of ns.scanner._pending) {
        if (node.nodeType === Node.TEXT_NODE) ns.scanner.translateNode(node);
        else ns.scanner.translateSubtree(node);
      }
      ns.scanner._pending.clear();
    },

    // 停止监听
    stop() {
      if (ns.scanner._observer) {
        ns.scanner._observer.disconnect();
        ns.scanner._observer = null;
      }
      if (ns.scanner._timer) {
        clearTimeout(ns.scanner._timer);
        ns.scanner._timer = null;
      }
      ns.scanner._pending.clear();
    },
  };
})((window.VercelCN = window.VercelCN || {}));

/**
 * Vercel 中文翻译油猴脚本 — 控制面板 UI 与持久化模块
 * path: src/panel.js
 * version: 0.1.0
 *
 * 职责：浮动控制面板（开关 + 语言切换）+ localStorage 持久化（枚举校验）。
 * 面板为 position:fixed 独立浮层，不进入页面布局流；全部内联样式，避免与宿主样式冲突。
 */
((ns) => {
  'use strict';

  // 读取持久化设置（带枚举校验，异常回退默认）
  function loadSettings() {
    const def = { enabled: true, lang: ns.config.DEFAULT_LANG };
    try {
      const raw = localStorage.getItem(ns.config.STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      const lang = ns.config.LANGUAGES.some((l) => l.code === parsed.lang)
        ? parsed.lang
        : def.lang;
      return {
        enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : def.enabled,
        lang,
      };
    } catch (e) {
      return def;
    }
  }

  function saveSettings(s) {
    try {
      localStorage.setItem(ns.config.STORAGE_KEY, JSON.stringify(s));
    } catch (e) {
      /* 隐私模式等场景下静默失败 */
    }
  }

  // 构建面板 DOM
  function buildPanel(state) {
    const host = document.createElement('div');
    host.id = ns.config.PANEL_ID;
    host.style.cssText = [
      'position:fixed',
      'right:16px',
      'bottom:16px',
      'z-index:' + ns.config.PANEL_Z_INDEX,
      'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif',
      'font-size:13px',
      'color:#171717',
      'background:#ffffff',
      'border:1px solid #e5e5e5',
      'border-radius:10px',
      'box-shadow:0 8px 24px rgba(0,0,0,.12)',
      'padding:12px',
      'display:flex',
      'flex-direction:column',
      'gap:10px',
      'min-width:188px',
    ].join(';');

    host.innerHTML = [
      '<div style="display:flex;align-items:center;justify-content:space-between;">',
      '  <span style="font-weight:600;">Vercel 中文翻译</span>',
      '  <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">',
      '    <input type="checkbox" id="vc-toggle" style="width:14px;height:14px;cursor:pointer;">',
      '    <span>开启</span>',
      '  </label>',
      '</div>',
      '<div id="vc-lang-group" style="display:flex;gap:6px;"></div>',
    ].join('');

    document.body.appendChild(host);

    const toggle = host.querySelector('#vc-toggle');
    toggle.checked = state.enabled;
    toggle.addEventListener('change', () => {
      const s = ns.panel.getState();
      s.enabled = toggle.checked;
      ns.panel.setState(s);
    });

    ns.panel._buildLangButtons(host.querySelector('#vc-lang-group'));
    return host;
  }

  ns.panel = {
    _state: null,
    _host: null,

    getState() {
      return ns.panel._state;
    },

    // 初始化面板并应用初始状态
    init() {
      if (ns.panel._host) return;
      ns.panel._state = loadSettings();
      ns.panel._host = buildPanel(ns.panel._state);
      ns.panel.apply(ns.panel._state);
    },

    // 更新状态（持久化 + 应用）
    setState(s) {
      ns.panel._state = s;
      saveSettings(s);
      ns.panel.apply(s);
    },

    // 应用状态：通知 scanner 并刷新 UI 高亮
    apply(s) {
      ns.scanner.applyState(s);
      const toggle = ns.panel._host && ns.panel._host.querySelector('#vc-toggle');
      if (toggle) toggle.checked = s.enabled;
      ns.panel._renderLangButtons(s.lang);
    },

    // 生成语言按钮
    _buildLangButtons(group) {
      group.textContent = '';
      for (const l of ns.config.LANGUAGES) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = l.label;
        b.dataset.lang = l.code;
        b.style.cssText = [
          'flex:1',
          'padding:5px 8px',
          'border-radius:6px',
          'border:1px solid #e5e5e5',
          'background:#fff',
          'color:#171717',
          'cursor:pointer',
        ].join(';');
        b.addEventListener('click', () => {
          const s = ns.panel.getState();
          s.lang = l.code;
          ns.panel.setState(s);
        });
        group.appendChild(b);
      }
    },

    // 按当前语言高亮按钮
    _renderLangButtons(activeLang) {
      const group = ns.panel._host && ns.panel._host.querySelector('#vc-lang-group');
      if (!group) return;
      for (const b of group.querySelectorAll('button')) {
        const active = b.dataset.lang === activeLang;
        b.style.background = active ? '#171717' : '#fff';
        b.style.color = active ? '#fff' : '#171717';
        b.style.borderColor = active ? '#171717' : '#e5e5e5';
      }
    },
  };
})((window.VercelCN = window.VercelCN || {}));

/**
 * Vercel 中文翻译油猴脚本 — 主入口编排模块
 * path: src/main.js
 * version: 0.1.0
 *
 * 职责：初始化控制面板 + 启动动态监听。
 */
((ns) => {
  'use strict';

  function boot() {
    ns.panel.init();
    ns.scanner.start();
  }

  ns.main = { boot };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})((window.VercelCN = window.VercelCN || {}));

