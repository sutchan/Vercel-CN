// ==UserScript==
// @name         Vercel 汉化脚本（离线词典·简繁英切换）
// @name:en      Vercel Chinese Translator
// @namespace    https://github.com/sutchan/Vercel-CN
// @homepageURL  https://github.com/sutchan/Vercel-CN
// @supportURL   https://github.com/sutchan/Vercel-CN/issues
// @downloadURL  https://github.com/sutchan/Vercel-CN/releases/latest/download/vercel-cn.user.js
// @updateURL    https://github.com/sutchan/Vercel-CN/releases/latest/download/vercel-cn.user.js
// @version      0.47.17
// @description  Vercel 控制台汉化油猴脚本：内置离线本地词典，零网络请求，只翻界面、不翻项目名、提交信息、构建日志与代码；支持简体/繁体/English 一键切换与还原，SPA 动态页面自动跟随。
// @description:en  Localizes the vercel.com dashboard UI into Simplified/Traditional Chinese with an offline built-in dictionary; no network requests, fully reversible, follows dynamic SPA rendering. Project names, commits, build logs and code stay untouched.
// @author       sutchan
// @license      MIT
// @compatible   chrome
// @compatible   edge
// @compatible   firefox
// @compatible   safari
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

((ns) => {
  'use strict';
  ns.config = {
    LANGUAGES: [
      { code: 'zh-CN', label: '简体中文' },
      { code: 'zh-TW', label: '繁體中文' },
      { code: 'en', label: 'English' },
    ],
    DEFAULT_LANG: 'zh-CN',
    STORAGE_KEY: 'vercel-cn:settings',
    USER_DICT_KEY: 'vercel-cn:user-dict',
    USER_DICT_MAX_ENTRIES: 2000, // 总条数上限
    USER_DICT_MAX_BYTES: 512 * 1024, // 导入文件 / 落盘体积上限
    USER_DICT_MAX_SOURCE: 200, // 单条原文长度上限（字符）
    MISS_LOG_MAX_ENTRIES: 300,
    OBSERVE_DEBOUNCE_MS: 200,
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
      '#vercel-cn-panel',
    ],
    PANEL_ID: 'vercel-cn-panel',
    PANEL_Z_INDEX: 2147483000,
  };
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary = {
    entries: {},
    patterns: [],
    months: {
      Jan: 1,
      Feb: 2,
      Mar: 3,
      Apr: 4,
      May: 5,
      Jun: 6,
      Jul: 7,
      Aug: 8,
      Sep: 9,
      Oct: 10,
      Nov: 11,
      Dec: 12,
    },
    monthsFull: {
      January: 1,
      February: 2,
      March: 3,
      April: 4,
      May: 5,
      June: 6,
      July: 7,
      August: 8,
      September: 9,
      October: 10,
      November: 11,
      December: 12,
    },
    add(entries, patterns) {
      const target = ns.dictionary.entries;
      for (const key of Object.keys(entries || {})) {
        Object.defineProperty(target, key, {
          value: entries[key],
          enumerable: true,
          configurable: true,
          writable: true,
        });
      }
      if (patterns && patterns.length) {
        ns.dictionary.patterns.push(...patterns);
      }
    },
  };
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  const LANGS = ['zh-CN', 'zh-TW'];
  const UNSAFE = ['__proto__', 'constructor', 'prototype'];
  const isStr = (v) => typeof v === 'string' && v.length > 0;
  function byteLen(text) {
    if (typeof text !== 'string' || !text) return 0;
    if (typeof TextEncoder === 'function') return new TextEncoder().encode(text).length;
    return text.length;
  }
  function normalizeEntry(src, value) {
    if (!isStr(src) || src.length > ns.config.USER_DICT_MAX_SOURCE) return null;
    if (!value || typeof value !== 'object') return null;
    const out = {};
    for (const lang of LANGS) {
      if (isStr(value[lang])) out[lang] = value[lang];
    }
    return Object.keys(out).length ? out : null;
  }
  function normalizeTable(raw) {
    const entries = raw && typeof raw === 'object' ? raw.entries || raw : null;
    if (!entries || typeof entries !== 'object') return null;
    const table = {};
    let skipped = 0;
    let kept = 0;
    for (const src of Object.keys(entries)) {
      if (UNSAFE.indexOf(src) !== -1) {
        skipped += 1;
        continue;
      }
      const entry = normalizeEntry(src, entries[src]);
      if (!entry || kept >= ns.config.USER_DICT_MAX_ENTRIES) {
        skipped += 1;
        continue;
      }
      Object.defineProperty(table, src, {
        value: entry,
        enumerable: true,
        configurable: true,
        writable: true,
      });
      kept += 1;
    }
    return { entries: table, skipped };
  }
  ns.userDict = {
    _entries: {},
    _index: null, // 小写原文 -> 词条
    _loaded: false,
    byteLen, // 供自测与其他模块复用同一字节口径
    _apply(entries) {
      ns.userDict._entries = entries || {};
      ns.userDict._index = null;
      ns.userDict._loaded = true;
    },
    ensure() {
      if (ns.userDict._loaded) return;
      let table = {};
      try {
        const raw = localStorage.getItem(ns.config.USER_DICT_KEY);
        if (raw) {
          const parsed = normalizeTable(JSON.parse(raw));
          if (parsed) table = parsed.entries;
        }
      } catch (e) {
        table = {};
      }
      ns.userDict._apply(table);
    },
    count() {
      ns.userDict.ensure();
      return Object.keys(ns.userDict._entries).length;
    },
    lookup(key, lang) {
      ns.userDict.ensure();
      if (!ns.userDict._index) {
        const index = new Map();
        const entries = ns.userDict._entries;
        for (const src of Object.keys(entries)) index.set(src.toLowerCase(), entries[src]);
        ns.userDict._index = index;
      }
      const entry = ns.userDict._index.get(key);
      return entry && entry[lang] ? entry[lang] : null;
    },
    importText(text) {
      const raw = typeof text === 'string' ? text : '';
      if (!raw) return { ok: false, added: 0, skipped: 0, error: '文件为空' };
      if (byteLen(raw) > ns.config.USER_DICT_MAX_BYTES) {
        return { ok: false, added: 0, skipped: 0, error: '文件超过 512 KB（按 UTF-8 字节）' };
      }
      let parsed = null;
      try {
        parsed = normalizeTable(JSON.parse(raw));
      } catch (e) {
        return { ok: false, added: 0, skipped: 0, error: '不是合法 JSON' };
      }
      if (!parsed) return { ok: false, added: 0, skipped: 0, error: '缺少 entries 对象' };
      const added = Object.keys(parsed.entries).length;
      if (!added) {
        const err = parsed.skipped ? '译文还是空的：先填 zh-CN 或 zh-TW 再导入' : '没有可用词条';
        return { ok: false, added: 0, skipped: parsed.skipped, error: err };
      }
      ns.userDict.ensure();
      const merged = {};
      const push = (table) => {
        for (const src of Object.keys(table)) {
          if (Object.keys(merged).length >= ns.config.USER_DICT_MAX_ENTRIES) return;
          Object.defineProperty(merged, src, {
            value: table[src],
            enumerable: true,
            configurable: true,
            writable: true,
          });
        }
      };
      push(ns.userDict._entries);
      push(parsed.entries);
      let serialized = '';
      try {
        serialized = JSON.stringify({ v: 1, entries: merged });
      } catch (e) {
        return { ok: false, added: 0, skipped: parsed.skipped, error: '序列化失败' };
      }
      if (byteLen(serialized) > ns.config.USER_DICT_MAX_BYTES) {
        return { ok: false, added: 0, skipped: parsed.skipped, error: '合并后超过 512 KB（按 UTF-8 字节）' };
      }
      try {
        localStorage.setItem(ns.config.USER_DICT_KEY, serialized);
      } catch (e) {
        return { ok: false, added: 0, skipped: parsed.skipped, error: '本地存储写入失败' };
      }
      ns.userDict._apply(merged);
      return { ok: true, added, skipped: parsed.skipped };
    },
    exportJson() {
      ns.userDict.ensure();
      return JSON.stringify({ v: 1, entries: ns.userDict._entries }, null, 2) + '\n';
    },
    clear() {
      ns.userDict._apply({});
      try {
        localStorage.removeItem(ns.config.USER_DICT_KEY);
      } catch (e) {
      }
    },
  };
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  const MAX = ns.config.MISS_LOG_MAX_ENTRIES;
  const state = new Map(); // 原文 -> 出现次数，保持首次出现顺序
  function usable(src) {
    if (typeof src !== 'string' || src.length < 2) return false;
    if (src.length > ns.config.USER_DICT_MAX_SOURCE) return false;
    return /[A-Za-z]/.test(src);
  }
  ns.missLog = {
    add(src) {
      if (!usable(src) || state.size >= MAX) return false;
      state.set(src, (state.get(src) || 0) + 1);
      return true;
    },
    count() {
      return state.size;
    },
    list() {
      return Array.from(state.keys());
    },
    clear() {
      state.clear();
    },
    template() {
      const entries = {};
      for (const src of state.keys()) {
        Object.defineProperty(entries, src, {
          value: { 'zh-CN': '', 'zh-TW': '' },
          enumerable: true,
          configurable: true,
          writable: true,
        });
      }
      return JSON.stringify({ v: 1, entries }, null, 2) + '\n';
    },
  };
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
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
    'Team Dashboard': { 'zh-CN': '团队仪表盘', 'zh-TW': '團隊儀表板' },
    'Team Logo': { 'zh-CN': '团队标志', 'zh-TW': '團隊標誌' },
    'Team Slug': { 'zh-CN': '团队标识', 'zh-TW': '團隊代稱' },
    'Team ID': { 'zh-CN': '团队 ID', 'zh-TW': '團隊 ID' },
    'Team Members': { 'zh-CN': '团队成员', 'zh-TW': '團隊成員' },
    'Pending Invitations': { 'zh-CN': '待处理邀请', 'zh-TW': '待處理邀請' },
    'Resend Invite': { 'zh-CN': '重新发送邀请', 'zh-TW': '重新傳送邀請' },
    'Revoke Invite': { 'zh-CN': '撤销邀请', 'zh-TW': '撤銷邀請' },
    'Leave Team': { 'zh-CN': '离开团队', 'zh-TW': '離開團隊' },
    'Transfer Project': { 'zh-CN': '转移项目', 'zh-TW': '轉移專案' },
    'Member since': { 'zh-CN': '加入时间', 'zh-TW': '加入時間' },
    'Last active': { 'zh-CN': '最近活跃', 'zh-TW': '最近活躍' },
    'Joined': { 'zh-CN': '已加入', 'zh-TW': '已加入' },
    'Admin': { 'zh-CN': '管理员', 'zh-TW': '管理員' },
    'Access': { 'zh-CN': '访问权限', 'zh-TW': '存取權' },
    'Permissions': { 'zh-CN': '权限', 'zh-TW': '權限' },
    'Audit Log': { 'zh-CN': '审计日志', 'zh-TW': '稽核日誌' },
    'Team URL': { 'zh-CN': '团队 URL', 'zh-TW': '團隊 URL' },
    'Team Avatar': { 'zh-CN': '团队头像', 'zh-TW': '團隊頭像' },
    'This is your team\'s visible name within Vercel. For example, the name of your company or department.': {
      'zh-CN': '这是团队在 Vercel 中的可见名称，例如公司或部门名称。',
      'zh-TW': '這是團隊在 Vercel 中的可見名稱，例如公司或部門名稱。',
    },
    'This is your team\'s URL namespace on Vercel. Within it, your team can inspect their projects, check out any recent activity, or configure settings to their liking.': {
      'zh-CN': '这是团队在 Vercel 上的 URL 命名空间。团队可在其中查看项目、最近活动，或按偏好配置设置。',
      'zh-TW': '這是團隊在 Vercel 上的 URL 命名空間。團隊可在其中檢視專案、近期活動，或依偏好調整設定。',
    },
    'This is your team\'s avatar.': { 'zh-CN': '这是团队的头像。', 'zh-TW': '這是團隊的頭像。' },
    'By default, the URL of every new Preview Deployment ends with': {
      'zh-CN': '默认情况下，每个新预览部署的 URL 都以',
      'zh-TW': '預設情況下，每個新預覽部署的 URL 都以',
    },
    '. This setting allows you to choose your own custom domain in place of this suffix.': {
      'zh-CN': '结尾。可在此选择自定义域名替代此后缀。',
      'zh-TW': '結尾。可在此選擇自訂網域取代此後綴。',
    },
    'This is your team\'s ID within Vercel.': { 'zh-CN': '这是团队在 Vercel 中的 ID。', 'zh-TW': '這是團隊在 Vercel 中的 ID。' },
    'Used when interacting with the Vercel API.': {
      'zh-CN': '与 Vercel API 交互时使用。',
      'zh-TW': '與 Vercel API 互動時使用。',
    },
    'Vercel Toolbar': { 'zh-CN': 'Vercel 工具栏', 'zh-TW': 'Vercel 工具列' },
    'Enable the Vercel Toolbar on your Deployments.': {
      'zh-CN': '在部署上启用 Vercel 工具栏。',
      'zh-TW': '在部署上啟用 Vercel 工具列。',
    },
    'Pre-Production Deployments': { 'zh-CN': '预生产部署', 'zh-TW': '預生產部署' },
    'Production Deployments': { 'zh-CN': '生产部署', 'zh-TW': '正式部署' },
    'Default (on)': { 'zh-CN': '默认（开启）', 'zh-TW': '預設（開啟）' },
    'To use the toolbar in production your team members need the': {
      'zh-CN': '要在生产环境中使用工具栏，团队成员需要',
      'zh-TW': '若要在正式環境使用工具列，團隊成員需要',
    },
    'Chrome extension': { 'zh-CN': 'Chrome 扩展程序', 'zh-TW': 'Chrome 擴充功能' },
    'or to enable the toolbar for that domain in the toolbar menu.': {
      'zh-CN': '，或在工具栏菜单中为该域名启用工具栏。',
      'zh-TW': '，或在工具列選單中為該網域啟用工具列。',
    },
    'Learn more about using the': { 'zh-CN': '了解如何使用', 'zh-TW': '進一步瞭解使用' },
    'toolbar in production': { 'zh-CN': '生产环境工具栏', 'zh-TW': '正式環境工具列' },
    'Allow this setting to be overridden on the project level.': {
      'zh-CN': '允许在项目级别覆盖此设置。',
      'zh-TW': '允許在專案層級覆寫此設定。',
    },
    'Learn more about the Vercel Toolbar': {
      'zh-CN': '了解 Vercel 工具栏详情',
      'zh-TW': '進一步瞭解 Vercel 工具列',
    },
    'Data Preferences': { 'zh-CN': '数据偏好', 'zh-TW': '資料偏好' },
    'Vercel may train on and share code and chat data with AI model providers for training purposes only. If you turn this on, we will share data going forward for projects owned by this team.': {
      'zh-CN': 'Vercel 可能仅为训练目的，将代码和聊天数据提供给 AI 模型提供商用于训练。开启后，我们将分享该团队所属项目后续的数据。',
      'zh-TW': 'Vercel 可能僅為訓練目的，將程式碼和聊天資料提供給 AI 模型供應商進行訓練。開啟後，我們將分享此團隊所擁有專案往後的資料。',
    },
    'Account Security': { 'zh-CN': '账户安全', 'zh-TW': '帳戶安全' },
    'Connected Accounts': { 'zh-CN': '已关联账户', 'zh-TW': '已連結帳戶' },
    'Change Password': { 'zh-CN': '修改密码', 'zh-TW': '變更密碼' },
    'Password': { 'zh-CN': '密码', 'zh-TW': '密碼' },
    'Email': { 'zh-CN': '邮箱', 'zh-TW': '電子郵件' },
    'Email Address': { 'zh-CN': '邮箱地址', 'zh-TW': '電子郵件地址' },
    'Full Name': { 'zh-CN': '姓名', 'zh-TW': '姓名' },
    'Username': { 'zh-CN': '用户名', 'zh-TW': '使用者名稱' },
    'Avatar': { 'zh-CN': '头像', 'zh-TW': '頭像' },
    'Upload Avatar': { 'zh-CN': '上传头像', 'zh-TW': '上傳頭像' },
    'Delete Account': { 'zh-CN': '删除账户', 'zh-TW': '刪除帳戶' },
    'Sign Out': { 'zh-CN': '退出登录', 'zh-TW': '登出' },
    'Sign Out of All Sessions': { 'zh-CN': '退出所有会话', 'zh-TW': '登出所有工作階段' },
    'Notification Settings': { 'zh-CN': '通知设置', 'zh-TW': '通知設定' },
    'Email Notifications': { 'zh-CN': '邮件通知', 'zh-TW': '電子郵件通知' },
    'Marketing Emails': { 'zh-CN': '营销邮件', 'zh-TW': '行銷郵件' },
    'Timezone': { 'zh-CN': '时区', 'zh-TW': '時區' },
    'Passkeys': { 'zh-CN': '通行密钥', 'zh-TW': '通行金鑰' },
    'Recovery Codes': { 'zh-CN': '恢复代码', 'zh-TW': '復原碼' },
    'Continue with GitHub': { 'zh-CN': '使用 GitHub 继续', 'zh-TW': '使用 GitHub 繼續' },
    'Continue with Google': { 'zh-CN': '使用 Google 继续', 'zh-TW': '使用 Google 繼續' },
    'Continue with GitLab': { 'zh-CN': '使用 GitLab 继续', 'zh-TW': '使用 GitLab 繼續' },
    'Continue with Bitbucket': { 'zh-CN': '使用 Bitbucket 继续', 'zh-TW': '使用 Bitbucket 繼續' },
    'Continue with Email': { 'zh-CN': '使用邮箱继续', 'zh-TW': '使用電子郵件繼續' },
    'Forgot password?': { 'zh-CN': '忘记密码？', 'zh-TW': '忘記密碼？' },
    'Reset password': { 'zh-CN': '重置密码', 'zh-TW': '重設密碼' },
    'Create an account': { 'zh-CN': '创建账户', 'zh-TW': '建立帳戶' },
    'Already have an account?': { 'zh-CN': '已有账户？', 'zh-TW': '已有帳戶？' },
    "Don't have an account?": { 'zh-CN': '还没有账户？', 'zh-TW': '還沒有帳戶？' },
    'Verify your email': { 'zh-CN': '验证邮箱', 'zh-TW': '驗證電子郵件' },
    'Verification code': { 'zh-CN': '验证码', 'zh-TW': '驗證碼' },
    'Resend code': { 'zh-CN': '重新发送验证码', 'zh-TW': '重新傳送驗證碼' },
    'Accept Invitation': { 'zh-CN': '接受邀请', 'zh-TW': '接受邀請' },
    'Decline': { 'zh-CN': '拒绝', 'zh-TW': '拒絕' },
    'Products': { 'zh-CN': '产品', 'zh-TW': '產品' },
    'Solutions': { 'zh-CN': '解决方案', 'zh-TW': '解決方案' },
    'Resources': { 'zh-CN': '资源', 'zh-TW': '資源' },
    'Docs': { 'zh-CN': '文档', 'zh-TW': '文件' },
    'Guides': { 'zh-CN': '指南', 'zh-TW': '指南' },
    'Pricing': { 'zh-CN': '定价', 'zh-TW': '定價' },
    'Customers': { 'zh-CN': '客户案例', 'zh-TW': '客戶案例' },
    'Partners': { 'zh-CN': '合作伙伴', 'zh-TW': '合作夥伴' },
    'Blog': { 'zh-CN': '博客', 'zh-TW': '部落格' },
    'Careers': { 'zh-CN': '招聘', 'zh-TW': '人才招募' },
    'About': { 'zh-CN': '关于我们', 'zh-TW': '關於我們' },
    'Trust Center': { 'zh-CN': '信任中心', 'zh-TW': '信任中心' },
    'Contact Sales': { 'zh-CN': '联系销售', 'zh-TW': '聯絡銷售' },
    'Get a Demo': { 'zh-CN': '预约演示', 'zh-TW': '預約示範' },
    'Start Deploying': { 'zh-CN': '开始部署', 'zh-TW': '開始部署' },
    'Deploy Now': { 'zh-CN': '立即部署', 'zh-TW': '立即部署' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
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
    'Deployment': { 'zh-CN': '部署', 'zh-TW': '部署' },
    'Deployment Settings': { 'zh-CN': '部署设置', 'zh-TW': '部署設定' },
    'Build Logs': { 'zh-CN': '构建日志', 'zh-TW': '構建日誌' },
    'Runtime Logs': { 'zh-CN': '运行日志', 'zh-TW': '運行日誌' },
    'Function Logs': { 'zh-CN': '函数日志', 'zh-TW': '函式日誌' },
    'Rollback': { 'zh-CN': '回滚', 'zh-TW': '復原' },
    'Promote to Production': { 'zh-CN': '提升到生产环境', 'zh-TW': '提升至正式環境' },
    'Assign Domain': { 'zh-CN': '分配域名', 'zh-TW': '指派網域' },
    'Deployment URL': { 'zh-CN': '部署地址', 'zh-TW': '部署網址' },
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
    'All Projects': { 'zh-CN': '所有项目', 'zh-TW': '所有專案' },
    'Recent Projects': { 'zh-CN': '最近项目', 'zh-TW': '最近專案' },
    'Project ID': { 'zh-CN': '项目 ID', 'zh-TW': '專案 ID' },
    'Project Overview': { 'zh-CN': '项目概览', 'zh-TW': '專案概覽' },
    'Project Domain': { 'zh-CN': '项目域名', 'zh-TW': '專案網域' },
    'Project Details': { 'zh-CN': '项目详情', 'zh-TW': '專案詳情' },
    'Delete Project': { 'zh-CN': '删除项目', 'zh-TW': '刪除專案' },
    'Transfer': { 'zh-CN': '转移', 'zh-TW': '轉移' },
    'Clone Template': { 'zh-CN': '克隆模板', 'zh-TW': '複製範本' },
    'Templates': { 'zh-CN': '模板', 'zh-TW': '範本' },
    'Git Repository': { 'zh-CN': 'Git 仓库', 'zh-TW': 'Git 儲存庫' },
    'Repository': { 'zh-CN': '仓库', 'zh-TW': '儲存庫' },
    'Default Branch': { 'zh-CN': '默认分支', 'zh-TW': '預設分支' },
    'Production Branch': { 'zh-CN': '生产分支', 'zh-TW': '正式分支' },
    'Preview Branch': { 'zh-CN': '预览分支', 'zh-TW': '預覽分支' },
    'Automatic Deployments': { 'zh-CN': '自动部署', 'zh-TW': '自動部署' },
    'Ignored Build Step': { 'zh-CN': '忽略构建步骤', 'zh-TW': '略過構建步驟' },
    'Build Cache': { 'zh-CN': '构建缓存', 'zh-TW': '構建快取' },
    'Build Machine': { 'zh-CN': '构建机器', 'zh-TW': '構建機器' },
    'Build Time': { 'zh-CN': '构建时间', 'zh-TW': '構建時間' },
    'Build Output': { 'zh-CN': '构建输出', 'zh-TW': '構建輸出' },
    'Build Settings': { 'zh-CN': '构建设置', 'zh-TW': '構建設定' },
    'Build Step': { 'zh-CN': '构建步骤', 'zh-TW': '構建步驟' },
    'Deploy Hook': { 'zh-CN': '部署钩子', 'zh-TW': '部署鉤子' },
    'Create Deploy Hook': { 'zh-CN': '创建部署钩子', 'zh-TW': '建立部署鉤子' },
    'Cancel Deployment': { 'zh-CN': '取消部署', 'zh-TW': '取消部署' },
    'Delete Deployment': { 'zh-CN': '删除部署', 'zh-TW': '刪除部署' },
    'Deployment Protection': { 'zh-CN': '部署保护', 'zh-TW': '部署保護' },
    'Deployment ID': { 'zh-CN': '部署 ID', 'zh-TW': '部署 ID' },
    'Deployment Status': { 'zh-CN': '部署状态', 'zh-TW': '部署狀態' },
    'Instant Rollback': { 'zh-CN': '即时回滚', 'zh-TW': '即時復原' },
    'Inspect': { 'zh-CN': '检查', 'zh-TW': '檢視' },
    'Visit': { 'zh-CN': '访问', 'zh-TW': '造訪' },
    'Duration': { 'zh-CN': '耗时', 'zh-TW': '耗時' },
    'Author': { 'zh-CN': '作者', 'zh-TW': '作者' },
    'Target': { 'zh-CN': '目标', 'zh-TW': '目標' },
    'Commit Message': { 'zh-CN': '提交信息', 'zh-TW': '提交訊息' },
    'Commit Hash': { 'zh-CN': '提交哈希', 'zh-TW': '提交雜湊' },
    'Preview Deployment': { 'zh-CN': '预览部署', 'zh-TW': '預覽部署' },
    'Production Deployment': { 'zh-CN': '生产部署', 'zh-TW': '正式部署' },
    'Preview Comments': { 'zh-CN': '预览评论', 'zh-TW': '預覽留言' },
    'Comments': { 'zh-CN': '评论', 'zh-TW': '留言' },
    'Deployment Retention': { 'zh-CN': '部署保留期', 'zh-TW': '部署保留期' },
    'Deployment Retention Policy': { 'zh-CN': '部署保留策略', 'zh-TW': '部署保留原則' },
    'Set how long deployments are kept for new projects in this team. Visit Project settings to review or change individual projects.': { 'zh-CN': '设置本团队新项目部署的保留时长。可前往项目设置查看或修改单个项目。', 'zh-TW': '設定此團隊新專案部署的保留時長。可前往專案設定檢視或變更個別專案。' },
    'Canceled Deployments': { 'zh-CN': '已取消部署', 'zh-TW': '已取消部署' },
    'Errored Deployments': { 'zh-CN': '错误部署', 'zh-TW': '錯誤部署' },
    'Apply this policy to all existing projects': { 'zh-CN': '将此策略应用到所有现有项目', 'zh-TW': '將此原則套用至所有現有專案' },
    'Learn more about Deployment Retention Policy': { 'zh-CN': '了解部署保留策略详情', 'zh-TW': '進一步瞭解部署保留原則' },
    'Custom Domain': { 'zh-CN': '自定义域名', 'zh-TW': '自訂網域' },
    'Apex Domain': { 'zh-CN': '顶级域名', 'zh-TW': '頂級網域' },
    'Primary Domain': { 'zh-CN': '主域名', 'zh-TW': '主網域' },
    'Domain Configuration': { 'zh-CN': '域名配置', 'zh-TW': '網域設定' },
    'Invalid Configuration': { 'zh-CN': '配置无效', 'zh-TW': '設定無效' },
    'Pending Verification': { 'zh-CN': '待验证', 'zh-TW': '待驗證' },
    'Check Configuration': { 'zh-CN': '检查配置', 'zh-TW': '檢查設定' },
    'SSL Certificate': { 'zh-CN': 'SSL 证书', 'zh-TW': 'SSL 憑證' },
    'Auto-renew': { 'zh-CN': '自动续期', 'zh-TW': '自動續約' },
    'Renew': { 'zh-CN': '续期', 'zh-TW': '續約' },
    'TTL': { 'zh-CN': 'TTL', 'zh-TW': 'TTL' },
    'A Record': { 'zh-CN': 'A 记录', 'zh-TW': 'A 記錄' },
    'CNAME Record': { 'zh-CN': 'CNAME 记录', 'zh-TW': 'CNAME 記錄' },
    'TXT Record': { 'zh-CN': 'TXT 记录', 'zh-TW': 'TXT 記錄' },
    'MX Record': { 'zh-CN': 'MX 记录', 'zh-TW': 'MX 記錄' },
    'Add Domains': { 'zh-CN': '添加域名', 'zh-TW': '新增網域' },
    'Add one or more domains to this project and choose one destination for all of them. Domains connected to an environment are aliased to the most recent deployment in that environment.': {
      'zh-CN': '为本项目添加一个或多个域名，并为它们统一选择去向。连接到环境的域名会指向该环境最近的部署。',
      'zh-TW': '為本專案新增一或多個網域，並為它們統一選擇去向。連線到環境的網域會指向該環境最近的部署。',
    },
    'Or paste multiple domains, one per line.': { 'zh-CN': '或粘贴多个域名，每行一个。', 'zh-TW': '或貼上多個網域，每行一個。' },
    'Connect to an environment': { 'zh-CN': '连接到环境', 'zh-TW': '連線到環境' },
    'Redirect to Another Domain': { 'zh-CN': '重定向到其他域名', 'zh-TW': '重新導向到其他網域' },
    'No Redirect': { 'zh-CN': '不重定向', 'zh-TW': '不重新導向' },
    'Create Store': { 'zh-CN': '创建存储库', 'zh-TW': '建立儲存庫' },
    'Store Name': { 'zh-CN': '存储库名称', 'zh-TW': '儲存庫名稱' },
    'Connect Store': { 'zh-CN': '连接存储库', 'zh-TW': '連線儲存庫' },
    'Connect Database': { 'zh-CN': '连接数据库', 'zh-TW': '連線資料庫' },
    'Create Database': { 'zh-CN': '创建数据库', 'zh-TW': '建立資料庫' },
    'Environment Variable': { 'zh-CN': '环境变量', 'zh-TW': '環境變數' },
    'Add Environment Variable': { 'zh-CN': '添加环境变量', 'zh-TW': '新增環境變數' },
    'Production Environment': { 'zh-CN': '生产环境', 'zh-TW': '正式環境' },
    'Preview Environment': { 'zh-CN': '预览环境', 'zh-TW': '預覽環境' },
    'Development Environment': { 'zh-CN': '开发环境', 'zh-TW': '開發環境' },
    'All Environments': { 'zh-CN': '所有环境', 'zh-TW': '所有環境' },
    'Encrypted': { 'zh-CN': '已加密', 'zh-TW': '已加密' },
    'Read-only': { 'zh-CN': '只读', 'zh-TW': '唯讀' },
    'Read/Write': { 'zh-CN': '读写', 'zh-TW': '讀寫' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Used to identify your Project on the Dashboard, Vercel CLI, and in the URL of your Deployments.': {
      'zh-CN': '用于在仪表盘、Vercel CLI 以及部署 URL 中标识你的项目。',
      'zh-TW': '用於在儀表板、Vercel CLI 以及部署網址中識別你的專案。',
    },
    "This is your project's avatar. Click it or drop an image to upload.": {
      'zh-CN': '这是项目头像。点击它或拖放图片即可上传。',
      'zh-TW': '這是專案頭像。點擊它或拖放圖片即可上傳。',
    },
    'An avatar is optional but recommended.': {
      'zh-CN': '头像为可选项，但建议设置。',
      'zh-TW': '頭像為選用項目，但建議設定。',
    },
    'Project Tier': { 'zh-CN': '项目层级', 'zh-TW': '專案層級' },
    'Upgrade this project for deeper bot signals, anomaly alerts, and enhanced log context. Requires a Pro team plan.': {
      'zh-CN': '升级此项目可获得更深入的机器人信号、异常告警与增强日志上下文。需要 Pro 团队方案。',
      'zh-TW': '升級此專案可獲得更深入的機器人訊號、異常警示與增強日誌脈絡。需要 Pro 團隊方案。',
    },
    'Learn about Priority Projects': { 'zh-CN': '了解优先项目', 'zh-TW': '瞭解優先專案' },
    'Default (controlled at the team level)': { 'zh-CN': '默认（在团队层级控制）', 'zh-TW': '預設（在團隊層級控制）' },
    'This setting allows you to choose your own custom domain in place of this suffix.': {
      'zh-CN': '可在此选择自定义域名替代此后缀。',
      'zh-TW': '可在此選擇自訂網域取代此後綴。',
    },
    'This takes precedence over the team-level preview deployment suffix.': {
      'zh-CN': '此设置优先于团队层级的预览部署后缀。',
      'zh-TW': '此設定優先於團隊層級的預覽部署後綴。',
    },
    'This feature is available on the Pro plan for $100 per month.': {
      'zh-CN': '此功能在 Pro 方案中可用，每月 $100。',
      'zh-TW': '此功能在 Pro 方案中可用，每月 $100。',
    },
    'for $100 per month.': { 'zh-CN': '，每月 $100。', 'zh-TW': '，每月 $100。' },
    'Vercel may train on and share code and chat data with AI model providers for training purposes only. If you turn this off, we will not share data going forward for this project.': {
      'zh-CN': 'Vercel 可能仅为训练目的，将代码和聊天数据提供给 AI 模型提供商用于训练。关闭后，我们将不再分享该项目后续的数据。',
      'zh-TW': 'Vercel 可能僅為訓練目的，將程式碼和聊天資料提供給 AI 模型供應商進行訓練。關閉後，我們將不再分享此專案往後的資料。',
    },
    "Improve models with this project's data": {
      'zh-CN': '使用此项目的数据改进模型',
      'zh-TW': '使用此專案的資料改進模型',
    },
    'Disabled globally at Team level. To manage, open Team Settings.': {
      'zh-CN': '已在团队层级全局禁用。如需管理，请打开团队设置。',
      'zh-TW': '已在團隊層級全域停用。如需管理，請開啟團隊設定。',
    },
    'Transfer your project to another team without downtime or workflow interruptions.': {
      'zh-CN': '将项目转移到另一个团队，无需停机或中断工作流。',
      'zh-TW': '將專案轉移到另一個團隊，無需停機或中斷工作流程。',
    },
    'Transferring Projects': { 'zh-CN': '转移项目', 'zh-TW': '轉移專案' },
    'Pause Project': { 'zh-CN': '暂停项目', 'zh-TW': '暫停專案' },
    'Temporarily stop serving your Production Deployment so the project stops using metered resources. You can resume it at any time.': {
      'zh-CN': '暂时停止服务生产部署，使项目不再使用计费资源。可随时恢复。',
      'zh-TW': '暫時停止服務正式部署，使專案不再使用計費資源。可隨時恢復。',
    },
    'Preview Deployments, settings, and data are unaffected.': {
      'zh-CN': '预览部署、设置与数据不受影响。',
      'zh-TW': '預覽部署、設定與資料不受影響。',
    },
    'Learn more about pausing projects': { 'zh-CN': '了解暂停项目详情', 'zh-TW': '進一步瞭解暫停專案' },
    'Permanently delete this project and all deployments, domains, environment variables, serverless functions, and settings.': {
      'zh-CN': '永久删除此项目及其所有部署、域名、环境变量、无服务器函数和设置。',
      'zh-TW': '永久刪除此專案及其所有部署、網域、環境變數、無伺服器函式和設定。',
    },
    'Find Domain': { 'zh-CN': '查找域名', 'zh-TW': '尋找網域' },
    'Free .app or .dev Domain with Pro': {
      'zh-CN': 'Pro 赠送免费 .app 或 .dev 域名',
      'zh-TW': 'Pro 免費贈送 .app 或 .dev 網域',
    },
    'Framework Settings': { 'zh-CN': '框架设置', 'zh-TW': '框架設定' },
    'When using a framework for a new project, it will be automatically detected. As a result, several project settings are automatically configured to achieve the best result. You can override them below.': {
      'zh-CN': '使用框架创建新项目时将自动检测框架。因此，多项项目设置会自动配置以获得最佳结果。你可以在下方覆盖这些设置。',
      'zh-TW': '使用框架建立新專案時將自動偵測框架。因此，多項專案設定會自動設定以獲得最佳結果。你可以在下方覆寫這些設定。',
    },
    'Development Command': { 'zh-CN': '开发命令', 'zh-TW': '開發命令' },
    'Override': { 'zh-CN': '覆盖', 'zh-TW': '覆寫' },
    'Build and Development Settings': { 'zh-CN': '构建与开发设置', 'zh-TW': '建置與開發設定' },
    'The directory within your project, where your code is located. Leave this field empty if your code is not located in a subdirectory.': {
      'zh-CN': '项目中存放代码的目录。如果代码不在子目录中，请将此字段留空。',
      'zh-TW': '專案中存放程式碼的目錄。如果程式碼不在子目錄中，請將此欄位留空。',
    },
    'Include files outside the root directory in the': {
      'zh-CN': '将根目录之外的文件包含到',
      'zh-TW': '將根目錄之外的檔案納入',
    },
    'Skip deployments': { 'zh-CN': '跳过部署', 'zh-TW': '略過部署' },
    'when there are no changes to the root directory or its dependencies.': {
      'zh-CN': '当根目录或其依赖未发生变更时。',
      'zh-TW': '當根目錄或其依賴未發生變更時。',
    },
    'Vercel skips builds for commits with a previously deployed SHA. Override with a shell command that exits 1 (build) or 0 (skip).': {
      'zh-CN': '对于已部署过相同 SHA 的提交，Vercel 将跳过构建。可用退出码为 1（构建）或 0（跳过）的 shell 命令覆盖此规则。',
      'zh-TW': '對於已部署過相同 SHA 的提交，Vercel 將略過建置。可用結束碼為 1（建置）或 0（略過）的 shell 命令覆寫此規則。',
    },
    'Behavior': { 'zh-CN': '行为', 'zh-TW': '行為' },
    'Automatic': { 'zh-CN': '自动', 'zh-TW': '自動' },
    'The Node.js version used during builds and for Serverless Functions. Redeploy to apply changes.': {
      'zh-CN': '构建期间与无服务器函数使用的 Node.js 版本。重新部署后更改生效。',
      'zh-TW': '建置期間與無伺服器函式使用的 Node.js 版本。重新部署後變更生效。',
    },
    'Roll out changes gradually by defining a traffic percentage for each stage.': {
      'zh-CN': '通过为每个阶段定义流量百分比来逐步发布变更。',
      'zh-TW': '透過為每個階段定義流量百分比來逐步發布變更。',
    },
    'Run Production builds before Pre-Production builds.': {
      'zh-CN': '先运行生产构建，再运行预生产构建。',
      'zh-TW': '先執行正式建置，再執行預生產建置。',
    },
    'Define a retention period for all Deployments for this Project. Deployments will be deleted after the defined time.': {
      'zh-CN': '为此项目的所有部署定义保留期限。超过设定时间后部署将被删除。',
      'zh-TW': '為此專案的所有部署定義保留期限。超過設定時間後部署將被刪除。',
    },
    'Shareable Links': { 'zh-CN': '可分享链接', 'zh-TW': '可分享連結' },
    "Give collaborators outside your Vercel team access to protected deployments.": {
      'zh-CN': '让 Vercel 团队之外的协作者也能访问受保护部署。',
      'zh-TW': '讓 Vercel 團隊之外的協作者也能存取受保護部署。',
    },
    "Create links for any deployment's up-to-date URL from the Share button on a deployment page, or from the toolbar on a Preview deployment. Shareable Links bypass Vercel Authentication, Password Protection, and Trusted IPs when those features are enabled. Active links for this project are listed below.": {
      'zh-CN': '可在部署页面的分享按钮或预览部署工具栏中，为任一部署的最新 URL 创建链接。启用后，可分享链接将绕过 Vercel 身份验证、密码保护与受信任 IP。本项目的有效链接列于下方。',
      'zh-TW': '可在部署頁面的分享按鈕或預覽部署工具列中，為任一部署的最新 URL 建立連結。啟用後，可分享連結將繞過 Vercel 身分驗證、密碼保護與受信任 IP。本專案的有效連結列於下方。',
    },
    'No active shareable links': { 'zh-CN': '暂无可用分享链接', 'zh-TW': '尚無可用分享連結' },
    "Links created from the Share button on this project's deployments will appear here.": {
      'zh-CN': '从本项目部署的分享按钮创建的链接将显示在此处。',
      'zh-TW': '從本專案部署的分享按鈕建立的連結將顯示在此處。',
    },
    'View All in Team Settings': { 'zh-CN': '在团队设置中查看全部', 'zh-TW': '在團隊設定中檢視全部' },
    'Deployment Protection Exceptions': { 'zh-CN': '部署保护例外', 'zh-TW': '部署保護例外' },
    'Specify pre-production domains to exclude from Deployment Protection. Listed domains are unprotected and publicly accessible.': {
      'zh-CN': '指定需要排除在部署保护之外的预生产域名。列出的域名不受保护，可公开访问。',
      'zh-TW': '指定需要排除在部署保護之外的預生產網域。列出的網域不受保護，可公開存取。',
    },
    'OPTIONS Allowlist': { 'zh-CN': 'OPTIONS 允许列表', 'zh-TW': 'OPTIONS 允許清單' },
    'Specify paths where OPTIONS requests bypass deployment protection. This allows CORS preflight requests, which browsers send without authentication. Any OPTIONS request whose path starts with a listed prefix bypasses protection.': {
      'zh-CN': '指定 OPTIONS 请求绕过部署保护的路径。这样可放行浏览器在未认证情况下发送的 CORS 预检请求。路径以所列前缀开头的 OPTIONS 请求将绕过保护。',
      'zh-TW': '指定 OPTIONS 要求繞過部署保護的路徑。這樣可放行瀏覽器在未驗證情況下傳送的 CORS 預檢要求。路徑以所列前置詞開頭的 OPTIONS 要求將繞過保護。',
    },
    'Allow OPTIONS Requests': { 'zh-CN': '允许 OPTIONS 请求', 'zh-TW': '允許 OPTIONS 要求' },
    'Protected Sourcemaps': { 'zh-CN': '受保护 Sourcemaps', 'zh-TW': '受保護 Sourcemaps' },
    'Ensures sourcemaps are only accessible to authenticated team members.': {
      'zh-CN': '确保 Sourcemap 仅可供已认证的团队成员访问。',
      'zh-TW': '確保 Sourcemap 僅可供已驗證的團隊成員存取。',
    },
    'Create Connection': { 'zh-CN': '创建连接', 'zh-TW': '建立連線' },
    'Require visitors to sign in with your identity provider before accessing your deployments. Each project uses one connection.': {
      'zh-CN': '要求访客在访问部署前使用身份提供商登录。每个项目使用一个连接。',
      'zh-TW': '要求訪客在存取部署前使用身分提供商登入。每個專案使用一個連線。',
    },
    'Learn more about Passport': { 'zh-CN': '了解 Passport 详情', 'zh-TW': '瞭解 Passport 詳情' },
    'Choose the connection this project uses for Passport. A connection links Passport to your identity provider.': {
      'zh-CN': '选择本项目用于 Passport 的连接。连接会将 Passport 关联到你的身份提供商。',
      'zh-TW': '選擇本專案用於 Passport 的連線。連線會將 Passport 關聯到你的身分提供商。',
    },
    'Passport is only available on Enterprise plans.': {
      'zh-CN': 'Passport 仅在 Enterprise 套餐中可用。',
      'zh-TW': 'Passport 僅在 Enterprise 方案中可用。',
    },
    'Advanced Settings': { 'zh-CN': '高级设置', 'zh-TW': '進階設定' },
    'Configure detailed function settings manually.': {
      'zh-CN': '手动配置详细函数设置。',
      'zh-TW': '手動設定詳細函式設定。',
    },
    'A new Deployment is required for your changes to take effect.': {
      'zh-CN': '需重新部署一次，更改方可生效。',
      'zh-TW': '需重新部署一次，變更才會生效。',
    },
    "These are the regions on Vercel's network that your Vercel Functions will execute in. You are limited to 1 region on your current Hobby plan.": {
      'zh-CN': '这些是 Vercel 网络上你的函数将执行所在的区域。当前 Hobby 套餐仅限 1 个区域。',
      'zh-TW': '這些是 Vercel 網路上你的函式將執行所在的區域。目前 Hobby 方案僅限 1 個區域。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Default (controlled at the': { 'zh-CN': '默认（在', 'zh-TW': '預設（在' },
    'level)': { 'zh-CN': '层级控制）', 'zh-TW': '層級控制）' },
    'or to enable the toolbar for that domain in the toolbar menu. Learn more about using the': {
      'zh-CN': '或在工具栏菜单中为该域名启用工具栏。了解如何使用',
      'zh-TW': '或在工具列選單中為該網域啟用工具列。進一步瞭解使用',
    },
    'Learn more about the': { 'zh-CN': '了解', 'zh-TW': '進一步瞭解' },
    'Custom Domain Suffix (formerly Preview Deployment Suffix)': {
      'zh-CN': '自定义域名后缀（原预览部署后缀）',
      'zh-TW': '自訂網域後綴（原預覽部署後綴）',
    },
    '. This setting allows you to choose your own custom domain in place of this suffix. This takes precedence over the team-level custom domain suffix.': {
      'zh-CN': '结尾。可在此选择自定义域名替代此后缀。此设置优先于团队层级的自定义域名后缀。',
      'zh-TW': '結尾。可在此選擇自訂網域取代此後綴。此設定優先於團隊層級的自訂網域後綴。',
    },
    'This takes precedence over the team-level custom domain suffix.': {
      'zh-CN': '此设置优先于团队层级的自定义域名后缀。',
      'zh-TW': '此設定優先於團隊層級的自訂網域後綴。',
    },
    'for $100': { 'zh-CN': '费用 $100', 'zh-TW': '費用 $100' },
    'Improve models with this project’s data': {
      'zh-CN': '使用此项目的数据改进模型',
      'zh-TW': '使用此專案的資料改進模型',
    },
    'Disabled globally at Team level. To manage, open': {
      'zh-CN': '已在团队层级全局禁用。如需管理，请打开',
      'zh-TW': '已在團隊層級全域停用。如需管理，請開啟',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Manage and assign roles on this project. Team members can be managed from Team settings.': {
      'zh-CN': '管理并分配此项目的角色。团队成员可在团队设置中管理。',
      'zh-TW': '管理並指派此專案的角色。團隊成員可在團隊設定中管理。',
    },
    'Manage and assign roles on this project. Team members can be managed from': {
      'zh-CN': '管理并分配此项目的角色。团队成员管理请前往',
      'zh-TW': '管理並指派此專案的角色。團隊成員管理請前往',
    },
    'Assign project role': { 'zh-CN': '分配项目角色', 'zh-TW': '指派專案角色' },
    'Team members with the Developer or Contributor role can have Project Roles assigned. You can also map Access Groups to this project and invite new team members with access to only this project as Contributors.': {
      'zh-CN': '拥有开发者或贡献者角色的团队成员可被分配项目角色。你还可以将访问组映射到该项目，并以贡献者身份邀请仅可访问此项目的新团队成员。',
      'zh-TW': '擁有開發者或貢獻者角色的團隊成員可被指派專案角色。你還可以將存取群組對應到此專案，並以貢獻者身分邀請僅可存取此專案的新團隊成員。',
    },
    'Team members with the': { 'zh-CN': '拥有', 'zh-TW': '擁有' },
    'or': { 'zh-CN': '或', 'zh-TW': '或' },
    'role can have Project Roles assigned. You can also map Access Groups to this project and invite new team members with access to only this project as Contributors.': {
      'zh-CN': '角色的团队成员可被分配项目角色。你还可以将访问组映射到该项目，并以贡献者身份邀请仅可访问此项目的新团队成员。',
      'zh-TW': '角色的團隊成員可被指派專案角色。你還可以將存取群組對應到此專案，並以貢獻者身分邀請僅可存取此專案的新團隊成員。',
    },
    'Team Member, Access Group or Email': {
      'zh-CN': '团队成员、访问组或邮箱',
      'zh-TW': '團隊成員、存取群組或電子郵件',
    },
    'Project Role': { 'zh-CN': '项目角色', 'zh-TW': '專案角色' },
    'Project Viewer': { 'zh-CN': '项目查看者', 'zh-TW': '專案檢視者' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Link Shared Variable': { 'zh-CN': '关联共享变量', 'zh-TW': '關聯共用變數' },
    'Store API keys, tokens, and config securely.': {
      'zh-CN': '安全地存储 API 密钥、令牌与配置。',
      'zh-TW': '安全地儲存 API 金鑰、權杖與設定。',
    },
    'Learn more about environment variables': {
      'zh-CN': '了解环境变量详情',
      'zh-TW': '進一步瞭解環境變數',
    },
    'Shared': { 'zh-CN': '共享', 'zh-TW': '共用' },
    'All Editors': { 'zh-CN': '所有编辑者', 'zh-TW': '所有編輯者' },
    'All Variables': { 'zh-CN': '所有变量', 'zh-TW': '所有變數' },
    'No Environment Variables Added': {
      'zh-CN': '尚未添加环境变量',
      'zh-TW': '尚未新增環境變數',
    },
    'Add Environment Variables to Production, Preview, and Development environments, including branches in Preview.': {
      'zh-CN': '为生产、预览和开发环境添加环境变量，包括预览环境中的分支。',
      'zh-TW': '為生產、預覽與開發環境新增環境變數，包括預覽環境中的分支。',
    },
    'Enable access to System Environment Variables': {
      'zh-CN': '允许访问系统环境变量',
      'zh-TW': '允許存取系統環境變數',
    },
    'Enable access to': { 'zh-CN': '允许访问', 'zh-TW': '允許存取' },
    'System Environment Variables': {
      'zh-CN': '系统环境变量',
      'zh-TW': '系統環境變數',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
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
    'Git Commits': { 'zh-CN': 'Git 提交', 'zh-TW': 'Git 提交' },
    'Control how Vercel handles commits in your connected Git repository.': {
      'zh-CN': '控制 Vercel 如何处理已连接 Git 仓库中的提交。',
      'zh-TW': '控制 Vercel 如何處理已連線 Git 儲存庫中的提交。',
    },
    'Commit Status': { 'zh-CN': '提交状态', 'zh-TW': '提交狀態' },
    'Consolidated Commit Status': { 'zh-CN': '合并提交状态', 'zh-TW': '合併提交狀態' },
    'With Soft Failures': { 'zh-CN': '允许软失败', 'zh-TW': '允許軟失敗' },
    'Inherit from Team (Disabled)': { 'zh-CN': '继承自团队（已禁用）', 'zh-TW': '繼承自團隊（已停用）' },
    'Git Large File Storage (LFS)': { 'zh-CN': 'Git 大文件存储 (LFS)', 'zh-TW': 'Git 大型檔案儲存 (LFS)' },
    'Git LFS replaces large files such as audio samples, videos, datasets, and graphics with text pointers inside Git, while storing the file contents on a remote server like GitHub.com or GitHub Enterprise.': {
      'zh-CN': 'Git LFS 会用 Git 内的文本指针替换音频样本、视频、数据集和图形等大文件，同时将文件内容存储在 GitHub.com 或 GitHub Enterprise 等远程服务器上。',
      'zh-TW': 'Git LFS 會以 Git 內的文字指標取代音訊樣本、影片、資料集與圖形等大型檔案，同時將檔案內容儲存在 GitHub.com 或 GitHub Enterprise 等遠端伺服器上。',
    },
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
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Deployment Details': { 'zh-CN': '部署详情', 'zh-TW': '部署詳情' },
    'Latest': { 'zh-CN': '最新', 'zh-TW': '最新' },
    'Current': { 'zh-CN': '当前', 'zh-TW': '目前' },
    'Deployment Summary': { 'zh-CN': '部署摘要', 'zh-TW': '部署摘要' },
    'Static Assets': { 'zh-CN': '静态资源', 'zh-TW': '靜態資源' },
    'Deployment Checks': { 'zh-CN': '部署检查', 'zh-TW': '部署檢查' },
    'No checks configured': { 'zh-CN': '未配置检查', 'zh-TW': '尚未設定檢查' },
    'Use events or statuses from your checks provider to determine when a deployment is promoted to Production.': {
      'zh-CN': '使用检查服务商的事件或状态，判断部署何时升级到正式环境。',
      'zh-TW': '使用檢查服務商的事件或狀態，判斷部署何時升級至正式環境。',
    },
    'Add Checks': { 'zh-CN': '添加检查', 'zh-TW': '新增檢查' },
    'Define checks needed to promote a deployment to production.': {
      'zh-CN': '定义将部署提升到生产环境所需的检查。',
      'zh-TW': '定義將部署提升至正式環境所需的檢查。',
    },
    'Not Enabled': { 'zh-CN': '未启用', 'zh-TW': '未啟用' },
    'Assigning Custom Domains': { 'zh-CN': '分配自定义域名', 'zh-TW': '指派自訂網域' },
    'View and debug runtime logs & errors': { 'zh-CN': '查看并调试运行时日志与错误', 'zh-TW': '檢視並偵錯執行階段日誌與錯誤' },
    'Monitor app health & performance': { 'zh-CN': '监控应用健康与性能', 'zh-TW': '監控應用程式健康與效能' },
    'Performance metrics from real users': { 'zh-CN': '来自真实用户的性能指标', 'zh-TW': '來自真實使用者的效能指標' },
    'Analyze visitors & traffic in real-time': { 'zh-CN': '实时分析访客与流量', 'zh-TW': '即時分析訪客與流量' },
    'Recommendations': { 'zh-CN': '建议', 'zh-TW': '建議' },
    'Build Multiple Deployments Simultaneously': { 'zh-CN': '同时构建多个部署', 'zh-TW': '同時建置多個部署' },
    'Never wait for a queued build.': { 'zh-CN': '无需等待排队中的构建。', 'zh-TW': '無需等待佇列中的建置。' },
    'Prevent Frontend-Backend Mismatches': { 'zh-CN': '防止前后端不匹配', 'zh-TW': '防止前後端不匹配' },
    'Automatically sync client and server versions to avoid deployment conflicts.': {
      'zh-CN': '自动同步客户端与服务端版本，避免部署冲突。',
      'zh-TW': '自動同步用戶端與伺服器版本，避免部署衝突。',
    },
    'Prioritize Production Builds': { 'zh-CN': '优先生产构建', 'zh-TW': '優先正式建置' },
    'To update your Production Deployment, push to the main branch.': {
      'zh-CN': '要更新生产部署，请推送到 main 分支。',
      'zh-TW': '若要更新正式部署，請推送到 main 分支。',
    },
    'To update your Production Deployment, push to the': {
      'zh-CN': '要更新生产部署，请推送到',
      'zh-TW': '若要更新正式部署，請推送到',
    },
    'branch.': { 'zh-CN': '分支。', 'zh-TW': '分支。' },
    'Add Custom Domain': { 'zh-CN': '添加自定义域名', 'zh-TW': '新增自訂網域' },
    'Enable Web Analytics': { 'zh-CN': '启用网站分析', 'zh-TW': '啟用網站分析' },
    'Upgrade to Speed Insights Plus': { 'zh-CN': '升级到 Speed Insights Plus', 'zh-TW': '升級至 Speed Insights Plus' },
    'Set Up Bot Management': { 'zh-CN': '设置机器人管理', 'zh-TW': '設定機器人管理' },
    'Active Branches': { 'zh-CN': '活跃分支', 'zh-TW': '活躍分支' },
    'No Active Branches': { 'zh-CN': '暂无活跃分支', 'zh-TW': '尚無活躍分支' },
    'Commit using our Git connections.': { 'zh-CN': '通过 Git 连接提交。', 'zh-TW': '透過 Git 連線提交。' },
    'Visit with Toolbar': { 'zh-CN': '用工具栏访问', 'zh-TW': '透過工具列造訪' },
    'Scan this QR code to open with the toolbar on a different device.': {
      'zh-CN': '扫描此二维码，在其他设备上打开工具栏。',
      'zh-TW': '掃描此 QR Code，在其他裝置上開啟工具列。',
    },
    'Get easy access to the toolbar on your production deployments:': {
      'zh-CN': '轻松访问生产部署上的工具栏：',
      'zh-TW': '輕鬆存取正式部署上的工具列：',
    },
    'Install Extension': { 'zh-CN': '安装扩展程序', 'zh-TW': '安裝擴充功能' },
    'Vercel Chrome Extension': { 'zh-CN': 'Vercel Chrome 扩展', 'zh-TW': 'Vercel Chrome 擴充功能' },
    'Install the Chrome extension to get Vercel Toolbar on your production site.': {
      'zh-CN': '安装 Chrome 扩展，在生产站点上使用 Vercel 工具栏。',
      'zh-TW': '安裝 Chrome 擴充功能，在生產網站上使用 Vercel 工具列。',
    },
    'Importing from GitHub': { 'zh-CN': '正在从 GitHub 导入', 'zh-TW': '正從 GitHub 匯入' },
    'Vercel Team': { 'zh-CN': 'Vercel 团队', 'zh-TW': 'Vercel 團隊' },
    'Application Preset': { 'zh-CN': '应用预设', 'zh-TW': '應用程式預設' },
    'Import single project': { 'zh-CN': '导入单个项目', 'zh-TW': '匯入單一專案' },
    'Import multi-service project': { 'zh-CN': '导入多服务项目', 'zh-TW': '匯入多服務專案' },
    'Copy prompt': { 'zh-CN': '复制提示词', 'zh-TW': '複製提示詞' },
    'Import a different Git Repository': { 'zh-CN': '导入其他 Git 仓库', 'zh-TW': '匯入其他 Git 儲存庫' },
    'Browse Templates': { 'zh-CN': '浏览模板', 'zh-TW': '瀏覽範本' },
    'Choose where you want to create the project and give it a name.': {
      'zh-CN': '选择要创建项目的位置并为其命名。',
      'zh-TW': '選擇要建立專案的位置並為其命名。',
    },
    'Multiple applications detected in this directory. They can be imported as standalone projects or grouped into a single project using': {
      'zh-CN': '在此目录中检测到多个应用。它们可以作为独立项目导入，或通过',
      'zh-TW': '在此目錄中偵測到多個應用程式。它們可作為獨立專案匯入，或透過',
    },
    'This repository needs a vercel.json to configure its services before it can be deployed. Use the agent prompt below to get started.': {
      'zh-CN': '此仓库在部署前需要一个 vercel.json 来配置其服务。可使用下方的智能体提示词开始。',
      'zh-TW': '此儲存庫在部署前需要一個 vercel.json 來設定其服務。可使用下方的智慧代理提示詞開始。',
    },
    'New repository detected': { 'zh-CN': '检测到新仓库', 'zh-TW': '偵測到新儲存庫' },
    "Once you're ready, start deploying to see the progress here...": {
      'zh-CN': '准备好后即可开始部署，在此查看进度…',
      'zh-TW': '準備好後即可開始部署，在此檢視進度…',
    },
    'Build and Output Settings': { 'zh-CN': '构建与输出设置', 'zh-TW': '建置與輸出設定' },
    'Deploying': { 'zh-CN': '部署中', 'zh-TW': '部署中' },
    'Deployment queued...': { 'zh-CN': '部署排队中…', 'zh-TW': '部署佇列中…' },
    'Tip: Share previews with clients behind a password with': {
      'zh-CN': '提示：与客户分享预览，可通过',
      'zh-TW': '提示：與客戶分享預覽，可透過',
    },
    'Deployed to Production': { 'zh-CN': '已部署到生产环境', 'zh-TW': '已部署至正式環境' },
    'You deployed a new project to': {
      'zh-CN': '你已将新项目部署到',
      'zh-TW': '你已將新專案部署到',
    },
    'in 1 minute.': { 'zh-CN': '，耗时 1 分钟。', 'zh-TW': '，耗時 1 分鐘。' },
    'Continue to': { 'zh-CN': '继续前往', 'zh-TW': '繼續前往' },
    'Add a Custom Domain to your project.': {
      'zh-CN': '为你的项目添加自定义域名。',
      'zh-TW': '為你的專案新增自訂網域。',
    },
    'Enable Speed Insights': { 'zh-CN': '启用速度分析', 'zh-TW': '啟用速度分析' },
    'Track how visitors experience your site over time.': {
      'zh-CN': '跟踪访客随时间对网站的使用体验。',
      'zh-TW': '追蹤訪客隨時間對網站的使用體驗。',
    },
    'Make Your Agent a Vercel Expert': {
      'zh-CN': '让你的智能体成为 Vercel 专家',
      'zh-TW': '讓你的智慧代理成為 Vercel 專家',
    },
    'Paste this prompt into Claude Code, Codex, or Cursor to set up Vercel.': {
      'zh-CN': '将此提示词粘贴到 Claude Code、Codex 或 Cursor，以完成 Vercel 设置。',
      'zh-TW': '將此提示詞貼上到 Claude Code、Codex 或 Cursor，以完成 Vercel 設定。',
    },
    'Vercel Authentication': { 'zh-CN': 'Vercel 身份验证', 'zh-TW': 'Vercel 身分驗證' },
    'Visitors must be logged in to Vercel and a member of your team to view your deployments.': {
      'zh-CN': '访客必须登录 Vercel 并加入你的团队，才能查看你的部署。',
      'zh-TW': '訪客必須登入 Vercel 並加入你的團隊，才能查看你的部署。',
    },
    'Require Log In': { 'zh-CN': '要求登录', 'zh-TW': '要求登入' },
    'Visitors must enter a password to view your deployments.': {
      'zh-CN': '访客必须输入密码才能查看你的部署。',
      'zh-TW': '訪客必須輸入密碼才能查看你的部署。',
    },
    'Require Password': { 'zh-CN': '要求密码', 'zh-TW': '要求密碼' },
    'for $20 per project each month.': { 'zh-CN': '，每个项目每月 $20。', 'zh-TW': '，每個專案每月 $20。' },
    'Trusted Sources': { 'zh-CN': '受信任来源', 'zh-TW': '受信任來源' },
    "Let trusted projects and services access this project's protected deployments using short-lived OIDC tokens. Use it for service-to-service calls, CI, or local tooling.": {
      'zh-CN': '允许受信任的项目与服务通过短期 OIDC 令牌访问本项目的受保护部署。可用于服务间调用、CI 或本地工具。',
      'zh-TW': '允許受信任的專案與服務透過短期 OIDC 權杖存取本專案的受保護部署。可用於服務間呼叫、CI 或本機工具。',
    },
    'This project': { 'zh-CN': '本项目', 'zh-TW': '本專案' },
    'All tokens can access matching environments, development tokens can access preview': {
      'zh-CN': '所有令牌可访问匹配的环境，开发令牌可访问预览',
      'zh-TW': '所有權杖可存取匹配的環境，開發權杖可存取預覽',
    },
    'Add trusted source': { 'zh-CN': '添加受信任来源', 'zh-TW': '新增受信任來源' },
    'Trusted IPs': { 'zh-CN': '受信任 IP', 'zh-TW': '受信任 IP' },
    'Restrict access to deployments to visitors from specific IP addresses only. A maximum of 20 IP addresses can be added.': {
      'zh-CN': '仅允许来自特定 IP 地址的访客访问部署。最多可添加 20 个 IP 地址。',
      'zh-TW': '僅允許來自特定 IP 位址的訪客存取部署。最多可新增 20 個 IP 位址。',
    },
    'Require Trusted IP': { 'zh-CN': '要求受信任 IP', 'zh-TW': '要求受信任 IP' },
    'IP / CIDR': { 'zh-CN': 'IP / CIDR', 'zh-TW': 'IP / CIDR' },
    'Protection Bypass for Automation': { 'zh-CN': '自动化绕过保护', 'zh-TW': '自動化繞過保護' },
    "Let automation services access this project's protected deployments. To bypass Deployment Protection, send the x-vercel-protection-bypass header with any value below. Designate one secret as the VERCEL_AUTOMATION_BYPASS_SECRET system environment variable to make it available to all deployments.": {
      'zh-CN': '允许自动化服务访问本项目的受保护部署。要绕过部署保护，请发送 x-vercel-protection-bypass 请求头，取值为下方任一值。将其中一个密钥设为 VERCEL_AUTOMATION_BYPASS_SECRET 系统环境变量，即可供所有部署使用。',
      'zh-TW': '允許自動化服務存取本專案的受保護部署。要繞過部署保護，請傳送 x-vercel-protection-bypass 要求標頭，取值為下方任一值。將其中一個金鑰設為 VERCEL_AUTOMATION_BYPASS_SECRET 系統環境變數，即可供所有部署使用。',
    },
    'Add a secret that can be used to bypass Deployment Protection for this project.': {
      'zh-CN': '添加一个可用于绕过本项目部署保护的密钥。',
      'zh-TW': '新增一個可用於繞過本專案部署保護的金鑰。',
    },
    'Add Secret': { 'zh-CN': '添加密钥', 'zh-TW': '新增金鑰' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    "Let trusted projects and services access this project's protected deployments using short-lived OIDC tokens. Use it for service-to-service calls, CLI, or local testing.": {
      'zh-CN': '允许受信任的项目与服务通过短期 OIDC 令牌访问本项目的受保护部署。可用于服务间调用、CLI 或本地测试。',
      'zh-TW': '允許受信任的專案與服務透過短期 OIDC 權杖存取本專案的受保護部署。可用於服務間呼叫、CLI 或本機測試。',
    },
    "Let trusted projects and services access this project's protected deployments using short-lived": {
      'zh-CN': '允许受信任的项目与服务访问本项目的受保护部署，使用短期',
      'zh-TW': '允許受信任的專案與服務存取本專案的受保護部署，使用短期',
    },
    'OIDC tokens': { 'zh-CN': 'OIDC 令牌。', 'zh-TW': 'OIDC 權杖。' },
    'Use it for service-to-service calls, CLI, or local testing.': {
      'zh-CN': '可用于服务间调用、CLI 或本地测试。',
      'zh-TW': '可用於服務間呼叫、CLI 或本機測試。',
    },
    'All tokens can access matching environments,': {
      'zh-CN': '所有令牌可访问匹配的环境，',
      'zh-TW': '所有權杖可存取匹配的環境，',
    },
    'tokens can access': { 'zh-CN': '令牌可访问', 'zh-TW': '權杖可存取' },
    'Restrict access to deployments to visitors from specific': {
      'zh-CN': '仅允许来自特定',
      'zh-TW': '僅允許來自特定',
    },
    'IP addresses': { 'zh-CN': 'IP 地址', 'zh-TW': 'IP 位址' },
    'only. A maximum of 20': {
      'zh-CN': '的访客访问部署。最多可添加 20 个',
      'zh-TW': '的訪客存取部署。最多可新增 20 個',
    },
    'can be added.': { 'zh-CN': '。', 'zh-TW': '。' },
    "Let automation services access this project's protected deployments. To bypass Deployment Protection, send the": {
      'zh-CN': '允许自动化服务访问本项目的受保护部署。要绕过部署保护，请发送',
      'zh-TW': '允許自動化服務存取本專案的受保護部署。要繞過部署保護，請傳送',
    },
    'header with any value below. Designate one secret as the': {
      'zh-CN': '请求头，取值为下方任一值。将其中一个密钥设为',
      'zh-TW': '要求標頭，取值為下方任一值。將其中一個金鑰設為',
    },
    'system environment variable to make it available to all deployments.': {
      'zh-CN': '系统环境变量，即可供所有部署使用。',
      'zh-TW': '系統環境變數，即可供所有部署使用。',
    },
    "Create links for any deployment's up-to-date URL, from the Share button on a deployment page, or from the toolbar on a Preview Deployment. Shareable Links bypass Vercel Authentication, Password Protection, and Trusted IPs when those features are enabled. Active links for this project are listed below.": {
      'zh-CN': '可在部署页面的分享按钮或预览部署工具栏中，为任一部署的最新 URL 创建链接。启用后，可分享链接将绕过 Vercel 身份验证、密码保护与受信任 IP。本项目的有效链接列于下方。',
      'zh-TW': '可在部署頁面的分享按鈕或預覽部署工具列中，為任一部署的最新 URL 建立連結。啟用後，可分享連結將繞過 Vercel 身分驗證、密碼保護與受信任 IP。本專案的有效連結列於下方。',
    },
    "Links created from the Share button on the project's deployments will appear here.": {
      'zh-CN': '从本项目部署的分享按钮创建的链接将显示在此处。',
      'zh-TW': '從本專案部署的分享按鈕建立的連結將顯示在此處。',
    },
    'Specify': { 'zh-CN': '指定', 'zh-TW': '指定' },
    'pre-production domains': { 'zh-CN': '预生产域名', 'zh-TW': '預生產網域' },
    'to exclude from Deployment Protection. Listed domains are unprotected and publicly accessible.': {
      'zh-CN': '以排除在部署保护之外。列出的域名不受保护，可公开访问。',
      'zh-TW': '以排除在部署保護之外。列出的網域不受保護，可公開存取。',
    },
    'Specify paths where OPTIONS requests bypass deployment protection. This allows': {
      'zh-CN': '指定 OPTIONS 请求绕过部署保护的路径。这样可放行浏览器在未认证情况下发送的',
      'zh-TW': '指定 OPTIONS 要求繞過部署保護的路徑。這樣可放行瀏覽器在未驗證情況下傳送的',
    },
    'CORS preflight': { 'zh-CN': 'CORS 预检', 'zh-TW': 'CORS 預檢' },
    'requests, which browsers send without authentication. Any OPTIONS request whose path starts with a listed prefix bypasses protection.': {
      'zh-CN': '请求。路径以所列前缀开头的 OPTIONS 请求将绕过保护。',
      'zh-TW': '要求。路徑以所列前置詞開頭的 OPTIONS 要求將繞過保護。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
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
    'Learn more about': { 'zh-CN': '了解更多关于', 'zh-TW': '進一步瞭解' },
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
    'Save Changes': { 'zh-CN': '保存更改', 'zh-TW': '儲存變更' },
    'Discard Changes': { 'zh-CN': '放弃更改', 'zh-TW': '捨棄變更' },
    'Unsaved changes': { 'zh-CN': '未保存的更改', 'zh-TW': '未儲存的變更' },
    'Confirm Delete': { 'zh-CN': '确认删除', 'zh-TW': '確認刪除' },
    'Delete permanently': { 'zh-CN': '永久删除', 'zh-TW': '永久刪除' },
    'Yes': { 'zh-CN': '是', 'zh-TW': '是' },
    'No': { 'zh-CN': '否', 'zh-TW': '否' },
    'Enable': { 'zh-CN': '启用', 'zh-TW': '啟用' },
    'Disable': { 'zh-CN': '禁用', 'zh-TW': '停用' },
    'Show more': { 'zh-CN': '显示更多', 'zh-TW': '顯示更多' },
    'Show less': { 'zh-CN': '收起', 'zh-TW': '收合' },
    'Load more': { 'zh-CN': '加载更多', 'zh-TW': '載入更多' },
    'View all': { 'zh-CN': '查看全部', 'zh-TW': '檢視全部' },
    'See all': { 'zh-CN': '查看全部', 'zh-TW': '查看全部' },
    'Expand': { 'zh-CN': '展开', 'zh-TW': '展開' },
    'Collapse': { 'zh-CN': '收起', 'zh-TW': '收合' },
    'Dismiss': { 'zh-CN': '忽略', 'zh-TW': '略過' },
    'Got it': { 'zh-CN': '知道了', 'zh-TW': '知道了' },
    'Understand': { 'zh-CN': '了解', 'zh-TW': '了解' },
    'Browse': { 'zh-CN': '浏览', 'zh-TW': '瀏覽' },
    'Choose': { 'zh-CN': '选择', 'zh-TW': '選擇' },
    'Manage': { 'zh-CN': '管理', 'zh-TW': '管理' },
    'Configure': { 'zh-CN': '配置', 'zh-TW': '設定' },
    'Assign': { 'zh-CN': '分配', 'zh-TW': '指派' },
    'Unassign': { 'zh-CN': '取消分配', 'zh-TW': '取消指派' },
    'Link': { 'zh-CN': '链接', 'zh-TW': '連結' },
    'Unlink': { 'zh-CN': '取消链接', 'zh-TW': '取消連結' },
    'Sync': { 'zh-CN': '同步', 'zh-TW': '同步' },
    'Move': { 'zh-CN': '移动', 'zh-TW': '移動' },
    'Copy link': { 'zh-CN': '复制链接', 'zh-TW': '複製連結' },
    'Copy URL': { 'zh-CN': '复制 URL', 'zh-TW': '複製 URL' },
    'Open in new tab': { 'zh-CN': '在新标签页打开', 'zh-TW': '在新分頁開啟' },
    'Refresh page': { 'zh-CN': '刷新页面', 'zh-TW': '重新整理頁面' },
    'Try again': { 'zh-CN': '重试', 'zh-TW': '重試' },
    'Go back': { 'zh-CN': '返回', 'zh-TW': '返回' },
    'Add Favorite': { 'zh-CN': '添加收藏', 'zh-TW': '加入收藏' },
    'Manage Domains': { 'zh-CN': '管理域名', 'zh-TW': '管理網域' },
    'Import Directory': { 'zh-CN': '导入目录', 'zh-TW': '匯入目錄' },
    'View Git Repository': { 'zh-CN': '查看 Git 仓库', 'zh-TW': '檢視 Git 儲存庫' },
    'Teams...': { 'zh-CN': '团队...', 'zh-TW': '團隊...' },
    'Teams you create and join appear here for quick context switching.': {
      'zh-CN': '你创建和加入的团队会显示在这里，便于快速切换上下文。',
      'zh-TW': '你建立並加入的團隊會顯示在這裡，便於快速切換上下文。',
    },
    'Collaborate with others in a shared workspace.': {
      'zh-CN': '与他人在共享工作区中协作。',
      'zh-TW': '與他人在共享工作區中協作。',
    },
    'In progress': { 'zh-CN': '进行中', 'zh-TW': '進行中' },
    'Completed': { 'zh-CN': '已完成', 'zh-TW': '已完成' },
    'Scheduled': { 'zh-CN': '已计划', 'zh-TW': '已排程' },
    'Deleted': { 'zh-CN': '已删除', 'zh-TW': '已刪除' },
    'Expired': { 'zh-CN': '已过期', 'zh-TW': '已過期' },
    'Default': { 'zh-CN': '默认', 'zh-TW': '預設' },
    'Optional': { 'zh-CN': '可选', 'zh-TW': '選填' },
    'Required': { 'zh-CN': '必填', 'zh-TW': '必填' },
    'Recommended': { 'zh-CN': '推荐', 'zh-TW': '建議' },
    'Unlimited': { 'zh-CN': '无限', 'zh-TW': '無限' },
    'Public': { 'zh-CN': '公开', 'zh-TW': '公開' },
    'Private': { 'zh-CN': '私有', 'zh-TW': '私人' },
    'No items': { 'zh-CN': '暂无内容', 'zh-TW': '暫無內容' },
    'No data': { 'zh-CN': '暂无数据', 'zh-TW': '暫無資料' },
    'Nothing here yet': { 'zh-CN': '这里还什么都没有', 'zh-TW': '這裡還沒有任何內容' },
    'Get started': { 'zh-CN': '开始使用', 'zh-TW': '開始使用' },
    'View documentation': { 'zh-CN': '查看文档', 'zh-TW': '檢視文件' },
    'Give feedback': { 'zh-CN': '提供反馈', 'zh-TW': '提供意見' },
    'Enable Push Notifications': { 'zh-CN': '启用推送通知', 'zh-TW': '啟用推送通知' },
    'Setup': { 'zh-CN': '设置', 'zh-TW': '設定' },
    'Try it': { 'zh-CN': '试用', 'zh-TW': '試用' },
    'Add a Credit Card': { 'zh-CN': '添加信用卡', 'zh-TW': '新增信用卡' },
    'Legal': { 'zh-CN': '法律条款', 'zh-TW': '法律條款' },
    'Terms of Service': { 'zh-CN': '服务条款', 'zh-TW': '服務條款' },
    'Privacy Policy': { 'zh-CN': '隐私政策', 'zh-TW': '隱私權政策' },
    'Cookie Preferences': { 'zh-CN': 'Cookie 偏好', 'zh-TW': 'Cookie 偏好' },
    'Status Page': { 'zh-CN': '状态页', 'zh-TW': '狀態頁' },
    'System Status': { 'zh-CN': '系统状态', 'zh-TW': '系統狀態' },
    'All systems operational': { 'zh-CN': '所有系统运行正常', 'zh-TW': '所有系統運作正常' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Current Plan': { 'zh-CN': '当前套餐', 'zh-TW': '目前方案' },
    'Manage Plan': { 'zh-CN': '管理套餐', 'zh-TW': '管理方案' },
    'Monthly': { 'zh-CN': '按月', 'zh-TW': '按月' },
    'Annual': { 'zh-CN': '按年', 'zh-TW': '按年' },
    'Per Month': { 'zh-CN': '每月', 'zh-TW': '每月' },
    'Seats': { 'zh-CN': '席位', 'zh-TW': '席次' },
    'Credits': { 'zh-CN': '额度', 'zh-TW': '額度' },
    'Coupon Code': { 'zh-CN': '优惠码', 'zh-TW': '優惠碼' },
    'Billing Cycle': { 'zh-CN': '账单周期', 'zh-TW': '帳單週期' },
    'Estimated Total': { 'zh-CN': '预估总额', 'zh-TW': '預估總額' },
    'Amount Due': { 'zh-CN': '应付金额', 'zh-TW': '應付金額' },
    'Paid': { 'zh-CN': '已支付', 'zh-TW': '已付款' },
    'Unpaid': { 'zh-CN': '未支付', 'zh-TW': '未付款' },
    'Past Due': { 'zh-CN': '已逾期', 'zh-TW': '已逾期' },
    'Spend Management': { 'zh-CN': '支出管理', 'zh-TW': '支出管理' },
    'Usage Alerts': { 'zh-CN': '用量提醒', 'zh-TW': '用量警示' },
    'Add Payment Method': { 'zh-CN': '添加付款方式', 'zh-TW': '新增付款方式' },
    'Billing Email': { 'zh-CN': '账单邮箱', 'zh-TW': '帳單電子郵件' },
    'Billing Address': { 'zh-CN': '账单地址', 'zh-TW': '帳單地址' },
    'Company Name': { 'zh-CN': '公司名称', 'zh-TW': '公司名稱' },
    'Tax ID': { 'zh-CN': '税号', 'zh-TW': '統一編號' },
    'Invoice History': { 'zh-CN': '发票历史', 'zh-TW': '發票紀錄' },
    'Download Invoice': { 'zh-CN': '下载发票', 'zh-TW': '下載發票' },
    'All Invoices': { 'zh-CN': '全部发票', 'zh-TW': '全部發票' },
    'No Invoices': { 'zh-CN': '暂无发票', 'zh-TW': '尚無發票' },
    "You currently don't have any invoices.": { 'zh-CN': '你当前还没有任何发票。', 'zh-TW': '你目前還沒有任何發票。' },
    'Popular': { 'zh-CN': '最受欢迎', 'zh-TW': '最受歡迎' },
    'Custom': { 'zh-CN': '定制', 'zh-TW': '自訂' },
    'Add-on': { 'zh-CN': '附加项', 'zh-TW': '附加項' },
    'Add-Ons': { 'zh-CN': '附加项', 'zh-TW': '附加項' },
    'Start a free trial': { 'zh-CN': '开始免费试用', 'zh-TW': '開始免費試用' },
    'Sign up for free': { 'zh-CN': '免费注册', 'zh-TW': '免費註冊' },
    'Start a free Pro trial': { 'zh-CN': '开始 Pro 免费试用', 'zh-TW': '開始 Pro 免費試用' },
    'Contact our sales team': { 'zh-CN': '联系我们的销售团队', 'zh-TW': '聯絡我們的銷售團隊' },
    'Talk to sales': { 'zh-CN': '联系销售', 'zh-TW': '聯絡銷售' },
    'Get started for free': { 'zh-CN': '免费开始使用', 'zh-TW': '免費開始使用' },
    'Team Seats': { 'zh-CN': '团队席位', 'zh-TW': '團隊席次' },
    'Developer seat': { 'zh-CN': '开发者席位', 'zh-TW': '開發者席次' },
    'Viewer seat': { 'zh-CN': '查看者席位', 'zh-TW': '檢視者席次' },
    'Billing seat': { 'zh-CN': '账单席位', 'zh-TW': '帳單席次' },
    'Remote Cache': { 'zh-CN': '远程缓存', 'zh-TW': '遠端快取' },
    'Build minutes': { 'zh-CN': '构建分钟数', 'zh-TW': '構建分鐘數' },
    'Basic machines': { 'zh-CN': '基础机器', 'zh-TW': '基礎機器' },
    'Standard machines': { 'zh-CN': '标准机器', 'zh-TW': '標準機器' },
    'Enhanced machines': { 'zh-CN': '增强机器', 'zh-TW': '增強機器' },
    'Turbo machines': { 'zh-CN': '极速机器', 'zh-TW': '極速機器' },
    'Elastic machines': { 'zh-CN': '弹性机器', 'zh-TW': '彈性機器' },
    'Unlimited Deployments': { 'zh-CN': '无限部署', 'zh-TW': '無限部署' },
    'Deployment Storage': { 'zh-CN': '部署存储', 'zh-TW': '部署儲存' },
    'Preview Deployment Suffix': { 'zh-CN': '预览部署后缀', 'zh-TW': '預覽部署後綴' },
    'Custom Environments': { 'zh-CN': '自定义环境', 'zh-TW': '自訂環境' },
    'Monorepo Support': { 'zh-CN': '单一仓库支持', 'zh-TW': '單一儲存庫支援' },
    'Webhook Triggers': { 'zh-CN': 'Webhook 触发器', 'zh-TW': 'Webhook 觸發器' },
    'Multi-tenant support': { 'zh-CN': '多租户支持', 'zh-TW': '多租戶支援' },
    'OAuth Sign-in': { 'zh-CN': 'OAuth 登录', 'zh-TW': 'OAuth 登入' },
    'Multi-Factor Authentication (MFA)': { 'zh-CN': '多因素身份验证（MFA）', 'zh-TW': '多因素驗證（MFA）' },
    'Role-Based Access Control': { 'zh-CN': '基于角色的访问控制', 'zh-TW': '角色型存取控制' },
    'Password Protection': { 'zh-CN': '密码保护', 'zh-TW': '密碼保護' },
    'SSO Protected Previews': { 'zh-CN': 'SSO 保护的预览', 'zh-TW': 'SSO 保護的預覽' },
    'Static IPs (shared pool)': { 'zh-CN': '静态 IP（共享池）', 'zh-TW': '靜態 IP（共享集區）' },
    'Secure Compute': { 'zh-CN': '安全计算', 'zh-TW': '安全運算' },
    'Directory Sync (SCIM)': { 'zh-CN': '目录同步（SCIM）', 'zh-TW': '目錄同步（SCIM）' },
    'SAML Single Sign-On (SSO)': { 'zh-CN': 'SAML 单点登录（SSO）', 'zh-TW': 'SAML 單一登入（SSO）' },
    'Compliance': { 'zh-CN': '合规', 'zh-TW': '合規' },
    'Frequently asked questions': { 'zh-CN': '常见问题', 'zh-TW': '常見問題' },
    'Layout Shift Tool': { 'zh-CN': '布局偏移工具', 'zh-TW': '版面位移工具' },
    'Draft Mode': { 'zh-CN': '草稿模式', 'zh-TW': '草稿模式' },
    'Productivity Integrations': { 'zh-CN': '效率集成', 'zh-TW': '生產力整合' },
    'Accessibility Audit': { 'zh-CN': '无障碍审计', 'zh-TW': '無障礙稽核' },
    'Marketplace Integrations': { 'zh-CN': '市场集成', 'zh-TW': '市場整合' },
    'Observability Events': { 'zh-CN': '可观测性事件', 'zh-TW': '可觀測性事件' },
    'Custom Monitors': { 'zh-CN': '自定义监控', 'zh-TW': '自訂監控' },
    'Reporting windows': { 'zh-CN': '报表窗口', 'zh-TW': '報表視窗' },
    'UTM Parameters': { 'zh-CN': 'UTM 参数', 'zh-TW': 'UTM 參數' },
    'Tracing Spans': { 'zh-CN': '追踪跨度', 'zh-TW': '追蹤跨度' },
    'Trace Retention': { 'zh-CN': '追踪保留期', 'zh-TW': '追蹤保留期' },
    'Drains Volume': { 'zh-CN': '日志导出的数据量', 'zh-TW': '日誌匯出的資料量' },
    'Access Security': { 'zh-CN': '访问安全', 'zh-TW': '存取安全' },
    'Query engine': { 'zh-CN': '查询引擎', 'zh-TW': '查詢引擎' },
    'Advanced metrics': { 'zh-CN': '高级指标', 'zh-TW': '進階指標' },
    'Hobby Plan': { 'zh-CN': 'Hobby 套餐', 'zh-TW': 'Hobby 方案' },
    'Invoices': { 'zh-CN': '发票', 'zh-TW': '發票' },
    'Unlock on-demand usage, collaboration, and faster builds.': {
      'zh-CN': '解锁按需用量、协作与更快的构建。',
      'zh-TW': '解鎖按需用量、協作與更快的建置。',
    },
    'Get started with $20 in credit.': { 'zh-CN': '使用 $20 额度即可开始。', 'zh-TW': '用 $20 額度即可開始。' },
    'Flexible usage credit': { 'zh-CN': '灵活用量额度', 'zh-TW': '彈性用量額度' },
    '$20 /month included': { 'zh-CN': '已含 $20 / 月', 'zh-TW': '已含 $20 / 月' },
    'Flat Rate CDN with traffic spike protection': {
      'zh-CN': '固定费率 CDN，含流量峰值防护',
      'zh-TW': '固定費率 CDN，含流量峰值防護',
    },
    'Team Collaboration': { 'zh-CN': '团队协作', 'zh-TW': '團隊協作' },
    'Free domain': { 'zh-CN': '免费域名', 'zh-TW': '免費網域' },
    'Free Viewer Seats': { 'zh-CN': '免费查看者席位', 'zh-TW': '免費檢視者席次' },
    'Global network': { 'zh-CN': '全球网络', 'zh-TW': '全球網路' },
    'Observability tools': { 'zh-CN': '可观测性工具', 'zh-TW': '可觀測性工具' },
    'Advanced WAF Protection': { 'zh-CN': '高级 WAF 防护', 'zh-TW': '進階 WAF 防護' },
    'Elastic Build Machines': { 'zh-CN': '弹性构建机器', 'zh-TW': '彈性構建機器' },
    'Enterprise-grade paid add-ons': { 'zh-CN': '企业级付费附加项', 'zh-TW': '企業級付費附加項' },
    'Upgrading to paid Pro enables Elastic for eligible projects by default. Machine size is selected automatically. Build CPU-minute usage can vary and may incur charges.': {
      'zh-CN': '升级到付费 Pro 后，符合条件的项目默认启用 Elastic。机器规格自动选择；构建 CPU 分钟用量可能不同，并可能产生费用。',
      'zh-TW': '升級到付費 Pro 後，符合條件的專案預設啟用 Elastic。機器規格自動選擇；建置 CPU 分鐘用量可能不同，並可能產生費用。',
    },
    'Learn more about Elastic Build Machines': {
      'zh-CN': '了解弹性构建机器详情',
      'zh-TW': '進一步瞭解彈性構建機器',
    },
    'Learn more about Pricing and Plans': {
      'zh-CN': '了解定价与套餐详情',
      'zh-TW': '進一步瞭解定價與方案',
    },
    'Payments for domains, add-ons, and other usage are made using the default card.': {
      'zh-CN': '域名、附加项及其他用量将使用默认卡片支付。',
      'zh-TW': '網域、附加項及其他用量將使用預設卡片支付。',
    },
    'No payment methods added': { 'zh-CN': '尚未添加付款方式', 'zh-TW': '尚未新增付款方式' },
    'At most, three credit cards can be added.': {
      'zh-CN': '最多可添加三张信用卡。',
      'zh-TW': '最多可新增三張信用卡。',
    },
    'Add Card': { 'zh-CN': '添加卡片', 'zh-TW': '新增卡片' },
    'AI Gateway Credit': { 'zh-CN': 'AI Gateway 额度', 'zh-TW': 'AI Gateway 額度' },
    'AI Gateway Credits': { 'zh-CN': 'AI Gateway 额度', 'zh-TW': 'AI Gateway 額度' },
    'Purchase credit for AI Gateway. These are separate from any credit included in your Pro plan.': {
      'zh-CN': '购买 AI Gateway 额度。该额度与 Pro 套餐内含额度相互独立。',
      'zh-TW': '購買 AI Gateway 額度。此額度與 Pro 方案內含額度相互獨立。',
    },
    'Current Balance': { 'zh-CN': '当前余额', 'zh-TW': '目前餘額' },
    'Buy AI Gateway Credit': { 'zh-CN': '购买 AI Gateway 额度', 'zh-TW': '購買 AI Gateway 額度' },
    'Auto-reload': { 'zh-CN': '自动充值', 'zh-TW': '自動儲值' },
    'Off': { 'zh-CN': '关闭', 'zh-TW': '關閉' },
    'Credit expires 1 year after purchase.': {
      'zh-CN': '额度在购买 1 年后到期。',
      'zh-TW': '額度於購買 1 年後到期。',
    },
    'Learn more about AI Gateway Credit': {
      'zh-CN': '了解 AI Gateway 额度详情',
      'zh-TW': '進一步瞭解 AI Gateway 額度',
    },
    'Fixed CDN pricing with built-in protection for single day spikes in usage. Exceeding capacity may move you to the next tier at the start of your next billing cycle.': {
      'zh-CN': '固定费率 CDN 定价内置单日用量峰值保护。超出容量后，可能在下一账单周期开始时升级到下一等级。',
      'zh-TW': '固定費率 CDN 定價內建單日用量峰值保護。超出容量後，可能在下一帳單週期開始時升級到下一級別。',
    },
    'Hobby Allocation': { 'zh-CN': 'Hobby 配额', 'zh-TW': 'Hobby 額度' },
    '1M CDN Requests and 100 GB Data transfer': {
      'zh-CN': '100 万次 CDN 请求与 100 GB 数据传输',
      'zh-TW': '100 萬次 CDN 請求與 100 GB 資料傳輸',
    },
    'Exclude projects from capacity (optional)': {
      'zh-CN': '从容量配额中排除项目（可选）',
      'zh-TW': '從容量配額中排除專案（選用）',
    },
    'Learn more about Fixed Rate CDN': {
      'zh-CN': '了解固定费率 CDN 详情',
      'zh-TW': '進一步瞭解固定費率 CDN',
    },
    'Add features to your plan and manage the ones your team uses.': {
      'zh-CN': '向套餐添加功能，并管理团队正在使用的功能。',
      'zh-TW': '為方案新增功能，並管理團隊正在使用的功能。',
    },
    'Set budgets across your team. Usage can count toward multiple budgets.': { 'zh-CN': '为整个团队设置预算。用量可计入多个预算。', 'zh-TW': '為整個團隊設定預算。用量可計入多個預算。' },
    'AI Gateway budgets': { 'zh-CN': 'AI Gateway 预算', 'zh-TW': 'AI Gateway 預算' },
    'are managed separately.': { 'zh-CN': '单独管理。', 'zh-TW': '單獨管理。' },
    'Upgrade to Pro to set budgets and configure notifications, webhooks, and automatic pausing at spend thresholds.': { 'zh-CN': '升级到 Pro 后即可设置预算，并配置通知、Webhook，以及在支出阈值处自动暂停。', 'zh-TW': '升級至 Pro 後即可設定預算，並設定通知、Webhook，以及在支出門檻自動暫停。' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Invoice Email Recipient': { 'zh-CN': '发票邮箱接收人', 'zh-TW': '發票收件人' },
    'By default, all your invoices will be sent to the email address of the creator of your team. If you want to use a custom email address specifically for receiving invoices, enter it here.': {
      'zh-CN': '默认情况下，所有发票将发送到团队创建者的邮箱地址。若要使用专门接收发票的自定义邮箱地址，请在此输入。',
      'zh-TW': '預設情況下，所有發票將傳送至團隊建立者的電子郵件地址。若要使用專門接收發票的自訂電子郵件地址，請在此輸入。',
    },
    'By default, your team name is shown on your invoice. If you want to show a custom name instead, please enter it here.': {
      'zh-CN': '默认情况下，发票上显示你的团队名称。若要改用自定义名称显示，请在此输入。',
      'zh-TW': '預設情況下，發票上顯示你的團隊名稱。若要改用自訂名稱顯示，請在此輸入。',
    },
    'Please use 254 characters at maximum.': { 'zh-CN': '最多使用 254 个字符。', 'zh-TW': '最多使用 254 個字元。' },
    'Please use 64 characters at maximum.': { 'zh-CN': '最多使用 64 个字符。', 'zh-TW': '最多使用 64 個字元。' },
    'Invoice Language': { 'zh-CN': '发票语言', 'zh-TW': '發票語言' },
    'If your billing department is using a different language, enter it here.': {
      'zh-CN': '如果你的账单部门使用其他语言，请在此输入。',
      'zh-TW': '如果你的帳單部門使用其他語言，請在此輸入。',
    },
    'This field determines the language of your invoice.': {
      'zh-CN': '此字段决定发票使用的语言。',
      'zh-TW': '此欄位決定發票使用的語言。',
    },
    'Invoice Purchase Order': { 'zh-CN': '发票采购订单', 'zh-TW': '發票採購訂單' },
    "By default, no purchase order line is shown on your team's billing invoices. If you want to show a purchase order line, please enter it here.": {
      'zh-CN': '默认情况下，团队账单发票不显示采购订单行。若要显示采购订单行，请在此输入。',
      'zh-TW': '預設情況下，團隊帳單發票不顯示採購訂單行。若要顯示採購訂單行，請在此輸入。',
    },
    'If you would like your invoice to render a specific tax ID, enter it here.': {
      'zh-CN': '若要在发票上显示特定税号，请在此输入。',
      'zh-TW': '若要在發票上顯示特定統一編號，請在此輸入。',
    },
    'Countries that do not use Tax IDs are not listed.': {
      'zh-CN': '不使用税号的国家/地区不在列表中。',
      'zh-TW': '不使用統一編號的國家/地區不在列表中。',
    },
    'The Hobby plan is free and has no billing cycle, so there are no invoices.': {
      'zh-CN': 'Hobby 套餐免费，没有账单周期，因此暂无发票。',
      'zh-TW': 'Hobby 方案免費，沒有帳單週期，因此尚無發票。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Billing Items': { 'zh-CN': '账单条目', 'zh-TW': '帳單項目' },
    'Personal': { 'zh-CN': '个人', 'zh-TW': '個人' },
    'Teams': { 'zh-CN': '团队', 'zh-TW': '團隊' },
    'View Billing Settings': { 'zh-CN': '查看账单设置', 'zh-TW': '檢視帳單設定' },
    "Learn more by visiting v0's pricing page.": {
      'zh-CN': '了解更多，请访问 v0 的定价页面。',
      'zh-TW': '進一步瞭解，請造訪 v0 的定價頁面。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Functions': { 'zh-CN': '函数', 'zh-TW': '函式' },
    'Function': { 'zh-CN': '函数', 'zh-TW': '函式' },
    'Serverless': { 'zh-CN': '无服务器', 'zh-TW': '無伺服器' },
    'Serverless Functions': { 'zh-CN': '无服务器函数', 'zh-TW': '無伺服器函式' },
    'Serverless Function': { 'zh-CN': '无服务器函数', 'zh-TW': '無伺服器函式' },
    'Edge Functions': { 'zh-CN': '边缘函数', 'zh-TW': '邊緣函式' },
    'Edge Function': { 'zh-CN': '边缘函数', 'zh-TW': '邊緣函式' },
    'Middleware': { 'zh-CN': '中间件', 'zh-TW': '中介層' },
    'Streaming': { 'zh-CN': '流式传输', 'zh-TW': '串流' },
    'Runtime': { 'zh-CN': '运行时', 'zh-TW': '執行階段' },
    'Execution': { 'zh-CN': '执行', 'zh-TW': '執行' },
    'Timeout': { 'zh-CN': '超时', 'zh-TW': '逾時' },
    'Max Duration': { 'zh-CN': '最长执行时间', 'zh-TW': '最長執行時間' },
    'Concurrency': { 'zh-CN': '并发', 'zh-TW': '並行' },
    'Cold Start': { 'zh-CN': '冷启动', 'zh-TW': '冷啟動' },
    'Memory': { 'zh-CN': '内存', 'zh-TW': '記憶體' },
    'Invocations': { 'zh-CN': '调用次数', 'zh-TW': '呼叫次數' },
    'Invocation': { 'zh-CN': '调用', 'zh-TW': '呼叫' },
    'Function Invocations': { 'zh-CN': '函数调用', 'zh-TW': '函式呼叫' },
    'Function Duration': { 'zh-CN': '函数耗时', 'zh-TW': '函式耗時' },
    'Limits': { 'zh-CN': '限制', 'zh-TW': '限制' },
    'Request': { 'zh-CN': '请求', 'zh-TW': '請求' },
    'Response': { 'zh-CN': '响应', 'zh-TW': '回應' },
    'Headers': { 'zh-CN': '标头', 'zh-TW': '標頭' },
    'Status Code': { 'zh-CN': '状态码', 'zh-TW': '狀態碼' },
    'Payload': { 'zh-CN': '载荷', 'zh-TW': '承載資料' },
    'Edge': { 'zh-CN': '边缘', 'zh-TW': '邊緣' },
    'Edge Network': { 'zh-CN': '边缘网络', 'zh-TW': '邊緣網路' },
    'Region': { 'zh-CN': '区域', 'zh-TW': '區域' },
    'Regions': { 'zh-CN': '区域', 'zh-TW': '區域' },
    'Primary Region': { 'zh-CN': '主区域', 'zh-TW': '主要區域' },
    'Function Region': { 'zh-CN': '函数区域', 'zh-TW': '函式區域' },
    'Runtime Settings': { 'zh-CN': '运行时设置', 'zh-TW': '執行階段設定' },
    'Fluid Compute': { 'zh-CN': 'Fluid Compute', 'zh-TW': 'Fluid Compute' },
    'Function CPU': { 'zh-CN': '函数 CPU', 'zh-TW': '函式 CPU' },
    'Standard': { 'zh-CN': '标准', 'zh-TW': '標準' },
    'Standard Protection': { 'zh-CN': '标准保护', 'zh-TW': '標準保護' },
    'Skew Protection': { 'zh-CN': '版本偏移保护', 'zh-TW': '版本偏移保護' },
    '8 GB Memory': { 'zh-CN': '8 GB 内存', 'zh-TW': '8 GB 記憶體' },
    '2 GB Memory': { 'zh-CN': '2 GB 内存', 'zh-TW': '2 GB 記憶體' },
    'Europe': { 'zh-CN': '欧洲', 'zh-TW': '歐洲' },
    'North America': { 'zh-CN': '北美', 'zh-TW': '北美' },
    'South America': { 'zh-CN': '南美', 'zh-TW': '南美' },
    'Asia Pacific': { 'zh-CN': '亚太', 'zh-TW': '亞太' },
    'Africa': { 'zh-CN': '非洲', 'zh-TW': '非洲' },
    'Middle East': { 'zh-CN': '中东', 'zh-TW': '中東' },
    'Function Regions': { 'zh-CN': '函数区域', 'zh-TW': '函式區域' },
    'Build': { 'zh-CN': '构建', 'zh-TW': '構建' },
    'Build & Deployment': { 'zh-CN': '构建与部署', 'zh-TW': '構建與部署' },
    'Monorepo': { 'zh-CN': '单一仓库', 'zh-TW': '單一儲存庫' },
    'Package Manager': { 'zh-CN': '包管理器', 'zh-TW': '套件管理器' },
    'Dependencies': { 'zh-CN': '依赖', 'zh-TW': '相依套件' },
    'Lockfile': { 'zh-CN': '锁文件', 'zh-TW': '鎖定檔' },
    'Cache': { 'zh-CN': '缓存', 'zh-TW': '快取' },
    'Cache Hit': { 'zh-CN': '缓存命中', 'zh-TW': '快取命中' },
    'Cache Miss': { 'zh-CN': '缓存未命中', 'zh-TW': '快取未命中' },
    'Data Cache': { 'zh-CN': '数据缓存', 'zh-TW': '資料快取' },
    'Build Machines': { 'zh-CN': '构建机器', 'zh-TW': '構建機器' },
    "Choose your team's default build machine for new projects.": { 'zh-CN': '为新项目选择团队默认构建机器。', 'zh-TW': '為新專案選擇團隊預設構建機器。' },
    'Upgrade to the Pro Plan to set Elastic or Turbo as the default machine for your team.': { 'zh-CN': '升级到 Pro 方案后，可为团队将 Elastic 或 Turbo 设为默认机器。', 'zh-TW': '升級至 Pro 方案後，可為團隊將 Elastic 或 Turbo 設為預設機器。' },
    'Choose your build settings and resources.': { 'zh-CN': '选择你的构建设置与资源。', 'zh-TW': '選擇你的建置設定與資源。' },
    'Upgrade to the Pro Plan to set Elastic or Turbo as the build machine for this project.': {
      'zh-CN': '升级到 Pro 方案后，可为项目将 Elastic 或 Turbo 设为构建机器。',
      'zh-TW': '升級至 Pro 方案後，可為專案將 Elastic 或 Turbo 設為建置機器。',
    },
    'Custom Machine': { 'zh-CN': '自定义机器', 'zh-TW': '自訂機器' },
    'Your next deployment will build with a Basic machine.': {
      'zh-CN': '你的下一次部署将使用 Basic 机器构建。',
      'zh-TW': '你的下一次部署將使用 Basic 機器建置。',
    },
    'build machine types': { 'zh-CN': '构建机器类型', 'zh-TW': '建置機器類型' },
    'Basic': { 'zh-CN': 'Basic', 'zh-TW': 'Basic' },
    '2 vCPUs and 8 GB memory, cost-effective builds for smaller projects': { 'zh-CN': '2 vCPU 与 8 GB 内存，适合较小项目的高性价比构建。', 'zh-TW': '2 vCPU 與 8 GB 記憶體，適合較小專案的高性價比構建。' },
    'or learn more about': { 'zh-CN': '或了解更多关于', 'zh-TW': '或進一步瞭解' },
    'On-Demand Concurrent Builds': { 'zh-CN': '按需并发构建', 'zh-TW': '按需並行構建' },
    'Skip the build queue to run deployments in parallel. Usage costs apply per build minute.': { 'zh-CN': '跳过构建队列以并行运行部署。用量按构建分钟计费。', 'zh-TW': '略過構建佇列以平行執行部署。用量按構建分鐘計費。' },
    'Run All Builds Immediately': { 'zh-CN': '立即运行所有构建', 'zh-TW': '立即執行所有構建' },
    'All builds skip the queue and run in parallel.': { 'zh-CN': '所有构建将跳过队列并并行运行。', 'zh-TW': '所有構建將略過佇列並平行執行。' },
    'Run up to One Build per Branch': { 'zh-CN': '每个分支最多运行一个构建', 'zh-TW': '每個分支最多執行一個構建' },
    'One build per branch at a time. Branches run in parallel.': { 'zh-CN': '每个分支一次运行一个构建。分支之间并行运行。', 'zh-TW': '每個分支一次執行一個構建。分支之間平行執行。' },
    'Disable On-Demand Concurrent Builds': { 'zh-CN': '禁用按需并发构建', 'zh-TW': '停用按需並行構建' },
    'Run one build at a time. Others queue.': { 'zh-CN': '一次运行一个构建，其余排队。', 'zh-TW': '一次執行一個構建，其餘排入佇列。' },
    'Skip the build queue and build deployments immediately. Usage costs apply per build minute.': {
      'zh-CN': '跳过构建队列并立即构建部署。用量按构建分钟计费。',
      'zh-TW': '略過建置佇列並立即建置部署。用量按建置分鐘計費。',
    },
    'Skip the queue for all builds': { 'zh-CN': '所有构建均跳过队列', 'zh-TW': '所有建置皆略過佇列' },
    'New deployments within a branch are queued': { 'zh-CN': '分支内的新部署排队等待', 'zh-TW': '分支內的新部署排入佇列' },
    'Builds are queued, maximum of one at a time': { 'zh-CN': '构建排队，每次最多一个', 'zh-TW': '建置排入佇列，每次最多一個' },
    'Immediate': { 'zh-CN': '立即', 'zh-TW': '立即' },
    'Per Branch': { 'zh-CN': '按分支', 'zh-TW': '按分支' },
    'Learn more about On-Demand Concurrent Builds': { 'zh-CN': '了解按需并发构建详情', 'zh-TW': '進一步瞭解按需並行構建' },
    'Remote Caching': { 'zh-CN': '远程缓存', 'zh-TW': '遠端快取' },
    'Speed up builds by sharing a cache across your team.': { 'zh-CN': '在团队内共享缓存以加快构建。', 'zh-TW': '在團隊內共享快取以加快構建。' },
    'Builds, tests, and lints reuse cached results from your team and CI.': { 'zh-CN': '构建、测试与 lint 可复用团队和 CI 的缓存结果。', 'zh-TW': '構建、測試與 lint 可重複使用團隊和 CI 的快取結果。' },
    'Clear Remote Cache': { 'zh-CN': '清除远程缓存', 'zh-TW': '清除遠端快取' },
    "Delete all cached artifacts in your team's": { 'zh-CN': '删除团队的所有缓存产物', 'zh-TW': '刪除團隊的所有快取產物' },
    'Learn more about Remote Caching': { 'zh-CN': '了解远程缓存详情', 'zh-TW': '進一步瞭解遠端快取' },
    'Set Up Vercel CI': { 'zh-CN': '设置 Vercel CI', 'zh-TW': '設定 Vercel CI' },
    'Add Filter': { 'zh-CN': '添加筛选器', 'zh-TW': '新增篩選器' },
    'Choose a repository, analyze its Turbo tasks, and create a setup pull request.': {
      'zh-CN': '选择一个仓库，分析其 Turbo 任务，并创建设置拉取请求。',
      'zh-TW': '選擇一個儲存庫，分析其 Turbo 任務，並建立設定拉取請求。',
    },
    'Set Up Repository': { 'zh-CN': '设置仓库', 'zh-TW': '設定儲存庫' },
    'Set Up Manually': { 'zh-CN': '手动设置', 'zh-TW': '手動設定' },
    'Choose how to set up Vercel CI. Both methods end with a pull request for you to merge.': {
      'zh-CN': '选择如何设置 Vercel CI。两种方式最终都会生成一个拉取请求，供你合并。',
      'zh-TW': '選擇如何設定 Vercel CI。兩種方式最終都會產生一個拉取請求，供你合併。',
    },
    'With an Agent': { 'zh-CN': '通过智能体', 'zh-TW': '透過智慧代理' },
    'Install the Vercel CI skill in your repository, then ask your coding agent to set up Vercel CI.': {
      'zh-CN': '在仓库中安装 Vercel CI 技能，然后让你的编码智能体设置 Vercel CI。',
      'zh-TW': '在儲存庫中安裝 Vercel CI 技能，然後請你的編碼智慧代理設定 Vercel CI。',
    },
    'Manually': { 'zh-CN': '手动', 'zh-TW': '手動' },
    'Choose tasks and Shared Environment Variables step by step.': {
      'zh-CN': '逐步选择任务和共享环境变量。',
      'zh-TW': '逐步選擇任務與共用環境變數。',
    },
    'Start Setup': { 'zh-CN': '开始设置', 'zh-TW': '開始設定' },
    'Get Started with AI Gateway': { 'zh-CN': '开始使用 AI Gateway', 'zh-TW': '開始使用 AI Gateway' },
    'Create an API Key': { 'zh-CN': '创建 API 密钥', 'zh-TW': '建立 API 金鑰' },
    'Create a New Key': { 'zh-CN': '创建新密钥', 'zh-TW': '建立新金鑰' },
    'Buy Paid AI Gateway Credit': { 'zh-CN': '购买付费 AI Gateway 额度', 'zh-TW': '購買付費 AI Gateway 額度' },
    'Use Free AI Gateway Credit': { 'zh-CN': '使用免费 AI Gateway 额度', 'zh-TW': '使用免費 AI Gateway 額度' },
    '$0.00 Credit': { 'zh-CN': '$0.00 额度', 'zh-TW': '$0.00 額度' },
    'Free AI Gateway Credit includes $5 each month for a limited set of models, with rate limits.': {
      'zh-CN': '免费 AI Gateway 额度每月含 $5，仅限部分模型且受速率限制。',
      'zh-TW': '免費 AI Gateway 額度每月含 $5，僅限部分模型且受速率限制。',
    },
    'to access all available models. Card verification is required, but your card won\'t be charged.': {
      'zh-CN': '即可访问所有可用模型。需验证卡片，但不会向你的卡片扣费。',
      'zh-TW': '即可存取所有可用模型。需驗證卡片，但不會向你的卡片收費。',
    },
    'Export Your API Key': { 'zh-CN': '导出你的 API 密钥', 'zh-TW': '匯出你的 API 金鑰' },
    'Terminal': { 'zh-CN': '终端', 'zh-TW': '終端機' },
    'Make Your First Request': { 'zh-CN': '发起你的第一个请求', 'zh-TW': '發出你的第一個請求' },
    'View all supported models': { 'zh-CN': '查看所有受支持的模型', 'zh-TW': '檢視所有支援的模型' },
    'Coding Agents': { 'zh-CN': '编码智能体', 'zh-TW': '編碼智慧代理' },
    'Start with the Eve Chat Template': { 'zh-CN': '从 Eve 聊天模板开始', 'zh-TW': '從 Eve 聊天範本開始' },
    'AI Gateway for Claude Code': { 'zh-CN': '面向 Claude Code 的 AI Gateway', 'zh-TW': '適用於 Claude Code 的 AI Gateway' },
    'Use 400+ AI models with zero markup through Vercel AI Gateway.': {
      'zh-CN': '通过 Vercel AI Gateway 以零加价使用 400 多个 AI 模型。',
      'zh-TW': '透過 Vercel AI Gateway 以零加價使用 400 多個 AI 模型。',
    },
    'Use AI Gateway as your Claude Code provider for automatic failover and zero downtime.': {
      'zh-CN': '将 AI Gateway 用作 Claude Code 服务商，实现自动故障转移与零停机。',
      'zh-TW': '將 AI Gateway 作為 Claude Code 服務商，實現自動容錯移轉與零停機。',
    },
    'Pay $30/mo. Get $150/mo.': { 'zh-CN': '支付 $30/月，获得 $150/月。', 'zh-TW': '支付 $30/月，獲得 $150/月。' },
    'Zero data retention on every request': { 'zh-CN': '每次请求均不保留数据', 'zh-TW': '每次請求皆不保留資料' },
    'Works in fx, Claude Code, Codex, Cline, and OpenCode': {
      'zh-CN': '适用于 fx、Claude Code、Codex、Cline 与 OpenCode',
      'zh-TW': '適用於 fx、Claude Code、Codex、Cline 與 OpenCode',
    },
    'More models coming soon...': { 'zh-CN': '更多模型即将推出...', 'zh-TW': '更多模型即將推出...' },
    'Token Pass is available on Pro teams.': { 'zh-CN': 'Token Pass 面向 Pro 团队提供。', 'zh-TW': 'Token Pass 適用於 Pro 團隊。' },
    'Upgrade and Get Token Pass': { 'zh-CN': '升级并获取 Token Pass', 'zh-TW': '升級並取得 Token Pass' },
    'More Tokens with Token Pass': { 'zh-CN': '用 Token Pass 获得更多 Token', 'zh-TW': '用 Token Pass 獲得更多 Token' },
    'Est. 10x more tokens': { 'zh-CN': '预计多 10 倍 Token', 'zh-TW': '預估多 10 倍 Token' },
    'Est. 5x more tokens': { 'zh-CN': '预计多 5 倍 Token', 'zh-TW': '預估多 5 倍 Token' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Visitors': { 'zh-CN': '访客', 'zh-TW': '訪客' },
    'Unique Visitors': { 'zh-CN': '独立访客', 'zh-TW': '不重複訪客' },
    'Page Views': { 'zh-CN': '页面浏览量', 'zh-TW': '頁面瀏覽量' },
    'Top Pages': { 'zh-CN': '热门页面', 'zh-TW': '熱門頁面' },
    'Top Referrers': { 'zh-CN': '主要来源', 'zh-TW': '主要來源' },
    'Top Countries': { 'zh-CN': '主要国家/地区', 'zh-TW': '主要國家/地區' },
    'Devices': { 'zh-CN': '设备', 'zh-TW': '裝置' },
    'Browsers': { 'zh-CN': '浏览器', 'zh-TW': '瀏覽器' },
    'Operating Systems': { 'zh-CN': '操作系统', 'zh-TW': '作業系統' },
    'Audience': { 'zh-CN': '受众', 'zh-TW': '受眾' },
    'Traffic': { 'zh-CN': '流量', 'zh-TW': '流量' },
    'Events': { 'zh-CN': '事件', 'zh-TW': '事件' },
    'Custom Events': { 'zh-CN': '自定义事件', 'zh-TW': '自訂事件' },
    'Conversion': { 'zh-CN': '转化', 'zh-TW': '轉換' },
    'Retention': { 'zh-CN': '留存', 'zh-TW': '留存' },
    'Bounce Rate': { 'zh-CN': '跳出率', 'zh-TW': '跳出率' },
    'Pages': { 'zh-CN': '页面', 'zh-TW': '頁面' },
    'Routes': { 'zh-CN': '路由', 'zh-TW': '路由' },
    'Hostnames': { 'zh-CN': '主机名', 'zh-TW': '主機名' },
    'Referrers': { 'zh-CN': '来源', 'zh-TW': '來源' },
    'Demo Data': { 'zh-CN': '示例数据', 'zh-TW': '範例資料' },
    'Limits & Pricing': { 'zh-CN': '额度与定价', 'zh-TW': '額度與定價' },
    'Real-time insights into your traffic': { 'zh-CN': '实时洞察流量', 'zh-TW': '即時掌握流量' },
    'Deeper insights with custom events': { 'zh-CN': '借助自定义事件获得更深洞察', 'zh-TW': '藉由自訂事件取得更深洞察' },
    'Respects visitor privacy': { 'zh-CN': '尊重访客隐私', 'zh-TW': '尊重訪客隱私' },
    'Real-time': { 'zh-CN': '实时', 'zh-TW': '即時' },
    'Last 24 hours': { 'zh-CN': '最近 24 小时', 'zh-TW': '最近 24 小時' },
    'Last 7 days': { 'zh-CN': '最近 7 天', 'zh-TW': '最近 7 天' },
    'Last 30 days': { 'zh-CN': '最近 30 天', 'zh-TW': '最近 30 天' },
    'Time Range': { 'zh-CN': '时间范围', 'zh-TW': '時間範圍' },
    'Compare': { 'zh-CN': '对比', 'zh-TW': '比較' },
    'Filter by': { 'zh-CN': '筛选条件', 'zh-TW': '篩選條件' },
    'Performance': { 'zh-CN': '性能', 'zh-TW': '效能' },
    'Real Experience Score': { 'zh-CN': '真实体验评分', 'zh-TW': '真實體驗分數' },
    'Core Web Vitals': { 'zh-CN': '核心网页指标', 'zh-TW': '核心網頁指標' },
    'Needs Improvement': { 'zh-CN': '需要改进', 'zh-TW': '需要改善' },
    'Poor': { 'zh-CN': '较差', 'zh-TW': '較差' },
    'Good': { 'zh-CN': '良好', 'zh-TW': '良好' },
    'Slow': { 'zh-CN': '慢', 'zh-TW': '慢' },
    'Fast': { 'zh-CN': '快', 'zh-TW': '快' },
    'Monitor your website performance with Core Web Vitals and real user data': {
      'zh-CN': '通过核心网页指标与真实用户数据监控网站性能',
      'zh-TW': '透過核心網頁指標與真實使用者資料監控網站效能',
    },
    'Receive instant updates with alerts on desktop or mobile.': {
      'zh-CN': '在桌面端或移动端接收即时更新提醒。',
      'zh-TW': '在桌面或行動裝置接收即時更新通知。',
    },
    'Tracing': { 'zh-CN': '追踪', 'zh-TW': '追蹤' },
    'Traces': { 'zh-CN': '追踪记录', 'zh-TW': '追蹤紀錄' },
    'Spans': { 'zh-CN': '跨度', 'zh-TW': '跨度' },
    'Latency': { 'zh-CN': '延迟', 'zh-TW': '延遲' },
    'Throughput': { 'zh-CN': '吞吐量', 'zh-TW': '輸送量' },
    'Error Rate': { 'zh-CN': '错误率', 'zh-TW': '錯誤率' },
    'Requests': { 'zh-CN': '请求数', 'zh-TW': '請求數' },
    'Queries': { 'zh-CN': '查询', 'zh-TW': '查詢' },
    'No Runtime Logs in the Last 30 Minutes': {
      'zh-CN': '最近 30 分钟内无运行日志',
      'zh-TW': '最近 30 分鐘內無運行日誌',
    },
    'Runtime logs show console output and errors from your Functions and services.': {
      'zh-CN': '运行日志显示函数和服务的控制台输出及错误。',
      'zh-TW': '運行日誌顯示函式與服務的主控台輸出及錯誤。',
    },
    'Other Data Sources': { 'zh-CN': '其他数据源', 'zh-TW': '其他資料來源' },
    'Function duration and memory': { 'zh-CN': '函数耗时与内存', 'zh-TW': '函式耗時與記憶體' },
    'HTTP traffic served by Vercel': { 'zh-CN': '由 Vercel 提供的 HTTP 流量', 'zh-TW': '由 Vercel 服務的 HTTP 流量' },
    'Request Logs': { 'zh-CN': '请求日志', 'zh-TW': '請求日誌' },
    'Logs grouped by request': { 'zh-CN': '按请求分组的日志', 'zh-TW': '依請求分組的日誌' },
    'Alerts': { 'zh-CN': '告警', 'zh-TW': '警示' },
    'Alert Rules': { 'zh-CN': '告警规则', 'zh-TW': '警示規則' },
    'Create Alert': { 'zh-CN': '创建告警', 'zh-TW': '建立警示' },
    'Log Drains': { 'zh-CN': '日志导出', 'zh-TW': '日誌匯出' },
    'Add Drain': { 'zh-CN': '添加日志导出', 'zh-TW': '新增日誌匯出' },
    'Drains': { 'zh-CN': '日志导出', 'zh-TW': '日誌匯出' },
    'Forward Vercel data to third-party providers or your own custom endpoints.': { 'zh-CN': '将 Vercel 数据转发到第三方服务商或你自己的自定义端点。', 'zh-TW': '將 Vercel 資料轉發至第三方服務供應商或自訂端點。' },
    'Get started with Drains': { 'zh-CN': '开始使用日志导出', 'zh-TW': '開始使用日誌匯出' },
    'Upgrade to Pro to create your first Drain.': { 'zh-CN': '升级到 Pro 以创建第一个日志导出。', 'zh-TW': '升級至 Pro 以建立第一個日誌匯出。' },
    'Sampling': { 'zh-CN': '采样', 'zh-TW': '取樣' },
    "Enable fluid compute for your Vercel Functions to automatically manage concurrency and optimize performance. Vercel will handle the defaults to ensure the best experience for your workload.": {
      'zh-CN': '为 Vercel 函数启用 Fluid Compute，可自动管理并发并优化性能。Vercel 将处理默认配置，确保为你的负载提供最佳体验。',
      'zh-TW': '為 Vercel 函式啟用 Fluid Compute，可自動管理並行並最佳化效能。Vercel 將處理預設設定，確保為你的負載提供最佳體驗。',
    },
    'View Fluid compute metrics': { 'zh-CN': '查看 Fluid 计算指标', 'zh-TW': '檢視 Fluid 運算指標' },
    'This controls the maximum amount of CPU utilization your Vercel Functions can use while executing. Standard is optimal for most frontend workloads.': {
      'zh-CN': '控制函数执行时可使用的最大 CPU 利用率。标准档最适合大多数前端负载。',
      'zh-TW': '控制函式執行時可使用的最大 CPU 利用率。標準檔最適合大多數前端負載。',
    },
    'You currently have 1 vCPU and 2 GB Memory on the Hobby plan. Upgrade to get faster CPU and more memory.': {
      'zh-CN': '当前 Hobby 套餐为 1 vCPU 与 2 GB 内存。升级可获得更快的 CPU 与更多内存。',
      'zh-TW': '目前 Hobby 方案為 1 vCPU 與 2 GB 記憶體。升級可獲得更快的 CPU 與更多記憶體。',
    },
    'Predictable performance for production workloads': {
      'zh-CN': '为生产负载提供可预测的性能',
      'zh-TW': '為生產負載提供可預測的效能',
    },
    'Increased performance for latency-sensitive applications and SSR workloads': {
      'zh-CN': '为延迟敏感型应用与 SSR 负载提升性能',
      'zh-TW': '為延遲敏感型應用與 SSR 負載提升效能',
    },
    'What is an event in Vercel Web Analytics?': {
      'zh-CN': '什么是 Vercel Web Analytics 中的事件？',
      'zh-TW': '什麼是 Vercel Web Analytics 中的事件？',
    },
    '. A page view is a default event that is automatically tracked by our script when a user visits a page on your website. A custom event is any other action that you want to track on your website, such as a button click or form submission.': {
      'zh-CN': '页面浏览是默认事件，当用户访问你网站上的页面时由脚本自动追踪。自定义事件是你想在网站上追踪的其他行为，例如点击按钮或提交表单。',
      'zh-TW': '頁面瀏覽是預設事件，當使用者造訪你網站上的頁面時由腳本自動追蹤。自訂事件是你想在網站上追蹤的其他行為，例如點擊按鈕或提交表單。',
    },
    'What happens when you reach the maximum number of events?': {
      'zh-CN': '达到事件数量上限后会怎样？',
      'zh-TW': '達到事件數量上限後會怎樣？',
    },
    'Is usage shared across projects?': {
      'zh-CN': '用量是否在项目间共享？',
      'zh-TW': '用量是否在專案間共用？',
    },
    'Yes, events are shared across all projects under the same Vercel account in Web Analytics. This means that the events collected by each project count towards the total event limit for your account. Keep in mind that if you have high-traffic websites or multiple projects with heavy event usage, you may need to upgrade to a higher-tier plan to accommodate your needs.': {
      'zh-CN': '是的，Web Analytics 中同一 Vercel 账户下所有项目的事件共享。也就是说，每个项目采集的事件都会计入账户的事件总额上限。请注意，若你有高流量网站或多个事件用量较大的项目，可能需要升级到更高档位套餐以满足需求。',
      'zh-TW': '是的，Web Analytics 中同一 Vercel 帳戶下所有專案的事件共用。也就是說，每個專案採集的事件都會計入帳戶的事件總額上限。請注意，若你有高流量網站或多個事件用量較大的專案，可能需要升級到更高檔位方案以滿足需求。',
    },
    'What is the reporting window?': { 'zh-CN': '什么是报告窗口？', 'zh-TW': '什麼是報告窗口？' },
    'The reporting window in Vercel Web Analytics is the length of time that your analytics data is guaranteed to be stored and viewable for analysis. While only the reporting window is guaranteed to be stored, Vercel may store your data for longer periods to give you the option to upgrade to a bigger plan without losing any data.': {
      'zh-CN': 'Vercel Web Analytics 的报告窗口是保证分析数据被存储并可供查看分析的时长。虽然仅保证在报告窗口内存储，Vercel 可能会更久地保存你的数据，以便你升级到更高套餐时不丢失任何数据。',
      'zh-TW': 'Vercel Web Analytics 的報告窗口是保證分析資料被儲存並可供檢視分析的時長。雖然僅保證在報告窗口內儲存，Vercel 可能會更久地保存你的資料，以便你升級到更高方案時不遺失任何資料。',
    },
    'Countries': { 'zh-CN': '国家/地区', 'zh-TW': '國家/地區' },
    'Operating System': { 'zh-CN': '操作系统', 'zh-TW': '作業系統' },
    'No data found for selected period.': {
      'zh-CN': '所选时段内暂无数据。',
      'zh-TW': '所選時段內尚無資料。',
    },
    'No flags': { 'zh-CN': '暂无功能开关', 'zh-TW': '尚無功能開關' },
    'Set up custom events to gain a deeper understanding of user behavior on your site.': {
      'zh-CN': '设置自定义事件，以更深入地了解站点上的用户行为。',
      'zh-TW': '設定自訂事件，以更深入地了解網站上的使用者行為。',
    },
    'Upgrade to a Pro team to access this feature.': {
      'zh-CN': '升级到专业版团队即可使用此功能。',
      'zh-TW': '升級至專業版團隊即可使用此功能。',
    },
    'Gain insights into how active feature flags impact user behavior.': {
      'zh-CN': '洞察启用的功能开关如何影响用户行为。',
      'zh-TW': '洞察啟用的功能開關如何影響使用者行為。',
    },
    'Get started by setting up flag tracking.': {
      'zh-CN': '从设置功能开关追踪开始。',
      'zh-TW': '從設定功能開關追蹤開始。',
    },
    'View Routing Order': { 'zh-CN': '查看路由顺序', 'zh-TW': '檢視路由順序' },
    'CDN Caching': { 'zh-CN': 'CDN 缓存', 'zh-TW': 'CDN 快取' },
    'Hit Rate': { 'zh-CN': '命中率', 'zh-TW': '命中率' },
    'Misses': { 'zh-CN': '缓存未命中', 'zh-TW': '快取未命中' },
    'Bypasses': { 'zh-CN': '绕过缓存', 'zh-TW': '略過快取' },
    'Error Rate (5xx)': { 'zh-CN': '错误率 (5xx)', 'zh-TW': '錯誤率 (5xx)' },
    'TTFB (p90)': { 'zh-CN': 'TTFB (p90)', 'zh-TW': 'TTFB (p90)' },
    'ISR Caching': { 'zh-CN': 'ISR 缓存', 'zh-TW': 'ISR 快取' },
    'Cache Hit Rate': { 'zh-CN': '缓存命中率', 'zh-TW': '快取命中率' },
  },
  [
    { test: /^Last (\d+) min$/i, 'zh-CN': '最近 $1 分钟', 'zh-TW': '最近 $1 分鐘' },
    { test: /^Last hour$/i, 'zh-CN': '最近 1 小时', 'zh-TW': '最近 1 小時' },
    { test: /^Last (\d+) hours$/i, 'zh-CN': '最近 $1 小时', 'zh-TW': '最近 $1 小時' },
    { test: /^Last (\d+) days$/i, 'zh-CN': '最近 $1 天', 'zh-TW': '最近 $1 天' },
  ]);
})((window.VercelCN = window.VercelCN || {}));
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
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Choose a project to continue, or deploy a CDN template': {
      'zh-CN': '选择一个项目继续，或部署一个 CDN 模板。',
      'zh-TW': '選擇一個專案繼續，或部署一個 CDN 範本。',
    },
    'Find Project...': { 'zh-CN': '查找项目…', 'zh-TW': '尋找專案…' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Track Visitors and Page Views': {
      'zh-CN': '跟踪访客与页面浏览量',
      'zh-TW': '追蹤訪客與頁面瀏覽量',
    },
    'See real-time traffic, top pages, and audience trends.': {
      'zh-CN': '查看实时流量、热门页面与受众趋势。',
      'zh-TW': '檢視即時流量、熱門頁面與受眾趨勢。',
    },
    'Enable Analytics': { 'zh-CN': '启用分析', 'zh-TW': '啟用分析' },
    'Collect insights on user behavior and site performance with page view metrics.': {
      'zh-CN': '通过页面浏览量指标，洞察用户行为与站点性能。',
      'zh-TW': '透過頁面瀏覽量指標，洞察使用者行為與網站效能。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    Desktop: { 'zh-CN': '桌面端', 'zh-TW': '桌面' },
    Mobile: { 'zh-CN': '移动端', 'zh-TW': '行動裝置' },
    'To start collecting performance metrics, follow these steps.': {
      'zh-CN': '要开始收集性能指标，请按以下步骤操作。',
      'zh-TW': '要開始收集效能指標，請依下列步驟操作。',
    },
    'Add the Next.js component': { 'zh-CN': '添加 Next.js 组件', 'zh-TW': '新增 Next.js 元件' },
    'Start by installing @vercel/speed-insights in your existing project.': {
      'zh-CN': '先在现有项目中安装 @vercel/speed-insights。',
      'zh-TW': '先在現有專案中安裝 @vercel/speed-insights。',
    },
    "Import and use the <SpeedInsights/> Next.js component into your app's layout or your main file.": {
      'zh-CN': '在应用布局或主文件中导入并使用 <SpeedInsights/> Next.js 组件。',
      'zh-TW': '在應用程式版面或主檔案中匯入並使用 <SpeedInsights/> Next.js 元件。',
    },
    'Deploy your changes and visit the deployment to collect your first events.': {
      'zh-CN': '部署你的更改并访问部署，以采集首批事件。',
      'zh-TW': '部署你的變更並造訪部署，以採集第一批事件。',
    },
    "If you don't see data after 30 seconds, check for content blockers and try to navigate between pages on your site.": {
      'zh-CN': '若 30 秒后仍看不到数据，请检查内容拦截器，并尝试在站点内切换页面。',
      'zh-TW': '若 30 秒後仍看不到資料，請檢查內容封鎖器，並嘗試在網站內切換頁面。',
    },
    'For full examples and further reference, please refer to our': {
      'zh-CN': '完整示例与更多参考，请参阅我们的',
      'zh-TW': '完整範例與更多參考，請參閱我們的',
    },
    'Automatically generate a pull request with': {
      'zh-CN': '自动生成一个拉取请求，',
      'zh-TW': '自動產生一個拉取請求，',
    },
    'configured for your project — at no charge.': {
      'zh-CN': '已为你的项目配置，完全免费。',
      'zh-TW': '已為你的專案設定，完全免費。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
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
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Integration': { 'zh-CN': '集成', 'zh-TW': '整合' },
    'Marketplace': { 'zh-CN': '应用市场', 'zh-TW': '應用市場' },
    'Browse Marketplace': { 'zh-CN': '浏览应用市场', 'zh-TW': '瀏覽應用市場' },
    'Add Integration': { 'zh-CN': '添加集成', 'zh-TW': '新增整合' },
    'Install': { 'zh-CN': '安装', 'zh-TW': '安裝' },
    'Installed': { 'zh-CN': '已安装', 'zh-TW': '已安裝' },
    'Uninstall': { 'zh-CN': '卸载', 'zh-TW': '解除安裝' },
    'Scopes': { 'zh-CN': '权限范围', 'zh-TW': '權限範圍' },
    'Git Provider': { 'zh-CN': 'Git 服务商', 'zh-TW': 'Git 服務商' },
    'Git Providers': { 'zh-CN': 'Git 服务商', 'zh-TW': 'Git 服務商' },
    'Slack Integration': { 'zh-CN': 'Slack 集成', 'zh-TW': 'Slack 整合' },
    'Get updates on deployment status, comments, and projects directly in your Slack channels.': {
      'zh-CN': '直接在 Slack 频道中接收部署状态、评论与项目更新。',
      'zh-TW': '直接在 Slack 頻道中接收部署狀態、留言與專案更新。',
    },
    'Store': { 'zh-CN': '存储库', 'zh-TW': '儲存庫' },
    'Object Storage': { 'zh-CN': '对象存储', 'zh-TW': '物件儲存' },
    'Bucket': { 'zh-CN': '存储桶', 'zh-TW': '儲存桶' },
    'Table': { 'zh-CN': '数据表', 'zh-TW': '資料表' },
    'Schema': { 'zh-CN': '架构', 'zh-TW': '結構描述' },
    'Query': { 'zh-CN': '查询', 'zh-TW': '查詢' },
    'Rows': { 'zh-CN': '行', 'zh-TW': '資料列' },
    'Connection': { 'zh-CN': '连接', 'zh-TW': '連線' },
    'Endpoint': { 'zh-CN': '端点', 'zh-TW': '端點' },
    'Credentials': { 'zh-CN': '凭据', 'zh-TW': '認證資訊' },
    'Access Key': { 'zh-CN': '访问密钥', 'zh-TW': '存取金鑰' },
    'Secret Key': { 'zh-CN': '密钥', 'zh-TW': '金鑰' },
    'API Key': { 'zh-CN': 'API 密钥', 'zh-TW': 'API 金鑰' },
    'API Keys': { 'zh-CN': 'API 密钥', 'zh-TW': 'API 金鑰' },
    'Token': { 'zh-CN': '令牌', 'zh-TW': '權杖' },
    'Webhook': { 'zh-CN': 'Webhook', 'zh-TW': 'Webhook' },
    'Webhooks': { 'zh-CN': 'Webhook', 'zh-TW': 'Webhook' },
    'Add Webhooks': { 'zh-CN': '添加 Webhook', 'zh-TW': '新增 Webhook' },
    'Choose which projects should send events to the specified endpoint.': {
      'zh-CN': '选择哪些项目应向指定端点发送事件。',
      'zh-TW': '選擇哪些專案應向指定端點傳送事件。',
    },
    'Specific Projects': { 'zh-CN': '特定项目', 'zh-TW': '特定專案' },
    'Select the events the webhook will listen to. At least one must be selected.': {
      'zh-CN': '选择该 Webhook 要监听的事件。至少选择一项。',
      'zh-TW': '選擇此 Webhook 要監聽的事件。至少須選擇一項。',
    },
    'Webhooks events will be sent as': { 'zh-CN': 'Webhook 事件将作为', 'zh-TW': 'Webhook 事件將作為' },
    'request to this URL.': { 'zh-CN': '请求发送到此 URL。', 'zh-TW': '請求傳送至此 URL。' },
    'This feature is available on the Pro plan.': { 'zh-CN': '此功能在 Pro 方案中可用。', 'zh-TW': '此功能在 Pro 方案中可用。' },
    'This feature is available on the': { 'zh-CN': '此功能在', 'zh-TW': '此功能在' },
    'Pro plan': { 'zh-CN': 'Pro 方案', 'zh-TW': 'Pro 方案' },
    'Connector': { 'zh-CN': '连接器', 'zh-TW': '連接器' },
    'Connectors': { 'zh-CN': '连接器', 'zh-TW': '連接器' },
    'Link Connector': { 'zh-CN': '关联连接器', 'zh-TW': '關聯連接器' },
    'Create Connector': { 'zh-CN': '创建连接器', 'zh-TW': '建立連接器' },
    'No connectors connected': { 'zh-CN': '尚未连接任何连接器', 'zh-TW': '尚未連結任何連接器' },
    'Link an existing team connector or create a new one to access third-party APIs from this project.': {
      'zh-CN': '关联团队已有的连接器，或新建一个，以便在此项目中访问第三方 API。',
      'zh-TW': '關聯團隊已有的連接器，或建立一個新的，以便在此專案中存取第三方 API。',
    },
    'Vercel Connect': { 'zh-CN': 'Vercel 连接', 'zh-TW': 'Vercel 連線' },
    'Connect your applications to external services.': { 'zh-CN': '将应用连接到外部服务。', 'zh-TW': '將應用連線至外部服務。' },
    'Connector Permissions': { 'zh-CN': '连接器权限', 'zh-TW': '連接器權限' },
    'Require the': { 'zh-CN': '需要', 'zh-TW': '需要' },
    'role or': { 'zh-CN': '角色或', 'zh-TW': '角色或' },
    'Connector Manager': { 'zh-CN': '连接器管理员', 'zh-TW': '連接器管理員' },
    'permission to:': { 'zh-CN': '权限以：', 'zh-TW': '權限以：' },
    'Create and manage connectors': { 'zh-CN': '创建并管理连接器', 'zh-TW': '建立並管理連接器' },
    'Apps': { 'zh-CN': '应用', 'zh-TW': '應用程式' },
    'Grant apps access to your team or create and manage your own apps.': {
      'zh-CN': '向应用授予团队访问权限，或创建并管理你自己的应用。',
      'zh-TW': '授予應用程式存取團隊的權限，或建立並管理你自己的應用程式。',
    },
    'Create App': { 'zh-CN': '创建应用', 'zh-TW': '建立應用程式' },
    'No Apps found.': { 'zh-CN': '未找到应用。', 'zh-TW': '找不到應用程式。' },
    'Sign in with Vercel': { 'zh-CN': '使用 Vercel 登录', 'zh-TW': '使用 Vercel 登入' },
    'Use your Vercel account to log in to third-party applications.': {
      'zh-CN': '使用你的 Vercel 账户登录第三方应用。',
      'zh-TW': '使用你的 Vercel 帳戶登入第三方應用程式。',
    },
    'Filter...': { 'zh-CN': '筛选...', 'zh-TW': '篩選...' },
    'Owned by Vercel': { 'zh-CN': '归属 Vercel', 'zh-TW': '歸屬 Vercel' },
    'An MCP client': { 'zh-CN': '一个 MCP 客户端', 'zh-TW': '一個 MCP 用戶端' },
    'Owned by Vercel MCP': { 'zh-CN': '归属 Vercel MCP', 'zh-TW': '歸屬 Vercel MCP' },
    'Optional Integrations': { 'zh-CN': '可选集成', 'zh-TW': '可選整合' },
    'Recommended Integrations': { 'zh-CN': '推荐集成', 'zh-TW': '推薦整合' },
    'Set up the products or services used in this project directly from your Vercel dashboard': {
      'zh-CN': '直接在 Vercel 控制台中为本项目配置所需的产品或服务',
      'zh-TW': '直接在 Vercel 控制台中為本專案設定所需的產品或服務',
    },
    'Free autoscaling Postgres': { 'zh-CN': '免费自动扩缩容 Postgres', 'zh-TW': '免費自動擴充 Postgres' },
    'created. Review the recommended integrations below, then deploy.': {
      'zh-CN': '已创建。请查看下方推荐的集成，然后部署。',
      'zh-TW': '已建立。請查看下方推薦的整合，然後部署。',
    },
    'No Integrations Detected': { 'zh-CN': '未检测到集成', 'zh-TW': '未偵測到整合' },
    'Connect databases, auth, and more from the Marketplace.': {
      'zh-CN': '从应用市场连接数据库、身份验证等更多服务。',
      'zh-TW': '從應用市場連接資料庫、身分驗證等更多服務。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'About external integrations': { 'zh-CN': '关于第三方集成', 'zh-TW': '關於第三方整合' },
    'About native integrations': { 'zh-CN': '关于原生集成', 'zh-TW': '關於原生整合' },
    'About recently added': { 'zh-CN': '关于最近新增', 'zh-TW': '關於最近新增' },
    'Agents': { 'zh-CN': '智能体', 'zh-TW': '智慧代理' },
    'Platforms': { 'zh-CN': '平台', 'zh-TW': '平台' },
    'platform': { 'zh-CN': '平台', 'zh-TW': '平台' },
    'fullstack': { 'zh-CN': '全栈', 'zh-TW': '全端' },
    'marketing': { 'zh-CN': '营销', 'zh-TW': '行銷' },
    'transactional': { 'zh-CN': '事务型', 'zh-TW': '事務型' },
    'secure': { 'zh-CN': '安全', 'zh-TW': '安全' },
    'cold': { 'zh-CN': '冷', 'zh-TW': '冷' },
    'zero': { 'zh-CN': '零', 'zh-TW': '零' },
    'The serverless backend for analytics': { 'zh-CN': '面向分析场景的无服务器后端', 'zh-TW': '面向分析場景的無伺服器後端' },
    'Drop-in authentication and subscription billing that scales with you.': {
      'zh-CN': '可随业务扩展的即插即用身份认证与订阅计费。',
      'zh-TW': '可隨業務擴展的即插即用身分驗證與訂閱計費。',
    },
    'PostgreSQL re-engineered for B2B apps': {
      'zh-CN': '面向 B2B 应用重新设计的 PostgreSQL',
      'zh-TW': '面向 B2B 應用程式重新設計的 PostgreSQL',
    },
    'DevCycle Flags on Vercel Global Config': {
      'zh-CN': '基于 Vercel 全局配置的 DevCycle 特性开关',
      'zh-TW': '基於 Vercel 全域設定的 DevCycle 功能開關',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Skip to content': { 'zh-CN': '跳到主要内容', 'zh-TW': '跳至主要內容' },
    'Select a display theme:': { 'zh-CN': '选择显示主题：', 'zh-TW': '選擇顯示主題：' },
    'light': { 'zh-CN': '浅色', 'zh-TW': '淺色' },
    'dark': { 'zh-CN': '深色', 'zh-TW': '深色' },
    'Press slash to focus search': { 'zh-CN': '按斜杠键聚焦搜索', 'zh-TW': '按斜線鍵聚焦搜尋' },
    'Search…': { 'zh-CN': '搜索…', 'zh-TW': '搜尋…' },
    'Search Docs': { 'zh-CN': '搜索文档', 'zh-TW': '搜尋文件' },
    'Ask AI': { 'zh-CN': '询问 AI', 'zh-TW': '詢問 AI' },
    'Read more': { 'zh-CN': '阅读更多', 'zh-TW': '閱讀更多' },
    'Contact us': { 'zh-CN': '联系我们', 'zh-TW': '聯絡我們' },
    'Start now': { 'zh-CN': '立即开始', 'zh-TW': '立即開始' },
    'Apply now': { 'zh-CN': '立即申请', 'zh-TW': '立即申請' },
    'Start Building with Vercel': { 'zh-CN': '开始在 Vercel 上构建', 'zh-TW': '開始在 Vercel 上構建' },
    'Show other options': { 'zh-CN': '显示其他选项', 'zh-TW': '顯示其他選項' },
    'Copy Logo': { 'zh-CN': '复制标志', 'zh-TW': '複製標誌' },
    'Copy Wordmark': { 'zh-CN': '复制字标', 'zh-TW': '複製字標' },
    'Download Brand Assets': { 'zh-CN': '下载品牌素材', 'zh-TW': '下載品牌素材' },
    'Brand Guidelines': { 'zh-CN': '品牌指南', 'zh-TW': '品牌規範' },
    'Filters': { 'zh-CN': '筛选器', 'zh-TW': '篩選器' },
    'All types': { 'zh-CN': '所有类型', 'zh-TW': '所有類型' },
    'All categories': { 'zh-CN': '所有分类', 'zh-TW': '所有分類' },
    'Recently added': { 'zh-CN': '最近添加', 'zh-TW': '最近新增' },
    'Show more integrations': { 'zh-CN': '显示更多集成', 'zh-TW': '顯示更多整合' },
    'Try again with a different keyword.': { 'zh-CN': '换个关键词重试。', 'zh-TW': '換個關鍵字再試一次。' },
    'Was this helpful?': { 'zh-CN': '这对你有帮助吗？', 'zh-TW': '這對你有幫助嗎？' },
    'Send': { 'zh-CN': '发送', 'zh-TW': '傳送' },
    'Connect': { 'zh-CN': '连接', 'zh-TW': '連結' },
    'Company': { 'zh-CN': '公司', 'zh-TW': '公司' },
    'Social': { 'zh-CN': '社交', 'zh-TW': '社群' },
    'Press': { 'zh-CN': '媒体报道', 'zh-TW': '媒體報導' },
    'Startups': { 'zh-CN': '初创公司', 'zh-TW': '新創公司' },
    'Open Source': { 'zh-CN': '开源', 'zh-TW': '開源' },
    'Open Source Program': { 'zh-CN': '开源计划', 'zh-TW': '開源計畫' },
    'Partner Finder': { 'zh-CN': '合作伙伴查找', 'zh-TW': '合作夥伴搜尋' },
    'Academy': { 'zh-CN': '学院', 'zh-TW': '學院' },
    'Articles': { 'zh-CN': '文章', 'zh-TW': '文章' },
    'Knowledge Base': { 'zh-CN': '知识库', 'zh-TW': '知識庫' },
    'Community': { 'zh-CN': '社区', 'zh-TW': '社群' },
    'Explore': { 'zh-CN': '探索', 'zh-TW': '探索' },
    'Learn': { 'zh-CN': '学习', 'zh-TW': '學習' },
    'Tools': { 'zh-CN': '工具', 'zh-TW': '工具' },
    'Frameworks': { 'zh-CN': '框架', 'zh-TW': '框架' },
    'All frameworks': { 'zh-CN': '所有框架', 'zh-TW': '所有框架' },
    'SDKs': { 'zh-CN': 'SDK', 'zh-TW': 'SDK' },
    'Core Platform': { 'zh-CN': '核心平台', 'zh-TW': '核心平台' },
    'Build and deploy': { 'zh-CN': '构建与部署', 'zh-TW': '構建與部署' },
    'Content Delivery': { 'zh-CN': '内容分发', 'zh-TW': '內容傳遞' },
    'Platform Security': { 'zh-CN': '平台安全', 'zh-TW': '平台安全' },
    'Legal & Trust': { 'zh-CN': '法律与信任', 'zh-TW': '法律與信任' },
    'Cookie Policy': { 'zh-CN': 'Cookie 政策', 'zh-TW': 'Cookie 政策' },
    'DPA': { 'zh-CN': '数据处理协议（DPA）', 'zh-TW': '資料處理協議（DPA）' },
    'Acceptable Use Policy': { 'zh-CN': '可接受使用政策', 'zh-TW': '可接受使用政策' },
    'Legal (all documents)': { 'zh-CN': '法律文档（全部）', 'zh-TW': '法律文件（全部）' },
    'Privacy Notice': { 'zh-CN': '隐私声明', 'zh-TW': '隱私權聲明' },
    'Trademark Policy': { 'zh-CN': '商标政策', 'zh-TW': '商標政策' },
    'Service Terms': { 'zh-CN': '服务条款', 'zh-TW': '服務條款' },
    'Open Source Notice': { 'zh-CN': '开源声明', 'zh-TW': '開源聲明' },
    'Your Privacy Rights': { 'zh-CN': '你的隐私权利', 'zh-TW': '您的隱私權' },
    'Privacy Request Center': { 'zh-CN': '隐私请求中心', 'zh-TW': '隱私請求中心' },
    'Exercising your Rights': { 'zh-CN': '行使你的权利', 'zh-TW': '行使您的權利' },
    'How We Use Information': { 'zh-CN': '我们如何使用信息', 'zh-TW': '我們如何使用資訊' },
    'Information We Collect': { 'zh-CN': '我们收集的信息', 'zh-TW': '我們收集的資訊' },
    'Account Information': { 'zh-CN': '账户信息', 'zh-TW': '帳戶資訊' },
    'Applicability': { 'zh-CN': '适用范围', 'zh-TW': '適用範圍' },
    'Enterprise Terms and Conditions': { 'zh-CN': '企业条款与条件', 'zh-TW': '企業條款與條件' },
    'API Terms': { 'zh-CN': 'API 条款', 'zh-TW': 'API 條款' },
    'Fair Use Policy': { 'zh-CN': '合理使用政策', 'zh-TW': '合理使用政策' },
    'Log in to Vercel': { 'zh-CN': '登录 Vercel', 'zh-TW': '登入 Vercel' },
    'Continue with SAML SSO': { 'zh-CN': '使用 SAML 单点登录继续', 'zh-TW': '使用 SAML 單一登入繼續' },
    'Continue with Passkey': { 'zh-CN': '使用通行密钥继续', 'zh-TW': '使用通行金鑰繼續' },
    'Terms': { 'zh-CN': '条款', 'zh-TW': '條款' },
    'Your first deploy': { 'zh-CN': '你的首次部署', 'zh-TW': '您的第一次部署' },
    'View open positions': { 'zh-CN': '查看开放职位', 'zh-TW': '查看開放職缺' },
    'Individual investors': { 'zh-CN': '个人投资者', 'zh-TW': '個人投資者' },
    'For coding agents': { 'zh-CN': '面向编码智能体', 'zh-TW': '面向編碼智慧代理' },
    'Getting Started': { 'zh-CN': '快速开始', 'zh-TW': '快速開始' },
    'Quick Start': { 'zh-CN': '快速开始', 'zh-TW': '快速開始' },
    'Project Basics': { 'zh-CN': '项目基础', 'zh-TW': '專案基礎' },
    'Team Basics': { 'zh-CN': '团队基础', 'zh-TW': '團隊基礎' },
    'Browse Documentation': { 'zh-CN': '浏览文档', 'zh-TW': '瀏覽文件' },
    'Incremental Migration': { 'zh-CN': '增量迁移', 'zh-TW': '增量遷移' },
    'Production Checklist': { 'zh-CN': '生产环境检查清单', 'zh-TW': '正式環境檢查清單' },
    'Agent Checklist': { 'zh-CN': '智能体检查清单', 'zh-TW': '智慧代理檢查清單' },
    'Build AI apps': { 'zh-CN': '构建 AI 应用', 'zh-TW': '構建 AI 應用' },
    'Run agents and backends': { 'zh-CN': '运行智能体与后端', 'zh-TW': '執行智慧代理與後端' },
    'Routing Middleware': { 'zh-CN': '路由中间件', 'zh-TW': '路由中介層' },
    'Background Workers': { 'zh-CN': '后台工作进程', 'zh-TW': '背景工作程序' },
    'Ship and scale': { 'zh-CN': '发布与扩展', 'zh-TW': '發布與擴展' },
    'Monorepos': { 'zh-CN': '单一仓库', 'zh-TW': '單一儲存庫' },
    'Builds': { 'zh-CN': '构建', 'zh-TW': '構建' },
    'Routing': { 'zh-CN': '路由', 'zh-TW': '路由' },
    'Observe and improve': { 'zh-CN': '观测与优化', 'zh-TW': '觀測與最佳化' },
    'Secure and govern': { 'zh-CN': '安全与治理', 'zh-TW': '安全與治理' },
    'Plans': { 'zh-CN': '套餐', 'zh-TW': '方案' },
    'Support Center': { 'zh-CN': '支持中心', 'zh-TW': '支援中心' },
    'Reference': { 'zh-CN': '参考', 'zh-TW': '參考' },
    'Project Configuration': { 'zh-CN': '项目配置', 'zh-TW': '專案設定' },
    'Build Output API': { 'zh-CN': '构建输出 API', 'zh-TW': '構建輸出 API' },
    'Marketplace APIs': { 'zh-CN': '市场 API', 'zh-TW': '市場 API' },
    'Checks': { 'zh-CN': '检查', 'zh-TW': '檢查' },
    'Glossary': { 'zh-CN': '术语表', 'zh-TW': '術語表' },
    'Set up your agent': { 'zh-CN': '设置你的智能体', 'zh-TW': '設定你的智慧代理' },
    'Get AI Gateway key': { 'zh-CN': '获取 AI Gateway 密钥', 'zh-TW': '取得 AI Gateway 金鑰' },
    'Deploy an app': { 'zh-CN': '部署应用', 'zh-TW': '部署應用' },
    'Call a model': { 'zh-CN': '调用模型', 'zh-TW': '呼叫模型' },
    'Set up your coding agent': { 'zh-CN': '设置编码智能体', 'zh-TW': '設定編碼智慧代理' },
    'Vercel agent setup playbook': { 'zh-CN': 'Vercel 智能体设置手册', 'zh-TW': 'Vercel 智慧代理設定手冊' },
    'Claim Deployments': { 'zh-CN': '认领部署', 'zh-TW': '認領部署' },
    'Containers': { 'zh-CN': '容器', 'zh-TW': '容器' },
    "What's new": { 'zh-CN': '最新动态', 'zh-TW': '最新動態' },
    'View the latest Vercel updates from your terminal:': { 'zh-CN': '从终端查看 Vercel 最新动态：', 'zh-TW': '從終端機查看 Vercel 最新動態：' },
    'Explore changelog filters and options →': { 'zh-CN': '探索更新日志筛选与选项 →', 'zh-TW': '探索更新日誌篩選與選項 →' },
    'Search guides from your terminal': { 'zh-CN': '从终端搜索指南', 'zh-TW': '從終端機搜尋指南' },
    'Explore Knowledge Base search and inspect options →': { 'zh-CN': '探索知识库搜索与检查选项 →', 'zh-TW': '探索知識庫搜尋與檢查選項 →' },
    'Deploy from Git': { 'zh-CN': '从 Git 部署', 'zh-TW': '從 Git 部署' },
    'Guides and tutorials': { 'zh-CN': '指南与教程', 'zh-TW': '指南與教學' },
    'Vercel Knowledge Base': { 'zh-CN': 'Vercel 知识库', 'zh-TW': 'Vercel 知識庫' },
    'Backend': { 'zh-CN': '后端', 'zh-TW': '後端' },
    'Backends': { 'zh-CN': '后端', 'zh-TW': '後端' },
    'Comparisons': { 'zh-CN': '对比', 'zh-TW': '比較' },
    'Migrations': { 'zh-CN': '迁移', 'zh-TW': '遷移' },
    'Pro and Enterprise': { 'zh-CN': '专业版与企业版', 'zh-TW': '專業版與企業版' },
    'Deploy and operate': { 'zh-CN': '部署与运营', 'zh-TW': '部署與營運' },
    'Build your app': { 'zh-CN': '构建应用', 'zh-TW': '構建應用' },
    'Secure your app': { 'zh-CN': '保护应用', 'zh-TW': '保護應用' },
    'Incremental Static Regeneration': { 'zh-CN': '增量静态再生', 'zh-TW': '增量靜態再生' },
    'Engineering': { 'zh-CN': '工程', 'zh-TW': '工程' },
    'Company News': { 'zh-CN': '公司新闻', 'zh-TW': '公司新聞' },
    'Next.js Boilerplate': { 'zh-CN': 'Next.js 样板', 'zh-TW': 'Next.js 樣板' },
    'Flask Python Boilerplate': { 'zh-CN': 'Flask Python 样板', 'zh-TW': 'Flask Python 樣板' },
    'Get started with Vite and React with zero configuration.': {
      'zh-CN': '零配置上手 Vite 与 React。',
      'zh-TW': '零設定上手 Vite 與 React。',
    },
    'Get started with Next.js and React in seconds.': {
      'zh-CN': '数秒内上手 Next.js 与 React。',
      'zh-TW': '數秒內上手 Next.js 與 React。',
    },
    'Deploy Python Flask applications with zero configuration.': {
      'zh-CN': '零配置部署 Python Flask 应用。',
      'zh-TW': '零設定部署 Python Flask 應用程式。',
    },
    'Deploy an agent in a minute on Vercel.': {
      'zh-CN': '在 Vercel 上一分钟部署智能体。',
      'zh-TW': '在 Vercel 上一分鐘部署智慧代理。',
    },
    'Only need Web Analytics or Speed Insights? Create an empty project.': {
      'zh-CN': '只需要 Web Analytics 或 Speed Insights？创建一个空项目。',
      'zh-TW': '只需要 Web Analytics 或 Speed Insights？建立一個空專案。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    "What's included": { 'zh-CN': '包含内容', 'zh-TW': '包含內容' },
    'Protection from unexpected traffic spikes': {
      'zh-CN': '防御意外的流量峰值',
      'zh-TW': '防禦意外的流量尖峰',
    },
    'Claim one domain from select TLDs': {
      'zh-CN': '可从指定后缀中免费领取一个域名',
      'zh-TW': '可從指定後綴中免費領取一個網域',
    },
    'Investigate issues and manage your infrastructure': {
      'zh-CN': '排查问题并管理你的基础设施',
      'zh-TW': '排查問題並管理你的基礎設施',
    },
    'Cold start prevention and skew protection': {
      'zh-CN': '冷启动预防与版本偏移保护',
      'zh-TW': '冷啟動預防與版本偏移保護',
    },
    'Advanced monitoring and longer retention': {
      'zh-CN': '高级监控与更长的数据保留期',
      'zh-TW': '進階監控與更長的資料保留期',
    },
    'Custom rules and rate limiting': {
      'zh-CN': '自定义规则与速率限制',
      'zh-TW': '自訂規則與速率限制',
    },
    'No build queuing by default': {
      'zh-CN': '默认无需排队构建',
      'zh-TW': '預設無需排隊建置',
    },
    'Faster builds that dynamically scale to your needs': {
      'zh-CN': '按需动态扩容的更快构建',
      'zh-TW': '依需求動態擴充的更快速建置',
    },
    'Collaborate with your team': { 'zh-CN': '与团队协作', 'zh-TW': '與團隊協作' },
    'SAML SSO, HIPAA BAA, and more': {
      'zh-CN': 'SAML 单点登录、HIPAA BAA 等',
      'zh-TW': 'SAML 單一登入、HIPAA BAA 等',
    },
    'Learn more about pricing': { 'zh-CN': '了解定价详情', 'zh-TW': '進一步瞭解定價' },
    'Included Events': { 'zh-CN': '已含事件', 'zh-TW': '已含事件' },
    'Additional Events': { 'zh-CN': '额外事件', 'zh-TW': '額外事件' },
    'Included Projects': { 'zh-CN': '已含项目', 'zh-TW': '已含專案' },
    'Reporting Window': { 'zh-CN': '报告窗口', 'zh-TW': '報告窗口' },
    'Properties on Custom Events': { 'zh-CN': '自定义事件属性', 'zh-TW': '自訂事件屬性' },
    'Metric': { 'zh-CN': '指标', 'zh-TW': '指標' },
    'Description': { 'zh-CN': '描述', 'zh-TW': '描述' },
    'Priced': { 'zh-CN': '计费', 'zh-TW': '計費' },
    'Optimize': { 'zh-CN': '优化', 'zh-TW': '最佳化' },
    'FAQ': { 'zh-CN': '常见问题', 'zh-TW': '常見問題' },
    'Billing information': { 'zh-CN': '账单信息', 'zh-TW': '帳單資訊' },
    'Pricing for Web Analytics': { 'zh-CN': 'Web Analytics 定价', 'zh-TW': 'Web Analytics 定價' },
    'Pro with Web Analytics Plus': { 'zh-CN': 'Pro + Web Analytics Plus', 'zh-TW': 'Pro + Web Analytics Plus' },
    'Web Analytics Plus add-on': { 'zh-CN': 'Web Analytics Plus 附加项', 'zh-TW': 'Web Analytics Plus 附加項' },
    'Manage and Optimize pricing': { 'zh-CN': '管理与优化定价', 'zh-TW': '管理與最佳化定價' },
    'None': { 'zh-CN': '无', 'zh-TW': '無' },
    'collected events': { 'zh-CN': '已采集事件', 'zh-TW': '已採集事件' },
    'custom event': { 'zh-CN': '自定义事件', 'zh-TW': '自訂事件' },
    'pause': { 'zh-CN': '暂停', 'zh-TW': '暫停' },
    'trial will end': { 'zh-CN': '试用将结束', 'zh-TW': '試用即將結束' },
    'manage and optimize Observability usage': { 'zh-CN': '管理与优化可观测性用量', 'zh-TW': '管理與最佳化可觀測性用量' },
    'send you notifications': { 'zh-CN': '向你发送通知', 'zh-TW': '向你傳送通知' },
    'set up Spend Management': { 'zh-CN': '设置支出管理', 'zh-TW': '設定支出管理' },
    'using a webhook': { 'zh-CN': '使用 Webhook', 'zh-TW': '使用 Webhook' },
    'will not pay for any additional usage': { 'zh-CN': '不会为任何额外用量付费', 'zh-TW': '不會為任何額外用量付費' },
    'Troubleshooting': { 'zh-CN': '故障排查', 'zh-TW': '疑難排解' },
    'On every billing cycle, Hobby teams receive the included event allowance listed above.': {
      'zh-CN': '每个账单周期，爱好者团队均可获得上文所列的已含事件额度。',
      'zh-TW': '每個帳單週期，愛好者團隊均可獲得上文所列的已含事件額度。',
    },
    'The number of page views and custom events tracked': {
      'zh-CN': '已追踪的页面浏览量与自定义事件数量',
      'zh-TW': '已追蹤的頁面瀏覽量與自訂事件數量',
    },
    'Web Analytics are free for Hobby users within the usage limits detailed above.': {
      'zh-CN': '在上文所列用量限额内，Web Analytics 对爱好者用户免费。',
      'zh-TW': '在上文所列用量限額內，Web Analytics 對愛好者使用者免費。',
    },
    'Wait 7 days before Vercel will start collecting events again': {
      'zh-CN': '等待 7 天后 Vercel 才会重新开始采集事件',
      'zh-TW': '等待 7 天後 Vercel 才會重新開始採集事件',
    },
    'Upgrade to Pro to capture more events, send custom events, and access an extended reporting window.': {
      'zh-CN': '升级到 Pro 以采集更多事件、发送自定义事件，并使用更长的报告窗口。',
      'zh-TW': '升級至 Pro 以採集更多事件、傳送自訂事件，並使用更長的報告窗口。',
    },
    'You can sign up for Pro and start a trial using the button below.': {
      'zh-CN': '你可以通过下方按钮注册 Pro 并开始试用。',
      'zh-TW': '你可以透過下方按鈕註冊 Pro 並開始試用。',
    },
    'Experience Vercel Pro for free': { 'zh-CN': '免费体验 Vercel Pro', 'zh-TW': '免費體驗 Vercel Pro' },
    'Unlock the full potential of Vercel Pro during your 14-day trial with $20 in credits. Benefit from Pro features like team collaboration and enhanced analytics.': {
      'zh-CN': '在 14 天试用期内使用 $20 额度充分体验 Vercel Pro 的全部能力，享受团队协作、增强分析等 Pro 功能。',
      'zh-TW': '在 14 天試用期內使用 $20 額度充分體驗 Vercel Pro 的全部能力，享受團隊協作、增強分析等 Pro 功能。',
    },
    'Start your free Pro trial': { 'zh-CN': '开始免费 Pro 试用', 'zh-TW': '開始免費 Pro 試用' },
    'Note that while you will not be charged during the time of the trial, once the trial ends, you will be charged for the events collected during the trial': {
      'zh-CN': '请注意，试用期间不会收费，但试用结束后，将对试用期间采集的事件计费',
      'zh-TW': '請注意，試用期間不會收費，但試用結束後，將對試用期間採集的事件計費',
    },
    'Analytics data is not collected while your project is paused, but becomes accessible again once you upgrade to Pro.': {
      'zh-CN': '项目暂停期间不会采集分析数据，但升级到 Pro 后可重新访问。',
      'zh-TW': '專案暫停期間不會採集分析資料，但升級至 Pro 後可重新存取。',
    },
    'When enabled, all projects within the team have access to additional features.': {
      'zh-CN': '启用后，团队内所有项目均可使用额外功能。',
      'zh-TW': '啟用後，團隊內所有專案均可使用額外功能。',
    },
    'To upgrade to Web Analytics Plus:': { 'zh-CN': '升级到 Web Analytics Plus：', 'zh-TW': '升級至 Web Analytics Plus：' },
    "Hobby teams won't be billed beyond their allocation. Instead, collection will be paused after the 3 days grace period.": {
      'zh-CN': '爱好者团队不会超出额度计费；超过后，经过 3 天宽限期将暂停采集。',
      'zh-TW': '愛好者團隊不會超出額度計費；超出後，經過 3 天寬限期將暫停採集。',
    },
    'Pro and Enterprise teams will be billed per collected event.': {
      'zh-CN': 'Pro 与企业版团队按已采集事件逐条计费。',
      'zh-TW': 'Pro 與企業版團隊按已採集事件逐條計費。',
    },
    'To start counting visitors and page views, follow these steps.': {
      'zh-CN': '要开始统计访客与页面浏览量，请按以下步骤操作。',
      'zh-TW': '要開始統計訪客與頁面瀏覽量，請依照以下步驟操作。',
    },
    'Install our package': { 'zh-CN': '安装我们的包', 'zh-TW': '安裝我們的套件' },
    'Start by installing @vercel/analytics in your existing project.': {
      'zh-CN': '先在现有项目中安装 @vercel/analytics。',
      'zh-TW': '先在現有專案中安裝 @vercel/analytics。',
    },
    'Add the React component': { 'zh-CN': '添加 React 组件', 'zh-TW': '新增 React 元件' },
    "Import and use the <Analytics> React component into your app's layout.": {
      'zh-CN': '在应用布局中导入并使用 <Analytics> React 组件。',
      'zh-TW': '在應用程式版面配置中匯入並使用 <Analytics> React 元件。',
    },
    'For full examples and further reference, please refer to our Documentation.': {
      'zh-CN': '完整示例与更多参考，请参阅我们的文档。',
      'zh-TW': '完整範例與更多參考，請參閱我們的文件。',
    },
    'Deploy & Visit your Site': { 'zh-CN': '部署并访问你的站点', 'zh-TW': '部署並造訪你的網站' },
    'Deploy your changes and visit the deployment to collect your page views.': {
      'zh-CN': '部署你的更改并访问部署，以采集页面浏览量。',
      'zh-TW': '部署你的變更並造訪部署，以採集頁面瀏覽量。',
    },
    "If you don't see data after 30 seconds, please check for content blockers and try to navigate between pages on your site.": {
      'zh-CN': '若 30 秒后仍看不到数据，请检查内容拦截器，并尝试在站点内切换页面。',
      'zh-TW': '若 30 秒後仍看不到資料，請檢查內容封鎖器，並嘗試在網站內切換頁面。',
    },
    "Manage Vercel's global Content Delivery Network.": {
      'zh-CN': '管理 Vercel 全球内容分发网络。',
      'zh-TW': '管理 Vercel 全球內容傳遞網路。',
    },
    'Increase request limits by upgrading to Pro.': {
      'zh-CN': '升级到 Pro 以提高请求额度。',
      'zh-TW': '升級至 Pro 以提高請求額度。',
    },
    'Caches': { 'zh-CN': '缓存', 'zh-TW': '快取' },
    'Review Cache Order': { 'zh-CN': '查看缓存顺序', 'zh-TW': '檢視快取順序' },
    'Purge Cache': { 'zh-CN': '清除缓存', 'zh-TW': '清除快取' },
    'History': { 'zh-CN': '历史记录', 'zh-TW': '歷史記錄' },
    'Cache Tag': { 'zh-CN': '缓存标签', 'zh-TW': '快取標籤' },
    'Source Image': { 'zh-CN': '原始图片', 'zh-TW': '原始圖片' },
    'All content': { 'zh-CN': '全部内容', 'zh-TW': '全部內容' },
    'Purge': { 'zh-CN': '清除', 'zh-TW': '清除' },
    'Vercel caches pages, API responses, and static assets in Vercel Regions close to users to improve performance.': { 'zh-CN': 'Vercel 将页面、API 响应和静态资源缓存在靠近用户的 Vercel 区域，以提升性能。', 'zh-TW': 'Vercel 會將頁面、API 回應和靜態資源快取在靠近使用者的 Vercel 區域，以提升效能。' },
    "Review the cache diagram to learn how Vercel's cache layers work together.": { 'zh-CN': '查看缓存示意图，了解 Vercel 的各缓存层如何协同工作。', 'zh-TW': '檢視快取圖示，了解 Vercel 的各快取層如何協同運作。' },
    'No runtime cache activity in the selected time period': { 'zh-CN': '所选时段内暂无运行时缓存活动。', 'zh-TW': '所選時段內尚無執行階段快取活動。' },
    "Programmatically purge Vercel's caches to force fresh data on the next request.": { 'zh-CN': '通过编程方式清除 Vercel 缓存，以在下次请求时强制获取最新数据。', 'zh-TW': '以程式設計方式清除 Vercel 快取，以便下次請求時強制取得最新資料。' },
    'Which content do you want to purge?': { 'zh-CN': '你想清除哪些内容？', 'zh-TW': '你想清除哪些內容？' },
    'Cached responses associated with a specific user-defined tag.': { 'zh-CN': '与特定用户自定义标签关联的缓存响应。', 'zh-TW': '與特定使用者自訂標籤關聯的快取回應。' },
    'Image optimization transformed images based on original source image URL.': { 'zh-CN': '基于原始图片 URL 经图像优化转换后的图片。', 'zh-TW': '依原始圖片 URL 經圖像最佳化轉換後的圖片。' },
    'Purge all cached data and force revalidation across this entire project.': { 'zh-CN': '清除所有缓存数据，并强制对整个项目重新验证。', 'zh-TW': '清除所有快取資料，並強制對整個專案重新驗證。' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add(
    {
      'Unlock collaboration and improved performance.': {
        'zh-CN': '解锁协作与更佳性能。',
        'zh-TW': '解鎖協作與更佳效能。',
      },
      'Included credit': { 'zh-CN': '已含额度', 'zh-TW': '已含額度' },
      Country: { 'zh-CN': '国家/地区', 'zh-TW': '國家/地區' },
      'Search countries': { 'zh-CN': '搜索国家/地区', 'zh-TW': '搜尋國家/地區' },
      'Street Address': { 'zh-CN': '街道地址', 'zh-TW': '街道地址' },
      "Use the billing address as my team's primary address": {
        'zh-CN': '将账单地址用作团队的主要地址',
        'zh-TW': '將帳單地址作為團隊的主要地址',
      },
      'Tax ID (Optional)': { 'zh-CN': '税号（可选）', 'zh-TW': '統一編號（選填）' },
      'EU VAT number': { 'zh-CN': '欧盟增值税号', 'zh-TW': '歐盟增值稅號' },
      Cost: { 'zh-CN': '费用', 'zh-TW': '費用' },
      Total: { 'zh-CN': '总计', 'zh-TW': '總計' },
      'for more information.': { 'zh-CN': '了解更多。', 'zh-TW': '進一步瞭解。' },
      'Options': { 'zh-CN': '选项', 'zh-TW': '選項' },
      'Included in your plan': { 'zh-CN': '已包含在你的套餐中', 'zh-TW': '已包含在你的方案中' },
      'viewable history': { 'zh-CN': '可查看历史记录', 'zh-TW': '可檢視歷史記錄' },
      'No Custom Events': { 'zh-CN': '无自定义事件', 'zh-TW': '無自訂事件' },
      'Capped data ingestion': { 'zh-CN': '数据采集设有上限', 'zh-TW': '資料擷取設有上限' },
      'Web Analytics on Pro': { 'zh-CN': 'Pro 版网站分析', 'zh-TW': 'Pro 版網站分析' },
      'Web Analytics on Hobby': { 'zh-CN': 'Hobby 版网站分析', 'zh-TW': 'Hobby 版網站分析' },
      'on Hobby': { 'zh-CN': 'Hobby 版', 'zh-TW': 'Hobby 版' },
      'on Pro': { 'zh-CN': 'Pro 版', 'zh-TW': 'Pro 版' },
      'events/month included': { 'zh-CN': '事件/月，已含', 'zh-TW': '事件/月，已含' },
    },
    [
      {
        test:
          /^You will be charged \$(\d+(?:\.\d+)?) immediately\. Renews monthly in advance at \$(\d+(?:\.\d+)?) plus your Flat Rate CDN tier and applicable taxes\. Flat Rate CDN includes protection from unexpected spikes in traffic\. If your usage exceeds (\d+(?:\.\d+)?[MK]) CDN Requests, you will move to the matching Flat Rate CDN tier at your next billing cycle\. Other metered features bill in arrears per$/,
        'zh-CN':
          '将立即扣款 $$$1，之后每月预付续费 $$$2，另加固定费率 CDN 档位费用与适用税费。固定费率 CDN 含意外流量峰值防护；用量超过 $3 次 CDN 请求时，将在下一账单周期转入对应的固定费率 CDN 档位。其他按量计费功能按 ',
        'zh-TW':
          '將立即扣款 $$$1，之後每月預付續費 $$$2，另加固定費率 CDN 等級費用與適用稅費。固定費率 CDN 含意外流量尖峰防護；用量超過 $3 次 CDN 請求時，將於下一帳單週期轉入對應的固定費率 CDN 等級。其他計量功能按 ',
      },
      {
        test: /^\. Downgrade or cancel any time in Settings\. See$/,
        'zh-CN': '。可随时在设置中降级或取消。参见 ',
        'zh-TW': '。可隨時在設定中降級或取消。參見 ',
      },
      {
        test:
          /^(\d+(?:\.\d+)?[MK]) CDN requests included - Tiers from (\d+(?:\.\d+)?[MK]) \(\+\$(\d+)\/mo\) up to (\d+(?:\.\d+)?[MK]) \(\+\$(\d+)\/mo\)$/,
        'zh-CN': '已含 $1 次 CDN 请求 - 各档从 $2（+$$$3/月）至 $4（+$$$5/月）',
        'zh-TW': '已含 $1 次 CDN 請求 - 各級從 $2（+$$$3/月）至 $4（+$$$5/月）',
      },
      {
        test: /^(\d+) members?$/i,
        'zh-CN': '$1 名成员',
        'zh-TW': '$1 位成員',
      },
      {
        test: /^\$(\d+(?:\.\d+)?) \/ month$/,
        'zh-CN': '$$$1 / 月',
        'zh-TW': '$$$1 / 月',
      },
      {
        test: /^([\d,]+) events\/month included$/i,
        'zh-CN': '已含 $1 个事件/月',
        'zh-TW': '已含 $1 個事件/月',
      },
      {
        test: /^To confirm, type "([^"]+)"$/i,
        'zh-CN': '请输入 "$1" 以确认',
        'zh-TW': '請輸入 "$1" 以確認',
      },
      {
        test: /^Deleting ([^.]+) cannot be undone\.$/i,
        'zh-CN': '删除 $1 后无法撤销。',
        'zh-TW': '刪除 $1 後無法撤銷。',
      },
    ]
  );
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Building...': { 'zh-CN': '构建中…', 'zh-TW': '建置中…' },
    'Creating an optimized production build ...': {
      'zh-CN': '正在创建优化的生产构建…',
      'zh-TW': '正在建立最佳化的正式環境建置…',
    },
    'Upgrade to Pro for faster builds with more CPU and memory.': {
      'zh-CN': '升级到 Pro，获得更多 CPU 与内存的更快构建。',
      'zh-TW': '升級至 Pro，享有更多 CPU 與記憶體的更快建置。',
    },
    'Read Docs': { 'zh-CN': '查看文档', 'zh-TW': '檢視文件' },
    'Get Faster Builds with Pro': {
      'zh-CN': '升级 Pro 获取更快构建',
      'zh-TW': '升級 Pro 取得更快建置',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Search any domain': { 'zh-CN': '搜索任意域名', 'zh-TW': '搜尋任一網域' },
    'Add Existing': { 'zh-CN': '添加已有域名', 'zh-TW': '新增現有網域' },
    Buy: { 'zh-CN': '购买', 'zh-TW': '購買' },
    'Git Branch': { 'zh-CN': 'Git 分支', 'zh-TW': 'Git 分支' },
    'All Branches': { 'zh-CN': '所有分支', 'zh-TW': '所有分支' },
    'Redirect To': { 'zh-CN': '重定向到', 'zh-TW': '重新導向至' },
    'All Domains': { 'zh-CN': '所有域名', 'zh-TW': '所有網域' },
    'DNS changes can take time to propagate globally.': {
      'zh-CN': 'DNS 变更可能需要一些时间才能在全球生效。',
      'zh-TW': 'DNS 變更可能需要一些時間才能在全球生效。',
    },
    'Learn about DNS propagation': { 'zh-CN': '了解 DNS 传播', 'zh-TW': '了解 DNS 傳播' },
    'The domains that you have access to through your account. Domains associated with teams can be found and managed in the team settings.': {
      'zh-CN': '你可通过账户访问的域名。与团队关联的域名可在团队设置中查看和管理。',
      'zh-TW': '你可透過帳戶存取的網域。與團隊關聯的網域可在團隊設定中檢視和管理。',
    },
    'Add to project': { 'zh-CN': '添加到项目', 'zh-TW': '新增到專案' },
    'Search for a domain…': { 'zh-CN': '搜索域名…', 'zh-TW': '搜尋網域…' },
    'Third Party': { 'zh-CN': '第三方', 'zh-TW': '第三方' },
    'Account-level domains are deprecated': { 'zh-CN': '账户级域名已弃用', 'zh-TW': '帳戶層級網域已淘汰' },
    'Move every domain on your account to a team in one step. Project domains, DNS records, and aliases keep working.': {
      'zh-CN': '一步将账户中的所有域名转移到团队。项目域名、DNS 记录与别名将继续生效。',
      'zh-TW': '一步將帳戶中的所有網域轉移到團隊。專案網域、DNS 記錄與別名將繼續生效。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Microfrontends': { 'zh-CN': '微前端', 'zh-TW': '微前端' },
    'Sandbox': { 'zh-CN': '沙箱', 'zh-TW': '沙箱' },
    'Sandboxes': { 'zh-CN': '沙箱', 'zh-TW': '沙箱' },
    'Rolling Releases': { 'zh-CN': '滚动发布', 'zh-TW': '滾動發布' },
    'Queues': { 'zh-CN': '队列', 'zh-TW': '佇列' },
    'Workflows': { 'zh-CN': '工作流', 'zh-TW': '工作流程' },
    'Workflow': { 'zh-CN': '工作流', 'zh-TW': '工作流程' },
    'Daemons': { 'zh-CN': '守护进程', 'zh-TW': '守護程序' },
    'Notebooks': { 'zh-CN': '笔记本', 'zh-TW': '筆記本' },
    'Flags': { 'zh-CN': '功能开关', 'zh-TW': '功能開關' },
    'Feature Flags': { 'zh-CN': '功能开关', 'zh-TW': '功能開關' },
    'Flags Explorer': { 'zh-CN': '功能开关查看器', 'zh-TW': '功能開關檢視器' },
    'Experiments': { 'zh-CN': '实验', 'zh-TW': '實驗' },
    'Agent Runs': { 'zh-CN': '智能体运行', 'zh-TW': '智慧代理執行' },
    'AI Traffic': { 'zh-CN': 'AI 流量', 'zh-TW': 'AI 流量' },
    'Vercel Plugin': { 'zh-CN': 'Vercel 插件', 'zh-TW': 'Vercel 外掛' },
    'Agent Skills': { 'zh-CN': '智能体技能', 'zh-TW': '智慧代理技能' },
    'Agent Prompt': { 'zh-CN': '智能体提示词', 'zh-TW': '智慧代理提示詞' },
    'Onboard Your Agent': { 'zh-CN': '接入你的智能体', 'zh-TW': '接入你的智慧代理' },
    'Paste to Your Agent': { 'zh-CN': '粘贴到你的智能体', 'zh-TW': '貼到你的智慧代理' },
    'Waiting for Your Agent': { 'zh-CN': '等待你的智能体', 'zh-TW': '等待你的智慧代理' },
    'Agent Onboarded': { 'zh-CN': '智能体已接入', 'zh-TW': '智慧代理已接入' },
    'Agent may make mistakes. Verify all outputs.': { 'zh-CN': '智能体可能会出错，请核实所有输出。', 'zh-TW': '智慧代理可能會出錯，請核實所有輸出。' },
    'No usage this cycle': { 'zh-CN': '本周期无用量', 'zh-TW': '本週期無用量' },
    'Usage Dashboard': { 'zh-CN': '用量仪表盘', 'zh-TW': '用量儀表板' },
    'Projects Dashboard': { 'zh-CN': '项目仪表盘', 'zh-TW': '專案儀表板' },
    'Home Page': { 'zh-CN': '主页', 'zh-TW': '首頁' },
    'Custom Metrics': { 'zh-CN': '自定义指标', 'zh-TW': '自訂指標' },
    'Monitoring': { 'zh-CN': '监控', 'zh-TW': '監控' },
    'Compute': { 'zh-CN': '计算', 'zh-TW': '運算' },
    'Schedules': { 'zh-CN': '调度', 'zh-TW': '排程' },
    'External APIs': { 'zh-CN': '外部 API', 'zh-TW': '外部 API' },
    'CDN Requests': { 'zh-CN': 'CDN 请求', 'zh-TW': 'CDN 請求' },
    'Fast Data Transfer': { 'zh-CN': '快速数据传输', 'zh-TW': '快速資料傳輸' },
    'Image Optimization': { 'zh-CN': '图像优化', 'zh-TW': '圖像最佳化' },
    'External Origins': { 'zh-CN': '外部源站', 'zh-TW': '外部來源' },
    'Images': { 'zh-CN': '图像', 'zh-TW': '圖像' },
    'Global Config': { 'zh-CN': '全局配置', 'zh-TW': '全域設定' },
    'Container Images': { 'zh-CN': '容器镜像', 'zh-TW': '容器映像' },
    'Container Registry': { 'zh-CN': '容器镜像仓库', 'zh-TW': '容器映像倉庫' },
    'Runtime Cache': { 'zh-CN': '运行时缓存', 'zh-TW': '執行階段快取' },
    'Build Diagnostics': { 'zh-CN': '构建诊断', 'zh-TW': '構建診斷' },
    'Early Access': { 'zh-CN': '抢先体验', 'zh-TW': '搶先體驗' },
    'Services': { 'zh-CN': '服务', 'zh-TW': '服務' },
    'Image Editor': { 'zh-CN': '图像编辑器', 'zh-TW': '圖像編輯器' },
    'Mini Game': { 'zh-CN': '小游戏', 'zh-TW': '小遊戲' },
    'Finance Calculator': { 'zh-CN': '财务计算器', 'zh-TW': '財務計算器' },
    'Contact Form': { 'zh-CN': '联系表单', 'zh-TW': '聯絡表單' },
    'Build an agent': { 'zh-CN': '构建智能体', 'zh-TW': '構建智慧代理' },
    'Vercel Marketplace': { 'zh-CN': 'Vercel 应用市场', 'zh-TW': 'Vercel 應用市場' },
    'Loading integrations…': { 'zh-CN': '正在加载集成…', 'zh-TW': '正在載入整合…' },
    'Native integrations': { 'zh-CN': '原生集成', 'zh-TW': '原生整合' },
    'External integrations': { 'zh-CN': '外部集成', 'zh-TW': '外部整合' },
    'Request an Integration': { 'zh-CN': '申请集成', 'zh-TW': '申請整合' },
    'Searching': { 'zh-CN': '搜索中', 'zh-TW': '搜尋中' },
    'Loading status…': { 'zh-CN': '正在加载状态…', 'zh-TW': '正在載入狀態…' },
    'Configure microfrontends to split apart large applications, incrementally migrate sites, or improve your developer velocity.': {
      'zh-CN': '配置微前端，可拆分大型应用、逐步迁移站点，或提升开发效率。',
      'zh-TW': '設定微前端，可拆分大型應用、逐步遷移網站，或提升開發效率。',
    },
    'This project is not a microfrontend': { 'zh-CN': '本项目不是微前端', 'zh-TW': '本專案不是微前端' },
    'Create a new microfrontends group to get started.': {
      'zh-CN': '创建一个新的微前端组以开始使用。',
      'zh-TW': '建立一個新的微前端群組以開始使用。',
    },
    'Create Group': { 'zh-CN': '创建组', 'zh-TW': '建立群組' },
    'Issuer Mode': { 'zh-CN': '颁发者模式', 'zh-TW': '簽發者模式' },
    'Global': { 'zh-CN': '全局', 'zh-TW': '全域' },
    'Claim': { 'zh-CN': '声明', 'zh-TW': '宣告' },
    'Kind': { 'zh-CN': '类型', 'zh-TW': '類型' },
    'Issuer': { 'zh-CN': '颁发者', 'zh-TW': '簽發者' },
    'Subject': { 'zh-CN': '主体', 'zh-TW': '主體' },
    'Issued At': { 'zh-CN': '颁发时间', 'zh-TW': '簽發時間' },
    'Not Before': { 'zh-CN': '生效前', 'zh-TW': '生效前' },
    'Recently Deleted Deployments': { 'zh-CN': '最近删除的部署', 'zh-TW': '最近刪除的部署' },
    'No recently deleted deployments were found.': {
      'zh-CN': '未找到最近删除的部署。',
      'zh-TW': '找不到最近刪除的部署。',
    },
    'View Recently Deleted': { 'zh-CN': '查看最近删除', 'zh-TW': '檢視最近刪除' },
    'Create Deployment': { 'zh-CN': '创建部署', 'zh-TW': '建立部署' },
    'Git Settings': { 'zh-CN': 'Git 设置', 'zh-TW': 'Git 設定' },
    'Quick Navigation': { 'zh-CN': '快速导航', 'zh-TW': '快速導覽' },
    'Try Vercel Flags': { 'zh-CN': '试用 Vercel Flags', 'zh-TW': '試用 Vercel Flags' },
    'to find anything in the dashboard.': {
      'zh-CN': '即可在仪表盘中查找任何内容。',
      'zh-TW': '即可在儀表板中尋找任何內容。',
    },
    'Persistent storage you mount into Sandboxes.': {
      'zh-CN': '可挂载到 Sandbox 的持久存储。',
      'zh-TW': '可掛載到 Sandbox 的持久儲存。',
    },
    'Learn more about drives.': {
      'zh-CN': '了解更多关于 Drives 的信息。',
      'zh-TW': '進一步瞭解 Drives 的相關資訊。',
    },
    'Get Started with Drives': { 'zh-CN': '开始使用 Drives', 'zh-TW': '開始使用 Drives' },
    'Persist files and context across sessions without performance impact': {
      'zh-CN': '跨会话持久保存文件与上下文，不影响性能。',
      'zh-TW': '跨工作階段持久保存檔案與上下文，不影響效能。',
    },
    'Store multiple TBs of cache dependencies, build artifacts, and other data per drive': {
      'zh-CN': '每个 Drives 可存储数 TB 的缓存依赖、构建产物及其他数据。',
      'zh-TW': '每個 Drives 可儲存數 TB 的快取相依套件、建置產物及其他資料。',
    },
    'Mount drive snapshots in multiple sandboxes for point-in-time, read-only access': {
      'zh-CN': '在多个 Sandbox 中挂载 Drives 快照，实现按时间点的只读访问。',
      'zh-TW': '在多個 Sandbox 中掛載 Drives 快照，實現按時間點的唯讀存取。',
    },
    'Start with one command': { 'zh-CN': '一条命令即可开始', 'zh-TW': '一條命令即可開始' },
    'Create a drive and mount it in a new sandbox': {
      'zh-CN': '创建一个 Drives 并在新的 Sandbox 中挂载。',
      'zh-TW': '建立一個 Drives 並在新的 Sandbox 中掛載。',
    },
    'All Time': { 'zh-CN': '全部时间', 'zh-TW': '全部時間' },
    'Filter by Event': { 'zh-CN': '按事件筛选', 'zh-TW': '依事件篩選' },
    'You renamed project': { 'zh-CN': '你重命名了项目', 'zh-TW': '你重新命名了專案' },
    'assigned an alias to': { 'zh-CN': '将别名分配给', 'zh-TW': '將別名指派給' },
    'You added domain': { 'zh-CN': '你添加了域名', 'zh-TW': '你新增了網域' },
    'Added domain': { 'zh-CN': '已添加域名', 'zh-TW': '已新增網域' },
    'Deleted domain': { 'zh-CN': '已删除域名', 'zh-TW': '已刪除網域' },
    'System changed the avatar of project': {
      'zh-CN': '系统更换了项目头像',
      'zh-TW': '系統更換了專案頭像',
    },
    'Created project': { 'zh-CN': '已创建项目', 'zh-TW': '已建立專案' },
    'You deployed': { 'zh-CN': '你部署了', 'zh-TW': '你部署了' },
    'Directory Listing': { 'zh-CN': '目录列表', 'zh-TW': '目錄列表' },
    'Version Drift Protection': { 'zh-CN': '版本偏移保护', 'zh-TW': '版本偏移保護' },
    'Bulk Redirects': { 'zh-CN': '批量重定向', 'zh-TW': '批次重新導向' },
    'Included Redirects': { 'zh-CN': '已含重定向', 'zh-TW': '已含重新導向' },
    'Additional Redirects': { 'zh-CN': '额外重定向', 'zh-TW': '額外重新導向' },
    'Included': { 'zh-CN': '已含', 'zh-TW': '已含' },
    'additional': { 'zh-CN': '额外', 'zh-TW': '額外' },
    'This will permanently delete the project and related resources like Deployments, Domains and Environment Variables.': {
      'zh-CN': '这将永久删除该项目及其相关资源，如部署、域名和环境变量。',
      'zh-TW': '這將永久刪除該專案及其相關資源，如部署、網域和環境變數。',
    },
    'To confirm, type "delete my project"': {
      'zh-CN': '请输入 "delete my project" 以确认',
      'zh-TW': '請輸入 "delete my project" 以確認',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Sandbox Regions': { 'zh-CN': '沙箱区域', 'zh-TW': '沙箱區域' },
    "This is the region on Vercel's network that sandboxes created by this project will run in by default. It should be close to any data source that your sandboxes query.": {
      'zh-CN': '这是 Vercel 网络上本项目创建的沙箱默认运行所在的区域。应尽量靠近沙箱查询的数据源。',
      'zh-TW': '這是 Vercel 網路上本專案建立的沙箱預設執行所在的區域。應盡量靠近沙箱查詢的資料來源。',
    },
    'Sandboxes can use snapshots and Drives from the same region. After changing the main region, snapshots and drives that are not available in it cannot be used to create or resume sandboxes.': {
      'zh-CN': '沙箱只能使用同一区域内的快照与 Drives。更改主区域后，该区域内不可用的快照与 Drives 将无法用于创建或恢复沙箱。',
      'zh-TW': '沙箱只能使用同一區域內的快照與 Drives。變更主要區域後，該區域內不可用的快照與 Drives 將無法用於建立或還原沙箱。',
    },
    'Sandboxes can only use Snapshots and Drives from the same region. After changing the main region, snapshots and drives that are not available in it cannot be used to create or resume sandboxes.': {
      'zh-CN': '沙箱只能使用同一区域内的快照与 Drives。更改主区域后，该区域内不可用的快照与 Drives 将无法用于创建或恢复沙箱。',
      'zh-TW': '沙箱只能使用同一區域內的快照與 Drives。變更主要區域後，該區域內不可用的快照與 Drives 將無法用於建立或還原沙箱。',
    },
    'Sandboxes can only use': { 'zh-CN': '沙箱只能使用', 'zh-TW': '沙箱只能使用' },
    'and': { 'zh-CN': '与', 'zh-TW': '與' },
    'from the same region. After changing the main region, snapshots and drives that are not available in it cannot be used to create or resume sandboxes.': {
      'zh-CN': '且必须来自同一区域。更改主区域后，该区域内不可用的快照与 Drives 将无法用于创建或恢复沙箱。',
      'zh-TW': '且必須來自同一區域。變更主要區域後，該區域內不可用的快照與 Drives 將無法用於建立或還原沙箱。',
    },
    'Main region': { 'zh-CN': '主区域', 'zh-TW': '主要區域' },
    'Fallback regions': { 'zh-CN': '备用区域', 'zh-TW': '備用區域' },
    'Sandboxes fall back to these regions when the main region is unavailable.': {
      'zh-CN': '主区域不可用时，沙箱将回退到这些区域。',
      'zh-TW': '主要區域無法使用時，沙箱將退回這些區域。',
    },
    'Fallback regions are available on the Pro and Enterprise plans. Upgrade to Pro.': {
      'zh-CN': '备用区域在 Pro 与 Enterprise 套餐中可用。升级到 Pro。',
      'zh-TW': '備用區域在 Pro 與 Enterprise 方案中可用。升級至 Pro。',
    },
    'Follower regions': { 'zh-CN': '备用区域', 'zh-TW': '備用區域' },
    'Failover regions are available on the Pro and Enterprise plans. Upgrade to Pro.': {
      'zh-CN': '备用区域在 Pro 与 Enterprise 套餐中可用。升级到 Pro。',
      'zh-TW': '備用區域在 Pro 與 Enterprise 方案中可用。升級至 Pro。',
    },
    'Failover regions are available on the Pro and Enterprise plans.': {
      'zh-CN': '备用区域在 Pro 与 Enterprise 套餐中可用',
      'zh-TW': '備用區域在 Pro 與 Enterprise 方案中可用',
    },
    'Upgrade to Pro.': { 'zh-CN': '升级到 Pro。', 'zh-TW': '升級至 Pro。' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Errors': { 'zh-CN': '错误', 'zh-TW': '錯誤' },
    'Environments': { 'zh-CN': '环境', 'zh-TW': '環境' },
    'Advanced': { 'zh-CN': '高级', 'zh-TW': '進階' },
    'General': { 'zh-CN': '通用', 'zh-TW': '一般' },
    'Internal': { 'zh-CN': '内部', 'zh-TW': '內部' },
    'Stale': { 'zh-CN': '陈旧', 'zh-TW': '過期' },
    'Recents': { 'zh-CN': '最近使用', 'zh-TW': '最近使用' },
    'Logged In': { 'zh-CN': '已登录', 'zh-TW': '已登入' },
    'My Notifications': { 'zh-CN': '我的通知', 'zh-TW': '我的通知' },
    'Project Members': { 'zh-CN': '项目成员', 'zh-TW': '專案成員' },
    'Code Owners': { 'zh-CN': '代码所有者', 'zh-TW': '程式碼擁有者' },
    'Access Groups': { 'zh-CN': '访问组', 'zh-TW': '存取群組' },
    'Identity & Access': { 'zh-CN': '身份与访问', 'zh-TW': '身分與存取' },
    'Key Management': { 'zh-CN': '密钥管理', 'zh-TW': '金鑰管理' },
    'Security & Privacy': { 'zh-CN': '安全与隐私', 'zh-TW': '安全與隱私' },
    'Security & Compliance': { 'zh-CN': '安全与合规', 'zh-TW': '安全與合規' },
    'Security Posture': { 'zh-CN': '安全态势', 'zh-TW': '安全態勢' },
    'Vulnerabilities': { 'zh-CN': '漏洞', 'zh-TW': '弱點' },
    'Scans': { 'zh-CN': '扫描', 'zh-TW': '掃描' },
    'Issues': { 'zh-CN': '问题', 'zh-TW': '問題' },
    'Reviews': { 'zh-CN': '评审', 'zh-TW': '審查' },
    'Tasks': { 'zh-CN': '任务', 'zh-TW': '任務' },
    'Drafts': { 'zh-CN': '草稿', 'zh-TW': '草稿' },
    'Layers': { 'zh-CN': '层', 'zh-TW': '層' },
    'Segments': { 'zh-CN': '细分', 'zh-TW': '區隔' },
    'Entities': { 'zh-CN': '实体', 'zh-TW': '實體' },
    'Connections': { 'zh-CN': '连接', 'zh-TW': '連線' },
    'SDK Keys': { 'zh-CN': 'SDK 密钥', 'zh-TW': 'SDK 金鑰' },
    'Rules': { 'zh-CN': '规则', 'zh-TW': '規則' },
    'Custom Rules': { 'zh-CN': '自定义规则', 'zh-TW': '自訂規則' },
    'System Rules': { 'zh-CN': '系统规则', 'zh-TW': '系統規則' },
    'Routing Rules': { 'zh-CN': '路由规则', 'zh-TW': '路由規則' },
    'Persistent Actions': { 'zh-CN': '持久操作', 'zh-TW': '持久動作' },
    'Budgets & Spend': { 'zh-CN': '预算与支出', 'zh-TW': '預算與支出' },
    'Virtual Models': { 'zh-CN': '虚拟模型', 'zh-TW': '虛擬模型' },
    'Private Inference': { 'zh-CN': '私有推理', 'zh-TW': '私有推論' },
    'Custom Routing': { 'zh-CN': '自定义路由', 'zh-TW': '自訂路由' },
    'Model List': { 'zh-CN': '模型列表', 'zh-TW': '模型清單' },
    'Leaderboards': { 'zh-CN': '排行榜', 'zh-TW': '排行榜' },
    'Snapshots': { 'zh-CN': '快照', 'zh-TW': '快照' },
    'Policies': { 'zh-CN': '策略', 'zh-TW': '原則' },
    'Runs': { 'zh-CN': '运行', 'zh-TW': '執行' },
    'Threads': { 'zh-CN': '话题', 'zh-TW': '話題' },
    'Chats': { 'zh-CN': '对话', 'zh-TW': '對話' },
    'Chat': { 'zh-CN': '对话', 'zh-TW': '對話' },
    'New Chat': { 'zh-CN': '新建对话', 'zh-TW': '新增對話' },
    'Infrastructure': { 'zh-CN': '基础设施', 'zh-TW': '基礎設施' },
    'Configuration': { 'zh-CN': '配置', 'zh-TW': '設定' },
    'Investigate': { 'zh-CN': '调查', 'zh-TW': '調查' },
    'Audience and Experience': { 'zh-CN': '受众与体验', 'zh-TW': '受眾與體驗' },
    'Data Services': { 'zh-CN': '数据服务', 'zh-TW': '資料服務' },
    'External Services': { 'zh-CN': '外部服务', 'zh-TW': '外部服務' },
    'Traffic and Delivery': { 'zh-CN': '流量与交付', 'zh-TW': '流量與交付' },
    'Metrics and Alerts': { 'zh-CN': '指标与告警', 'zh-TW': '指標與警示' },
    'Workflow Runs': { 'zh-CN': '工作流运行', 'zh-TW': '工作流程執行' },
    'Installed Integrations': { 'zh-CN': '已安装集成', 'zh-TW': '已安裝整合' },
    'Automations': { 'zh-CN': '自动化', 'zh-TW': '自動化' },
    'Web Application Firewall': { 'zh-CN': 'Web 应用防火墙', 'zh-TW': 'Web 應用程式防火牆' },
    'Bot Management': { 'zh-CN': '机器人管理', 'zh-TW': '機器人管理' },
    'Attack Challenge Mode': { 'zh-CN': '攻击挑战模式', 'zh-TW': '攻擊挑戰模式' },
    'Custom WAF Rules': { 'zh-CN': '自定义 WAF 规则', 'zh-TW': '自訂 WAF 規則' },
    'Custom Firewall Rules': { 'zh-CN': '自定义防火墙规则', 'zh-TW': '自訂防火牆規則' },
    'System Bypass Rules': { 'zh-CN': '系统绕过规则', 'zh-TW': '系統繞過規則' },
    'IP Blocking': { 'zh-CN': 'IP 封禁', 'zh-TW': 'IP 封鎖' },
    'Page Integrity': { 'zh-CN': '页面完整性', 'zh-TW': '頁面完整性' },
    'Egress Firewall': { 'zh-CN': '出站防火墙', 'zh-TW': '出站防火牆' },
    'DDoS Mitigation': { 'zh-CN': 'DDoS 缓解', 'zh-TW': 'DDoS 緩解' },
    'Automated DDoS Mitigation': { 'zh-CN': '自动 DDoS 缓解', 'zh-TW': '自動 DDoS 緩解' },
    'AI Bots (managed ruleset)': { 'zh-CN': 'AI 机器人（托管规则集）', 'zh-TW': 'AI 機器人（託管規則集）' },
    'Bot Protection (managed ruleset)': { 'zh-CN': '机器人防护（托管规则集）', 'zh-TW': '機器人防護（託管規則集）' },
    'Unverified Bot Visibility & Rules': { 'zh-CN': '未验证机器人可见性与规则', 'zh-TW': '未驗證機器人可見性與規則' },
    'Traffic Sources (managed ruleset & conditions)': { 'zh-CN': '流量来源（托管规则集与条件）', 'zh-TW': '流量來源（託管規則集與條件）' },
    'Higher Firewall Limits': { 'zh-CN': '更高的防火墙限制', 'zh-TW': '更高的防火牆限制' },
    'Firewall & Bot Anomaly Alerts': { 'zh-CN': '防火墙与机器人异常告警', 'zh-TW': '防火牆與機器人異常警示' },
    'Load balancing': { 'zh-CN': '负载均衡', 'zh-TW': '負載平衡' },
    'Managed fallback': { 'zh-CN': '托管回退', 'zh-TW': '託管備援' },
    'Spend monitoring': { 'zh-CN': '支出监控', 'zh-TW': '支出監控' },
    'Embedding support': { 'zh-CN': '嵌入支持', 'zh-TW': '嵌入支援' },
    'Code Review': { 'zh-CN': '代码审查', 'zh-TW': '程式碼審查' },
    'Investigations': { 'zh-CN': '调查', 'zh-TW': '調查' },
    'Image generation': { 'zh-CN': '图像生成', 'zh-TW': '圖像生成' },
    'App attribution': { 'zh-CN': '应用归因', 'zh-TW': '應用程式歸因' },
    'Bring your own key': { 'zh-CN': '自带密钥', 'zh-TW': '自備金鑰' },
    'Token Requests': { 'zh-CN': '令牌请求', 'zh-TW': '權杖請求' },
    'Traffic & performance insights': { 'zh-CN': '流量与性能洞察', 'zh-TW': '流量與效能洞察' },
    'Global, automated CDN': { 'zh-CN': '全球自动化 CDN', 'zh-TW': '全球自動化 CDN' },
    'Flat Rate CDN': { 'zh-CN': '固定费率 CDN', 'zh-TW': '固定費率 CDN' },
    'Fixed monthly price': { 'zh-CN': '固定月费', 'zh-TW': '固定月費' },
    'Covers traffic spikes': { 'zh-CN': '覆盖流量高峰', 'zh-TW': '涵蓋流量高峰' },
    'No overages': { 'zh-CN': '无超额费用', 'zh-TW': '無超額費用' },
    'Advanced spend management': { 'zh-CN': '高级支出管理', 'zh-TW': '進階支出管理' },
    'Cold start prevention': { 'zh-CN': '冷启动预防', 'zh-TW': '冷啟動預防' },
    'Free custom domain': { 'zh-CN': '免费自定义域名', 'zh-TW': '免費自訂網域' },
    'Multi-region compute & failover': { 'zh-CN': '多区域计算与故障转移', 'zh-TW': '多區域運算與容錯移轉' },
    'Automatic Failover': { 'zh-CN': '自动故障转移', 'zh-TW': '自動容錯移轉' },
    'Traffic Load Balancing': { 'zh-CN': '流量负载均衡', 'zh-TW': '流量負載平衡' },
    'Private Inter-Region Network': { 'zh-CN': '私有跨区域网络', 'zh-TW': '私有跨區域網路' },
    'Automatic Routing': { 'zh-CN': '自动路由', 'zh-TW': '自動路由' },
    'Configurable Routing': { 'zh-CN': '可配置路由', 'zh-TW': '可設定路由' },
    'Reverse Proxy': { 'zh-CN': '反向代理', 'zh-TW': '反向代理' },
    'Rewrites': { 'zh-CN': '重写', 'zh-TW': '改寫' },
    'Redirects': { 'zh-CN': '重定向', 'zh-TW': '重新導向' },
    'Middleware Support': { 'zh-CN': '中间件支持', 'zh-TW': '中介層支援' },
    'HTTPS Certificates': { 'zh-CN': 'HTTPS 证书', 'zh-TW': 'HTTPS 憑證' },
    'Vercel Regions': { 'zh-CN': 'Vercel 区域', 'zh-TW': 'Vercel 區域' },
    'Global Points of Presence': { 'zh-CN': '全球接入点', 'zh-TW': '全球存取點' },
    'Vercel Delivery Network': { 'zh-CN': 'Vercel 交付网络', 'zh-TW': 'Vercel 交付網路' },
    'Vercel Network': { 'zh-CN': 'Vercel 网络', 'zh-TW': 'Vercel 網路' },
    'Vercel Firewall': { 'zh-CN': 'Vercel 防火墙', 'zh-TW': 'Vercel 防火牆' },
    'Vercel Compute': { 'zh-CN': 'Vercel 计算', 'zh-TW': 'Vercel 運算' },
    'Vercel Functions': { 'zh-CN': 'Vercel 函数', 'zh-TW': 'Vercel 函式' },
    'Vercel Sandbox': { 'zh-CN': 'Vercel 沙箱', 'zh-TW': 'Vercel 沙箱' },
    'Vercel Queues': { 'zh-CN': 'Vercel 队列', 'zh-TW': 'Vercel 佇列' },
    'Vercel Workflows': { 'zh-CN': 'Vercel 工作流', 'zh-TW': 'Vercel 工作流程' },
    'Find': { 'zh-CN': '查找', 'zh-TW': '尋找' },
    'Networking': { 'zh-CN': '网络', 'zh-TW': '網路' },
    'Fast Origin Transfer': { 'zh-CN': '快速源站传输', 'zh-TW': '快速來源傳輸' },
    'Private Data Transfer': { 'zh-CN': '私有数据传输', 'zh-TW': '私有資料傳輸' },
    'PrivateLink Data Transfer': { 'zh-CN': 'PrivateLink 数据传输', 'zh-TW': 'PrivateLink 資料傳輸' },
    'CDN Request CPU Duration': { 'zh-CN': 'CDN 请求 CPU 耗时', 'zh-TW': 'CDN 請求 CPU 耗時' },
    'Microfrontends Routing': { 'zh-CN': '微前端路由', 'zh-TW': '微前端路由' },
    'ISR Reads': { 'zh-CN': 'ISR 读取', 'zh-TW': 'ISR 讀取' },
    'ISR Writes': { 'zh-CN': 'ISR 写入', 'zh-TW': 'ISR 寫入' },
    'Reads': { 'zh-CN': '读取', 'zh-TW': '讀取' },
    'Writes': { 'zh-CN': '写入', 'zh-TW': '寫入' },
    'Bandwidth': { 'zh-CN': '带宽', 'zh-TW': '頻寬' },
    'Revalidations': { 'zh-CN': '重新验证', 'zh-TW': '重新驗證' },
    'Throttles': { 'zh-CN': '限流次数', 'zh-TW': '節流次數' },
    'Fluid Provisioned Memory': { 'zh-CN': 'Fluid 预置内存', 'zh-TW': 'Fluid 預置記憶體' },
    'Fluid Active CPU': { 'zh-CN': 'Fluid 活动 CPU', 'zh-TW': 'Fluid 作用中 CPU' },
    'Execution Units': { 'zh-CN': '执行单元', 'zh-TW': '執行單元' },
    'CPU Time': { 'zh-CN': 'CPU 时间', 'zh-TW': 'CPU 時間' },
    'Edge Middleware': { 'zh-CN': '边缘中间件', 'zh-TW': '邊緣中介層' },
    'Product': { 'zh-CN': '产品', 'zh-TW': '產品' },
    'Direction': { 'zh-CN': '方向', 'zh-TW': '方向' },
    'Project': { 'zh-CN': '项目', 'zh-TW': '專案' },
    'Incoming': { 'zh-CN': '传入', 'zh-TW': '傳入' },
    'Outgoing': { 'zh-CN': '传出', 'zh-TW': '傳出' },
    'Last 90 Days': { 'zh-CN': '最近 90 天', 'zh-TW': '最近 90 天' },
    'Upgrade to Pro': { 'zh-CN': '升级到 Pro', 'zh-TW': '升級至 Pro' },
    'Open in Observability': { 'zh-CN': '在可观测性中打开', 'zh-TW': '在可觀測性中開啟' },
    'Build and Deployment': { 'zh-CN': '构建与部署', 'zh-TW': '構建與部署' },
    'Top paths have moved to Observability inside each project.': {
      'zh-CN': '热门路径已移至各项目内的可观测性。',
      'zh-TW': '熱門路徑已移至各專案內的可觀測性。',
    },
    "The data transfer between Vercel's CDN and your sites' end users.": {
      'zh-CN': 'Vercel CDN 与站点最终用户之间的数据传输。',
      'zh-TW': 'Vercel CDN 與網站終端使用者之間的資料傳輸。',
    },
    'Create New': { 'zh-CN': '新建', 'zh-TW': '新增' },
    'Domain': { 'zh-CN': '域名', 'zh-TW': '網域' },
    'Agent': { 'zh-CN': '智能体', 'zh-TW': '智慧代理' },
    'AI Gateway Key': { 'zh-CN': 'AI Gateway 密钥', 'zh-TW': 'AI Gateway 金鑰' },
    'Team Member': { 'zh-CN': '团队成员', 'zh-TW': '團隊成員' },
    'Get notified when usage or errors spike across your projects.': {
      'zh-CN': '当项目用量或错误激增时收到通知。',
      'zh-TW': '當專案用量或錯誤激增時收到通知。',
    },
    'Collaborate on a Pro Trial': { 'zh-CN': '在 Pro 试用版中协作', 'zh-TW': '在 Pro 試用版中協作' },
    'You can also drag and drop your project, or choose a file or a folder.': {
      'zh-CN': '你也可以拖拽项目，或选择文件或文件夹。',
      'zh-TW': '你也可以拖曳專案，或選擇檔案或資料夾。',
    },
    'You can also drag and drop your project, or choose a': {
      'zh-CN': '你也可以拖拽项目，或选择',
      'zh-TW': '你也可以拖曳專案，或選擇',
    },
    'file': { 'zh-CN': '文件', 'zh-TW': '檔案' },
    'or a': { 'zh-CN': '或', 'zh-TW': '或' },
    'folder': { 'zh-CN': '文件夹', 'zh-TW': '資料夾' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Search Projects': { 'zh-CN': '搜索项目', 'zh-TW': '搜尋專案' },
    'Search Projects...': { 'zh-CN': '搜索项目…', 'zh-TW': '搜尋專案…' },
    'Search connectors': { 'zh-CN': '搜索连接器', 'zh-TW': '搜尋連接器' },
    'Search...': { 'zh-CN': '搜索...', 'zh-TW': '搜尋...' },
    'Ask v0 to build or enter a Git repository URL…': {
      'zh-CN': '让 v0 构建，或输入 Git 仓库 URL…',
      'zh-TW': '讓 v0 建置，或輸入 Git 儲存庫 URL…',
    },
    'Find in logs': { 'zh-CN': '在日志中查找', 'zh-TW': '在日誌中尋找' },
    'Select connection': { 'zh-CN': '选择连接', 'zh-TW': '選擇連線' },
    'All users...': { 'zh-CN': '所有用户…', 'zh-TW': '所有使用者…' },
    'Search variables...': { 'zh-CN': '搜索变量…', 'zh-TW': '搜尋變數…' },
    'My Example Hook': { 'zh-CN': '我的示例钩子', 'zh-TW': '我的範例鉤子' },
    'Add member, access group or email...': {
      'zh-CN': '添加成员、访问组或邮箱...',
      'zh-TW': '新增成員、存取群組或電子郵件...',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'New Agent': { 'zh-CN': '新建智能体', 'zh-TW': '新增智慧代理' },
    'Create an Agent': { 'zh-CN': '创建智能体', 'zh-TW': '建立智慧代理' },
    'Choose a Template': { 'zh-CN': '选择模板', 'zh-TW': '選擇範本' },
    'Templates add skills, tools, and settings in addition to filling in the form with useful defaults.': {
      'zh-CN': '模板除了用实用默认值填充表单，还会补充技能、工具与设置。',
      'zh-TW': '範本除了以實用預設值填入表單，還會補充技能、工具與設定。',
    },
    'Blank Template': { 'zh-CN': '空白模板', 'zh-TW': '空白範本' },
    'Start from scratch and choose your own agent settings.': {
      'zh-CN': '从零开始，自定义智能体设置。',
      'zh-TW': '從零開始，自訂智慧代理設定。',
    },
    'Coding Agent on Slack': { 'zh-CN': 'Slack 编码智能体', 'zh-TW': 'Slack 編碼智慧代理' },
    'Fixes bugs, reviews code, and makes pull requests from its sandbox.': {
      'zh-CN': '修复缺陷、审查代码，并从其沙箱发起拉取请求。',
      'zh-TW': '修復錯誤、審查程式碼，並從其沙箱發起拉取請求。',
    },
    'Name Your Agent': { 'zh-CN': '命名智能体', 'zh-TW': '為智慧代理命名' },
    'What should we name your agent?': { 'zh-CN': '给你的智能体起什么名字？', 'zh-TW': '要為你的智慧代理取什麼名字？' },
    'GitHub Scope': { 'zh-CN': 'GitHub 权限范围', 'zh-TW': 'GitHub 權限範圍' },
    'Private Repository Name': { 'zh-CN': '私有仓库名称', 'zh-TW': '私有儲存庫名稱' },
    'Give Your Agent Instructions': { 'zh-CN': '设置智能体指令', 'zh-TW': '設定智慧代理指令' },
    "Define this agent's role, workflow, tool use, and boundaries.": {
      'zh-CN': '定义该智能体的角色、工作流、工具使用与边界。',
      'zh-TW': '定義此智慧代理的角色、工作流程、工具使用與邊界。',
    },
    'Learn more about agent instructions': { 'zh-CN': '了解智能体指令', 'zh-TW': '進一步瞭解智慧代理指令' },
    'Where will you talk to your agent?': { 'zh-CN': '在哪里与智能体对话？', 'zh-TW': '要在哪裡與智慧代理對話？' },
    'Choose the channels your agent can access.': { 'zh-CN': '选择智能体可访问的渠道。', 'zh-TW': '選擇智慧代理可存取的頻道。' },
    'Web Chat': { 'zh-CN': '网页聊天', 'zh-TW': '網頁聊天' },
    'Chat with your agent in a web browser.': { 'zh-CN': '在网页浏览器中与智能体对话。', 'zh-TW': '在網頁瀏覽器中與智慧代理對話。' },
    'Connected': { 'zh-CN': '已连接', 'zh-TW': '已連結' },
    'Responds to mentions and DMs.': { 'zh-CN': '响应提及和私信。', 'zh-TW': '回應提及與私訊。' },
    'Responds to mentions in issues and PR comments.': { 'zh-CN': '响应 Issue 提及和 PR 评论。', 'zh-TW': '回應 Issue 提及與 PR 評論。' },
    'Messaging with Linq': { 'zh-CN': '使用 Linq 收发消息', 'zh-TW': '使用 Linq 收發訊息' },
    'Chat with your agent on iMessage, SMS, and WhatsApp': { 'zh-CN': '在 iMessage、SMS 和 WhatsApp 上与智能体对话。', 'zh-TW': '在 iMessage、SMS 和 WhatsApp 上與智慧代理對話。' },
    'Choose Connections': { 'zh-CN': '选择连接', 'zh-TW': '選擇連結' },
    'Optionally give your agent access to tools and data from other services.': {
      'zh-CN': '可选：让智能体访问其他服务的工具与数据。',
      'zh-TW': '選用：讓智慧代理存取其他服務的工具與資料。',
    },
    'Search connections...': { 'zh-CN': '搜索连接…', 'zh-TW': '搜尋連結…' },
    'Vercel Agent': { 'zh-CN': 'Vercel 智能体', 'zh-TW': 'Vercel 智慧代理' },
    'Ask questions and get help in the dashboard.': { 'zh-CN': '在仪表盘中提问并获取帮助。', 'zh-TW': '在儀表板中提問並取得協助。' },
    'Enable Chat': { 'zh-CN': '启用对话', 'zh-TW': '啟用對話' },
    'Code Reviews': { 'zh-CN': '代码审查', 'zh-TW': '程式碼審查' },
    'Catch bugs before they reach production with AI-powered code reviews.': { 'zh-CN': '通过 AI 驱动的代码审查，在缺陷进入生产环境前发现它们。', 'zh-TW': '透過 AI 驅動的程式碼審查，在缺陷進入正式環境前發現它們。' },
    'Review PRs And Build Failures Automatically': { 'zh-CN': '自动审查 PR 与构建失败', 'zh-TW': '自動審查 PR 與建置失敗' },
    'Security Reviews': { 'zh-CN': '安全审查', 'zh-TW': '安全審查' },
    'Find vulnerabilities in your code changes.': { 'zh-CN': '发现代码变更中的漏洞。', 'zh-TW': '找出程式碼變更中的漏洞。' },
    'Review Changes Automatically': { 'zh-CN': '自动审查变更', 'zh-TW': '自動審查變更' },
    'Requires Observability Plus': { 'zh-CN': '需要 Observability Plus', 'zh-TW': '需要 Observability Plus' },
    'Understand and fix anomalies quicker with Vercel Agent investigations. On Pro, alerts and 10 included investigations are available through Observability Plus.': {
      'zh-CN': '借助 Vercel 智能体调查更快理解并修复异常。Pro 方案下，可通过 Observability Plus 使用告警和 10 次包含的调查。',
      'zh-TW': '透過 Vercel 智慧代理調查更快理解並修復異常。Pro 方案下，可透過 Observability Plus 使用警示和 10 次包含的調查。',
    },
    'Investigate Anomalies Automatically': { 'zh-CN': '自动调查异常', 'zh-TW': '自動調查異常' },
    '$0 Credit Available. Enable usage billing to continue paid Vercel Agent work.': { 'zh-CN': '可用额度 $0。请启用用量账单，以继续付费使用 Vercel 智能体。', 'zh-TW': '可用額度 $0。請啟用用量帳單，以繼續付費使用 Vercel 智慧代理。' },
    'Install Coding Agent Plugin': { 'zh-CN': '安装编码智能体插件', 'zh-TW': '安裝編碼智慧代理外掛程式' },
    "Give your coding agent full context on Vercel's platform, APIs, and best practices.": {
      'zh-CN': '为编码智能体提供 Vercel 平台、API 与最佳实践的完整上下文。',
      'zh-TW': '為編碼智慧代理提供 Vercel 平台、API 與最佳實踐的完整脈絡。',
    },
    'Eve is the fastest way to go from zero to a working AI agent.': {
      'zh-CN': 'Eve 是从零开始构建可用 AI 智能体的最快方式。',
      'zh-TW': 'Eve 是從零開始建置可用 AI 智慧代理的最快方式。',
    },
    'Code reviews that catch bugs before they reach production.': {
      'zh-CN': '在缺陷进入生产环境前完成代码审查。',
      'zh-TW': '在缺陷進入正式環境前完成程式碼審查。',
    },
    'Or, install automatically with Vercel Agent (free).': {
      'zh-CN': '或者，通过 Vercel 智能体自动安装（免费）。',
      'zh-TW': '或者，透過 Vercel 智慧代理自動安裝（免費）。',
    },
    'Implement with Vercel Agent': { 'zh-CN': '通过 Vercel 智能体实现', 'zh-TW': '透過 Vercel 智慧代理實作' },
    'Automatically generate a pull request with Web Analytics configured for your project — at no charge.': {
      'zh-CN': '自动生成一个为你的项目配置好 Web Analytics 的拉取请求 —— 完全免费。',
      'zh-TW': '自動生成一個為你的專案設定好 Web Analytics 的拉取請求 —— 完全免費。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Display Name': { 'zh-CN': '显示名称', 'zh-TW': '顯示名稱' },
    'Default Team': { 'zh-CN': '默认团队', 'zh-TW': '預設團隊' },
    'Set Avatar': { 'zh-CN': '设置头像', 'zh-TW': '設定頭像' },
    'Change Avatar': { 'zh-CN': '更换头像', 'zh-TW': '更換頭像' },
    'Update Avatar': { 'zh-CN': '更新头像', 'zh-TW': '更新頭像' },
    'Your avatar': { 'zh-CN': '你的头像', 'zh-TW': '你的頭像' },
    'Account Name': { 'zh-CN': '账户名称', 'zh-TW': '帳戶名稱' },
    'Account ID': { 'zh-CN': '账户 ID', 'zh-TW': '帳戶 ID' },
    'Account Slug': { 'zh-CN': '账户标识', 'zh-TW': '帳戶代稱' },
    'Saved': { 'zh-CN': '已保存', 'zh-TW': '已儲存' },
    'Please use up to 48 characters': { 'zh-CN': '最多使用 48 个字符', 'zh-TW': '最多使用 48 個字元' },
    'This is your avatar.': { 'zh-CN': '这是你的头像。', 'zh-TW': '這是你的頭像。' },
    'Upload a custom avatar from your files.': { 'zh-CN': '从文件上传自定义头像。', 'zh-TW': '從檔案上傳自訂頭像。' },
    'An avatar is optional but strongly recommended.': {
      'zh-CN': '头像为可选项，但强烈建议设置。',
      'zh-TW': '頭像為選用項目，但強烈建議設定。',
    },
    'Please enter your full name, or a display name you are comfortable with.': {
      'zh-CN': '请输入你的全名，或你习惯的显示名称。',
      'zh-TW': '請輸入你的全名，或你慣用的顯示名稱。',
    },
    'Please use 32 characters at maximum.': { 'zh-CN': '最多使用 32 个字符。', 'zh-TW': '最多使用 32 個字元。' },
    'Please use 48 characters at maximum.': { 'zh-CN': '最多使用 48 个字符。', 'zh-TW': '最多使用 48 個字元。' },
    'This is your URL namespace within Vercel.': { 'zh-CN': '这是你在 Vercel 的 URL 命名空间。', 'zh-TW': '這是你在 Vercel 的 URL 命名空間。' },
    'Default Scopes': { 'zh-CN': '默认范围', 'zh-TW': '預設範圍' },
    'Your API and CLI requests use this team by default.': {
      'zh-CN': '你的 API 与 CLI 请求默认使用该团队。',
      'zh-TW': '你的 API 與 CLI 請求預設使用此團隊。',
    },
    'Landing Page': { 'zh-CN': '落地页', 'zh-TW': '到達頁' },
    'Choose which team or organization opens when you visit the dashboard.': {
      'zh-CN': '选择访问仪表盘时打开的团队或组织。',
      'zh-TW': '選擇造訪儀表板時開啟的團隊或組織。',
    },
    'Login Connections': { 'zh-CN': '登录关联', 'zh-TW': '登入連結' },
    'Add Connection': { 'zh-CN': '添加关联', 'zh-TW': '新增連結' },
    'Add New': { 'zh-CN': '新增', 'zh-TW': '新增' },
    'Passkey': { 'zh-CN': '通行密钥', 'zh-TW': '通行金鑰' },
    'Add Passkey': { 'zh-CN': '添加通行密钥', 'zh-TW': '新增通行金鑰' },
    'SAML Single Sign-On': { 'zh-CN': 'SAML 单点登录', 'zh-TW': 'SAML 單一登入' },
    'Reconnect': { 'zh-CN': '重新连接', 'zh-TW': '重新連結' },
    'Unverified': { 'zh-CN': '未验证', 'zh-TW': '未驗證' },
    'Verification': { 'zh-CN': '验证', 'zh-TW': '驗證' },
    'Emails': { 'zh-CN': '邮箱', 'zh-TW': '電子郵件' },
    'Primary': { 'zh-CN': '主要', 'zh-TW': '主要' },
    'Primary Email': { 'zh-CN': '主要邮箱', 'zh-TW': '主要電子郵件' },
    'Set as Primary': { 'zh-CN': '设为主要', 'zh-TW': '設為主要' },
    'Add Another': { 'zh-CN': '再添加一个', 'zh-TW': '再新增一個' },
    'Add Email': { 'zh-CN': '添加邮箱', 'zh-TW': '新增電子郵件' },
    'Resend Verification Email': { 'zh-CN': '重新发送验证邮件', 'zh-TW': '重新傳送驗證郵件' },
    'Email Preferences': { 'zh-CN': '邮件偏好', 'zh-TW': '郵件偏好' },
    'Product Updates': { 'zh-CN': '产品更新', 'zh-TW': '產品更新' },
    'Enter the email addresses you want to use to log in with Vercel. Your primary email will be used for account-related notifications.': {
      'zh-CN': '输入你用于登录 Vercel 的邮箱地址。主邮箱将用于账户相关通知。',
      'zh-TW': '輸入你用於登入 Vercel 的電子郵件地址。主要電子郵件將用於帳戶相關通知。',
    },
    'Emails must be verified to be able to log in with them or be used as primary email.': {
      'zh-CN': '邮箱必须验证后，才能用于登录或作为主邮箱。',
      'zh-TW': '電子郵件必須驗證後，才能用於登入或作為主要電子郵件。',
    },
    'Your Phone Number': { 'zh-CN': '你的手机号码', 'zh-TW': '你的手機號碼' },
    'Enter a phone number to receive important service updates by SMS.': {
      'zh-CN': '输入手机号码，以通过短信接收重要服务更新。',
      'zh-TW': '輸入手機號碼，以透過簡訊接收重要服務更新。',
    },
    'A code will be sent to verify.': { 'zh-CN': '将发送验证码进行验证。', 'zh-TW': '將傳送驗證碼進行驗證。' },
    'User ID': { 'zh-CN': '用户 ID', 'zh-TW': '使用者 ID' },
    'This is your user ID within Vercel.': { 'zh-CN': '这是你在 Vercel 的用户 ID。', 'zh-TW': '這是你在 Vercel 的使用者 ID。' },
    'Use it when interacting with the Vercel API.': {
      'zh-CN': '与 Vercel API 交互时使用它。',
      'zh-TW': '與 Vercel API 互動時使用它。',
    },
    'Tokens': { 'zh-CN': '令牌', 'zh-TW': '權杖' },
    'Scope': { 'zh-CN': '范围', 'zh-TW': '範圍' },
    'Full Account': { 'zh-CN': '完整账户', 'zh-TW': '完整帳戶' },
    'Expiration': { 'zh-CN': '有效期', 'zh-TW': '到期時間' },
    'No Expiration': { 'zh-CN': '永不过期', 'zh-TW': '永不過期' },
    '1 Day': { 'zh-CN': '1 天', 'zh-TW': '1 天' },
    '7 Days': { 'zh-CN': '7 天', 'zh-TW': '7 天' },
    '30 Days': { 'zh-CN': '30 天', 'zh-TW': '30 天' },
    '60 Days': { 'zh-CN': '60 天', 'zh-TW': '60 天' },
    '90 Days': { 'zh-CN': '90 天', 'zh-TW': '90 天' },
    '1 Year': { 'zh-CN': '1 年', 'zh-TW': '1 年' },
    'Copy your token now': { 'zh-CN': '立即复制你的令牌', 'zh-TW': '立即複製你的權杖' },
    'Revoke': { 'zh-CN': '吊销', 'zh-TW': '撤銷' },
    'Revoke Token': { 'zh-CN': '吊销令牌', 'zh-TW': '撤銷權杖' },
    'Delete Token': { 'zh-CN': '删除令牌', 'zh-TW': '刪除權杖' },
    'Last Used': { 'zh-CN': '最近使用', 'zh-TW': '上次使用' },
    'Created At': { 'zh-CN': '创建时间', 'zh-TW': '建立時間' },
    'Never Used': { 'zh-CN': '从未使用', 'zh-TW': '從未使用' },
    'No Tokens': { 'zh-CN': '暂无令牌', 'zh-TW': '尚無權杖' },
    'Tokens are used to authenticate with the Vercel API.': {
      'zh-CN': '令牌用于通过 Vercel API 进行身份验证。',
      'zh-TW': '權杖用於透過 Vercel API 進行身分驗證。',
    },
    'Active Sessions': { 'zh-CN': '活动会话', 'zh-TW': '作用中工作階段' },
    'Current Session': { 'zh-CN': '当前会话', 'zh-TW': '目前工作階段' },
    'IP Address': { 'zh-CN': 'IP 地址', 'zh-TW': 'IP 位址' },
    'Location': { 'zh-CN': '位置', 'zh-TW': '位置' },
    'Device': { 'zh-CN': '设备', 'zh-TW': '裝置' },
    'Browser': { 'zh-CN': '浏览器', 'zh-TW': '瀏覽器' },
    'Revoke Session': { 'zh-CN': '吊销会话', 'zh-TW': '撤銷工作階段' },
    'This device': { 'zh-CN': '此设备', 'zh-TW': '此裝置' },
    'Enable Two-Factor Authentication': { 'zh-CN': '启用双重验证', 'zh-TW': '啟用雙重驗證' },
    'Disable Two-Factor Authentication': { 'zh-CN': '停用双重验证', 'zh-TW': '停用雙重驗證' },
    'Authenticator App': { 'zh-CN': '身份验证器应用', 'zh-TW': '驗證器應用程式' },
    'Download Recovery Codes': { 'zh-CN': '下载恢复代码', 'zh-TW': '下載復原碼' },
    'Account Recovery': { 'zh-CN': '账户恢复', 'zh-TW': '帳戶復原' },
    'Danger Zone': { 'zh-CN': '危险区域', 'zh-TW': '危險區域' },
    'Delete your account': { 'zh-CN': '删除你的账户', 'zh-TW': '刪除你的帳戶' },
    'Transfer Ownership': { 'zh-CN': '转移所有权', 'zh-TW': '轉移所有權' },
    'Web': { 'zh-CN': '网页', 'zh-TW': '網頁' },
    'Push': { 'zh-CN': '推送', 'zh-TW': '推送' },
    'SMS': { 'zh-CN': '短信', 'zh-TW': '簡訊' },
    'Mute': { 'zh-CN': '静音', 'zh-TW': '靜音' },
    'No projects': { 'zh-CN': '无项目', 'zh-TW': '無專案' },
    'Subscribe Device': { 'zh-CN': '订阅设备', 'zh-TW': '訂閱裝置' },
    'Feature Requests': { 'zh-CN': '功能请求', 'zh-TW': '功能要求' },
    'Team join and role change requests': {
      'zh-CN': '团队加入与角色变更请求',
      'zh-TW': '團隊加入與角色變更請求',
    },
    'Deployment Access Requests': { 'zh-CN': '部署访问请求', 'zh-TW': '部署存取請求' },
    'Deployment Failures': { 'zh-CN': '部署失败', 'zh-TW': '部署失敗' },
    'Deployment Ready': { 'zh-CN': '部署就绪', 'zh-TW': '部署就緒' },
    'Renewals': { 'zh-CN': '续期', 'zh-TW': '續約' },
    'Transfers': { 'zh-CN': '转移', 'zh-TW': '轉移' },
    'Integration Updates': { 'zh-CN': '集成更新', 'zh-TW': '整合更新' },
    'Schema Validation Errors': { 'zh-CN': 'Schema 校验错误', 'zh-TW': 'Schema 驗證錯誤' },
    'Size Limit Alerts': { 'zh-CN': '大小限制告警', 'zh-TW': '大小限制警示' },
    'Import detection': { 'zh-CN': '导入检测', 'zh-TW': '匯入偵測' },
    'New Resource Detected': { 'zh-CN': '检测到新资源', 'zh-TW': '偵測到新資源' },
    'Git Integrations': { 'zh-CN': 'Git 集成', 'zh-TW': 'Git 整合' },
    'Manage your personal notification settings for the Tanox team.': {
      'zh-CN': '管理 Tanox 团队的个人通知设置。',
      'zh-TW': '管理 Tanox 團隊的個人通知設定。',
    },
    'Receive notifications in your Vercel notification inbox.': {
      'zh-CN': '在 Vercel 通知收件箱中接收通知。',
      'zh-TW': '在 Vercel 通知收件匣中接收通知。',
    },
    'Receive notifications at your selected email address.': {
      'zh-CN': '发送到所选邮箱接收通知。',
      'zh-TW': '傳送至所選電子郵件地址接收通知。',
    },
    'Receive notifications on subscribed devices.': {
      'zh-CN': '在已订阅设备上接收通知。',
      'zh-TW': '在已訂閱裝置上接收通知。',
    },
    'Select projects to mute notifications for.': {
      'zh-CN': '选择要静音通知的项目。',
      'zh-TW': '選擇要靜音通知的專案。',
    },
    'Comment notifications are managed per deployment, change your preference via the toolbar menu.': {
      'zh-CN': '评论通知按部署管理，可通过工具栏菜单修改偏好。',
      'zh-TW': '留言通知按部署管理，可透過工具列選單修改偏好。',
    },
    'Manage team members and invitations': { 'zh-CN': '管理团队成员与邀请', 'zh-TW': '管理團隊成員與邀請' },
    'Invite Members': { 'zh-CN': '邀请成员', 'zh-TW': '邀請成員' },
    'Add new members to your team by entering their email address and assigning a role': { 'zh-CN': '输入邮箱地址并分配角色，即可向团队添加新成员。', 'zh-TW': '輸入電子郵件地址並指派角色，即可新增團隊成員。' },
    'Add more': { 'zh-CN': '添加更多', 'zh-TW': '新增更多' },
    'Start a free trial of the': { 'zh-CN': '开始免费试用', 'zh-TW': '開始免費試用' },
    'to invite Team Members.': { 'zh-CN': '以邀请团队成员。', 'zh-TW': '以邀請團隊成員。' },
    'All Team Roles': { 'zh-CN': '所有团队角色', 'zh-TW': '所有團隊角色' },
    '2FA Status': { 'zh-CN': '双重验证状态', 'zh-TW': '雙重驗證狀態' },
    'Date': { 'zh-CN': '日期', 'zh-TW': '日期' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Reset Tips': { 'zh-CN': '重置提示', 'zh-TW': '重設提示' },
    'See onboarding tips you might have missed.': {
      'zh-CN': '查看你可能错过的入门提示。',
      'zh-TW': '查看你可能錯過的入門提示。',
    },
    'Resetting will make all onboarding tips re-appear.': {
      'zh-CN': '重置后，所有入门提示将重新出现。',
      'zh-TW': '重設後，所有入門提示將重新出現。',
    },
    'Permanently remove your Personal Account and all of its contents from the Vercel platform. This action is not reversible, so please continue with caution.': {
      'zh-CN': '永久从 Vercel 平台移除你的个人账户及其全部内容。此操作不可撤销，请谨慎继续。',
      'zh-TW': '永久從 Vercel 平台移除你的個人帳戶及其全部內容。此操作不可撤銷，請謹慎繼續。',
    },
    'Delete Personal Account': { 'zh-CN': '删除个人账户', 'zh-TW': '刪除個人帳戶' },
    'Sign-in Methods': { 'zh-CN': '登录方式', 'zh-TW': '登入方式' },
    'Customize how you access your account. Link your Git profiles and set up passkeys for seamless, secure authentication.': {
      'zh-CN': '自定义你访问账户的方式。关联 Git 资料并设置通行密钥，实现流畅、安全的身份验证。',
      'zh-TW': '自訂你存取帳戶的方式。連結 Git 資料並設定通行金鑰，實現流暢、安全的身分驗證。',
    },
    'More options': { 'zh-CN': '更多选项', 'zh-TW': '更多選項' },
    'Protects your account by requiring a second factor at sign-in.': {
      'zh-CN': '在登录时要求提供第二重验证因素，以保护你的账户。',
      'zh-TW': '登入時要求提供第二重驗證因素，以保護你的帳戶。',
    },
    'Authenticator App (TOTP)': { 'zh-CN': '身份验证器应用 (TOTP)', 'zh-TW': '驗證器應用程式 (TOTP)' },
    'Enrolled': { 'zh-CN': '已注册', 'zh-TW': '已註冊' },
    'Replace': { 'zh-CN': '更换', 'zh-TW': '更換' },
    'Team Authentication': { 'zh-CN': '团队认证', 'zh-TW': '團隊認證' },
    'Authentication methods for connecting to your organization\'s teams.': {
      'zh-CN': '用于连接你所属组织团队的身份验证方式。',
      'zh-TW': '用於連接你所屬組織團隊的身分驗證方式。',
    },
    'If any of your teams have SAML enabled you\'ll see them here to connect.': {
      'zh-CN': '如果你的团队启用了 SAML，将在此显示以供连接。',
      'zh-TW': '如果你的團隊啟用了 SAML，將在此顯示以供連接。',
    },
    'Invites': { 'zh-CN': '邀请', 'zh-TW': '邀請' },
    'Manage your Vercel invites.': {
      'zh-CN': '管理你的 Vercel 邀请。',
      'zh-TW': '管理你的 Vercel 邀請。',
    },
    'No Invites Yet': { 'zh-CN': '暂无邀请', 'zh-TW': '尚無邀請' },
    'Invitations from teams and organizations appear here.': {
      'zh-CN': '来自团队与组织的邀请将显示在此。',
      'zh-TW': '來自團隊與組織的邀請將顯示在此。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    "Everything you need to build and scale your app.": {
      'zh-CN': '构建与扩展应用所需的一切。',
      'zh-TW': '建置與擴充應用程式所需的一切。',
    },
    "Critical security, performance, observability, platform SLAs, and support.": {
      'zh-CN': '关键安全、性能、可观测性、平台 SLA 与支持。',
      'zh-TW': '關鍵安全性、效能、可觀測性、平台 SLA 與支援。',
    },
    "Only pay for actual execution time, not idle resources.": {
      'zh-CN': '只为实际执行时间付费，不为闲置资源付费。',
      'zh-TW': '只為實際執行時間付費，不為閒置資源付費。',
    },
    "Set a limit, get alerts, and we'll stop usage before you go over budget.": {
      'zh-CN': '设置上限、接收提醒，我们会在超支前停止用量。',
      'zh-TW': '設定上限、接收警示，我們會在超支前停止用量。',
    },
    "Ultra-fast, secure by default global application delivery.": {
      'zh-CN': '超快速、默认安全的全球应用交付。',
      'zh-TW': '極速、預設安全的全球應用程式交付。',
    },
    "Customizable security to protect your applications.": {
      'zh-CN': '可定制的安全防护，保护你的应用。',
      'zh-TW': '可自訂的安全防護，保護你的應用程式。',
    },
    "Store and cache content close to your customers.": {
      'zh-CN': '就近存储和缓存内容，贴近你的用户。',
      'zh-TW': '就近儲存與快取內容，貼近你的使用者。',
    },
    "Frontend observability on Vercel helps you monitor, analyze, and manage your applications.": {
      'zh-CN': 'Vercel 的前端可观测性帮助你监控、分析和管理应用。',
      'zh-TW': 'Vercel 的前端可觀測性協助你監控、分析與管理應用程式。',
    },
    "Vercel protects your projects across access, application, and infrastructure security.": {
      'zh-CN': 'Vercel 从访问、应用与基础设施三个层面保护你的项目。',
      'zh-TW': 'Vercel 從存取、應用程式與基礎設施三個層面保護你的專案。',
    },
    "Built-in support for global security and data protection standards. Security collateral available for Pro and Enterprise plans.": {
      'zh-CN': '内置对全球安全与数据保护标准的支持。Pro 与 Enterprise 套餐可获取安全合规材料。',
      'zh-TW': '內建對全球安全與資料保護標準的支援。Pro 與 Enterprise 方案可取得安全合規資料。',
    },
    "Potentially. Transfer fees are dependent on the TLD and the domain renewal fee. The domain-transfer workflow will alert you of fees before initiating transfer.": {
      'zh-CN': '可能收费。转移费用取决于域名后缀（TLD）与域名续费费用；转移流程会在开始前提示相关费用。',
      'zh-TW': '可能收費。轉移費用取決於網域後綴（TLD）與網域續約費用；轉移流程會在開始前提示相關費用。',
    },
    "Thanks for continuing to use Vercel! You can upgrade to Pro directly in the Vercel dashboard.": {
      'zh-CN': '感谢继续使用 Vercel！你可以直接在 Vercel 控制台升级到 Pro。',
      'zh-TW': '感謝繼續使用 Vercel！你可以直接在 Vercel 主控台升級至 Pro。',
    },
    "Build, deploy, secure, and govern AI agents and modern web applications on a platform designed for enterprise scale, performance, and reliability.": {
      'zh-CN': '在专为企业级规模、性能与可靠性打造的平台之上，构建、部署、保护并治理 AI 智能体与现代 Web 应用。',
      'zh-TW': '在專為企業規模、效能與可靠性打造的平台上，建置、部署、保護並治理 AI 智慧代理與現代 Web 應用程式。',
    },
    "Make deployment simple for every builder, while keeping identity, access, data, and AI usage under enterprise control.": {
      'zh-CN': '让每位开发者都能轻松部署，同时将身份、访问、数据与 AI 使用置于企业管控之下。',
      'zh-TW': '讓每位開發者都能輕鬆部署，同時將身分、存取、資料與 AI 使用置於企業控管之下。',
    },
    "Control who can deploy and access apps and agents through your existing IdP, including Okta, Entra, and other providers.": {
      'zh-CN': '通过现有 IdP（含 Okta、Entra 等）控制谁可以部署和访问应用与智能体。',
      'zh-TW': '透過現有 IdP（含 Okta、Entra 等）控制誰可以部署與存取應用程式與智慧代理。',
    },
    "Set spending limits, govern model access, and enforce RBAC across teams, projects, users, and agents from one portal.": {
      'zh-CN': '在一个门户中设置支出上限、管控模型访问，并对团队、项目、用户与智能体统一执行 RBAC。',
      'zh-TW': '在單一入口設定支出上限、控管模型存取，並對團隊、專案、使用者與智慧代理統一執行 RBAC。',
    },
    "Lock every preview and production URL behind your IdP with Deployment Protection and SSO Protected Previews.": {
      'zh-CN': '借助部署保护与 SSO 受保护预览，把所有预览与生产 URL 锁在你的 IdP 之后。',
      'zh-TW': '藉由部署保護與 SSO 受保護預覽，將所有預覽與生產 URL 鎖在你的 IdP 之後。',
    },
    "Run Vercel inside your own AWS account so your IAM rules and direct resource access work natively.": {
      'zh-CN': '在你自己的 AWS 账户中运行 Vercel，让 IAM 规则与直接资源访问原生生效。',
      'zh-TW': '在你自己的 AWS 帳戶中執行 Vercel，讓 IAM 規則與直接資源存取原生生效。',
    },
    "Fully managed infrastructure designed to scale dynamically with your traffic, a global edge to ensure your site is fast for every customer, and the tools to monitor every aspect of your app.": {
      'zh-CN': '全托管基础设施可随流量动态扩展，全球边缘网络确保每位客户访问都快，配套工具可监控应用每个环节。',
      'zh-TW': '全託管基礎設施可隨流量動態擴充，全球邊緣網路確保每位客戶存取都快速，配套工具可監控應用程式每個環節。',
    },
    "A contractual 99.99% uptime guarantee keeps your mission-critical apps and agents online when it matters most.": {
      'zh-CN': '合同承诺 99.99% 可用性，让关键业务应用与智能体在最需要的时刻保持在线。',
      'zh-TW': '合約承諾 99.99% 可用性，讓關鍵業務應用程式與智慧代理在最需要的時刻保持上線。',
    },
    "Round-the-clock expert support with response targets for every severity level when issues arise.": {
      'zh-CN': '全天候专家支持，按问题严重级别设定响应时限。',
      'zh-TW': '全天候專家支援，依問題嚴重程度設定回應時限。',
    },
    "A dedicated TAM manages escalations, understands your stack, and helps keep your team and roadmap on track.": {
      'zh-CN': '专属 TAM 负责升级处理、熟悉你的技术栈，并帮助团队与路线图保持正轨。',
      'zh-TW': '專屬 TAM 負責升級處理、熟悉你的技術架構，並協助團隊與藍圖保持正軌。',
    },
    "Revoke tokens created by team members. Tokens created before the revoke time can no longer access this team's resources.": {
      'zh-CN': '吊销团队成员创建的令牌。在吊销时间之前创建的令牌将无法再访问该团队资源。',
      'zh-TW': '撤銷團隊成員建立的權杖。在撤銷時間之前建立的權杖將無法再存取此團隊資源。',
    },
    'Add up to 5 Git scopes to limit other Vercel teams from deploying repositories from the protected scope. Multiple teams can share the same scope.': {
      'zh-CN': '最多可添加 5 个 Git 范围，以限制其他 Vercel 团队从受保护范围部署仓库。多个团队可以共享同一范围。',
      'zh-TW': '最多可新增 5 個 Git 範圍，以限制其他 Vercel 團隊從受保護範圍部署儲存庫。多個團隊可以共用同一範圍。',
    },
    "Block builds for commits that aren't verified by GitHub across every project in this team. Projects can override this setting.": {
      'zh-CN': '拦截未由 GitHub 验证的提交在该团队所有项目中的构建。项目可覆盖此设置。',
      'zh-TW': '封鎖未由 GitHub 驗證的提交在這個團隊所有專案中的建置。專案可覆寫此設定。',
    },
    'Require each key to use a different secret value in Production than in Preview, Development, and custom environments.': {
      'zh-CN': '要求每个密钥在生产环境与预览、开发及自定义环境中使用不同的密钥值。',
      'zh-TW': '要求每個金鑰在正式環境與預覽、開發及自訂環境中使用不同的金鑰值。',
    },
    'Configure sign-in, directory sync, and managed users with your identity provider.': {
      'zh-CN': '通过身份提供商配置登录、目录同步和受管理用户。',
      'zh-TW': '透過身分供應商設定登入、目錄同步和受管理使用者。',
    },
    'Provision and authenticate new users entirely through your identity provider. Requires enforced SAML, Directory Sync, and at least one verified domain to enable.': {
      'zh-CN': '完全通过身份提供商配置并认证新用户。启用需强制 SAML、目录同步以及至少一个已验证域名。',
      'zh-TW': '完全透過身分供應商佈建並驗證新使用者。啟用需強制 SAML、目錄同步以及至少一個已驗證網域。',
    },
    'Let installed apps authenticate team members through trusted issuers while preserving their team and project permissions.': {
      'zh-CN': '允许已安装应用通过受信任颁发者认证团队成员，同时保留其团队与项目权限。',
      'zh-TW': '允許已安裝應用程式透過受信任簽發者驗證團隊成員，同時保留其團隊與專案權限。',
    },
    'Use AI Gateway to power your coding agents, personal agents, or projects. One API key to access over 400 models with routing and spend tracking.': {
      'zh-CN': '使用 AI Gateway 为编码智能体、个人智能体或项目提供支持。一个 API 密钥即可访问 400 多个模型，并支持路由与支出跟踪。',
      'zh-TW': '使用 AI Gateway 為編碼智慧代理、個人智慧代理或專案提供支援。一個 API 金鑰即可存取 400 多個模型，並支援路由與支出追蹤。',
    },
    'Your AI Gateway API key is used to authenticate requests, track spend, and set budgets.': {
      'zh-CN': '你的 AI Gateway API 密钥用于认证请求、跟踪支出并设置预算。',
      'zh-TW': '你的 AI Gateway API 金鑰用於驗證請求、追蹤支出並設定預算。',
    },
    'Use all available models without AI Gateway rate limits.': {
      'zh-CN': '在不受 AI Gateway 速率限制的情况下使用所有可用模型。',
      'zh-TW': '在不受 AI Gateway 速率限制的情況下使用所有可用模型。',
    },
    'Your key is shown once. Export it in the terminal running the example.': {
      'zh-CN': '密钥仅显示一次。请在运行示例的终端中导出它。',
      'zh-TW': '金鑰只會顯示一次。請在執行範例的終端機中匯出。',
    },
    'Try a model through AI Gateway with cURL, the AI SDK, Chat Completions, Messages API, or a coding agent.': {
      'zh-CN': '通过 cURL、AI SDK、Chat Completions、Messages API 或编码智能体，借助 AI Gateway 试用一个模型。',
      'zh-TW': '透過 cURL、AI SDK、Chat Completions、Messages API 或編碼智慧代理，經由 AI Gateway 試用一個模型。',
    },
    'Uses the AI Gateway API key exported in your shell.': {
      'zh-CN': '使用你在 shell 中导出的 AI Gateway API 密钥。',
      'zh-TW': '使用你在 shell 中匯出的 AI Gateway API 金鑰。',
    },
    'A chat app built on the AI SDK, with streaming and one-line model switching through AI Gateway.': {
      'zh-CN': '一个基于 AI SDK 构建的聊天应用，通过 AI Gateway 支持流式传输与一行模型切换。',
      'zh-TW': '一個以 AI SDK 建置的聊天應用程式，透過 AI Gateway 支援串流與一行模型切換。',
    },
    'Build your projects or run your agents with $150 of credit for $30 from our preferred provider.': {
      'zh-CN': '借助我们优选服务商提供的服务，花 $30 即可获得 $150 额度，用于构建项目或运行智能体。',
      'zh-TW': '藉由我們首選服務商提供的服務，花 $30 即可獲得 $150 額度，用於建置專案或執行智慧代理。',
    },
    'Tokens from $150 of Token Pass credit, compared with $30 spent directly with each provider.': {
      'zh-CN': '对比直接向各服务商花费 $30，Token Pass 的 $150 额度可获得的 Token 数量。',
      'zh-TW': '對比直接向各服務商花費 $30，Token Pass 的 $150 額度可獲得的 Token 數量。',
    },
    "Estimates use list prices as of December 2026, with 3 input tokens for every output token and each model's Token Pass cache hit rate on AI Gateway applied to input. Direct DeepSeek prices use peak rates.": {
      'zh-CN': '估算采用 2026 年 12 月的目录价，按每 1 个输出 Token 对应 3 个输入 Token 计算，并将各模型在 AI Gateway 上的 Token Pass 缓存命中率应用于输入。DeepSeek 直接定价采用峰值费率。',
      'zh-TW': '估算採用 2026 年 12 月的目錄價，按每 1 個輸出 Token 對應 3 個輸入 Token 計算，並將各模型在 AI Gateway 上的 Token Pass 快取命中率應用於輸入。DeepSeek 直接定價採用峰值費率。',
    },
    'Get $5 in Free AI Gateway Credit each month. You can use this credit only with eligible models, which have lower rate limits. Your card won\'t be charged.': {
      'zh-CN': '每月获得 $5 免费 AI Gateway 额度。该额度仅可用于费率限制较低的符合条件模型，不会向你的卡片扣费。',
      'zh-TW': '每月獲得 $5 免費 AI Gateway 額度。此額度僅可用於費率限制較低的合資格模型，不會向你的卡片收費。',
    },
    'Roll out features gradually, run A/B tests, and toggle changes instantly, all without a redeploy.': {
      'zh-CN': '逐步发布功能、开展 A/B 测试并即时切换变更，全程无需重新部署。',
      'zh-TW': '逐步發布功能、進行 A/B 測試並即時切換變更，全程無需重新部署。',
    },
    'Pro includes a free first-year domain on .app, .dev, and other eligible TLDs.': {
      'zh-CN': 'Pro 包含 .app、.dev 及其他符合条件后缀的首年免费域名。',
      'zh-TW': 'Pro 包含 .app、.dev 及其他合資格後綴的首年免費網域。',
    },
    'Keep CDN costs predictable, even when traffic suddenly spikes.': {
      'zh-CN': '即使流量突然激增，CDN 成本依然可控可预测。',
      'zh-TW': '即使流量突然飆升，CDN 成本仍維持可預測。',
    },
    'Deployment Retention is enabled for this project — some deployments will be deleted after a set time period.': {
      'zh-CN': '该项目已启用部署保留期 —— 部分部署会在设定的时间后被删除。',
      'zh-TW': '此專案已啟用部署保留期 —— 部分部署會在設定時間後被刪除。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    "From code to runtime, security is built into every deployment": {
      'zh-CN': '从代码到运行时，安全内建于每次部署。',
      'zh-TW': '從程式碼到執行階段，安全性內建於每次部署。',
    },
    "From automatically blocking compromised dependencies to scanning every pull request for vulnerabilities, Vercel makes shipping secure code faster": {
      'zh-CN': '从自动阻断受感染的依赖，到扫描每个 Pull Request 的漏洞，Vercel 让交付安全代码更快。',
      'zh-TW': '從自動阻擋受感染的相依套件，到掃描每個 Pull Request 的漏洞，Vercel 讓交付安全程式碼更快。',
    },
    "See where you’re exposed and what needs attention, with security checks across your accounts, projects, and deployments brought together in one place": {
      'zh-CN': '将账户、项目与部署的安全检查汇总到一处，清楚看到暴露面与待处理项。',
      'zh-TW': '將帳戶、專案與部署的安全檢查彙整到一處，清楚看出暴露面與待處理項目。',
    },
    "Protect deployments and workspaces with workspace security controls.": {
      'zh-CN': '通过工作区安全设置保护部署与工作区。',
      'zh-TW': '透過工作區安全設定保護部署與工作區。',
    },
    "Assign roles to give team members the permissions they need to work on your projects.": {
      'zh-CN': '分配角色，为团队成员授予处理项目所需的权限。',
      'zh-TW': '指派角色，為團隊成員授予處理專案所需的權限。',
    },
    "Secure your Vercel project's preview and production URLs with fine-grained access control.": {
      'zh-CN': '用细粒度访问控制保护 Vercel 项目的预览与生产 URL。',
      'zh-TW': '以精細的存取控制保護 Vercel 專案的預覽與生產 URL。',
    },
    "Track and analyze your team members' activity. Accessed by team members with the owner role.": {
      'zh-CN': '跟踪并分析团队成员的活动。仅所有者角色可访问。',
      'zh-TW': '追蹤並分析團隊成員的活動。僅擁有者角色可存取。',
    },
    "Manage your organization's memberships by integrating with third-party identity providers.": {
      'zh-CN': '通过集成第三方身份提供商来管理组织成员资格。',
      'zh-TW': '透過整合第三方身分供應商來管理組織成員資格。',
    },
    "The Vercel CDN & deployment platform primarily uses Amazon Web Services (AWS). In the case of an AWS outage, our network is resilient to regional downtime.": {
      'zh-CN': 'Vercel CDN 与部署平台主要使用 AWS。若 AWS 出现故障，我们的网络可抵御区域性中断。',
      'zh-TW': 'Vercel CDN 與部署平台主要使用 AWS。若 AWS 發生故障，我們的網路可抵禦區域性中斷。',
    },
    "Vercel will automatically route traffic to the nearest available edge.": {
      'zh-CN': 'Vercel 会自动将流量路由到最近的可用边缘节点。',
      'zh-TW': 'Vercel 會自動將流量路由至最近的可用邊緣節點。',
    },
    "Enterprise Teams on Vercel have their own build infrastructure ensuring isolation from Hobby/Pro accounts on Vercel.": {
      'zh-CN': 'Vercel 上的 Enterprise 团队拥有独立构建基础设施，与 Hobby/Pro 账户隔离。',
      'zh-TW': 'Vercel 上的 Enterprise 團隊擁有獨立建置基礎設施，與 Hobby/Pro 帳戶隔離。',
    },
    'OIDC Policies': { 'zh-CN': 'OIDC 策略', 'zh-TW': 'OIDC 原則' },
    'Configure policies that exchange OIDC tokens from external identity providers for Vercel CLI, VCR, or Turborepo CLI access tokens.': {
      'zh-CN': '配置策略，将外部身份提供商的 OIDC 令牌交换为 Vercel CLI、VCR 或 Turborepo CLI 访问令牌。',
      'zh-TW': '設定原則，將外部身分供應商的 OIDC 權杖交換為 Vercel CLI、VCR 或 Turborepo CLI 存取權杖。',
    },
    'Configure policies that exchange OIDC tokens from external identity providers for Vercel CLI or VCR access tokens. Turborepo CLI policies are configured at the team level.': {
      'zh-CN': '配置策略，将外部身份提供商的 OIDC 令牌交换为 Vercel CLI 或 VCR 访问令牌。Turborepo CLI 策略在团队层级配置。',
      'zh-TW': '設定原則，將外部身分供應商的 OIDC 權杖交換為 Vercel CLI 或 VCR 存取權杖。Turborepo CLI 原則在團隊層級設定。',
    },
    'Vercel CLI Policies': { 'zh-CN': 'Vercel CLI 策略', 'zh-TW': 'Vercel CLI 原則' },
    'VCR Policies': { 'zh-CN': 'VCR 策略', 'zh-TW': 'VCR 原則' },
    'Turborepo CLI Policies': { 'zh-CN': 'Turborepo CLI 策略', 'zh-TW': 'Turborepo CLI 原則' },
    'Learn more about OIDC Policies for': { 'zh-CN': '了解 OIDC 策略详情，适用于', 'zh-TW': '進一步瞭解適用於' },
    'Security Dashboard': { 'zh-CN': '安全仪表盘', 'zh-TW': '安全儀表板' },
    "Review and improve your team's security posture.": {
      'zh-CN': '审查并提升团队的安全态势。',
      'zh-TW': '審查並改善團隊的安全態勢。',
    },
    'Token Revocation': { 'zh-CN': '令牌吊销', 'zh-TW': '權杖撤銷' },
    'Personal Access Tokens': { 'zh-CN': '个人访问令牌', 'zh-TW': '個人存取權杖' },
    'Vercel App Tokens': { 'zh-CN': 'Vercel 应用令牌', 'zh-TW': 'Vercel 應用程式權杖' },
    'API Keys (AI Gateway and Sandbox)': { 'zh-CN': 'API 密钥（AI Gateway 与沙箱）', 'zh-TW': 'API 金鑰（AI Gateway 與沙箱）' },
    'Never revoked': { 'zh-CN': '从未吊销', 'zh-TW': '從未撤銷' },
    'Select one or more token types to revoke.': { 'zh-CN': '选择一个或多个要吊销的令牌类型。', 'zh-TW': '選擇一個或多個要撤銷的權杖類型。' },
    'Revoke Tokens': { 'zh-CN': '吊销令牌', 'zh-TW': '撤銷權杖' },
    'Protected Git Scopes': { 'zh-CN': '受保护 Git 范围', 'zh-TW': '受保護 Git 範圍' },
    'Add a Git scope to protect.': { 'zh-CN': '添加要保护的 Git 范围。', 'zh-TW': '新增要保護的 Git 範圍。' },
    'Enterprise Plan': { 'zh-CN': 'Enterprise 套餐', 'zh-TW': 'Enterprise 方案' },
    'Protected Git Scopes are available on the': { 'zh-CN': '受保护 Git 范围在', 'zh-TW': '受保護 Git 範圍在' },
    'Protected Git Scopes are available on the Enterprise Plan.': {
      'zh-CN': '受保护 Git 范围仅 Enterprise 套餐可用。',
      'zh-TW': '受保護 Git 範圍僅 Enterprise 方案可用。',
    },
    'Require Verified Commits': { 'zh-CN': '要求已验证提交', 'zh-TW': '要求已驗證提交' },
    'Verified Commits': { 'zh-CN': '已验证提交', 'zh-TW': '已驗證提交' },
    'Learn more about Verified Commits': { 'zh-CN': '了解已验证提交详情', 'zh-TW': '進一步瞭解已驗證提交' },
    'Separate Production Secret Values': { 'zh-CN': '分离生产环境密钥值', 'zh-TW': '分離正式環境金鑰值' },
    'Require Separate Values': { 'zh-CN': '要求分离值', 'zh-TW': '要求分離值' },
    'Audit Logs': { 'zh-CN': '审计日志', 'zh-TW': '稽核日誌' },
    'Export Audit Log': { 'zh-CN': '导出审计日志', 'zh-TW': '匯出稽核日誌' },
    "Export your team's activity up to the last 90 days.": {
      'zh-CN': '导出团队最近 90 天内的活动。',
      'zh-TW': '匯出團隊最近 90 天內的活動。',
    },
    'Export CSV': { 'zh-CN': '导出 CSV', 'zh-TW': '匯出 CSV' },
    'SIEM Integration': { 'zh-CN': 'SIEM 集成', 'zh-TW': 'SIEM 整合' },
    "Audit log streaming isn't available on your plan.": {
      'zh-CN': '当前套餐不支持审计日志流式传输。',
      'zh-TW': '目前方案不支援稽核日誌串流。',
    },
    'Audit Logs are available on the': { 'zh-CN': '审计日志在', 'zh-TW': '稽核日誌在' },
    'Audit Logs are available on the Enterprise Plan.': {
      'zh-CN': '审计日志仅 Enterprise 套餐可用。',
      'zh-TW': '稽核日誌僅 Enterprise 方案可用。',
    },
    'Authentication and User Provisioning': { 'zh-CN': '身份验证与用户配置', 'zh-TW': '身分驗證與使用者佈建' },
    'Allow team members to log in with an identity provider.': {
      'zh-CN': '允许团队成员使用身份提供商登录。',
      'zh-TW': '允許團隊成員使用身分供應商登入。',
    },
    'Require team members to log in with SAML.': { 'zh-CN': '要求团队成员使用 SAML 登录。', 'zh-TW': '要求團隊成員使用 SAML 登入。' },
    'Directory Sync': { 'zh-CN': '目录同步', 'zh-TW': '目錄同步' },
    'Provision and deprovision accounts with your identity provider.': {
      'zh-CN': '通过身份提供商配置和取消配置账户。',
      'zh-TW': '透過身分供應商佈建與取消佈建帳戶。',
    },
    'Enterprise Managed Users': { 'zh-CN': '企业版受管理用户', 'zh-TW': '企業版受管理使用者' },
    'Enforced SAML and Directory Sync are required to configure domain verification.': {
      'zh-CN': '配置域名验证需要强制启用 SAML 和目录同步。',
      'zh-TW': '設定網域驗證需要強制啟用 SAML 和目錄同步。',
    },
    'Enterprise Managed Authentication': { 'zh-CN': '企业版受管理身份验证', 'zh-TW': '企業版受管理身分驗證' },
    'Manage trusted issuers for your team.': { 'zh-CN': '为团队管理受信任颁发者。', 'zh-TW': '為團隊管理受信任簽發者。' },
    'Learn more about SAML Single Sign-On': { 'zh-CN': '了解 SAML 单点登录详情', 'zh-TW': '進一步瞭解 SAML 單一登入' },
    'Two-Factor Authentication Enforcement': { 'zh-CN': '双重验证强制策略', 'zh-TW': '雙重驗證強制原則' },
    "Require two-factor authentication (2FA) for members of this team. Members without 2FA keep their membership but can't access this team. Review each member's 2FA status on the": {
      'zh-CN': '要求该团队成员启用双重验证（2FA）。未启用 2FA 的成员保留成员资格，但无法访问该团队。请在',
      'zh-TW': '要求這個團隊成員啟用雙重驗證（2FA）。未啟用 2FA 的成員保留成員資格，但無法存取此團隊。請在',
    },
    'team members page': { 'zh-CN': '团队成员页面', 'zh-TW': '團隊成員頁面' },
    "Before enabling enforcement, confirm that every team member has 2FA enabled. CI/CD tokens belonging to members without 2FA will stop working for this team.": {
      'zh-CN': '启用强制策略前，请确认每位团队成员均已启用 2FA。未启用 2FA 成员所属的 CI/CD 令牌将无法在此团队使用。',
      'zh-TW': '啟用強制原則前，請確認每位團隊成員均已啟用 2FA。未啟用 2FA 成員所屬的 CI/CD 權杖將無法在此團隊使用。',
    },
    'Learn more about Two-Factor Authentication Enforcement': {
      'zh-CN': '了解双重验证强制策略详情',
      'zh-TW': '進一步瞭解雙重驗證強制原則',
    },
    'IP Address Visibility': { 'zh-CN': 'IP 地址可见性', 'zh-TW': 'IP 位址可見性' },
    'Show or hide IP addresses in the Vercel Dashboard and Log Drains. IP addresses may be considered personal information under certain data protection laws.': {
      'zh-CN': '在 Vercel 仪表盘和日志导出中显示或隐藏 IP 地址。在部分数据保护法律下，IP 地址可能被视为个人信息。',
      'zh-TW': '在 Vercel 儀表板和日誌匯出中顯示或隱藏 IP 位址。在部分資料保護法律下，IP 位址可能被視為個人資訊。',
    },
    'Show in Vercel Dashboard': { 'zh-CN': '在 Vercel 仪表盘显示', 'zh-TW': '在 Vercel 儀表板顯示' },
    'When on, IP addresses appear in Firewall data, Observability, and Monitoring queries.': {
      'zh-CN': '开启后，IP 地址将出现在防火墙数据、可观测性和监控查询中。',
      'zh-TW': '開啟後，IP 位址將出現在防火牆資料、可觀測性和監控查詢中。',
    },
    'Show in Log Drains': { 'zh-CN': '在日志导出中显示', 'zh-TW': '在日誌匯出中顯示' },
    'When on, IP addresses appear in Log Drains.': { 'zh-CN': '开启后，IP 地址将出现在日志导出中。', 'zh-TW': '開啟後，IP 位址將出現在日誌匯出中。' },
    'Learn more in our': { 'zh-CN': '查看我们的', 'zh-TW': '查看我們的' },
    'Privacy Statement': { 'zh-CN': '隐私声明', 'zh-TW': '隱私權聲明' },
    'Learn more in our Privacy Statement': { 'zh-CN': '在隐私声明中了解更多', 'zh-TW': '前往隱私權聲明進一步瞭解' },
    "Block requests from specific IP addresses and CIDRs. Blocked requests don't count toward your bill.": {
      'zh-CN': '拦截来自特定 IP 地址和 CIDR 的请求。被拦截的请求不计入账单。',
      'zh-TW': '封鎖來自特定 IP 位址和 CIDR 的要求。遭封鎖的要求不計入帳單。',
    },
    'Add Rule': { 'zh-CN': '添加规则', 'zh-TW': '新增規則' },
    'Host': { 'zh-CN': '主机', 'zh-TW': '主機' },
    'Note': { 'zh-CN': '备注', 'zh-TW': '備註' },
    'Your team has no IP Blocking rules.': { 'zh-CN': '你的团队暂无 IP 封禁规则。', 'zh-TW': '你的團隊尚無 IP 封鎖規則。' },
    'IP Blocking is available on the': { 'zh-CN': 'IP 封禁在', 'zh-TW': 'IP 封鎖在' },
    'IP Blocking is available on the Enterprise Plan.': {
      'zh-CN': 'IP 封禁仅 Enterprise 套餐可用。',
      'zh-TW': 'IP 封鎖僅 Enterprise 方案可用。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    "Build chat, agents, and structured output in TypeScript with streaming and tool calling across React, Next.js, Vue, Svelte, and Node.js.": {
      'zh-CN': '使用 TypeScript 构建聊天、智能体与结构化输出，在 React、Next.js、Vue、Svelte 与 Node.js 中支持流式与工具调用。',
      'zh-TW': '使用 TypeScript 建置聊天、智慧代理與結構化輸出，在 React、Next.js、Vue、Svelte 與 Node.js 中支援串流與工具呼叫。',
    },
    "Deploy Next.js with zero configuration, or bring one of 40+ supported frameworks.": {
      'zh-CN': '零配置部署 Next.js，或接入 40+ 受支持的框架。',
      'zh-TW': '零設定部署 Next.js，或接入 40+ 受支援的框架。',
    },
    "Run server-side code on demand with Fluid compute, which scales concurrency for AI and I/O-heavy workloads.": {
      'zh-CN': '使用 Fluid 计算按需运行服务端代码，为 AI 与 I/O 密集型负载扩展并发。',
      'zh-TW': '使用 Fluid 運算按需執行伺服器端程式碼，為 AI 與 I/O 密集型負載擴充並行處理。',
    },
    "Run code before a request completes to rewrite, redirect, or personalize responses.": {
      'zh-CN': '在请求完成前运行代码，以重写、重定向或个性化响应。',
      'zh-TW': '在請求完成前執行程式碼，以重寫、重新導向或個人化回應。',
    },
    "Regenerate static pages on a schedule or on demand without rebuilding your whole site.": {
      'zh-CN': '按计划或按需重新生成静态页面，无需重建整站。',
      'zh-TW': '依排程或按需重新產生靜態頁面，無需重建整個網站。',
    },
    "Resize and convert images on demand and serve them from the CDN in modern formats.": {
      'zh-CN': '按需调整尺寸并转换图片，以现代格式从 CDN 提供。',
      'zh-TW': '按需調整尺寸並轉換圖片，以現代格式從 CDN 提供。',
    },
    "Manage local, preview, production, and custom environments and the variables each one uses.": {
      'zh-CN': '管理本地、预览、生产与自定义环境，以及各自使用的变量。',
      'zh-TW': '管理本機、預覽、生產與自訂環境，以及各自使用的變數。',
    },
    "Block attacks, scrapers, and unwanted traffic with custom rules, IP blocking, and managed rulesets.": {
      'zh-CN': '通过自定义规则、IP 封禁与托管规则集拦截攻击、爬虫与不受欢迎的流量。',
      'zh-TW': '透過自訂規則、IP 封鎖與託管規則集攔截攻擊、爬蟲與不受歡迎的流量。',
    },
    "Detect automated traffic and decide which bots can reach your app.": {
      'zh-CN': '识别自动化流量，决定哪些机器人可以访问你的应用。',
      'zh-TW': '辨識自動化流量，決定哪些機器人可以存取你的應用程式。',
    },
    "Protect sensitive routes from sophisticated bots with an invisible check instead of a CAPTCHA.": {
      'zh-CN': '用无感校验代替验证码，保护敏感路由免受高级机器人攻击。',
      'zh-TW': '以無感驗證取代驗證碼，保護敏感路由免受進階機器人攻擊。',
    },
    "Control who can open your preview and production URLs with Vercel Authentication, passwords, or trusted IPs.": {
      'zh-CN': '通过 Vercel 身份验证、密码或受信任 IP 控制谁可以打开预览与生产 URL。',
      'zh-TW': '透過 Vercel 身分驗證、密碼或受信任 IP 控制誰可以開啟預覽與生產 URL。',
    },
    "Connect GitHub, GitLab, or Bitbucket to deploy on every push, with a preview URL for every branch.": {
      'zh-CN': '关联 GitHub、GitLab 或 Bitbucket，每次推送都部署，并为每个分支生成预览 URL。',
      'zh-TW': '連結 GitHub、GitLab 或 Bitbucket，每次推送都部署，並為每個分支產生預覽 URL。',
    },
    "Add a custom domain, manage DNS records, and get SSL certificates automatically.": {
      'zh-CN': '添加自定义域名、管理 DNS 记录，并自动获取 SSL 证书。',
      'zh-TW': '新增自訂網域、管理 DNS 記錄，並自動取得 SSL 憑證。',
    },
    "Cache responses close to your users and control routing, compression, and revalidation for every deployment.": {
      'zh-CN': '在用户附近缓存响应，并为每次部署控制路由、压缩与重新验证。',
      'zh-TW': '在使用者附近快取回應，並為每次部署控制路由、壓縮與重新驗證。',
    },
    "Send a new deployment to a percentage of traffic first, then promote it or roll back.": {
      'zh-CN': '先让新部署承接一定比例的流量，再提升为生产或回滚。',
      'zh-TW': '先讓新部署承接一定比例的流量，再提升為生產或復原。',
    },
    "Revert production to a previous deployment without a rebuild when something breaks.": {
      'zh-CN': '出现问题时，无需重建即可将生产环境回退到之前的部署。',
      'zh-TW': '發生問題時，無需重建即可將生產環境復原至先前的部署。',
    },
    "Monitor traffic, function performance, and errors with framework-aware insights across your apps and AI workflows.": {
      'zh-CN': '通过框架感知的洞察，跨应用与 AI 工作流监控流量、函数性能与错误。',
      'zh-TW': '透過框架感知的洞察，跨應用程式與 AI 工作流程監控流量、函式效能與錯誤。',
    },
    "Deploy multiple frontends and backends within a single Vercel project.": {
      'zh-CN': '在单个 Vercel 项目中部署多个前端与后端。',
      'zh-TW': '在單一 Vercel 專案中部署多個前端與後端。',
    },
    "Protect your apps with authentication, firewall rules, and compliance guides.": {
      'zh-CN': '通过身份验证、防火墙规则与合规指南保护你的应用。',
      'zh-TW': '透過身分驗證、防火牆規則與合規指南保護你的應用程式。',
    },
    "Compare Vercel with other platforms, frameworks, and tools to choose the right fit for your project.": {
      'zh-CN': '将 Vercel 与其他平台、框架和工具对比，为项目选择合适方案。',
      'zh-TW': '將 Vercel 與其他平台、框架和工具比較，為專案選擇合適方案。',
    },
    "Bring your existing apps, agents, and workflows to Vercel.": {
      'zh-CN': '将现有应用、智能体与工作流迁移到 Vercel。',
      'zh-TW': '將現有應用程式、智慧代理與工作流程移轉至 Vercel。',
    },
    "Run untrusted code or an entire agent harness in secure microVMs; Drives provide persistent storage across Sandbox runs.": {
      'zh-CN': '在安全微虚拟机中运行不受信任的代码或整套智能体框架；Drives 在多次 Sandbox 运行间提供持久存储。',
      'zh-TW': '在安全微虛擬機中執行不受信任的程式碼或整套智慧代理框架；Drives 在多次 Sandbox 執行間提供持久儲存。',
    },
    "Deploy and run durable backend AI agents built with eve, an open-source, filesystem-first agent framework.": {
      'zh-CN': '部署并运行基于 eve 构建的持久化后端 AI 智能体——eve 是开源、文件系统优先的智能体框架。',
      'zh-TW': '部署並執行以 eve 建置的持久化後端 AI 智慧代理——eve 是開源、檔案系統優先的智慧代理框架。',
    },
    "Build and deploy Model Context Protocol servers so agents can call your APIs and systems as tools.": {
      'zh-CN': '构建并部署 Model Context Protocol 服务器，让智能体把你的 API 与系统当作工具调用。',
      'zh-TW': '建置並部署 Model Context Protocol 伺服器，讓智慧代理把你的 API 與系統當作工具呼叫。',
    },
    "Run untrusted or agent-generated code in isolated, ephemeral execution environments.": {
      'zh-CN': '在隔离的临时执行环境中运行不受信任或由智能体生成的代码。',
      'zh-TW': '在隔離的暫時執行環境中執行不受信任或由智慧代理產生的程式碼。',
    },
    "Build durable, observable applications and AI agents with the Workflow SDK on a fully managed platform.": {
      'zh-CN': '在完全托管的平台上，使用 Workflow SDK 构建持久、可观测的应用与 AI 智能体。',
      'zh-TW': '在完全託管的平台上，使用 Workflow SDK 建置持久、可觀測的應用程式與 AI 智慧代理。',
    },
    'Build Logs and Source Protection': { 'zh-CN': '构建日志与源码保护', 'zh-TW': '建置日誌與原始碼保護' },
    "Ensures visitors of the /_logs and /_src paths of your Production and Pre-Production Deployments must log in with Vercel (requires being a member of your team) to see the Source, Logs and Deployment Status.": {
      'zh-CN': '确保生产与预生产部署的 /_logs 和 /_src 路径访客必须登录 Vercel（需为团队成员），才能查看源码、日志与部署状态。',
      'zh-TW': '確保正式與預生產部署的 /_logs 和 /_src 路徑訪客必須登入 Vercel（需為團隊成員），才能檢視原始碼、日誌與部署狀態。',
    },
    'Git Fork Protection': { 'zh-CN': 'Git Fork 保护', 'zh-TW': 'Git Fork 保護' },
    'Ensures that pull requests targeting your Git repository are authorized by a member of your team before deploying your project.': {
      'zh-CN': '确保指向 Git 仓库的拉取请求在部署项目前，已获得团队成员授权。',
      'zh-TW': '確保指向 Git 儲存庫的 Pull Request 在部署專案前，已獲得團隊成員授權。',
    },
    'Secure Backend Access with OIDC Federation': {
      'zh-CN': '通过 OIDC 联邦安全访问后端',
      'zh-TW': '透過 OIDC 聯邦安全存取後端',
    },
    'Authenticate with your cloud providers using OpenID Connect JSON Web Tokens.': {
      'zh-CN': '使用 OpenID Connect JSON Web 令牌向云提供商进行身份验证。',
      'zh-TW': '使用 OpenID Connect JSON Web 權杖向雲端提供者進行身分驗證。',
    },
    'These deployments have been deleted based on your defined retention policy. Most deployments can be restored for as long as they existed before they were deleted, from a minimum of 1 day to a maximum of 30 days.': {
      'zh-CN': '这些部署依据你设定的保留策略删除。多数部署在被删除前存在多久，就可恢复多久，最短 1 天、最长 30 天。',
      'zh-TW': '這些部署依你設定的保留原則刪除。多數部署在被刪除前存在多久，就可還原多久，最短 1 天、最長 30 天。',
    },
    'Connect your Vercel projects to backend services securely.': {
      'zh-CN': '安全地将你的 Vercel 项目连接到后端服务。',
      'zh-TW': '安全地將你的 Vercel 專案連線至後端服務。',
    },
    'Advanced Networking': { 'zh-CN': '高级网络', 'zh-TW': '進階網路' },
    'Static IPs and AWS PrivateLink for fixed outbound traffic and secure, private service access.': {
      'zh-CN': '静态 IP 与 AWS PrivateLink，用于固定出站流量及安全的私有服务访问。',
      'zh-TW': '靜態 IP 與 AWS PrivateLink，用於固定出站流量及安全的私有服務存取。',
    },
    'Manage your project environment configuration for your Secure Compute network. Contact Support to request creating a network.': {
      'zh-CN': '管理安全计算网络的项目环境配置。如需创建网络，请联系支持。',
      'zh-TW': '管理安全運算網路的專案環境設定。如需建立網路，請聯絡支援。',
    },
    'A log of events and changes for this project.': {
      'zh-CN': '本项目的事件与变更记录。',
      'zh-TW': '本專案的事件與變更記錄。',
    },
    'If no index file is present within a directory, the directory contents will be displayed.': {
      'zh-CN': '若目录中不存在索引文件，将列出该目录的内容。',
      'zh-TW': '若目錄中沒有索引檔案，將列出該目錄的內容。',
    },
    'Prevent application errors like asset 404s and other unexpected behavior when different versions of your application run on client and server.': {
      'zh-CN': '当客户端与服务端运行的应用版本不一致时，避免资源 404 等应用错误及其他异常行为。',
      'zh-TW': '當用戶端與伺服器執行的應用程式版本不一致時，避免資源 404 等應用程式錯誤及其他異常行為。',
    },
    'Set the amount of redirects that can be added to your project.': {
      'zh-CN': '设置可添加到本项目的重定向数量。',
      'zh-TW': '設定可新增到本專案的重新導向數量。',
    },
    'You must upgrade to a Pro plan to manage Bulk Redirects.': {
      'zh-CN': '须升级到 Pro 套餐才能管理批量重定向。',
      'zh-TW': '須升級至 Pro 方案才能管理批次重新導向。',
    },
    'Understand which pages people visit and where visitors come from.': {
      'zh-CN': '了解访客浏览了哪些页面，以及他们来自哪里。',
      'zh-TW': '瞭解訪客瀏覽了哪些頁面，以及他們來自何處。',
    },
    'See your top pages, referrers, and visitor countries.': {
      'zh-CN': '查看热门页面、来源与访客所在国家/地区。',
      'zh-TW': '查看熱門頁面、來源與訪客所在國家/地區。',
    },
    'Track actions that matter to your site.': {
      'zh-CN': '追踪对你的站点重要的行为。',
      'zh-TW': '追蹤對你的站點重要的行為。',
    },
    "Web Analytics doesn't rely on cookies and doesn't store personal information.": {
      'zh-CN': 'Web Analytics 不依赖 Cookie，也不存储个人信息。',
      'zh-TW': 'Web Analytics 不依賴 Cookie，也不儲存個人資訊。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add(null, [
    { test: /^just now$/i, 'zh-CN': '刚刚', 'zh-TW': '剛剛' },
    { test: /^less than a minute ago$/i, 'zh-CN': '不到一分钟前', 'zh-TW': '不到一分鐘前' },
    { test: /^a minute ago$/i, 'zh-CN': '一分钟前', 'zh-TW': '一分鐘前' },
    { test: /^an hour ago$/i, 'zh-CN': '一小时前', 'zh-TW': '一小時前' },
    { test: /^a day ago$/i, 'zh-CN': '一天前', 'zh-TW': '一天前' },
    { test: /^today$/i, 'zh-CN': '今天', 'zh-TW': '今天' },
    { test: /^yesterday$/i, 'zh-CN': '昨天', 'zh-TW': '昨天' },
    {
      test: /^Loading status(?:…|\.\.\.)$/i,
      'zh-CN': '正在加载状态…',
      'zh-TW': '正在載入狀態…',
    },
    {
      test: /^Deployed in (\d+)m\s*(\d+)s$/i,
      'zh-CN': '部署耗时 $1 分 $2 秒',
      'zh-TW': '部署耗時 $1 分 $2 秒',
    },
    { test: /^Deployed in (\d+)\s*(?:s|secs?|seconds?)$/i, 'zh-CN': '部署耗时 $1 秒', 'zh-TW': '部署耗時 $1 秒' },
    {
      test: /^Deployed in (\d+)\s*(?:m|mins?|minutes?)$/i,
      'zh-CN': '部署耗时 $1 分钟',
      'zh-TW': '部署耗時 $1 分鐘',
    },
    {
      test: /^Built in (\d+)m\s*(\d+)s$/i,
      'zh-CN': '构建耗时 $1 分 $2 秒',
      'zh-TW': '構建耗時 $1 分 $2 秒',
    },
    {
      test: /^Built in (\d+)\s*(?:s|secs?|seconds?)$/i,
      'zh-CN': '构建耗时 $1 秒',
      'zh-TW': '構建耗時 $1 秒',
    },
    {
      test: /^Built in (\d+)\s*(?:m|mins?|minutes?)$/i,
      'zh-CN': '构建耗时 $1 分钟',
      'zh-TW': '構建耗時 $1 分鐘',
    },
    {
      test: /^Updated (\d+)\s*(?:s|secs?|seconds?) ago$/i,
      'zh-CN': '更新于 $1 秒前',
      'zh-TW': '更新於 $1 秒前',
    },
    {
      test: /^Updated (\d+)\s*(?:m|mins?|minutes?) ago$/i,
      'zh-CN': '更新于 $1 分钟前',
      'zh-TW': '更新於 $1 分鐘前',
    },
    {
      test: /^Updated (\d+)\s*(?:h|hrs?|hours?) ago$/i,
      'zh-CN': '更新于 $1 小时前',
      'zh-TW': '更新於 $1 小時前',
    },
    {
      test: /^Updated (\d+)\s*(?:d|days?) ago$/i,
      'zh-CN': '更新于 $1 天前',
      'zh-TW': '更新於 $1 天前',
    },
    {
      test: /^(\d+)\s*(?:s|secs?|seconds?) ago$/i,
      'zh-CN': '$1 秒前',
      'zh-TW': '$1 秒前',
    },
    {
      test: /^(\d+)\s*(?:m|mins?|minutes?) ago$/i,
      'zh-CN': '$1 分钟前',
      'zh-TW': '$1 分鐘前',
    },
    {
      test: /^(\d+)\s*(?:h|hrs?|hours?) ago$/i,
      'zh-CN': '$1 小时前',
      'zh-TW': '$1 小時前',
    },
    {
      test: /^(\d+)\s*(?:d|days?) ago$/i,
      'zh-CN': '$1 天前',
      'zh-TW': '$1 天前',
    },
    {
      test: /^(\d+)\s*(?:w|weeks?) ago$/i,
      'zh-CN': '$1 周前',
      'zh-TW': '$1 週前',
    },
    {
      test: /^(\d+)\s*(?:mo|mos|months?) ago$/i,
      'zh-CN': '$1 个月前',
      'zh-TW': '$1 個月前',
    },
    {
      test: /^(\d+)\s*(?:y|yrs?|years?) ago$/i,
      'zh-CN': '$1 年前',
      'zh-TW': '$1 年前',
    },
    {
      test: /^(\d+)\s*(?:s|secs?|seconds?)$/i,
      'zh-CN': '$1 秒',
      'zh-TW': '$1 秒',
    },
    {
      test: /^(\d+)\s*(?:m|mins?|minutes?)$/i,
      'zh-CN': '$1 分钟',
      'zh-TW': '$1 分鐘',
    },
    {
      test: /^(\d+)\s*(?:h|hrs?|hours?)$/i,
      'zh-CN': '$1 小时',
      'zh-TW': '$1 小時',
    },
    {
      test: /^(\d+)m\s*(\d+)s$/i,
      'zh-CN': '$1 分 $2 秒',
      'zh-TW': '$1 分 $2 秒',
    },
    {
      test: /^Get started with (.+) in seconds\.$/,
      'zh-CN': '数秒内上手 $1。',
      'zh-TW': '數秒內上手 $1。',
    },
    {
      test: /^Get started with (.+) with zero configuration\.$/,
      'zh-CN': '零配置上手 $1。',
      'zh-TW': '零設定上手 $1。',
    },
    {
      test: /^Deploy (.+) applications? with zero configuration\.$/,
      'zh-CN': '零配置部署 $1 应用。',
      'zh-TW': '零設定部署 $1 應用程式。',
    },
    {
      test: /^(.+) Boilerplate$/,
      'zh-CN': '$1 样板',
      'zh-TW': '$1 樣板',
    },
    { test: /^Last (\d+) hours?$/i, 'zh-CN': '最近 $1 小时', 'zh-TW': '最近 $1 小時' },
    { test: /^Last (\d+) days?$/i, 'zh-CN': '最近 $1 天', 'zh-TW': '最近 $1 天' },
    { test: /^Last (\d+) minutes?$/i, 'zh-CN': '最近 $1 分钟', 'zh-TW': '最近 $1 分鐘' },
    { test: /^All \((\d+)\)$/i, 'zh-CN': '全部（$1）', 'zh-TW': '全部（$1）' },
    { test: /^HTML \((\d+)\)$/i, 'zh-CN': 'HTML（$1）', 'zh-TW': 'HTML（$1）' },
    { test: /^JS \((\d+)\)$/i, 'zh-CN': 'JS（$1）', 'zh-TW': 'JS（$1）' },
    { test: /^CSS \((\d+)\)$/i, 'zh-CN': 'CSS（$1）', 'zh-TW': 'CSS（$1）' },
    { test: /^Image \((\d+)\)$/i, 'zh-CN': '图片（$1）', 'zh-TW': '圖片（$1）' },
    { test: /^Misc \((\d+)\)$/i, 'zh-CN': '其他（$1）', 'zh-TW': '其他（$1）' },
    { test: /^PAGE \((\d+)\)$/i, 'zh-CN': '页面（$1）', 'zh-TW': '頁面（$1）' },
    { test: /^API \((\d+)\)$/i, 'zh-CN': 'API（$1）', 'zh-TW': 'API（$1）' },
    { test: /^Meta \((\d+)\)$/i, 'zh-CN': '元数据（$1）', 'zh-TW': '中繼資料（$1）' },
    { test: /^(\d+) Recommendations?$/i, 'zh-CN': '$1 条建议', 'zh-TW': '$1 項建議' },
    { test: /^(\d+) online$/i, 'zh-CN': '$1 个在线', 'zh-TW': '$1 個線上' },
    { test: /^(\d+)\s+passkeys?\s+registered$/i, 'zh-CN': '$1 个通行密钥已注册', 'zh-TW': '$1 個通行金鑰已註冊' },
    { test: /^(\d+) warning lines?$/i, 'zh-CN': '$1 条警告日志', 'zh-TW': '$1 條警告日誌' },
    { test: /^(\d+)\s+high priority issues? remaining$/i, 'zh-CN': '剩余 $1 个高优先级问题', 'zh-TW': '剩餘 $1 個高優先級問題' },
    {
      test: /^(\d+)\s*(?:days?|d)\s+remaining$/i,
      'zh-CN': '剩余 $1 天',
      'zh-TW': '剩餘 $1 天',
    },
    {
      test: /^(\d+)\s*(?:hours?|h)\s+remaining$/i,
      'zh-CN': '剩余 $1 小时',
      'zh-TW': '剩餘 $1 小時',
    },
    {
      test: /^Expires in (\d+)\s*(?:days?|d)$/i,
      'zh-CN': '$1 天后到期',
      'zh-TW': '$1 天後到期',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add(null, [
    { test: /^January (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年1月$1日', 'zh-TW': '$2年1月$1日' },
    { test: /^February (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年2月$1日', 'zh-TW': '$2年2月$1日' },
    { test: /^March (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年3月$1日', 'zh-TW': '$2年3月$1日' },
    { test: /^April (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年4月$1日', 'zh-TW': '$2年4月$1日' },
    { test: /^May (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年5月$1日', 'zh-TW': '$2年5月$1日' },
    { test: /^June (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年6月$1日', 'zh-TW': '$2年6月$1日' },
    { test: /^July (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年7月$1日', 'zh-TW': '$2年7月$1日' },
    { test: /^August (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年8月$1日', 'zh-TW': '$2年8月$1日' },
    { test: /^September (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年9月$1日', 'zh-TW': '$2年9月$1日' },
    { test: /^October (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年10月$1日', 'zh-TW': '$2年10月$1日' },
    { test: /^November (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年11月$1日', 'zh-TW': '$2年11月$1日' },
    { test: /^December (\d{1,2}), (\d{4})$/, 'zh-CN': '$2年12月$1日', 'zh-TW': '$2年12月$1日' },
  ]);
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add(null, [
    { test: /^Add (\d+) Domains?$/i, 'zh-CN': '添加 $1 个域名', 'zh-TW': '新增 $1 個網域' },
    { test: /^(\d{3}) Temporary Redirect$/i, 'zh-CN': '$1 临时重定向', 'zh-TW': '$1 暫時重新導向' },
    { test: /^(\d{3}) Permanent Redirect$/i, 'zh-CN': '$1 永久重定向', 'zh-TW': '$1 永久重新導向' },
    {
      test: /^View DNS Records & More for (\S+?)( →)?$/,
      'zh-CN': '查看 $1 的 DNS 记录与更多信息$2',
      'zh-TW': '檢視 $1 的 DNS 記錄與更多資訊$2',
    },
    {
      test: /^Visit (.+?)'s billing settings for details\.$/,
      'zh-CN': '前往 $1 的账单设置查看详情。',
      'zh-TW': '前往 $1 的帳單設定檢視詳情。',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add(null, [
    {
      test: /^(?!Now )(.+?)(?: (?:is|are))? now available in public beta on AI Gateway\.$/,
      'zh-CN': '$1 现已在 AI Gateway 上公测可用。',
      'zh-TW': '$1 現已在 AI Gateway 上公測可用。',
    },
    {
      test: /^(?!Now )(.+?)(?: (?:is|are))? now available on (.+) in AI Gateway$/,
      'zh-CN': '$1 现已在 AI Gateway 的 $2 上可用',
      'zh-TW': '$1 現已在 AI Gateway 的 $2 上可用',
    },
    {
      test: /^(?!Now )(.+?)(?: (?:is|are))? now available on AI Gateway$/,
      'zh-CN': '$1 现已在 AI Gateway 上可用',
      'zh-TW': '$1 現已在 AI Gateway 上可用',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add(null, [
    { test: /^Last Day$/i, 'zh-CN': '最近 1 天', 'zh-TW': '最近 1 天' },
    { test: /^Last Month$/i, 'zh-CN': '最近 1 个月', 'zh-TW': '最近 1 個月' },
    { test: /^Last (\d+) Months?$/i, 'zh-CN': '最近 $1 个月', 'zh-TW': '最近 $1 個月' },
    {
      test: /^(.+?) assigned (\d+) alias(?:es)? to (\S+)$/i,
      'zh-CN': '$1 将 $2 个别名分配给 $3',
      'zh-TW': '$1 將 $2 個別名指派給 $3',
    },
    {
      test: /^You deployed (.+?) from (\S+) ([0-9a-f]{7,40}) \((.+?)\) to Production$/i,
      'zh-CN': '你部署了 $1（来自 $2 $3，$4 分支）到生产',
      'zh-TW': '你部署了 $1（來自 $2 $3，$4 分支）到正式',
    },
    {
      test: /^You deployed (.+?) from (\S+) ([0-9a-f]{7,40}) \((.+?)\) to Preview$/i,
      'zh-CN': '你部署了 $1（来自 $2 $3，$4 分支）到预览',
      'zh-TW': '你部署了 $1（來自 $2 $3，$4 分支）到預覽',
    },
    {
      test: /^You deployed (.+?) from (\S+) ([0-9a-f]{7,40}) \((.+?)\) to\s*$/i,
      'zh-CN': '你部署了 $1（来自 $2 $3，$4 分支）到',
      'zh-TW': '你部署了 $1（來自 $2 $3，$4 分支）到',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add(null, [
    {
      test: /^Open ([A-Z][\w .+-]{0,39})$/,
      'zh-CN': '打开 $1',
      'zh-TW': '開啟 $1',
    },
    {
      test: /^Open (?!the\b|a\b|an\b|menu\b|this\b|your\b)([a-z][\w .+-]{1,39})$/,
      'zh-CN': '打开 $1',
      'zh-TW': '開啟 $1',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add(null, [
    {
      test: /^([A-Z0-9][A-Z0-9 ]{0,24}?) certification$/,
      'zh-CN': '$1 认证',
      'zh-TW': '$1 認證',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add(null, [
    {
      test: /^Up to ([\d,]+)$/,
      'zh-CN': '最多 $1',
      'zh-TW': '最多 $1',
    },
    {
      test: /^Starting at \$([\d.]+) per (1[KMB])$/,
      'zh-CN': '每 $2 起价 $$$1',
      'zh-TW': '每 $2 起價 $$$1',
    },
    {
      test: /^\$([\d.,]+)\/mo$/,
      'zh-CN': '$$$1/月',
      'zh-TW': '$$$1/月',
    },
    {
      test: /^\$([\d.,]+) trial credit$/,
      'zh-CN': '$$$1 试用额度',
      'zh-TW': '$$$1 試用額度',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add(null, [
    {
      test: /^(?!.*\b(?:the|a|an|of|to|in|at|for|and|with)\b)(.{2,60}?) thumbnail$/,
      'zh-CN': '$1 缩略图',
      'zh-TW': '$1 縮圖',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add(null, [
    {
      test: /^Read (?!a\b|an\b|the\b|this\b|that\b|our\b|your\b)(.{2,40}?) story$/,
      'zh-CN': '阅读 $1 案例',
      'zh-TW': '閱讀 $1 案例',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Access & Deployment Security': { 'zh-CN': '访问与部署安全', 'zh-TW': '存取與部署安全' },
    'Active CPU pricing': { 'zh-CN': 'Active CPU 定价', 'zh-TW': 'Active CPU 定價' },
    'Advanced & custom metrics': { 'zh-CN': '高级与自定义指标', 'zh-TW': '進階與自訂指標' },
    'Advanced Support': { 'zh-CN': '高级支持', 'zh-TW': '進階支援' },
    'All the tokens and infrastructure you need to ship your idea to production.': {
      'zh-CN': '将创意交付生产所需的所有令牌与基础设施。',
      'zh-TW': '將構想交付正式環境所需的所有權杖與基礎設施。',
    },
    'API Operations': { 'zh-CN': 'API 操作', 'zh-TW': 'API 操作' },
    'Automated Compression': { 'zh-CN': '自动压缩', 'zh-TW': '自動壓縮' },
    'Automatic CI/CD': { 'zh-CN': '自动 CI/CD', 'zh-TW': '自動 CI/CD' },
    'Automatic Region Failover': { 'zh-CN': '自动区域故障转移', 'zh-TW': '自動區域故障轉移' },
    'Automatic retries': { 'zh-CN': '自动重试', 'zh-TW': '自動重試' },
    'Background Revalidation': { 'zh-CN': '后台重新验证', 'zh-TW': '背景重新驗證' },
    'Basic checks included': { 'zh-CN': '包含基础检查', 'zh-TW': '包含基礎檢查' },
    'Billed separately': { 'zh-CN': '单独计费', 'zh-TW': '單獨計費' },
    'Concurrent Sandboxes': { 'zh-CN': '并发沙箱', 'zh-TW': '並行沙箱' },
    'Content, Caching & Optimization': { 'zh-CN': '内容、缓存与优化', 'zh-TW': '內容、快取與最佳化' },
    'Control your spending': { 'zh-CN': '控制支出', 'zh-TW': '控制支出' },
    'Custom Domain Suffix': { 'zh-CN': '自定义域名后缀', 'zh-TW': '自訂網域後綴' },
    'Custom Security Questionnaire': { 'zh-CN': '自定义安全问卷', 'zh-TW': '自訂安全問卷' },
    'Daemons Active CPU': { 'zh-CN': '守护进程 Active CPU', 'zh-TW': '精靈程式 Active CPU' },
    'Daemons Provisioned Memory': { 'zh-CN': '守护进程预置内存', 'zh-TW': '精靈程式預置記憶體' },
    'Drive Reads': { 'zh-CN': 'Drive 读取', 'zh-TW': 'Drive 讀取' },
    'Drive Storage': { 'zh-CN': 'Drive 存储', 'zh-TW': 'Drive 儲存' },
    'Drive Writes': { 'zh-CN': 'Drive 写入', 'zh-TW': 'Drive 寫入' },
    'Extended retention': { 'zh-CN': '延长保留期', 'zh-TW': '延長保留期' },
    'Featured model monthly allowances': {
      'zh-CN': '精选模型每月额度',
      'zh-TW': '精選模型每月額度',
    },
    'Firewall Rate Limit Requests': { 'zh-CN': '防火墙速率限制请求', 'zh-TW': '防火牆速率限制要求' },
    'Flag Requests': { 'zh-CN': '功能开关请求', 'zh-TW': '功能開關要求' },
    'Flags Explorer - Unlimited Overrides': {
      'zh-CN': 'Flags Explorer — 无限覆盖',
      'zh-TW': 'Flags Explorer — 無限覆寫',
    },
    'Get Holiday Bundle': { 'zh-CN': '获取节日礼包', 'zh-TW': '取得節日組合包' },
    'Get Token Pass': { 'zh-CN': '获取 Token Pass', 'zh-TW': '取得 Token Pass' },
    'Global Config Reads': { 'zh-CN': '全局配置读取', 'zh-TW': '全域設定讀取' },
    'Global Config Writes': { 'zh-CN': '全局配置写入', 'zh-TW': '全域設定寫入' },
    'Guest & Team access controls': { 'zh-CN': '访客与团队访问控制', 'zh-TW': '訪客與團隊存取控制' },
    'Holiday Bundle': { 'zh-CN': '节日礼包', 'zh-TW': '節日組合包' },
    'How can I manage my spend?': { 'zh-CN': '如何管理支出？', 'zh-TW': '如何管理支出？' },
    'I have a Hobby account, how do I upgrade to a paid plan?': {
      'zh-CN': '我使用的是 Hobby 账户，如何升级到付费套餐？',
      'zh-TW': '我使用的是 Hobby 帳戶，如何升級至付費方案？',
    },
    'I want to transfer a domain name to Vercel. Is there a fee?': {
      'zh-CN': '我想把域名转移到 Vercel，需要付费吗？',
      'zh-TW': '我想把網域轉移至 Vercel，需要付費嗎？',
    },
    'I went over my included credit. What can I do?': {
      'zh-CN': '我超出了包含的额度，该怎么办？',
      'zh-TW': '我超出了包含的額度，該怎麼辦？',
    },
    'Image Optimization Cache Reads': { 'zh-CN': '图片优化缓存读取', 'zh-TW': '圖片最佳化快取讀取' },
    'Image Optimization Cache Writes': { 'zh-CN': '图片优化缓存写入', 'zh-TW': '圖片最佳化快取寫入' },
    'Image Optimization Transformation': { 'zh-CN': '图片优化转换', 'zh-TW': '圖片最佳化轉換' },
    'Import your repo, deploy in seconds': {
      'zh-CN': '导入仓库，数秒内完成部署',
      'zh-TW': '匯入儲存庫，數秒內完成部署',
    },
    'Incremental Static Regeneration (ISR)': {
      'zh-CN': '增量静态再生 (ISR)',
      'zh-TW': '增量靜態再生 (ISR)',
    },
    'Is there a limit to how many teams I can have?': {
      'zh-CN': '我可以创建的团队数量有限制吗？',
      'zh-TW': '我可以建立的團隊數量有限制嗎？',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Learn about Fluid Compute': { 'zh-CN': '了解 Fluid Compute', 'zh-TW': '瞭解 Fluid Compute' },
    'Learn about Spend Management': { 'zh-CN': '了解支出管理', 'zh-TW': '瞭解支出管理' },
    'Learn more about taxes': { 'zh-CN': '了解更多税务信息', 'zh-TW': '瞭解更多稅務資訊' },
    'Managed WAF Rulesets': { 'zh-CN': '托管 WAF 规则集', 'zh-TW': '代管 WAF 規則集' },
    'Microfrontends Support': { 'zh-CN': '微前端支持', 'zh-TW': '微前端支援' },
    'Monthly allowance is shared across all featured models.': {
      'zh-CN': '每月额度由所有精选模型共享。',
      'zh-TW': '每月額度由所有精選模型共用。',
    },
    'No idle, no waste': { 'zh-CN': '无空闲，无浪费', 'zh-TW': '無閒置，無浪費' },
    'No, there is not a limit.': { 'zh-CN': '不，没有限制。', 'zh-TW': '不，沒有限制。' },
    'Optional add-on': { 'zh-CN': '可选附加项', 'zh-TW': '選用附加元件' },
    'Paid add-on': { 'zh-CN': '付费附加项', 'zh-TW': '付費附加元件' },
    'Previewers': { 'zh-CN': '预览者', 'zh-TW': '預覽者' },
    'Priority Projects': { 'zh-CN': '优先项目', 'zh-TW': '優先專案' },
    'Production inference and app fees': { 'zh-CN': '生产推理与应用费用', 'zh-TW': '正式推理與應用程式費用' },
    'Regional pricing': { 'zh-CN': '区域定价', 'zh-TW': '區域定價' },
    'Regular price': { 'zh-CN': '常规价格', 'zh-TW': '常規價格' },
    'Sandbox Active CPU': { 'zh-CN': '沙箱 Active CPU', 'zh-TW': '沙箱 Active CPU' },
    'Sandbox Creations': { 'zh-CN': '沙箱创建次数', 'zh-TW': '沙箱建立次數' },
    'Sandbox Data Transfer': { 'zh-CN': '沙箱数据传输', 'zh-TW': '沙箱資料傳輸' },
    'Sandbox Provisioned Memory': { 'zh-CN': '沙箱预置内存', 'zh-TW': '沙箱預置記憶體' },
    'SCIM & Directory Sync': { 'zh-CN': 'SCIM 与目录同步', 'zh-TW': 'SCIM 與目錄同步' },
    'Security Review': { 'zh-CN': '安全审查', 'zh-TW': '安全審查' },
    'Service Requests': { 'zh-CN': '服务请求', 'zh-TW': '服務要求' },
    'Snapshot Storage': { 'zh-CN': '快照存储', 'zh-TW': '快照儲存' },
    'Speed Insights Plus Events': { 'zh-CN': 'Speed Insights Plus 事件', 'zh-TW': 'Speed Insights Plus 事件' },
    'Stale-While-Revalidate': { 'zh-CN': '过期时重新验证', 'zh-TW': '過期時重新驗證' },
    'Team & project level': { 'zh-CN': '团队与项目级别', 'zh-TW': '團隊與專案層級' },
    'Team collaboration & free viewer seats': {
      'zh-CN': '团队协作与免费查看者席位',
      'zh-TW': '團隊協作與免費檢視者席次',
    },
    'Team level': { 'zh-CN': '团队级别', 'zh-TW': '團隊層級' },
    'Token Pass availability': { 'zh-CN': 'Token Pass 可用性', 'zh-TW': 'Token Pass 可用性' },
    'Triggers': { 'zh-CN': '触发器', 'zh-TW': '觸發程序' },
    'Two-Factor Authentication (2FA)': {
      'zh-CN': '双重身份验证 (2FA)',
      'zh-TW': '雙重身分驗證 (2FA)',
    },
    'Web Analytics Events': { 'zh-CN': 'Web Analytics 事件', 'zh-TW': 'Web Analytics 事件' },
    'Web Analytics Plus': { 'zh-CN': 'Web Analytics Plus', 'zh-TW': 'Web Analytics Plus' },
    'What are the limits for each plan?': { 'zh-CN': '每个套餐有哪些限额？', 'zh-TW': '每個方案有哪些限額？' },
    'What can I spend my included usage credit on?': {
      'zh-CN': '包含的用量额度可用于哪些方面？',
      'zh-TW': '包含的用量額度可用於哪些方面？',
    },
    'What currency are Vercel prices shown in, and do they include taxes?': {
      'zh-CN': 'Vercel 价格以哪种货币显示，是否含税？',
      'zh-TW': 'Vercel 價格以哪種貨幣顯示，是否含稅？',
    },
    'Which Vercel plan is right for me?': { 'zh-CN': '哪个 Vercel 套餐适合我？', 'zh-TW': '哪個 Vercel 方案適合我？' },
    'Workflow Events': { 'zh-CN': 'Workflow 事件', 'zh-TW': 'Workflow 事件' },
    'Workflow Storage Retention': { 'zh-CN': 'Workflow 存储保留期', 'zh-TW': 'Workflow 儲存保留期' },
    'Workflow Storage Writes': { 'zh-CN': 'Workflow 存储写入', 'zh-TW': 'Workflow 儲存寫入' },
    'Workflows from code to production.': {
      'zh-CN': '从代码到生产的 Workflows。',
      'zh-TW': '從程式碼到正式環境的 Workflows。',
    },
    'Yes, we offer custom invoicing for Enterprise customers.': {
      'zh-CN': '是的，我们为企业客户提供自定义开票。',
      'zh-TW': '是的，我們為企業客戶提供自訂開票。',
    },
    'Yes! On top of your included credit on Pro, you can pay as you go, uncapped. If you have a free Hobby account, you are limited to the usage caps and cannot purchase additional usage. Read more details': {
      'zh-CN': '可以！在 Pro 套餐包含额度之外，你可按需付费、不设上限。若使用免费的 Hobby 账户，则受用量上限限制，无法购买额外用量。了解更多详情',
      'zh-TW': '可以！在 Pro 方案包含額度之外，你可按需付費、不設上限。若使用免費的 Hobby 帳戶，則受用量上限限制，無法購買額外用量。瞭解更多詳情',
    },
    'Zero-config CDN cache': { 'zh-CN': '零配置 CDN 缓存', 'zh-TW': '零設定 CDN 快取' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    '$20 of included usage credit': { 'zh-CN': '含 $20 用量额度', 'zh-TW': '含 $20 用量額度' },
    'Plus $20/mo': { 'zh-CN': '另加 $20/月', 'zh-TW': '另加 $20/月' },
    'then $250 for unlimited overrides': { 'zh-CN': '之后 $250 即可无限次覆盖', 'zh-TW': '之後 $250 即可無限次覆寫' },
    'improved function defaults': { 'zh-CN': '改进的函数默认配置', 'zh-TW': '改進的函式預設設定' },
    'flat-rate CDN pricing docs': { 'zh-CN': '固定费率 CDN 定价文档', 'zh-TW': '固定費率 CDN 定價文件' },
    'OWASP Core Ruleset (managed)': { 'zh-CN': 'OWASP 核心规则集（托管）', 'zh-TW': 'OWASP 核心規則集（託管）' },
    'in our documentation': { 'zh-CN': '在我们的文档中', 'zh-TW': '在我們的文件中' },
    'Learn more about usage in our': { 'zh-CN': '想了解用量详情，请见我们的', 'zh-TW': '想了解用量詳情，請見我們的' },
    'Our limits are listed': { 'zh-CN': '我们的限额列于', 'zh-TW': '我們的限額列於' },
    'See the': { 'zh-CN': '参见', 'zh-TW': '參見' },
    'to learn more.': { 'zh-CN': '了解更多。', 'zh-TW': '了解更多。' },
    'for more details.': { 'zh-CN': '了解详情。', 'zh-TW': '了解詳情。' },
    'responses to reduce your Fast Data Transfer.': {
      'zh-CN': '响应，以减少「快速数据传输」用量。',
      'zh-TW': '回應，以減少「快速資料傳輸」用量。',
    },
    'to discuss your requirements and we can customize a plan for your team.': {
      'zh-CN': '商讨你的需求，我们可为你的团队定制方案。',
      'zh-TW': '商討你的需求，我們可為你的團隊客製方案。',
    },
    'The included monthly usage credit can be spent as outlined in': {
      'zh-CN': '每月包含的用量额度可按以下说明使用：',
      'zh-TW': '每月包含的用量額度可按以下說明使用：',
    },
    'Caching responses can reduce the usage of Vercel Functions. If the function response is': {
      'zh-CN': '缓存响应可以减少 Vercel Functions 的用量。如果函数响应',
      'zh-TW': '快取回應可以減少 Vercel Functions 的用量。如果函式回應',
    },
    'Dynamic, scalable functions to power your framework of choice. Now available with Fluid compute with': {
      'zh-CN': '动态、可扩展的函数，为你的框架提供动力。现已支持 Fluid compute，并具备',
      'zh-TW': '動態、可擴展的函式，為你的框架提供動力。現已支援 Fluid compute，並具備',
    },
    'We are glad you are growing with Vercel! You can continue to self serve or': {
      'zh-CN': '很高兴看到你在 Vercel 上不断成长！你可以继续自助使用，或',
      'zh-TW': '很高興看到你在 Vercel 上不斷成長！你可以繼續自助使用，或',
    },
    'We provide customers with tools to observe, control, and alert on their infrastructure spend with': {
      'zh-CN': '我们为客户提供可观测、控制并告警基础设施支出的工具，搭配',
      'zh-TW': '我們為客戶提供可觀測、控管並告警基礎設施支出的工具，搭配',
    },
    'Token Pass bills DeepSeek off-peak during': {
      'zh-CN': 'Token Pass 会把 DeepSeek 按低谷时段计费，时段为',
      'zh-TW': 'Token Pass 會把 DeepSeek 按離峰時段計費，時段為',
    },
    'Use featured open models on Token Pass for $': {
      'zh-CN': '在 Token Pass 上使用精选开放模型，起价 $',
      'zh-TW': '在 Token Pass 上使用精選開放模型，起價 $',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Agentic Infrastructure': { 'zh-CN': '智能体基础设施', 'zh-TW': '智慧代理基礎設施' },
    'Agent Stack': { 'zh-CN': '智能体技术栈', 'zh-TW': '智慧代理技術棧' },
    'AI Apps': { 'zh-CN': 'AI 应用', 'zh-TW': 'AI 應用程式' },
    'Automated by agents': { 'zh-CN': '由智能体自动化', 'zh-TW': '由智慧代理自動化' },
    'Built by you, or your agents': {
      'zh-CN': '由你或你的智能体构建',
      'zh-TW': '由你或你的智慧代理建置',
    },
    'Commerce': { 'zh-CN': '电商', 'zh-TW': '電子商務' },
    'Custom SSL Certificates': { 'zh-CN': '自定义 SSL 证书', 'zh-TW': '自訂 SSL 憑證' },
    'Daemon': { 'zh-CN': '守护进程', 'zh-TW': '精靈程式' },
    'Deployment Environments': { 'zh-CN': '部署环境', 'zh-TW': '部署環境' },
    'Design Engineers': { 'zh-CN': '设计工程师', 'zh-TW': '設計工程師' },
    'Domain Management': { 'zh-CN': '域名管理', 'zh-TW': '網域管理' },
    'Durable Orchestration': { 'zh-CN': '持久化编排', 'zh-TW': '持久化編排' },
    'Global Delivery': { 'zh-CN': '全球分发', 'zh-TW': '全球交付' },
    'Host platforms that serve every customer': {
      'zh-CN': '为每一位客户提供服务的托管平台',
      'zh-TW': '為每位客戶提供服務的代管平台',
    },
    'How did revenue trend last quarter by region?': {
      'zh-CN': '上季度各地区收入趋势如何？',
      'zh-TW': '上季各地區營收趨勢如何？',
    },
    'Main navigation': { 'zh-CN': '主导航', 'zh-TW': '主導覽' },
    'Marketing Sites': { 'zh-CN': '营销网站', 'zh-TW': '行銷網站' },
    'Navigation menu': { 'zh-CN': '导航菜单', 'zh-TW': '導覽選單' },
    'Open Brand Guidelines in New Tab': {
      'zh-CN': '在新标签页打开品牌指南',
      'zh-TW': '在新分頁開啟品牌指南',
    },
    'Open menu': { 'zh-CN': '打开菜单', 'zh-TW': '開啟選單' },
    'Platform capabilities': { 'zh-CN': '平台能力', 'zh-TW': '平台功能' },
    'Platform Engineers': { 'zh-CN': '平台工程师', 'zh-TW': '平台工程師' },
    'Preview URLs': { 'zh-CN': '预览 URL', 'zh-TW': '預覽 URL' },
    'Pulled Q3 revenue from the warehouse. EMEA grew 18%, ahead of plan.': {
      'zh-CN': '从数据仓库提取第三季度营收，EMEA 增长 18%，高于计划。',
      'zh-TW': '從資料倉庫提取第三季營收，EMEA 成長 18%，高於計畫。',
    },
    'Queue': { 'zh-CN': '队列', 'zh-TW': '佇列' },
    'Read the report': { 'zh-CN': '阅读报告', 'zh-TW': '閱讀報告' },
    'Recently shipped': { 'zh-CN': '最近上线', 'zh-TW': '最近上線' },
    'Run Python backends, queues, and daemons on Vercel, alongside your frontend.': {
      'zh-CN': '在 Vercel 上与前端一起运行 Python 后端、队列与守护进程。',
      'zh-TW': '在 Vercel 上與前端一併執行 Python 後端、佇列與精靈程式。',
    },
    'Sandboxed Environments': { 'zh-CN': '沙箱环境', 'zh-TW': '沙箱環境' },
    'Ship apps that scale from zero to millions instantly': {
      'zh-CN': '交付可从零瞬间扩展至数百万规模的应用',
      'zh-TW': '交付可從零瞬間擴充至數百萬規模的應用程式',
    },
    'Shipped on Vercel': { 'zh-CN': '部署于 Vercel', 'zh-TW': '部署於 Vercel' },
    'The safest way to run code you didn\'t write.': {
      'zh-CN': '运行非本人编写代码的最安全方式。',
      'zh-TW': '執行非本人編寫程式碼的最安全方式。',
    },
    'The State of Production AI in 2026': {
      'zh-CN': '2026 年生产环境 AI 现状',
      'zh-TW': '2026 年正式環境 AI 現況',
    },
    'Tenant Isolation': { 'zh-CN': '租户隔离', 'zh-TW': '租戶隔離' },
    'View as AI agent': { 'zh-CN': '以 AI 智能体视角查看', 'zh-TW': '以 AI 智慧代理視角檢視' },
    'Web Apps': { 'zh-CN': 'Web 应用', 'zh-TW': 'Web 應用程式' },
    'vercel ci': { 'zh-CN': 'Vercel CI', 'zh-TW': 'Vercel CI' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'A compact vulnerabilities dashboard with search and filters above a list of open and resolved vulnerability findings.': {
      'zh-CN': '紧凑的漏洞仪表板，上方为搜索与筛选，下方列出未解决与已解决的漏洞发现。',
      'zh-TW': '精簡的弱點儀表板，上方為搜尋與篩選，下方列出未解決與已解決的弱點發現。',
    },
    'A new era of building. A new era of risk.': {
      'zh-CN': '构建的新时代，也是风险的新时代。',
      'zh-TW': '建置的新時代，也是風險的新時代。',
    },
    'Assessment ID:': { 'zh-CN': '评估 ID：', 'zh-TW': '評量 ID：' },
    'Automatic mitigation for every deployment': {
      'zh-CN': '为每次部署自动缓解',
      'zh-TW': '為每次部署自動緩解',
    },
    'Blocks compromised dependencies before build': {
      'zh-CN': '在构建前拦截受感染的依赖',
      'zh-TW': '在建置前封鎖受感染的相依套件',
    },
    'Book a demo': { 'zh-CN': '预约演示', 'zh-TW': '預約展示' },
    'Churn dashboard': { 'zh-CN': '流失率仪表板', 'zh-TW': '流失率儀表板' },
    'Custom rules and managed protections': {
      'zh-CN': '自定义规则与托管保护',
      'zh-TW': '自訂規則與代管保護',
    },
    'DDoS protection': { 'zh-CN': 'DDoS 防护', 'zh-TW': 'DDoS 防護' },
    'Deeper observability and bot intelligence': {
      'zh-CN': '更深入的可观测性与机器人情报',
      'zh-TW': '更深入的可觀測性與機器人情報',
    },
    'Defend against malicious traffic, DDoS attacks, and unwanted bots with security tailored to how your applications and agents behave': {
      'zh-CN': '根据应用与智能体行为定制的安全防护，抵御恶意流量、DDoS 攻击与垃圾机器人',
      'zh-TW': '根據應用程式與智慧代理行為客製的安全防護，抵禦惡意流量、DDoS 攻擊與垃圾機器人',
    },
    'Does Vercel backup the data on its platform?': {
      'zh-CN': 'Vercel 会备份其平台上的数据吗？',
      'zh-TW': 'Vercel 會備份其平台上的資料嗎？',
    },
    'Does Vercel conduct regular penetration testing and vulnerability scans?': {
      'zh-CN': 'Vercel 是否定期进行渗透测试与漏洞扫描？',
      'zh-TW': 'Vercel 是否定期進行滲透測試與弱點掃描？',
    },
    'Does Vercel have a bug bounty program?': {
      'zh-CN': 'Vercel 是否有漏洞悬赏计划？',
      'zh-TW': 'Vercel 是否有弱點賞金計畫？',
    },
    'Does Vercel protect against OWASP Top 10?': {
      'zh-CN': 'Vercel 是否防范 OWASP Top 10？',
      'zh-TW': 'Vercel 是否防範 OWASP Top 10？',
    },
    'Done. Here’s the analysis and dashboard.': {
      'zh-CN': '完成。以下是分析与仪表板。',
      'zh-TW': '完成。以下是分析與儀表板。',
    },
    'Exports not scoped to the organization': {
      'zh-CN': '未限定到组织的导出',
      'zh-TW': '未限定到組織的匯出',
    },
    'Fits right into your security stack': {
      'zh-CN': '无缝融入你的安全技术栈',
      'zh-TW': '無縫融入你的安全技術棧',
    },
    'Give agents the autonomy to execute code and interact with external systems, backed by Vercel’s integrated infrastructure for isolated execution, secure connectivity, and scoped access': {
      'zh-CN': '赋予智能体执行代码与与外部系统交互的自主权，并由 Vercel 集成基础设施提供隔离执行、安全连接与限定范围访问',
      'zh-TW': '賦予智慧代理執行程式碼與外部系統互動的自主權，並由 Vercel 整合基礎設施提供隔離執行、安全連線與限定範圍存取',
    },
    'Investigates issues and proposes secure fixes': {
      'zh-CN': '调查问题并提出安全修复建议',
      'zh-TW': '調查問題並提出安全修正建議',
    },
    'Invisible bot detection for sensitive routes': {
      'zh-CN': '针对敏感路由的隐形机器人检测',
      'zh-TW': '針對敏感路由的隱形機器人偵測',
    },
    'Is Vercel certified under the Data Privacy Framework (DPF)?': {
      'zh-CN': 'Vercel 是否通过数据隐私框架 (DPF) 认证？',
      'zh-TW': 'Vercel 是否通過資料隱私框架 (DPF) 認證？',
    },
    'Isolated microVMs for untrusted code': {
      'zh-CN': '为不可信代码提供隔离 microVM',
      'zh-TW': '為不可信任程式碼提供隔離 microVM',
    },
    'Medium': { 'zh-CN': '中危', 'zh-TW': '中風險' },
    'Missing authorization on invoice downloads': {
      'zh-CN': '发票下载缺少授权校验',
      'zh-TW': '發票下載缺少授權檢查',
    },
    'One view across every account and project': {
      'zh-CN': '跨所有账户与项目的统一视图',
      'zh-TW': '跨所有帳戶與專案的單一視圖',
    },
    'Private networks for protected backends': {
      'zh-CN': '为受保护后端提供私有网络',
      'zh-TW': '為受保護後端提供私有網路',
    },
    'Prototype pollution in config parser': {
      'zh-CN': '配置解析器中的原型污染',
      'zh-TW': '設定解析器中的原型污染',
    },
    'Read about secure team access': { 'zh-CN': '了解安全的团队访问', 'zh-TW': '瞭解安全的團隊存取' },
    'Reduce risk, right in your workflow': {
      'zh-CN': '在工作流中直接降低风险',
      'zh-TW': '在工作流程中直接降低風險',
    },
    'Remote code execution in file upload handler': {
      'zh-CN': '文件上传处理程序中的远程代码执行',
      'zh-TW': '檔案上傳處理程序中的遠端程式碼執行',
    },
    'Right access. Right roles.': { 'zh-CN': '恰当权限，恰当角色。', 'zh-TW': '恰當權限，恰當角色。' },
    'Runtime defenses which ship with every app and agent': {
      'zh-CN': '随每个应用与智能体内置的运行时防护',
      'zh-TW': '隨每個應用程式與智慧代理內建的執行階段防護',
    },
    'Scans every pull request for vulnerabilities': {
      'zh-CN': '扫描每个拉取请求中的漏洞',
      'zh-TW': '掃描每個拉取請求中的弱點',
    },
    'Scope ID:': { 'zh-CN': '范围 ID：', 'zh-TW': '範圍 ID：' },
    'Scoped access to external systems': {
      'zh-CN': '对外部系统的限定范围访问',
      'zh-TW': '對外部系統的限定範圍存取',
    },
    'Search vulnerabilities…': { 'zh-CN': '搜索漏洞…', 'zh-TW': '搜尋弱點…' },
    'Secure execution for every agent': {
      'zh-CN': '为每个智能体提供安全执行',
      'zh-TW': '為每個智慧代理提供安全執行',
    },
    'Security certifications': { 'zh-CN': '安全认证', 'zh-TW': '安全認證' },
    'Server-side request forgery in webhook proxy': {
      'zh-CN': 'Webhook 代理中的服务端请求伪造',
      'zh-TW': 'Webhook 代理中的伺服器端請求偽造',
    },
    'Severity': { 'zh-CN': '严重程度', 'zh-TW': '嚴重程度' },
    'Ship fast, securely': { 'zh-CN': '快速且安全地交付', 'zh-TW': '快速且安全地交付' },
    'Short-lived credentials for cloud resources': {
      'zh-CN': '云资源短期凭证',
      'zh-TW': '雲端資源短期憑證',
    },
    'SQL injection:': { 'zh-CN': 'SQL 注入：', 'zh-TW': 'SQL 注入：' },
    'Supply Chain Risk Mitigation': { 'zh-CN': '供应链风险缓解', 'zh-TW': '供應鏈風險緩解' },
    'Test daemons in staging or QA before deploying to production.': {
      'zh-CN': '在部署到生产前，先在预发或 QA 环境测试守护进程。',
      'zh-TW': '在部署到正式環境前，先在預備或 QA 環境測試精靈程式。',
    },
    'Three bot requests and one user request reach Vercel Firewall. Each bot request is blocked individually at the firewall, while the user request passes through to the protected app.': {
      'zh-CN': '三个机器人请求与一个用户请求到达 Vercel 防火墙。每个机器人请求都在防火墙被单独拦截，用户请求则放行至受保护应用。',
      'zh-TW': '三個機器人請求與一個使用者請求抵達 Vercel 防火牆。每個機器人請求都在防火牆被個別封鎖，使用者請求則放行至受保護應用程式。',
    },
    'Visibility and controls for automated traffic': {
      'zh-CN': '自动化流量的可见性与控制',
      'zh-TW': '自動化流量的可見性與控制',
    },
    'Vulnerability detected': { 'zh-CN': '检测到漏洞', 'zh-TW': '偵測到弱點' },
    'Your entire security posture, in one view': {
      'zh-CN': '一屏掌握整体安全态势',
      'zh-TW': '一頁掌握整體安全態勢',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'pull our latest customer export from Snowflake, install the Python packages you need, run a churn analysis, and build a dashboard.': {
      'zh-CN': '从 Snowflake 拉取我们最新的客户导出数据，安装你需要的 Python 包，运行流失分析，并构建看板。',
      'zh-TW': '從 Snowflake 取得我們最新的客戶匯出資料，安裝你需要的 Python 套件，執行流失分析，並建置儀表板。',
    },
    'High': { 'zh-CN': '高', 'zh-TW': '高' },
    'Critical': { 'zh-CN': '严重', 'zh-TW': '嚴重' },
    'Bot': { 'zh-CN': '机器人', 'zh-TW': '機器人' },
    'abnormal': { 'zh-CN': '异常', 'zh-TW': '異常' },
    'Vercel Security Review': { 'zh-CN': 'Vercel 安全审查', 'zh-TW': 'Vercel 安全審查' },
    'subprocessors page': { 'zh-CN': '子处理商页面', 'zh-TW': '子處理商頁面' },
    'Build a customer portal with sign-in and payments': {
      'zh-CN': '构建带登录与支付的客户门户',
      'zh-TW': '建置含登入與付款的客戶入口網站',
    },
    'What infrastructure does Vercel use?': { 'zh-CN': 'Vercel 使用什么基础设施？', 'zh-TW': 'Vercel 使用什麼基礎設施？' },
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
((ns) => {
  'use strict';
  ns.dictionary.add({
    "Access Perplexity's cutting edge LLMs": {
      'zh-CN': '访问 Perplexity 的前沿大语言模型',
      'zh-TW': '存取 Perplexity 的前沿大型語言模型',
    },
    'Batch processing now available in beta on AI Gateway': {
      'zh-CN': 'AI Gateway 现已推出批量处理公测版',
      'zh-TW': 'AI Gateway 現已推出批次處理公開測試版',
    },
    'Choose a file to deploy': { 'zh-CN': '选择要部署的文件', 'zh-TW': '選擇要部署的檔案' },
    'Choose a folder to deploy': { 'zh-CN': '选择要部署的文件夹', 'zh-TW': '選擇要部署的資料夾' },
    'Continue with': { 'zh-CN': '继续使用', 'zh-TW': '繼續使用' },
    'Dedicated services that run in your team, with your own configuration.': {
      'zh-CN': '在团队中运行、使用自有配置的专用服务。',
      'zh-TW': '在團隊中執行、使用自有設定的專用服務。',
    },
    'Deploy a Managed Project': { 'zh-CN': '部署托管项目', 'zh-TW': '部署代管專案' },
    'Discuss your requirements, learn about custom pricing, or request a demonstration.': {
      'zh-CN': '讨论你的需求、了解定制定价或预约演示。',
      'zh-TW': '討論你的需求、瞭解客製定價或預約展示。',
    },
    'Enable Persistent Memory for your Agents and AI Applications': {
      'zh-CN': '为智能体与 AI 应用启用持久记忆',
      'zh-TW': '為智慧代理與 AI 應用程式啟用持久記憶',
    },
    'Experimentation': { 'zh-CN': '实验', 'zh-TW': '實驗' },
    'Fast text-to-speech & voice cloning': {
      'zh-CN': '快速文本转语音与声音克隆',
      'zh-TW': '快速文字轉語音與聲音複製',
    },
    'Feature flags, experimentation, and AI AgentControl to ship with confidence.': {
      'zh-CN': '功能开关、实验与 AI AgentControl，助你安心交付。',
      'zh-TW': '功能開關、實驗與 AI AgentControl，助你安心交付。',
    },
    'Featured integrations': { 'zh-CN': '精选集成', 'zh-TW': '精選整合' },
    'Find an Expert': { 'zh-CN': '寻找专家', 'zh-TW': '尋找專家' },
    'Follow us on X. Get Vercel news, company information, and media resources.': {
      'zh-CN': '在 X 上关注我们，获取 Vercel 动态、公司资讯与媒体资源。',
      'zh-TW': '在 X 上追蹤我們，取得 Vercel 動態、公司資訊與媒體資源。',
    },
    'Follow Vercel': { 'zh-CN': '关注 Vercel', 'zh-TW': '追蹤 Vercel' },
    'For new teams created on or after December 22, Observability Plus will no longer include 10 Vercel Agent Investigations per billing cycle.': {
      'zh-CN': '对于 12 月 22 日及之后创建的新团队，Observability Plus 将不再包含每计费周期 10 次 Vercel Agent 调查。',
      'zh-TW': '對於 12 月 22 日及之後建立的新團隊，Observability Plus 將不再包含每計費週期 10 次 Vercel Agent 調查。',
    },
    'Generative media platform for developers': {
      'zh-CN': '面向开发者的生成式媒体平台',
      'zh-TW': '面向開發人員的生成式媒體平台',
    },
    "Get help from the community. If you're on a paid plan, submit a ticket to our support team.": {
      'zh-CN': '从社区获取帮助。若使用付费套餐，可向支持团队提交工单。',
      'zh-TW': '從社群取得協助。若使用付費方案，可向支援團隊提交工單。',
    },
    'Get Support': { 'zh-CN': '获取支持', 'zh-TW': '取得支援' },
    'HackerOne page': { 'zh-CN': 'HackerOne 页面', 'zh-TW': 'HackerOne 頁面' },
    'Headless CMS with Page Management.': { 'zh-CN': '带页面管理的无头 CMS。', 'zh-TW': '具頁面管理的無頭 CMS。' },
    'Hire a Vercel and Next.js expert. Adopt best practices, remove blockers, and ship on time.': {
      'zh-CN': '聘请 Vercel 与 Next.js 专家，采用最佳实践、排除阻碍、按时交付。',
      'zh-TW': '聘請 Vercel 與 Next.js 專家，採用最佳實務、排除阻礙、按時交付。',
    },
    'Hire Experts': { 'zh-CN': '聘请专家', 'zh-TW': '聘請專家' },
    'If you don’t have a Vercel account, one will be created for you.': {
      'zh-CN': '如果你还没有 Vercel 账户，将为你自动创建一个。',
      'zh-TW': '如果你還沒有 Vercel 帳戶，將為你自動建立一個。',
    },
    'Join Community': { 'zh-CN': '加入社区', 'zh-TW': '加入社群' },
    'Join our community. For code related discussions, join our community forum.': {
      'zh-CN': '加入我们的社区。代码相关讨论请前往社区论坛。',
      'zh-TW': '加入我們的社群。程式碼相關討論請前往社群論壇。',
    },
    'Loading status...': { 'zh-CN': '正在加载状态…', 'zh-TW': '正在載入狀態…' },
    'Login – Vercel': { 'zh-CN': '登录 – Vercel', 'zh-TW': '登入 – Vercel' },
    'MCP Observability now shows response sizes for each tool and method.': {
      'zh-CN': 'MCP 可观测性现可显示每个工具与方法的响应大小。',
      'zh-TW': 'MCP 可觀測性現可顯示每個工具與方法的回應大小。',
    },
    'Messaging': { 'zh-CN': '消息', 'zh-TW': '訊息' },
    'Monitor, understand, and improve the agents you build with Vercel.': {
      'zh-CN': '监控、理解并改进你在 Vercel 上构建的智能体。',
      'zh-TW': '監控、瞭解並改進你在 Vercel 上建置的智慧代理。',
    },
    'Next featured integrations': { 'zh-CN': '下一组精选集成', 'zh-TW': '下一組精選整合' },
    'No latency feature flags made easy': {
      'zh-CN': '轻松实现零延迟功能开关',
      'zh-TW': '輕鬆實現零延遲功能開關',
    },
    'Not seeing the Integration you need? Request an integration.': {
      'zh-CN': '没找到需要的集成？可申请集成。',
      'zh-TW': '沒找到需要的整合？可申請整合。',
    },
    'Official Redis Cloud — managed by the creators of Redis': {
      'zh-CN': '官方 Redis Cloud — 由 Redis 原班团队托管',
      'zh-TW': '官方 Redis Cloud — 由 Redis 原班團隊代管',
    },
    'Open blog search menu': { 'zh-CN': '打开博客搜索菜单', 'zh-TW': '開啟部落格搜尋選單' },
    'Open category filter menu': { 'zh-CN': '打开分类筛选菜单', 'zh-TW': '開啟分類篩選選單' },
    'Open-source Postgres development platform that scales to millions.': {
      'zh-CN': '可扩展至数百万规模的开源 Postgres 开发平台。',
      'zh-TW': '可擴充至數百萬規模的開源 Postgres 開發平台。',
    },
    'Performant Feature Flags, Experiments, Analytics, and Log Drains': {
      'zh-CN': '高性能功能开关、实验、分析与日志导出',
      'zh-TW': '高效能功能開關、實驗、分析與日誌匯出',
    },
    'Previous featured integrations': { 'zh-CN': '上一组精选集成', 'zh-TW': '上一組精選整合' },
    'Primary contact options': { 'zh-CN': '主要联系方式', 'zh-TW': '主要聯絡方式' },
    'Privacy-friendly, first-party analytics': {
      'zh-CN': '注重隐私的第一方分析',
      'zh-TW': '注重隱私的第一方分析',
    },
    'Product support': { 'zh-CN': '产品支持', 'zh-TW': '產品支援' },
    'Push Kameleoon config to Edge Config': {
      'zh-CN': '将 Kameleoon 配置推送到 Edge Config',
      'zh-TW': '將 Kameleoon 設定推送到 Edge Config',
    },
    'RSS feed': { 'zh-CN': 'RSS 订阅', 'zh-TW': 'RSS 訂閱' },
    'Run AI with an API.': { 'zh-CN': '通过 API 运行 AI。', 'zh-TW': '透過 API 執行 AI。' },
    'Sales team': { 'zh-CN': '销售团队', 'zh-TW': '銷售團隊' },
    'Search integrations': { 'zh-CN': '搜索集成', 'zh-TW': '搜尋整合' },
    'Serverless DB (Redis, Vector, Queue, Search, Blob)': {
      'zh-CN': '无服务器数据库（Redis、向量、队列、搜索、Blob）',
      'zh-TW': '無伺服器資料庫（Redis、向量、佇列、搜尋、Blob）',
    },
    'Serverless, reliable, secure AWS Services.': {
      'zh-CN': '无服务器、可靠、安全的 AWS 服务。',
      'zh-TW': '無伺服器、可靠、安全的 AWS 服務。',
    },
    'Test & monitor with Playwright. Reliability built for modern engineering teams.': {
      'zh-CN': '使用 Playwright 测试与监控，为现代工程团队打造可靠性。',
      'zh-TW': '使用 Playwright 測試與監控，為現代工程團隊打造可靠性。',
    },
    'The backend for apps and agents, built to scale on Lakebase Postgres.': {
      'zh-CN': '面向应用与智能体的后端，基于 Lakebase Postgres 构建可扩展。',
      'zh-TW': '面向應用程式與智慧代理的後端，基於 Lakebase Postgres 建置可擴充。',
    },
    'The cloud platform for generative AI': {
      'zh-CN': '生成式 AI 云平台',
      'zh-TW': '生成式 AI 雲端平台',
    },
    'The most powerful AI text to speech API': {
      'zh-CN': '强大的 AI 文本转语音 API',
      'zh-TW': '強大的 AI 文字轉語音 API',
    },
    'Understand your users - analytics, session replay, errors, flags, & more': {
      'zh-CN': '了解用户：分析、会话回放、错误、功能开关等',
      'zh-TW': '瞭解使用者：分析、工作階段回放、錯誤、功能開關等',
    },
    'Unified error and performance monitoring': {
      'zh-CN': '统一的错误与性能监控',
      'zh-TW': '統一的錯誤與效能監控',
    },
    'Upload files to a drive before an agent runs and download the results after its sandbox stops.': {
      'zh-CN': '在智能体运行前将文件上传到 Drive，沙箱停止后下载结果。',
      'zh-TW': '在智慧代理執行前將檔案上傳到 Drive，沙箱停止後下載結果。',
    },
    'View our Community forum': { 'zh-CN': '查看我们的社区论坛', 'zh-TW': '檢視我們的社群論壇' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Add domains, manage DNS records, and provision SSL certificates.': {
      'zh-CN': '添加域名、管理 DNS 记录并配置 SSL 证书。',
      'zh-TW': '新增網域、管理 DNS 紀錄並佈建 SSL 憑證。',
    },
    'Agent Harnesses': { 'zh-CN': '智能体框架', 'zh-TW': '智慧代理框架' },
    'Agent Resources': { 'zh-CN': '智能体资源', 'zh-TW': '智慧代理資源' },
    'APIs & SDKs': { 'zh-CN': 'API 与 SDK', 'zh-TW': 'API 與 SDK' },
    'Ask AI about this page': { 'zh-CN': '向 AI 询问此页面', 'zh-TW': '向 AI 詢問此頁面' },
    'Back to all documentation sections': {
      'zh-CN': '返回全部文档章节',
      'zh-TW': '返回全部文件章節',
    },
    'Block attacks and unwanted traffic with managed and custom rules.': {
      'zh-CN': '使用托管与自定义规则拦截攻击与垃圾流量。',
      'zh-TW': '使用代管與自訂規則封鎖攻擊與垃圾流量。',
    },
    'Call 400+ AI models through one endpoint with budgets and fallbacks.': {
      'zh-CN': '通过一个端点调用 400 多种 AI 模型，支持预算与回退。',
      'zh-TW': '透過一個端點呼叫 400 多種 AI 模型，支援預算與備援。',
    },
    'Changelog Item': { 'zh-CN': '更新日志条目', 'zh-TW': '變更日誌項目' },
    'Configure Alerts': { 'zh-CN': '配置告警', 'zh-TW': '設定警示' },
    'Configuring Tracing': { 'zh-CN': '配置追踪', 'zh-TW': '設定追蹤' },
    'Copy for LLM': { 'zh-CN': '复制供 LLM 使用', 'zh-TW': '複製供 LLM 使用' },
    'Copy page': { 'zh-CN': '复制页面', 'zh-TW': '複製頁面' },
    'Copy to clipboard': { 'zh-CN': '复制到剪贴板', 'zh-TW': '複製到剪貼簿' },
    'Date added': { 'zh-CN': '添加日期', 'zh-TW': '新增日期' },
    'Debug 500 Errors': { 'zh-CN': '调试 500 错误', 'zh-TW': '偵錯 500 錯誤' },
    'Deploy & scale': { 'zh-CN': '部署与扩展', 'zh-TW': '部署與擴充' },
    'Deploy every push from GitHub, GitLab, or Bitbucket with branch previews.': {
      'zh-CN': '每次推送到 GitHub、GitLab 或 Bitbucket 都会部署，并提供分支预览。',
      'zh-TW': '每次推送到 GitHub、GitLab 或 Bitbucket 都會部署，並提供分支預覽。',
    },
    'Deploy Next.js or any of 40+ supported frameworks.': {
      'zh-CN': '部署 Next.js 或 40 多种受支持框架中的任意一种。',
      'zh-TW': '部署 Next.js 或 40 多種支援框架中的任一種。',
    },
    'Deploy your first app, set up your coding agent to build and deploy on Vercel, or call any AI model through AI Gateway.': {
      'zh-CN': '部署你的首个应用、配置编码智能体在 Vercel 上构建与部署，或通过 AI Gateway 调用任意 AI 模型。',
      'zh-TW': '部署你的首個應用程式、設定編碼智慧代理在 Vercel 上建置與部署，或透過 AI Gateway 呼叫任意 AI 模型。',
    },
    'Drain Audit Logs to Datadog': {
      'zh-CN': '将审计日志导出到 Datadog',
      'zh-TW': '將稽核日誌匯出到 Datadog',
    },
    'Drain Audit Logs to Panther': {
      'zh-CN': '将审计日志导出到 Panther',
      'zh-TW': '將稽核日誌匯出到 Panther',
    },
    'Drain Audit Logs to Splunk': {
      'zh-CN': '将审计日志导出到 Splunk',
      'zh-TW': '將稽核日誌匯出到 Splunk',
    },
    'Drain Data to Amazon S3': {
      'zh-CN': '将数据导出到 Amazon S3',
      'zh-TW': '將資料匯出到 Amazon S3',
    },
    'Filtering': { 'zh-CN': '筛选', 'zh-TW': '篩選' },
    'Gradually send traffic to a new deployment, then promote or roll back.': {
      'zh-CN': '逐步将流量导向新部署，然后提升或回滚。',
      'zh-TW': '逐步將流量導向新部署，然後提升或回滾。',
    },
    'Insights': { 'zh-CN': '洞察', 'zh-TW': '洞察' },
    'Install Vercel Plugin': { 'zh-CN': '安装 Vercel 插件', 'zh-TW': '安裝 Vercel 外掛程式' },
    'Instrumentation': { 'zh-CN': '插桩', 'zh-TW': '插樁' },
    'Knowledge Base guides': { 'zh-CN': '知识库指南', 'zh-TW': '知識庫指南' },
    'Latest Vercel changelog entries': {
      'zh-CN': '最新 Vercel 更新日志条目',
      'zh-TW': '最新 Vercel 變更日誌項目',
    },
    'Limits and Pricing': { 'zh-CN': '限额与定价', 'zh-TW': '限額與定價' },
    'Manage & Optimize': { 'zh-CN': '管理与优化', 'zh-TW': '管理與最佳化' },
    'Manage variables across local, preview, production, and custom environments.': {
      'zh-CN': '跨本地、预览、生产与自定义环境管理变量。',
      'zh-TW': '跨本機、預覽、正式與自訂環境管理變數。',
    },
    'Managing Usage & Costs': { 'zh-CN': '管理用量与成本', 'zh-TW': '管理用量與成本' },
    'MCP Observability': { 'zh-CN': 'MCP 可观测性', 'zh-TW': 'MCP 可觀測性' },
    'MCP Servers': { 'zh-CN': 'MCP 服务器', 'zh-TW': 'MCP 伺服器' },
    'Menu': { 'zh-CN': '菜单', 'zh-TW': '選單' },
    'Metrics': { 'zh-CN': '指标', 'zh-TW': '指標' },
    'Migrate to Vercel': { 'zh-CN': '迁移到 Vercel', 'zh-TW': '遷移至 Vercel' },
    'Migrating from Legacy': { 'zh-CN': '从旧版迁移', 'zh-TW': '從舊版遷移' },
    'Monitor delivery health for Vercel Drains': {
      'zh-CN': '监控 Vercel Drains 的传输健康状态',
      'zh-TW': '監控 Vercel Drains 的傳輸健康狀態',
    },
    'Monitor traffic, function performance, and errors across your apps.': {
      'zh-CN': '跨应用监控流量、函数性能与错误。',
      'zh-TW': '跨應用程式監控流量、函式效能與錯誤。',
    },
    'Operate & protect': { 'zh-CN': '运维与保护', 'zh-TW': '維運與保護' },
    'Page actions': { 'zh-CN': '页面操作', 'zh-TW': '頁面操作' },
    'Page navigation': { 'zh-CN': '页面导航', 'zh-TW': '頁面導覽' },
    'Previous': { 'zh-CN': '上一页', 'zh-TW': '上一頁' },
    'Privacy': { 'zh-CN': '隐私', 'zh-TW': '隱私' },
    'Public Beta': { 'zh-CN': '公开测试版', 'zh-TW': '公開測試版' },
    'Query Reference': { 'zh-CN': '查询参考', 'zh-TW': '查詢參考' },
    'Redacting Sensitive Data': { 'zh-CN': '脱敏敏感数据', 'zh-TW': '遮罩敏感資料' },
    'Regenerate static pages on a schedule or on demand.': {
      'zh-CN': '按计划或按需重新生成静态页面。',
      'zh-TW': '依排程或按需重新產生靜態頁面。',
    },
    'Resize, convert, and serve images from the CDN on demand.': {
      'zh-CN': '按需从 CDN 调整、转换并提供图片。',
      'zh-TW': '按需從 CDN 調整、轉換並提供圖片。',
    },
    'Restore a previous production deployment without rebuilding.': {
      'zh-CN': '无需重新构建即可恢复先前的生产部署。',
      'zh-TW': '無需重新建置即可還原先前的正式部署。',
    },
    'Rewrite, redirect, or personalize responses before a request completes.': {
      'zh-CN': '在请求完成前重写、重定向或个性化响应。',
      'zh-TW': '在要求完成前重寫、重新導向或個人化回應。',
    },
    'Roll out a feature to a percentage of users, then turn it on or off.': {
      'zh-CN': '向一定比例的用户推出功能，再按需开启或关闭。',
      'zh-TW': '向一定比例的使用者推出功能，再按需開啟或關閉。',
    },
    'Run CI tasks like lint, typecheck, and tests on every GitHub push with caching and parallel execution.': {
      'zh-CN': '每次推送到 GitHub 时运行 lint、类型检查与测试等 CI 任务，支持缓存与并行执行。',
      'zh-TW': '每次推送到 GitHub 時執行 lint、型別檢查與測試等 CI 工作，支援快取與平行執行。',
    },
    'Run server-side code with concurrency that scales for AI workloads.': {
      'zh-CN': '运行服务端代码，并发能力可随 AI 工作负载扩展。',
      'zh-TW': '執行伺服器端程式碼，並行能力可隨 AI 工作負載擴充。',
    },
    'Run untrusted code in isolated, ephemeral environments.': {
      'zh-CN': '在隔离的临时环境中运行不可信代码。',
      'zh-TW': '在隔離的暫時環境中執行不可信任程式碼。',
    },
    'Search docs and guides from your terminal': {
      'zh-CN': '在终端中搜索文档与指南',
      'zh-TW': '在終端機中搜尋文件與指南',
    },
    'Secrets scoped': { 'zh-CN': '密钥范围', 'zh-TW': '金鑰範圍' },
    'Secure networking': { 'zh-CN': '安全网络', 'zh-TW': '安全網路' },
    'Server-side patterns, API routes, database connections, and compute.': {
      'zh-CN': '服务端模式、API 路由、数据库连接与计算。',
      'zh-TW': '伺服器端模式、API 路由、資料庫連線與運算。',
    },
    'Session Tracing': { 'zh-CN': '会话追踪', 'zh-TW': '工作階段追蹤' },
    'Start': { 'zh-CN': '开始', 'zh-TW': '開始' },
    'Table of contents': { 'zh-CN': '目录', 'zh-TW': '目錄' },
    'Toolbar': { 'zh-CN': '工具栏', 'zh-TW': '工具列' },
    'Topic': { 'zh-CN': '主题', 'zh-TW': '主題' },
    'Updates to Vercel Agent Investigations in Observability Plus': {
      'zh-CN': 'Observability Plus 中 Vercel Agent 调查的更新',
      'zh-TW': 'Observability Plus 中 Vercel Agent 調查的更新',
    },
    'User': { 'zh-CN': '用户', 'zh-TW': '使用者' },
    'Using Drains': { 'zh-CN': '使用 Drains', 'zh-TW': '使用 Drains' },
    'Using Speed Insights': { 'zh-CN': '使用 Speed Insights', 'zh-TW': '使用 Speed Insights' },
    'Using Web Analytics': { 'zh-CN': '使用 Web Analytics', 'zh-TW': '使用 Web Analytics' },
    'Using with CLI': { 'zh-CN': '配合 CLI 使用', 'zh-TW': '配合 CLI 使用' },
    'View Markdown': { 'zh-CN': '查看 Markdown', 'zh-TW': '檢視 Markdown' },
    'Where the modern web and AI run': {
      'zh-CN': '现代 Web 与 AI 的运行之地',
      'zh-TW': '現代 Web 與 AI 的執行之地',
    },
    'Weekly token limit': { 'zh-CN': '每周令牌上限', 'zh-TW': '每週權杖上限' },
    'Work Email': { 'zh-CN': '工作邮箱', 'zh-TW': '工作電子郵件' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Build with AI': { 'zh-CN': '用 AI 构建', 'zh-TW': '用 AI 建置' },
    'Fundamentals': { 'zh-CN': '基础知识', 'zh-TW': '基礎知識' },
    'Vercel Documentation': { 'zh-CN': 'Vercel 文档', 'zh-TW': 'Vercel 文件' },
    'Vercel docs': { 'zh-CN': 'Vercel 文档', 'zh-TW': 'Vercel 文件' },
    'Vercel for Platforms': { 'zh-CN': '面向平台的 Vercel', 'zh-TW': '面向平台的 Vercel' },
    'install Vercel CLI': { 'zh-CN': '安装 Vercel CLI', 'zh-TW': '安裝 Vercel CLI' },
    'Build AI agents, integrate language models, and deploy AI-powered apps.': {
      'zh-CN': '构建 AI 智能体、集成语言模型，并部署 AI 驱动的应用。',
      'zh-TW': '建置 AI 智慧代理、整合語言模型，並部署 AI 驅動的應用程式。',
    },
    'Build AI apps with streaming, tool calling, and structured output.': {
      'zh-CN': '借助流式输出、工具调用与结构化输出构建 AI 应用。',
      'zh-TW': '藉由串流輸出、工具呼叫與結構化輸出建置 AI 應用程式。',
    },
    'Build durable backend agents with the open-source eve framework.': {
      'zh-CN': '用开源的 eve 框架构建持久运行的后端智能体。',
      'zh-TW': '用開源的 eve 框架建置持久運作的後端智慧代理。',
    },
    'Build durable, observable apps and agents with the Workflow SDK.': {
      'zh-CN': '用 Workflow SDK 构建持久、可观测的应用与智能体。',
      'zh-TW': '用 Workflow SDK 建置持久、可觀測的應用程式與智慧代理。',
    },
    'Build MCP servers that let agents call your APIs and tools.': {
      'zh-CN': '构建 MCP 服务器，让智能体调用你的 API 与工具。',
      'zh-TW': '建置 MCP 伺服器，讓智慧代理呼叫你的 API 與工具。',
    },
    'Cache responses near users and control routing and revalidation.': {
      'zh-CN': '在用户附近缓存响应，并掌控路由与重新验证。',
      'zh-TW': '在使用者附近快取回應，並掌控路由與重新驗證。',
    },
    'Protect apps with authentication, firewall rules, and compliance guidance.': {
      'zh-CN': '借助身份认证、防火墙规则与合规指南保护应用。',
      'zh-TW': '藉由身分驗證、防火牆規則與合規指引保護應用程式。',
    },
    'Protect preview and production URLs with authentication or trusted IPs.': {
      'zh-CN': '用身份认证或受信 IP 保护预览与生产 URL。',
      'zh-TW': '用身分驗證或受信 IP 保護預覽與正式環境 URL。',
    },
    'Protect routes from sophisticated bots without a CAPTCHA.': {
      'zh-CN': '无需 CAPTCHA 即可防止高级机器人攻击路由。',
      'zh-TW': '無需 CAPTCHA 即可防止進階機器人攻擊路由。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'On this page': { 'zh-CN': '本页内容', 'zh-TW': '本頁內容' },
    'N/A': { 'zh-CN': '不适用', 'zh-TW': '不適用' },
    'Pro trial ends': { 'zh-CN': 'Pro 试用结束', 'zh-TW': 'Pro 試用結束' },
    'Vercel charges Pro teams for collected events based on usage, subject to the Pro monthly usage credit.': {
      'zh-CN': 'Vercel 按用量向 Pro 团队收取已采集事件的费用，并计入 Pro 的每月用量额度。',
      'zh-TW': 'Vercel 按用量向 Pro 團隊收取已採集事件的費用，並計入 Pro 的每月用量額度。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Build with the AI': { 'zh-CN': '用 AI 构建', 'zh-TW': '用 AI 打造' },
    'Start building at the frontier of AI': { 'zh-CN': '从 AI 前沿开始构建', 'zh-TW': '從 AI 前沿開始打造' },
    'Secure every agent and AI app': { 'zh-CN': '保护每个智能体与 AI 应用', 'zh-TW': '保護每個智慧代理與 AI 應用' },
    'Powered by our agentic infrastructure': { 'zh-CN': '由我们的智能体基础设施驱动', 'zh-TW': '由我們的智慧代理基礎設施驅動' },
    'Common use cases': { 'zh-CN': '常见用例', 'zh-TW': '常見使用案例' },
    'Continue your AI journey': { 'zh-CN': '继续你的 AI 之旅', 'zh-TW': '繼續你的 AI 之旅' },
    'Launch faster with templates': { 'zh-CN': '用模板更快上线', 'zh-TW': '用範本更快上線' },
    'Agents-as-a-Product': { 'zh-CN': '智能体即产品', 'zh-TW': '智慧代理即產品' },
    'Personal Agent': { 'zh-CN': '个人智能体', 'zh-TW': '個人智慧代理' },
    'Slack AI Agent': { 'zh-CN': 'Slack AI 智能体', 'zh-TW': 'Slack AI 智慧代理' },
    'ZDR on AI Gateway': { 'zh-CN': 'AI 网关上的 ZDR', 'zh-TW': 'AI 閘道上的 ZDR' },
    'Accelerate your project with pre-built templates for agents and apps.': {
      'zh-CN': '用为智能体与应用准备的预置模板加速你的项目。',
      'zh-TW': '用為智慧代理與應用準備的預設範本加速你的專案。',
    },
    'Generate a Next.js app to list, search and copy Emojis': {
      'zh-CN': '生成一个可列出、搜索并复制表情符号的 Next.js 应用',
      'zh-TW': '生成一個可列出、搜尋並複製表情符號的 Next.js 應用',
    },
    'Generate UI with v0.app': { 'zh-CN': '用 v0.app 生成界面', 'zh-TW': '用 v0.app 生成介面' },
    'Deploy with simple drag-and-drop': { 'zh-CN': '拖放即可部署', 'zh-TW': '拖放即可部署' },
    'Zip up your project and drag over the triangle to instantly deploy.': {
      'zh-CN': '打包项目并拖到三角形上，即刻部署。',
      'zh-TW': '打包專案並拖到三角形上，即刻部署。',
    },
    'Zero-config to shrink the gap from code to live in production.': {
      'zh-CN': '零配置，缩短从代码到上线的距离。',
      'zh-TW': '零設定，縮短從程式碼到上線的距離。',
    },
    'Get clear guidance on how to migrate step-by-step to Vercel.': {
      'zh-CN': '获得逐步迁移到 Vercel 的清晰指引。',
      'zh-TW': '獲得逐步遷移到 Vercel 的清晰指引。',
    },
    'Support your migration': { 'zh-CN': '支持你的迁移', 'zh-TW': '支援你的遷移' },
    'Catch bugs and review code automatically, before it ships.': {
      'zh-CN': '在代码上线前自动发现缺陷并审查代码。',
      'zh-TW': '在程式碼上線前自動發現缺陷並審查程式碼。',
    },
    'Code review & testing': { 'zh-CN': '代码审查与测试', 'zh-TW': '程式碼審查與測試' },
    'Data analysis': { 'zh-CN': '数据分析', 'zh-TW': '資料分析' },
    'Get answers from your data on demand with no dashboard needed.': {
      'zh-CN': '按需从你的数据中获得答案，无需仪表盘。',
      'zh-TW': '按需從你的資料中獲得答案，無需儀表板。',
    },
    'One API for 400+ models with better availability, cost, and latency.': {
      'zh-CN': '一个 API 接入 400+ 模型，可用性、成本与延迟更优。',
      'zh-TW': '一個 API 接入 400+ 模型，可用性、成本與延遲更優。',
    },
    'Open source framework to build agents in minutes.': {
      'zh-CN': '几分钟内构建智能体的开源框架。',
      'zh-TW': '幾分鐘內構建智慧代理的開源框架。',
    },
    'Customer-facing assistants': { 'zh-CN': '面向客户的助手', 'zh-TW': '面向客戶的助理' },
    'Give customers an agent that can actually take action for them.': {
      'zh-CN': '给客户一个真能替他们办事的智能体。',
      'zh-TW': '給客戶一個真能替他們辦事的智慧代理。',
    },
    'Internal ops automation': { 'zh-CN': '内部运维自动化', 'zh-TW': '內部維運自動化' },
    "Hand off the repetitive work your team doesn't have time for.": {
      'zh-CN': '把团队没时间做的重复性工作交出去。',
      'zh-TW': '把團隊沒時間做的重複性工作交出去。',
    },
    'Sell the agent itself, not just the tool behind it.': {
      'zh-CN': '卖智能体本身，而不只是它背后的工具。',
      'zh-TW': '賣智慧代理本身，而不只是它背後的工具。',
    },
    'Incident response': { 'zh-CN': '事件响应', 'zh-TW': '事件回應' },
    'Spot problems early and fix them before customers do.': {
      'zh-CN': '提前发现问题，赶在客户之前修好。',
      'zh-TW': '提前發現問題，趕在客戶之前修好。',
    },
    'Control access, protect data, and defend traffic.': {
      'zh-CN': '控制访问、保护数据、防御流量。',
      'zh-TW': '控制存取、保護資料、防禦流量。',
    },
    'Flag malicious activity and unexpected agent behavior.': {
      'zh-CN': '标记恶意活动与异常的智能体行为。',
      'zh-TW': '標記惡意活動與異常的智慧代理行為。',
    },
    'Rapidly contain threats and adapt protection during active incidents.': {
      'zh-CN': '在事件处置中快速遏制威胁并动态调整防护。',
      'zh-TW': '在事件處置中快速遏制威脅並動態調整防護。',
    },
    'Restore service and remediate the root cause.': {
      'zh-CN': '恢复服务并修复根因。',
      'zh-TW': '恢復服務並修復根因。',
    },
    'Network and Application Firewalls': { 'zh-CN': '网络与应用防火墙', 'zh-TW': '網路與應用防火牆' },
    'Inventory of every team, project, deployment, and agent.': {
      'zh-CN': '覆盖每个团队、项目、部署与智能体的清单。',
      'zh-TW': '涵蓋每個團隊、專案、部署與智慧代理的清單。',
    },
    'Detect': { 'zh-CN': '检测', 'zh-TW': '偵測' },
    'Identify': { 'zh-CN': '识别', 'zh-TW': '辨識' },
    'Protect': { 'zh-CN': '防护', 'zh-TW': '防護' },
    'Govern': { 'zh-CN': '治理', 'zh-TW': '治理' },
    'Respond': { 'zh-CN': '响应', 'zh-TW': '回應' },
    'Recover': { 'zh-CN': '恢复', 'zh-TW': '恢復' },
    'Execute': { 'zh-CN': '执行', 'zh-TW': '執行' },
    'Run': { 'zh-CN': '运行', 'zh-TW': '執行' },
    'Explore now': { 'zh-CN': '立即探索', 'zh-TW': '立即探索' },
    'View how': { 'zh-CN': '查看方式', 'zh-TW': '查看方式' },
    'View all templates': { 'zh-CN': '查看全部模板', 'zh-TW': '查看全部範本' },
    'Create Sandbox': { 'zh-CN': '创建沙箱', 'zh-TW': '建立沙箱' },
    'Get Sandbox URL': { 'zh-CN': '获取沙箱 URL', 'zh-TW': '取得沙箱 URL' },
    'Upload files': { 'zh-CN': '上传文件', 'zh-TW': '上傳檔案' },
    'Copy command': { 'zh-CN': '复制命令', 'zh-TW': '複製指令' },
    'Summarize the Q3 launch doc': { 'zh-CN': '总结 Q3 发布文档', 'zh-TW': '摘要 Q3 發布文件' },
    'Pulled 4 pages from your Notion workspace.': {
      'zh-CN': '已从你的 Notion 工作区拉取 4 个页面。',
      'zh-TW': '已從你的 Notion 工作區拉取 4 個頁面。',
    },
    'Agent actions': { 'zh-CN': '智能体操作', 'zh-TW': '智慧代理動作' },
    'Agent message': { 'zh-CN': '智能体消息', 'zh-TW': '智慧代理訊息' },
    'User message': { 'zh-CN': '用户消息', 'zh-TW': '使用者訊息' },
    'Co-Founder & CTO, Leonardo.Ai': { 'zh-CN': '联合创始人兼 CTO，Leonardo.Ai', 'zh-TW': '共同創辦人暨技術長，Leonardo.Ai' },
    '3 sequentially growing orbit rings with icons of various AI vendors on each ring. The Vercel logo is centered on the inner most ring, emphasising the Vercel AI Marketplace.': {
      'zh-CN': '三个依次扩大的轨道环，每环上分布着各家 AI 厂商的图标。Vercel 标志位于最内环中央，突出 Vercel AI 市场。',
      'zh-TW': '三個依序擴大的軌道環，每環上分布著各家 AI 廠商的圖示。Vercel 標誌位於最內環中央，突顯 Vercel AI 市集。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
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
((ns) => {
  'use strict';
  ns.dictionary.add({
    'I’ll confirm the current cache-purge command shape, then request approval to purge': {
      'zh-CN': '我会先确认当前缓存清除命令的形式，然后请求批准执行清除',
      'zh-TW': '我會先確認目前快取清除指令的形式，然後請求批准執行清除',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Customer stories': { 'zh-CN': '客户案例', 'zh-TW': '客戶案例' },
    'Trusted by leading teams': { 'zh-CN': '深受领先团队信赖', 'zh-TW': '深受領先團隊信賴' },
    'View all stories': { 'zh-CN': '查看全部案例', 'zh-TW': '查看全部案例' },
    'Read story': { 'zh-CN': '阅读案例', 'zh-TW': '閱讀案例' },
    'Next customer story': { 'zh-CN': '下一个客户案例', 'zh-TW': '下一個客戶案例' },
    'Previous customer story': { 'zh-CN': '上一个客户案例', 'zh-TW': '上一個客戶案例' },
    'Agency': { 'zh-CN': '代理商', 'zh-TW': '代理商' },
    'Business Services, AI': { 'zh-CN': '商业服务、AI', 'zh-TW': '商業服務、AI' },
    'Ecommerce, Software': { 'zh-CN': '电商、软件', 'zh-TW': '電商、軟體' },
    'Finance & Insurance': { 'zh-CN': '金融与保险', 'zh-TW': '金融與保險' },
    'Healthcare': { 'zh-CN': '医疗健康', 'zh-TW': '醫療健康' },
    'Software': { 'zh-CN': '软件', 'zh-TW': '軟體' },
    'How Avalara turns pipe dreams into patent-pending with v0': {
      'zh-CN': 'Avalara 如何用 v0 把异想天开变成待批专利',
      'zh-TW': 'Avalara 如何用 v0 把異想天開變成待批專利',
    },
    'How Code and Theory cut time-to-prototype 75% with v0': {
      'zh-CN': 'Code and Theory 如何用 v0 把原型周期缩短 75%',
      'zh-TW': 'Code and Theory 如何用 v0 把原型週期縮短 75%',
    },
    'How Notion Workers run untrusted code at scale with Vercel Sandbox': {
      'zh-CN': 'Notion Workers 如何用 Vercel Sandbox 大规模运行不受信任的代码',
      'zh-TW': 'Notion Workers 如何用 Vercel Sandbox 大規模執行不受信任的程式碼',
    },
    'How OpenEvidence scales medical search for 650K doctors': {
      'zh-CN': 'OpenEvidence 如何为 65 万名医生扩展医学搜索',
      'zh-TW': 'OpenEvidence 如何為 65 萬名醫生擴展醫學搜尋',
    },
    'How Sensay went from zero to product in six weeks': {
      'zh-CN': 'Sensay 如何在六周内从零做到产品',
      'zh-TW': 'Sensay 如何在六週內從零做到產品',
    },
    'How Stably ships AI testing agents in hours, not weeks': {
      'zh-CN': 'Stably 如何用几小时而非几周交付 AI 测试智能体',
      'zh-TW': 'Stably 如何用幾小時而非幾週交付 AI 測試智慧代理',
    },
    'How Stripe built a game-changing app in a single flight with v0': {
      'zh-CN': 'Stripe 如何用 v0 在一次航班里做出颠覆性应用',
      'zh-TW': 'Stripe 如何用 v0 在一次航班裡做出顛覆性應用',
    },
    'Shopify and Vercel are rebuilding Hydrogen for faster storefronts': {
      'zh-CN': 'Shopify 与 Vercel 正在重构 Hydrogen，让店面更快',
      'zh-TW': 'Shopify 與 Vercel 正在重構 Hydrogen，讓店面更快',
    },
    "We're a tiny team, so we want to spend our effort in the right ways. It's really nice to lean on Vercel and trust that we can add hundreds of times more traffic.": {
      'zh-CN': '我们团队很小，所以希望把精力用在正确的地方。能依靠 Vercel，并相信可以承载数百倍的流量，真是太好了。',
      'zh-TW': '我們團隊很小，所以希望把精力用在正確的地方。能依靠 Vercel，並相信可以承載數百倍的流量，真是太好了。',
    },
    'We’re a tiny team, so we want to spend our effort in the right ways. It’s really nice to lean on Vercel and trust that we can add hundreds of times more traffic.': {
      'zh-CN': '我们团队很小，所以希望把精力用在正确的地方。能依靠 Vercel，并相信可以承载数百倍的流量，真是太好了。',
      'zh-TW': '我們團隊很小，所以希望把精力用在正確的地方。能依靠 Vercel，並相信可以承載數百倍的流量，真是太好了。',
    },
    'Lead Developer': { 'zh-CN': '首席开发者', 'zh-TW': '首席開發者' },
    "We're so bored because nothing's happening—we're just watching the sales go up.": {
      'zh-CN': '我们闲得发慌，因为什么都没发生——只能看着销售额往上走。',
      'zh-TW': '我們閒得發慌，因為什麼都沒發生——只能看著銷售額往上走。',
    },
    'We’re so bored because nothing’s happening—we’re just watching the sales go up.': {
      'zh-CN': '我们闲得发慌，因为什么都没发生——只能看着销售额往上走。',
      'zh-TW': '我們閒得發慌，因為什麼都沒發生——只能看著銷售額往上走。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Continue with ChatGPT': { 'zh-CN': '使用 ChatGPT 继续', 'zh-TW': '使用 ChatGPT 繼續' },
    'Continue with Claude': { 'zh-CN': '使用 Claude 继续', 'zh-TW': '使用 Claude 繼續' },
    'with Email →': { 'zh-CN': '使用邮箱 →', 'zh-TW': '使用電子郵件 →' },
    'By': { 'zh-CN': '由', 'zh-TW': '由' },
    'with Passkey': { 'zh-CN': '使用通行密钥', 'zh-TW': '使用通行金鑰' },
    'with SAML SSO': { 'zh-CN': '使用 SAML SSO', 'zh-TW': '使用 SAML SSO' },
    'Vercel logo': { 'zh-CN': 'Vercel 徽标', 'zh-TW': 'Vercel 標誌' },
    'is just a sign-up away.': { 'zh-CN': '只差一次注册。', 'zh-TW': '只差一次註冊。' },
    'continuing with a sign-up method': { 'zh-CN': '使用注册方式继续', 'zh-TW': '使用註冊方式繼續' },
    'Vercel Terms of Service': { 'zh-CN': 'Vercel 服务条款', 'zh-TW': 'Vercel 服務條款' },
    'from design to live': { 'zh-CN': '从设计到上线', 'zh-TW': '從設計到上線' },
    'to two patent-pending products': { 'zh-CN': '到两款待批专利产品', 'zh-TW': '到兩款待批專利產品' },
    'continuing with a Git provider': { 'zh-CN': '使用 Git 服务商继续', 'zh-TW': '使用 Git 服務商繼續' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Vercel Drives are now accessible without a Sandbox': {
      'zh-CN': 'Vercel Drives 现在无需 Sandbox 也可访问',
      'zh-TW': 'Vercel Drives 現在無需 Sandbox 也可存取',
    },
    'MCP Observability now shows response sizes': {
      'zh-CN': 'MCP 可观测性现在显示响应大小',
      'zh-TW': 'MCP 可觀測性現在顯示回應大小',
    },
    'Member of Technical Staff': { 'zh-CN': '技术人员', 'zh-TW': '技術人員' },
    'Software Engineer': { 'zh-CN': '软件工程师', 'zh-TW': '軟體工程師' },
    'Search results': { 'zh-CN': '搜索结果', 'zh-TW': '搜尋結果' },
    'system': { 'zh-CN': '系统', 'zh-TW': '系統' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Drop to deploy': { 'zh-CN': '拖入即部署', 'zh-TW': '拖入即部署' },
    'Features': { 'zh-CN': '功能', 'zh-TW': '功能' },
    'To ship apps and agents': { 'zh-CN': '用于交付应用与智能体', 'zh-TW': '用於交付應用與智慧代理' },
    'For coding agents to ship apps and agents automated by agents.': {
      'zh-CN': '让编码智能体交付由智能体自动化的应用与智能体。',
      'zh-TW': '讓編碼智慧代理交付由智慧代理自動化的應用與智慧代理。',
    },
    "to deploy in their native language, with Vercel's API, CLI, MCP, and Skills.": {
      'zh-CN': '用它们自己的语言部署，借助 Vercel 的 API、CLI、MCP 与 Skills。',
      'zh-TW': '用它們自己的語言部署，借助 Vercel 的 API、CLI、MCP 與 Skills。',
    },
    'in Sandboxed VMs, with durable backends, powered by 400+ models.': {
      'zh-CN': '运行在沙盒虚拟机中，配有持久化后端，由 400+ 模型驱动。',
      'zh-TW': '執行在沙盒虛擬機中，配有持久化後端，由 400+ 模型驅動。',
    },
    "Build agents and run them on Vercel's agent stack.": {
      'zh-CN': '构建智能体，并在 Vercel 的智能体栈上运行它们。',
      'zh-TW': '構建智慧代理，並在 Vercel 的智慧代理堆疊上執行它們。',
    },
    'Build agents on infrastructure that thinks like them': {
      'zh-CN': '在像它们一样思考的基础设施上构建智能体',
      'zh-TW': '在像它們一樣思考的基礎設施上構建智慧代理',
    },
    'who autonomously investigate errors, plan fixes, and open PRs.': {
      'zh-CN': '它们自主排查错误、规划修复并提交 PR。',
      'zh-TW': '它們自主排查錯誤、規劃修復並提交 PR。',
    },
    'companies on Vercel.': { 'zh-CN': '家公司运行在 Vercel 上。', 'zh-TW': '家公司執行在 Vercel 上。' },
    'North America dipped 4% in August. I posted the chart in channel #revenue.': {
      'zh-CN': '北美区 8 月下降 4%。我把图表发在 #revenue 频道了。',
      'zh-TW': '北美區 8 月下降 4%。我把圖表發在 #revenue 頻道了。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'More ways to connect': { 'zh-CN': '更多联系方式', 'zh-TW': '更多聯絡方式' },
    'Vercel Status: Loading status...': {
      'zh-CN': 'Vercel 状态：正在加载状态…',
      'zh-TW': 'Vercel 狀態：正在載入狀態…',
    },
    'Vercel Status: All systems operational': {
      'zh-CN': 'Vercel 状态：所有系统运行正常',
      'zh-TW': 'Vercel 狀態：所有系統運作正常',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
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
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Access Group': { 'zh-CN': '访问组', 'zh-TW': '存取群組' },
    'Access Vercel engineers for code audits, implementation guidance, and hands-on support when your team needs it most.': {
      'zh-CN': '在团队最需要时，获取 Vercel 工程师的代码审计、实施指导与实操支持。',
      'zh-TW': '在團隊最需要時，取得 Vercel 工程師的程式碼稽核、實作指導與實作支援。',
    },
    'All data and every connection secured by default': {
      'zh-CN': '所有数据与每条连接默认受保护',
      'zh-TW': '所有資料與每條連線預設受保護',
    },
    'Audit logged': { 'zh-CN': '已记录审计日志', 'zh-TW': '已記錄稽核日誌' },
    'Audit trails': { 'zh-CN': '审计追踪', 'zh-TW': '稽核軌跡' },
    'Bring every Vercel account into a single Enterprise with automated provisioning, enforced 2FA, and lifecycle management.': {
      'zh-CN': '通过自动化开通、强制双重身份验证与生命周期管理，将所有 Vercel 账户整合至单一 Enterprise。',
      'zh-TW': '透過自動化佈建、強制雙重身分驗證與生命週期管理，將所有 Vercel 帳戶整合至單一 Enterprise。',
    },
    'Bring Your Own Cloud (BYOC)': { 'zh-CN': '自带云 (BYOC)', 'zh-TW': '自備雲 (BYOC)' },
    'Centralized spend, access controls': {
      'zh-CN': '集中支出与访问控制',
      'zh-TW': '集中支出與存取控制',
    },
    'Collaboration': { 'zh-CN': '协作', 'zh-TW': '協作' },
    'Company Size': { 'zh-CN': '公司规模', 'zh-TW': '公司規模' },
    'Company Website': { 'zh-CN': '公司网站', 'zh-TW': '公司網站' },
    'Control every account': { 'zh-CN': '管控每个账户', 'zh-TW': '管控每個帳戶' },
    'Deployments every day': { 'zh-CN': '每日部署量', 'zh-TW': '每日部署量' },
    'Discover the value of Vercel for your organization.': {
      'zh-CN': '了解 Vercel 为你的组织带来的价值。',
      'zh-TW': '瞭解 Vercel 為你的組織帶來的價值。',
    },
    'Every app, agent, and workflow managed, monitored, and governed from a single enterprise control plane built for scale.': {
      'zh-CN': '通过面向规模设计的单一企业控制平面，统一管理、监控与治理所有应用、智能体与工作流。',
      'zh-TW': '透過面向規模設計的單一企業控制平面，統一管理、監控與治理所有應用程式、智慧代理與工作流程。',
    },
    'Explore enterprise control': { 'zh-CN': '探索企业级管控', 'zh-TW': '探索企業級管控' },
    'Explore the product': { 'zh-CN': '探索产品', 'zh-TW': '探索產品' },
    'Firewall applied': { 'zh-CN': '已应用防火墙', 'zh-TW': '已套用防火牆' },
    'Internal only': { 'zh-CN': '仅内部', 'zh-TW': '僅內部' },
    'Meet the standards your auditors expect: SOC 2 Type 2, PCI DSS, ISO 27001, EU-U.S. DPF, HIPAA BAA, TISAX.': {
      'zh-CN': '满足审计人员期望的标准：SOC 2 Type 2、PCI DSS、ISO 27001、EU-U.S. DPF、HIPAA BAA、TISAX。',
      'zh-TW': '滿足稽核人員期望的標準：SOC 2 Type 2、PCI DSS、ISO 27001、EU-U.S. DPF、HIPAA BAA、TISAX。',
    },
    'Move as fast as your business demands, with over 10M deployments going live across the platform daily.': {
      'zh-CN': '按业务所需速度快速推进，平台每日上线超过 1000 万次部署。',
      'zh-TW': '依業務所需速度快速推進，平台每日上線超過 1000 萬次部署。',
    },
    'Our developers are happier, we get to market faster. Vercel lets us move with confidence.': {
      'zh-CN': '开发人员更舒心，上市速度更快。Vercel 让我们安心推进。',
      'zh-TW': '開發人員更滿意，上市速度更快。Vercel 讓我們安心推進。',
    },
    'Open private connections with VPC peering and pin traffic to dedicated static IPs through Secure Compute.': {
      'zh-CN': '通过 VPC 对等连接建立私有连接，并通过 Secure Compute 将流量固定到专用静态 IP。',
      'zh-TW': '透過 VPC 對等連線建立私有連線，並透過 Secure Compute 將流量固定至專用靜態 IP。',
    },
    'Premium support for when downtime isn’t an option': {
      'zh-CN': '停机不可接受时的高级支持',
      'zh-TW': '停機不可接受時的進階支援',
    },
    'Professional Services': { 'zh-CN': '专业服务', 'zh-TW': '專業服務' },
    'Protected deployments': { 'zh-CN': '受保护部署', 'zh-TW': '受保護部署' },
    'Requests every day': { 'zh-CN': '每日请求量', 'zh-TW': '每日請求量' },
    'Scrolling performance graph showing traffic and application metrics': {
      'zh-CN': '显示流量与应用指标的滚动性能图表',
      'zh-TW': '顯示流量與應用程式指標的捲動效能圖表',
    },
    'See exactly what happened: every action, every tool call, who initiated it, and what it returned is inspectable in Audit Logs.': {
      'zh-CN': '清晰掌握每一件事：每个操作、每次工具调用、发起者及返回值均可在审计日志中查看。',
      'zh-TW': '清晰掌握每一件事：每個操作、每次工具呼叫、發起者及回傳值均可在稽核日誌中檢視。',
    },
    'SSO enforced': { 'zh-CN': '已强制 SSO', 'zh-TW': '已強制 SSO' },
    'Start with an Enterprise trial': { 'zh-CN': '开始 Enterprise 试用', 'zh-TW': '開始 Enterprise 試用' },
    'Submit form': { 'zh-CN': '提交表单', 'zh-TW': '提交表單' },
    'Technical Account Manager': { 'zh-CN': '技术客户经理', 'zh-TW': '技術客戶經理' },
    'The enterprise platform for shipping agents and apps': {
      'zh-CN': '交付智能体与应用的企业级平台',
      'zh-TW': '交付智慧代理與應用程式的企業級平台',
    },
    'Threats mitigated daily': { 'zh-CN': '每日缓解威胁数', 'zh-TW': '每日緩解威脅數' },
    'We’ll give you a product trial and discuss your requirements.': {
      'zh-CN': '我们将提供产品试用并讨论你的需求。',
      'zh-TW': '我們將提供產品試用並討論你的需求。',
    },
    'An inbound lead qualification and research agent built with Next.js, AI SDK, Workflow SDK, and the Vercel Slack Adapter.': {
      'zh-CN': '使用 Next.js、AI SDK、Workflow SDK 与 Vercel Slack Adapter 构建的入站线索筛选与研究智能体。',
      'zh-TW': '使用 Next.js、AI SDK、Workflow SDK 與 Vercel Slack Adapter 建置的入站線索篩選與研究智慧代理。',
    },
    'Deploy Express backends using the Bun runtime.': {
      'zh-CN': '使用 Bun 运行时部署 Express 后端。',
      'zh-TW': '使用 Bun 執行階段部署 Express 後端。',
    },
    'Deploy Hono backends using the Bun runtime.': {
      'zh-CN': '使用 Bun 运行时部署 Hono 后端。',
      'zh-TW': '使用 Bun 執行階段部署 Hono 後端。',
    },
    'Easily create a portfolio with Next.js and Markdown.': {
      'zh-CN': '使用 Next.js 与 Markdown 轻松创建作品集。',
      'zh-TW': '使用 Next.js 與 Markdown 輕鬆建立作品集。',
    },
    'Jumpstart your app development process with pre-built solutions from Vercel and our community.': {
      'zh-CN': '使用 Vercel 与社区提供的预置方案，快速启动应用开发。',
      'zh-TW': '使用 Vercel 與社群提供的預設方案，快速啟動應用程式開發。',
    },
    'Portfolio Starter Kit': { 'zh-CN': '作品集入门套件', 'zh-TW': '作品集入門套件' },
    'Production-ready Shopify storefront on Next.js': {
      'zh-CN': '基于 Next.js 的可直接上线的 Shopify 店面',
      'zh-TW': '基於 Next.js 可直接上線的 Shopify 店面',
    },
    'Simple, powerful and flexible markdown-powered docs site. Built with Next.js.': {
      'zh-CN': '简洁、强大且灵活的 Markdown 驱动文档站点，基于 Next.js 构建。',
      'zh-TW': '簡潔、強大且彈性的 Markdown 驅動文件網站，基於 Next.js 建置。',
    },
    'Templates Gallery': { 'zh-CN': '模板库', 'zh-TW': '範本庫' },
    'This template creates a voice chat using Hume AI\'s Empathic Voice Interface.': {
      'zh-CN': '此模板使用 Hume AI 的 Empathic Voice Interface 创建语音聊天。',
      'zh-TW': '此範本使用 Hume AI 的 Empathic Voice Interface 建立語音聊天。',
    },
    'Three forms use Jev and AI SDK to route submissions by context.': {
      'zh-CN': '三个表单使用 Jev 与 AI SDK 按上下文路由提交内容。',
      'zh-TW': '三個表單使用 Jev 與 AI SDK 依上下文路由提交內容。',
    },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Enterprise Governance': { 'zh-CN': '企业级治理', 'zh-TW': '企業級治理' },
    'Enterprise Performance': { 'zh-CN': '企业级性能', 'zh-TW': '企業級效能' },
    'Enterprise Support': { 'zh-CN': '企业级支持', 'zh-TW': '企業級支援' },
    'Enterprise-grade compliance': { 'zh-CN': '企业级合规', 'zh-TW': '企業級合規' },
    '24/7/365 SLA response times': { 'zh-CN': '7×24×365 的 SLA 响应时限', 'zh-TW': '7×24×365 的 SLA 回應時限' },
    'built into every deployment': { 'zh-CN': '内置在每次部署中', 'zh-TW': '內建在每次部署中' },
    'Enterprise control,': { 'zh-CN': '企业级管控，', 'zh-TW': '企業級控管，' },
    'guardrails': { 'zh-CN': '护栏', 'zh-TW': '護欄' },
    'inherited': { 'zh-CN': '继承自', 'zh-TW': '繼承自' },
    'How can we help?': { 'zh-CN': '我们能帮你什么？', 'zh-TW': '我們能幫你什麼？' },
    'Software Engineering Manager': { 'zh-CN': '软件工程经理', 'zh-TW': '軟體工程經理' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'All Hobby features, plus:': { 'zh-CN': '包含全部 Hobby 功能，另有：', 'zh-TW': '包含全部 Hobby 功能，另有：' },
    'All Pro features, plus:': { 'zh-CN': '包含全部 Pro 功能，另有：', 'zh-TW': '包含全部 Pro 功能，另有：' },
    'Can I buy additional usage?': { 'zh-CN': '可以购买额外用量吗？', 'zh-TW': '可以購買額外用量嗎？' },
    'Can’t decide?': { 'zh-CN': '拿不定主意？', 'zh-TW': '拿不定主意？' },
    'Do cached responses affect usage?': { 'zh-CN': '缓存响应会影响用量吗？', 'zh-TW': '快取回應會影響用量嗎？' },
    'Do you offer custom invoicing?': { 'zh-CN': '是否提供自定义发票？', 'zh-TW': '是否提供自訂發票？' },
    'How does Vercel calculate usage?': { 'zh-CN': 'Vercel 如何计算用量？', 'zh-TW': 'Vercel 如何計算用量？' },
    'What is Flat Rate CDN?': { 'zh-CN': '什么是固定费率 CDN？', 'zh-TW': '什麼是固定費率 CDN？' },
    'Included in Flat Rate CDN': { 'zh-CN': '固定费率 CDN 已包含', 'zh-TW': '固定費率 CDN 已包含' },
    'Included usage at list price': { 'zh-CN': '按标价计入的用量', 'zh-TW': '按標價計入的用量' },
    'Peak hours': { 'zh-CN': '高峰时段', 'zh-TW': '尖峰時段' },
    'Recursion protection': { 'zh-CN': '递归防护', 'zh-TW': '遞迴防護' },
    'Hard spend limits': { 'zh-CN': '硬性支出上限', 'zh-TW': '硬性支出上限' },
    'TLS/SSL Encryption': { 'zh-CN': 'TLS/SSL 加密', 'zh-TW': 'TLS/SSL 加密' },
    'Build & Deploy': { 'zh-CN': '构建与部署', 'zh-TW': '建置與部署' },
    'The perfect starting place for your web app.': { 'zh-CN': '适合你的 Web 应用起步的完美起点。', 'zh-TW': '適合你的 Web 應用程式起步的完美起點。' },
    'Build, deploy, and scale AI features with secure inference, durable workflows, and intelligent assistance.': {
      'zh-CN': '借助安全推理、持久工作流与智能辅助，构建、部署并扩展 AI 功能。',
      'zh-TW': '藉由安全推論、持久工作流程與智慧輔助，建置、部署並擴展 AI 功能。',
    },
    'Full-stack and AI observability on Vercel to help monitor, trace, and debug.': {
      'zh-CN': 'Vercel 上的全栈与 AI 可观测性，帮你监控、追踪与调试。',
      'zh-TW': 'Vercel 上的全端與 AI 可觀測性，協助你監控、追蹤與偵錯。',
    },
    'Flat Rate CDN is an alternative to usage-based CDN billing available on Pro that provides teams with a predictable monthly bill and traffic spike protection. There are several advantages:': {
      'zh-CN': '固定费率 CDN 是 Pro 上按用量计费 CDN 的替代方案，为团队提供可预期的月度账单与流量尖峰防护。它有这些优势：',
      'zh-TW': '固定費率 CDN 是 Pro 上按用量計費 CDN 的替代方案，為團隊提供可預期的每月帳單與流量尖峰防護。它有這些優勢：',
    },
    "Over the past year, we've added features to the platform based on your feedback to help automatically prevent runaway spend, including": {
      'zh-CN': '过去一年，我们根据你的反馈为平台新增了多项功能，用于自动防止支出失控，包括',
      'zh-TW': '過去一年，我們根據你的回饋為平台新增了多項功能，用於自動防止支出失控，包括',
    },
    'Vercel Container Registry Image Storage': { 'zh-CN': 'Vercel 容器注册表镜像存储', 'zh-TW': 'Vercel 容器登錄檔映像儲存' },
    'Blob Storage Size': { 'zh-CN': 'Blob 存储容量', 'zh-TW': 'Blob 儲存容量' },
    'Blob Data Transfer': { 'zh-CN': 'Blob 数据传输', 'zh-TW': 'Blob 資料傳輸' },
    'Blob Simple Operations': { 'zh-CN': 'Blob 简单操作', 'zh-TW': 'Blob 簡易操作' },
    'Blob Advanced Operations': { 'zh-CN': 'Blob 高级操作', 'zh-TW': 'Blob 進階操作' },
    'Scale your app,': { 'zh-CN': '扩展你的应用，', 'zh-TW': '擴展你的應用程式，' },
    'control your costs': { 'zh-CN': '掌控你的成本', 'zh-TW': '掌控你的成本' },
    'first month': { 'zh-CN': '首月', 'zh-TW': '首月' },
    'About DeepSeek peak hours': { 'zh-CN': '关于 DeepSeek 高峰时段', 'zh-TW': '關於 DeepSeek 尖峰時段' },
    'Pro plan option': { 'zh-CN': 'Pro 套餐选项', 'zh-TW': 'Pro 方案選項' },
    'Token Pass tier': { 'zh-CN': 'Token Pass 档位', 'zh-TW': 'Token Pass 等級' },
    'Pro Holiday Bundle': { 'zh-CN': 'Pro 节日礼包', 'zh-TW': 'Pro 節日禮包' },
    'Vercel Directory': { 'zh-CN': 'Vercel 目录', 'zh-TW': 'Vercel 目錄' },
    'AI and agents are creating new ways in and making vulnerabilities easier to exploit. Shipping faster shouldn’t mean taking on more risk': {
      'zh-CN': 'AI 与智能体正在开辟新的入侵途径，也让漏洞更易被利用。更快的交付不该意味着承担更多风险',
      'zh-TW': 'AI 與智慧代理正在開闢新的入侵途徑，也讓漏洞更易被利用。更快的交付不該意味著承擔更多風險',
    },
    'Can I protect my deployments?': { 'zh-CN': '我可以保护自己的部署吗？', 'zh-TW': '我可以保護自己的部署嗎？' },
    'Does Vercel encrypt data?': { 'zh-CN': 'Vercel 会加密数据吗？', 'zh-TW': 'Vercel 會加密資料嗎？' },
    'Does Vercel provide infrastructure segregation?': { 'zh-CN': 'Vercel 是否提供基础设施隔离？', 'zh-TW': 'Vercel 是否提供基礎設施隔離？' },
    'Does Vercel use subprocessors?': { 'zh-CN': 'Vercel 是否使用子处理者？', 'zh-TW': 'Vercel 是否使用子處理者？' },
    'Is Vercel TISAX Compliant?': { 'zh-CN': 'Vercel 符合 TISAX 要求吗？', 'zh-TW': 'Vercel 符合 TISAX 要求嗎？' },
    'flagged a vulnerability:': { 'zh-CN': '标记了一处漏洞：', 'zh-TW': '標記了一處漏洞：' },
    'just fixed this': { 'zh-CN': '刚刚修复', 'zh-TW': '剛剛修復' },
  });
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  const cache = new Map(); // "源文本\0lang" -> 译文（仅缓存命中项）
  const CACHE_MAX = 5000; // 缓存上限，防止长时间浏览后无限增长
  let lowerEntries = null; // 小写 -> 词条对象（大小写不敏感查找）
  let ruleFirst = null; // 与 patterns 同序的首字符索引：字母 / '#' 数字 / '*' 通配
  function ensureLowerEntries() {
    if (lowerEntries) return;
    lowerEntries = new Map();
    const entries = ns.dictionary.entries || {};
    for (const src of Object.keys(entries)) {
      lowerEntries.set(src.toLowerCase(), entries[src]);
    }
  }
  function firstCharOf(re) {
    const s = re.source;
    if (!s.startsWith('^')) return '*';
    const rest = s.slice(1);
    if (/^[a-zA-Z]/.test(rest)) return rest[0].toLowerCase();
    if (/^\\d|^\(\\d/.test(rest)) return '#';
    return '*';
  }
  function ensureRuleFirst() {
    if (ruleFirst) return;
    const patterns = ns.dictionary.patterns || [];
    ruleFirst = patterns.map((p) => firstCharOf(p.test));
  }
  function monthNo(name) {
    const map = ns.dictionary.months;
    if (!map) return null;
    const key = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    return map[key] || null;
  }
  function fullMonthNo(name) {
    const map = ns.dictionary.monthsFull;
    if (!map) return null;
    const key = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    return map[key] || null;
  }
  function localizeDate(src, lang) {
    let m = src.match(
      /^([A-Za-z]{3})\s+(\d{1,2}),\s+(\d{1,2}:\d{2})\s*[-–]\s*([A-Za-z]{3})\s+(\d{1,2}),\s+(\d{1,2}:\d{2})$/
    );
    if (m) {
      const a = monthNo(m[1]);
      const b = monthNo(m[4]);
      if (a && b) return `${a}月${m[2]}日 ${m[3]} - ${b}月${m[5]}日 ${m[6]}`;
      return null;
    }
    m = src.match(/^([A-Za-z]{3})\s+(\d{1,2}),\s+(\d{1,2}:\d{2})$/);
    if (m) {
      const mo = monthNo(m[1]);
      return mo ? `${mo}月${m[2]}日 ${m[3]}` : null;
    }
    m = src.match(/^([A-Za-z]{3})\s+(\d{1,2}),\s+(\d{4})$/);
    if (m) {
      const mo = monthNo(m[1]);
      return mo ? `${m[3]}年${mo}月${m[2]}日` : null;
    }
    m = src.match(/^([A-Za-z]{3})\s+(\d{1,2})$/);
    if (m) {
      const mo = monthNo(m[1]);
      return mo ? `${mo}月${m[2]}日` : null;
    }
    m = src.match(/^([A-Za-z]+) (\d{4})$/);
    if (m) {
      const mo = fullMonthNo(m[1]);
      return mo ? `${m[2]}年${mo}月` : null;
    }
    return null;
  }
  ns.translator = {
    apiProvider: null,
    translate(text, lang) {
      if (!text || lang === 'en') return null;
      const src = text.trim().replace(/\s+/g, ' ');
      if (!src) return null;
      const key = src.toLowerCase();
      const cacheKey = src + '\u0000' + lang;
      if (cache.has(cacheKey)) return cache.get(cacheKey);
      let result = ns.userDict ? ns.userDict.lookup(key, lang) : null;
      if (result === null) {
        ensureLowerEntries();
        const entry = lowerEntries.get(key);
        if (entry && entry[lang]) result = entry[lang];
      }
      if (result === null) result = localizeDate(src, lang);
      if (result === null) {
        ensureRuleFirst();
        const patterns = ns.dictionary.patterns || [];
        const raw = src.charAt(0);
        const first = /[a-z]/i.test(raw) ? raw.toLowerCase() : /[0-9]/.test(raw) ? '#' : '*';
        for (let i = 0; i < patterns.length; i++) {
          const f = ruleFirst[i];
          if (f !== '*' && f !== first) continue;
          const p = patterns[i];
          if (p.test.test(src)) {
            const tpl = p[lang];
            if (tpl) result = src.replace(p.test, tpl);
            break;
          }
        }
      }
      if (result === null && ns.missLog) ns.missLog.add(src);
      if (result !== null) {
        if (cache.size >= CACHE_MAX) {
          let drop = Math.floor(CACHE_MAX * 0.2);
          for (const k of cache.keys()) {
            cache.delete(k);
            if (--drop <= 0) break;
          }
        }
        cache.set(cacheKey, result);
      }
      return result;
    },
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
    clearCache() {
      cache.clear();
      lowerEntries = null;
      ruleFirst = null;
    },
  };
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  const SKIP = ns.config.SKIP_SELECTORS;
  let skipSelector = ''; // 惰性拼接并缓存，避免每个文本节点重复 join
  let skipSelectorNoSelect = ''; // 同上，但排除 select（供 option 文案例外使用）
  const ATTR_FILTER = ['placeholder', 'title', 'aria-label', 'alt'];
  ns.scanner = {
    enabled: false,
    lang: ns.config.DEFAULT_LANG,
    originals: new WeakMap(), // Text 节点 -> { src, out }（用于还原与识别外部更新）
    _observer: null,
    _timer: null,
    _pending: new Set(),
    _isSkipped(node) {
      const el = node.parentElement;
      if (!el) return true;
      if (!skipSelector) skipSelector = SKIP.join(',');
      if (el.tagName === 'OPTION') {
        if (!skipSelectorNoSelect) {
          skipSelectorNoSelect = SKIP.filter((s) => s !== 'select').join(',');
        }
        return !!el.closest(skipSelectorNoSelect);
      }
      return !!el.closest(skipSelector);
    },
    _isTranslatable(node) {
      if (node.nodeType !== Node.TEXT_NODE) return false;
      const v = node.nodeValue;
      if (!v || !v.trim()) return false;
      if (ns.scanner._isSkipped(node)) return false;
      return true;
    },
    translateNode(node) {
      if (!ns.scanner._isTranslatable(node)) return;
      const original = node.nodeValue;
      const prev = ns.scanner.originals.get(node);
      if (prev && original === prev.out) return; // 仍是本脚本写入的译文，避免回环
      if (prev) ns.scanner.originals.delete(node); // 页面已改写，丢弃旧映射
      const trimmed = original.trim();
      const idx = original.indexOf(trimmed);
      const leading = original.slice(0, idx);
      const trailing = original.slice(idx + trimmed.length);
      const translated = ns.translator.translate(trimmed, ns.scanner.lang);
      if (translated === null || translated === trimmed) return;
      const output = leading + translated + trailing;
      ns.scanner.originals.set(node, { src: original, out: output });
      node.nodeValue = output;
    },
    restoreNode(node) {
      const rec = ns.scanner.originals.get(node);
      if (!rec) return;
      if (node.nodeValue === rec.out) node.nodeValue = rec.src;
      ns.scanner.originals.delete(node);
    },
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
    restoreSubtree(root) {
      if (!root) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) ns.scanner.restoreNode(node);
    },
    translateAll() {
      if (!document.body) return;
      ns.scanner.translateSubtree(document.body);
      ns.scanner.translateAttrs(document.body);
    },
    restoreAll() {
      if (!document.body) return;
      ns.scanner.restoreSubtree(document.body);
      ns.scanner.restoreAttrs(document.body);
    },
    applyState(state) {
      const enabled = !!state.enabled;
      const lang = state.lang || ns.config.DEFAULT_LANG;
      ns.scanner.restoreAll();
      ns.scanner._pending.clear(); // 旧语言下的待处理节点已失效
      ns.scanner.enabled = enabled;
      ns.scanner.lang = lang;
      if (enabled) ns.scanner.translateAll();
    },
    start() {
      if (ns.scanner._observer) return;
      ns.scanner._observer = new MutationObserver((records) => {
        for (const r of records) {
          if (r.type === 'characterData') ns.scanner._pending.add(r.target);
          else if (r.type === 'attributes') ns.scanner._pending.add(r.target);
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
        attributes: true,
        attributeFilter: ATTR_FILTER,
      });
    },
    _flush() {
      ns.scanner._timer = null;
      if (!ns.scanner.enabled) {
        ns.scanner._pending.clear();
        return;
      }
      for (const node of ns.scanner._pending) {
        if (node.nodeType === Node.TEXT_NODE) ns.scanner.translateNode(node);
        else {
          ns.scanner.translateSubtree(node);
          ns.scanner.translateAttrs(node);
        }
      }
      ns.scanner._pending.clear();
    },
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
((ns) => {
  'use strict';
  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  const ATTR_SKIP = 'code,pre,script,style,[contenteditable="true"],[data-vc-skip]';
  ns.scanner.attrOriginals = new WeakMap();
  function translateEl(el) {
    let store = ns.scanner.attrOriginals.get(el);
    for (const attr of ATTRS) {
      const value = el.getAttribute(attr);
      const rec = store && store[attr];
      if (rec && value === rec.out) continue; // 仍是本脚本写入的译文
      if (rec) {
        delete store[attr]; // 页面已改写，丢弃旧映射
        if (!Object.keys(store).length) store = null;
      }
      if (!value) continue;
      const trimmed = value.trim();
      if (!trimmed) continue;
      const translated = ns.translator.translate(trimmed, ns.scanner.lang);
      if (translated === null || translated === trimmed) continue;
      const idx = value.indexOf(trimmed);
      const out = value.slice(0, idx) + translated + value.slice(idx + trimmed.length);
      if (!store) store = {};
      store[attr] = { src: value, out };
      el.setAttribute(attr, out);
    }
    if (store) ns.scanner.attrOriginals.set(el, store);
    else ns.scanner.attrOriginals.delete(el);
  }
  ns.scanner.translateAttrs = function (root) {
    if (!root || !ns.scanner.enabled) return;
    const panelHost = ns.panel && ns.panel._host;
    const allowed = (el) => {
      if (panelHost && panelHost.contains(el)) return false;
      return !el.closest(ATTR_SKIP);
    };
    if (root.nodeType === 1 && allowed(root)) translateEl(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (el) => (allowed(el) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    });
    let el;
    while ((el = walker.nextNode())) translateEl(el);
  };
  ns.scanner.restoreAttrs = function (root) {
    if (!root) return;
    const restoreEl = (el) => {
      const store = ns.scanner.attrOriginals.get(el);
      if (!store) return;
      for (const attr of Object.keys(store)) {
        if (el.getAttribute(attr) === store[attr].out) {
          el.setAttribute(attr, store[attr].src);
        }
      }
      ns.scanner.attrOriginals.delete(el);
    };
    if (root.nodeType === 1) restoreEl(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
    let el;
    while ((el = walker.nextNode())) restoreEl(el);
  };
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
  ns.panelStore = {
    load() {
      const def = { enabled: true, lang: ns.config.DEFAULT_LANG, collapsed: false, pos: null };
      try {
        const raw = localStorage.getItem(ns.config.STORAGE_KEY);
        if (!raw) return def;
        const p = JSON.parse(raw);
        const lang = ns.config.LANGUAGES.some((l) => l.code === p.lang) ? p.lang : def.lang;
        const pos = p.pos && isNum(p.pos.x) && isNum(p.pos.y) ? { x: p.pos.x, y: p.pos.y } : null;
        return {
          enabled: typeof p.enabled === 'boolean' ? p.enabled : def.enabled,
          lang,
          collapsed: p.collapsed === true,
          pos,
        };
      } catch (e) {
        return def;
      }
    },
    save(s) {
      try {
        localStorage.setItem(ns.config.STORAGE_KEY, JSON.stringify(s));
      } catch (e) {
      }
    },
  };
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  ns.panelStyle = {
    host: 'position:fixed;right:16px;bottom:16px;box-sizing:border-box;width:244px;max-width:calc(100vw - 16px);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:12px;color:#ededed;background:#0a0a0a;border:1px solid #2b2b2b;border-radius:12px;box-shadow:0 10px 32px rgba(0,0,0,.42);padding:10px 10px 11px;display:flex;flex-direction:column;gap:9px',
    head: 'display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:grab;user-select:none;touch-action:none',
    title: 'font-weight:600;font-size:12px;letter-spacing:.2px;white-space:nowrap',
    controls: 'display:flex;align-items:center;gap:7px',
    collapse: 'width:20px;height:18px;padding:0;border:0;border-radius:4px;background:transparent;color:#8f8f8f;font-size:14px;line-height:18px;cursor:pointer',
    status: 'font-size:11px;color:#8f8f8f',
    switch: 'position:relative;display:inline-flex;align-items:center;cursor:pointer',
    track: 'position:relative;display:inline-block;width:30px;height:16px;border-radius:8px;background:#0070f3;transition:background .16s ease',
    knob: 'position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff;transition:transform .16s ease',
    toggle: 'position:absolute;top:0;left:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer',
    langGroup: 'display:flex;gap:2px;padding:2px;background:#151515;border:1px solid #262626;border-radius:8px',
    langBtn: 'flex:1 1 0;min-width:0;padding:6px 4px;border:0;border-radius:6px;background:transparent;color:#a3a3a3;font-family:inherit;font-size:12px;font-weight:500;line-height:1.2;white-space:nowrap;cursor:pointer;transition:background .16s ease,color .16s ease',
    dictRow: 'display:flex;align-items:center;gap:6px;padding-top:8px;border-top:1px solid #222',
    dictCount: 'flex:1 1 auto;min-width:0;font-size:11px;color:#8f8f8f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis',
    dictBtn: 'flex:0 0 auto;padding:4px 7px;border:1px solid #2f2f2f;border-radius:6px;background:#151515;color:#c7c7c7;font-family:inherit;font-size:11px;line-height:1.2;cursor:pointer',
    dictFile: 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none',
  };
  ns.panelIds = {
    head: 'vercel-cn-panel-head', title: 'vercel-cn-panel-title', controls: 'vercel-cn-panel-controls',
    collapse: 'vercel-cn-panel-collapse', status: 'vercel-cn-panel-status', switch: 'vercel-cn-panel-switch',
    toggle: 'vercel-cn-panel-toggle', track: 'vercel-cn-panel-track', knob: 'vercel-cn-panel-knob',
    langGroup: 'vercel-cn-panel-lang-group', langOption: 'vercel-cn-panel-lang-',
    dict: 'vercel-cn-panel-dict', dictCount: 'vercel-cn-panel-dict-count',
    dictImport: 'vercel-cn-panel-dict-import', dictExport: 'vercel-cn-panel-dict-export',
    dictClear: 'vercel-cn-panel-dict-clear', dictFile: 'vercel-cn-panel-dict-file',
    dictTodo: 'vercel-cn-panel-dict-todo',
  };
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  const M = 8; // 距视口边缘的最小间距
  let attached = false; // attach 幂等：避免重复 init 叠加多个 window 级监听
  function clamp(host) {
    if (!host.style.left) return;
    const w = host.offsetWidth;
    const h = host.offsetHeight;
    const x = Math.min(Math.max(M, parseFloat(host.style.left) || M), innerWidth - w - M);
    const y = Math.min(Math.max(M, parseFloat(host.style.top) || M), innerHeight - h - M);
    host.style.left = Math.max(M, x) + 'px';
    host.style.top = Math.max(M, y) + 'px';
  }
  function savePos(host) {
    const r = host.getBoundingClientRect();
    const s = ns.panel.getState();
    s.pos = { x: Math.round(r.left), y: Math.round(r.top) };
    ns.panelStore.save(s);
  }
  ns.panelMove = {
    clamp,
    savePos,
    applyPos(host, pos) {
      if (!pos) return;
      host.style.right = 'auto';
      host.style.bottom = 'auto';
      host.style.left = pos.x + 'px';
      host.style.top = pos.y + 'px';
      clamp(host);
    },
    attach(host, handle) {
      if (attached) return;
      attached = true;
      let sx = 0;
      let sy = 0;
      let ox = 0;
      let oy = 0;
      let on = false;
      const down = (e) => {
        if (e.button !== 0 || e.target.closest('button,input,label')) return;
        const r = host.getBoundingClientRect();
        host.style.right = 'auto';
        host.style.bottom = 'auto';
        host.style.left = r.left + 'px';
        host.style.top = r.top + 'px';
        sx = e.clientX;
        sy = e.clientY;
        ox = r.left;
        oy = r.top;
        on = true;
        handle.style.cursor = 'grabbing';
        e.preventDefault();
      };
      const move = (e) => {
        if (!on) return;
        host.style.left = ox + e.clientX - sx + 'px';
        host.style.top = oy + e.clientY - sy + 'px';
        clamp(host);
      };
      const up = () => {
        if (!on) return;
        on = false;
        handle.style.cursor = 'grab';
        savePos(host);
      };
      handle.addEventListener('pointerdown', down);
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
      let resizeTimer = null;
      window.addEventListener('resize', () => {
        clamp(host);
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => savePos(host), 200); // 连续改变窗口时只落盘一次
      });
    },
  };
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  const ID = ns.panelIds;
  const CSS = ns.panelStyle;
  const FILE_NAME = 'vercel-cn-user-dict.json';
  const TODO_NAME = 'vercel-cn-todo.json';
  function download(text, name) {
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }
  function el(tag, css, attrs) {
    const node = document.createElement(tag);
    if (css) node.style.cssText = css;
    if (attrs) {
      for (const key of Object.keys(attrs)) {
        if (key === 'text') node.textContent = attrs[key];
        else node.setAttribute(key, attrs[key]);
      }
    }
    return node;
  }
  function refreshPage() {
    ns.translator.clearCache();
    const state = ns.panel.getState();
    if (state) ns.scanner.applyState(state);
    ns.panelDict.renderCount();
  }
  ns.panelDict = {
    _ui: null,
    _timer: null,
    mount(host) {
      const row = el('div', CSS.dictRow, { id: ID.dict, 'data-vc-role': 'user-dict' });
      const count = el('span', CSS.dictCount, { id: ID.dictCount, text: '自定义词典 · 0 条' });
      const importBtn = el('button', CSS.dictBtn, {
        id: ID.dictImport,
        type: 'button',
        title: '导入 JSON 自定义词典',
        'aria-label': '导入自定义词典',
        text: '导入',
      });
      const exportBtn = el('button', CSS.dictBtn, {
        id: ID.dictExport,
        type: 'button',
        title: '导出当前自定义词典为 JSON',
        'aria-label': '导出自定义词典',
        text: '导出',
      });
      const clearBtn = el('button', CSS.dictBtn, {
        id: ID.dictClear,
        type: 'button',
        title: '清空自定义词典',
        'aria-label': '清空自定义词典',
        text: '清空',
      });
      const todoBtn = el('button', CSS.dictBtn, {
        id: ID.dictTodo,
        type: 'button',
        title: '导出本页未翻译文案为待补模板',
        'aria-label': '导出待补模板',
        text: '待补',
      });
      const file = el('input', CSS.dictFile, {
        id: ID.dictFile,
        type: 'file',
        accept: '.json,application/json',
        'aria-hidden': 'true',
        tabindex: '-1',
      });
      row.append(count, importBtn, exportBtn, todoBtn, clearBtn, file);
      host.appendChild(row);
      importBtn.addEventListener('click', () => file.click());
      file.addEventListener('change', () => {
        const picked = file.files && file.files[0];
        if (!picked) return;
        const reader = new FileReader();
        reader.onload = () => {
          const res = ns.userDict.importText(String(reader.result || ''));
          if (res.ok) {
            ns.panelDict.flash(`已导入 ${res.added} 条` + (res.skipped ? `（跳过 ${res.skipped}）` : ''));
            refreshPage();
          } else {
            ns.panelDict.flash('导入失败：' + res.error);
          }
          file.value = '';
        };
        reader.onerror = () => {
          ns.panelDict.flash('导入失败：读取文件出错');
          file.value = '';
        };
        reader.readAsText(picked);
      });
      exportBtn.addEventListener('click', () => {
        const text = ns.userDict.exportJson();
        try {
          download(text, FILE_NAME);
          ns.panelDict.flash('已导出 ' + ns.userDict.count() + ' 条');
        } catch (e) {
          ns.panelDict.flash('导出失败：' + e.message);
        }
      });
      todoBtn.addEventListener('click', () => {
        const miss = ns.missLog;
        if (!miss || !miss.count()) {
          ns.panelDict.flash('本页没有待补文案');
          return;
        }
        try {
          download(miss.template(), TODO_NAME);
          ns.panelDict.flash('已导出 ' + miss.count() + ' 条待补');
        } catch (e) {
          ns.panelDict.flash('导出失败：' + e.message);
        }
      });
      clearBtn.addEventListener('click', () => {
        if (!ns.userDict.count()) return;
        const ok = typeof window.confirm === 'function' ? window.confirm('清空自定义词典？清空后这些词条立即失效。') : true;
        if (!ok) return;
        ns.userDict.clear();
        ns.panelDict.flash('已清空');
        refreshPage();
      });
      ns.panelDict._ui = { row, count };
      ns.panelDict.renderCount();
      return row;
    },
    renderCount() {
      const ui = ns.panelDict._ui;
      if (!ui || ns.panelDict._timer) return;
      ui.count.textContent = `自定义词典 · ${ns.userDict.count()} 条`;
      ui.count.style.color = '#8f8f8f';
    },
    flash(msg) {
      const ui = ns.panelDict._ui;
      if (!ui) return;
      if (ns.panelDict._timer) clearTimeout(ns.panelDict._timer);
      ui.count.textContent = msg;
      ui.count.style.color = /失败/.test(msg) ? '#f5a623' : '#50a14f';
      ns.panelDict._timer = setTimeout(() => {
        ns.panelDict._timer = null;
        ns.panelDict.renderCount();
      }, 3000);
    },
    setCollapsed(collapsed) {
      const ui = ns.panelDict._ui;
      if (ui) ui.row.style.display = collapsed ? 'none' : 'flex';
    },
  };
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  const ID = ns.panelIds;
  const CSS = ns.panelStyle;
  function el(tag, css, attrs) {
    const node = document.createElement(tag);
    if (css) node.style.cssText = css;
    if (attrs) {
      for (const key of Object.keys(attrs)) {
        if (key === 'text') node.textContent = attrs[key];
        else node.setAttribute(key, attrs[key]);
      }
    }
    return node;
  }
  function buildPanel(state) {
    const host = el('div', CSS.host, {
      id: ns.config.PANEL_ID,
      role: 'region',
      'aria-label': 'Vercel 中文翻译控制面板',
      'data-vc-skip': '',
      'data-vc-role': 'control-panel',
    });
    host.style.zIndex = String(ns.config.PANEL_Z_INDEX);
    const title = el('span', CSS.title, { id: ID.title, text: 'Vercel 中文翻译' });
    const collapse = el('button', CSS.collapse, {
      id: ID.collapse,
      type: 'button',
      title: '收起面板',
      'aria-label': '收起面板',
      text: '−',
    });
    const status = el('span', CSS.status, { id: ID.status, text: '开启' });
    const track = el('span', CSS.track, { id: ID.track });
    const knob = el('span', CSS.knob, { id: ID.knob });
    const toggle = el('input', CSS.toggle, {
      id: ID.toggle,
      type: 'checkbox',
      'aria-label': '翻译开关',
      'data-vc-role': 'toggle',
    });
    const label = el('label', CSS.switch, { id: ID.switch });
    track.appendChild(knob);
    label.append(track, toggle);
    const controls = el('span', CSS.controls, { id: ID.controls });
    controls.append(collapse, status, label);
    const head = el('div', CSS.head, { id: ID.head });
    head.append(title, controls);
    const langGroup = el('div', CSS.langGroup, {
      id: ID.langGroup,
      role: 'group',
      'aria-label': '目标语言',
    });
    host.append(head, langGroup);
    ns.panel._ui = { host, head, title, controls, collapse, status, toggle, track, knob, langGroup };
    document.body.appendChild(host);
    toggle.addEventListener('change', () => {
      const s = ns.panel.getState();
      s.enabled = toggle.checked;
      ns.panel.setState(s);
    });
    collapse.addEventListener('click', (e) => {
      e.stopPropagation();
      ns.panel.setPrefs({ collapsed: !ns.panel.getState().collapsed });
    });
    ns.panel._buildLangButtons(langGroup);
    ns.panelDict.mount(host);
    ns.panelMove.applyPos(host, state.pos);
    ns.panelMove.attach(host, head);
    return host;
  }
  ns.panel = {
    _state: null,
    _host: null,
    _ui: null,
    getState() {
      return ns.panel._state;
    },
    init() {
      if (ns.panel._host || !document.body) return;
      ns.panel._state = ns.panelStore.load();
      ns.panel._host = buildPanel(ns.panel._state);
      ns.panel.apply(ns.panel._state);
    },
    setState(s) {
      ns.panel._state = s;
      ns.panelStore.save(s);
      ns.panel.apply(s);
    },
    setPrefs(patch) {
      const s = ns.panel.getState();
      Object.assign(s, patch);
      ns.panelStore.save(s);
      ns.panel._applyUi(s);
    },
    apply(s) {
      ns.scanner.applyState(s);
      ns.panel._applyUi(s);
    },
    _applyUi(s) {
      const ui = ns.panel._ui;
      if (!ui) return;
      ui.toggle.checked = s.enabled;
      ui.track.style.background = s.enabled ? '#0070f3' : '#3f3f3f';
      ui.knob.style.transform = s.enabled ? 'translateX(14px)' : 'translateX(0)';
      ui.status.textContent = s.enabled ? '开启' : '关闭';
      ui.status.style.color = s.enabled ? '#ededed' : '#8f8f8f';
      const collapsed = !!s.collapsed;
      ui.langGroup.style.display = collapsed ? 'none' : 'flex';
      ui.status.style.display = collapsed ? 'none' : 'inline';
      ui.title.textContent = collapsed ? 'Vercel 中译' : 'Vercel 中文翻译';
      ui.collapse.textContent = collapsed ? '+' : '−';
      const label = collapsed ? '展开面板' : '收起面板';
      ui.collapse.title = label;
      ui.collapse.setAttribute('aria-label', label);
      ui.host.style.width = collapsed ? 'auto' : ''; // 展开时回落到 CSS 宽度，避免与样式表重复写死 244px
      ns.panelDict.setCollapsed(collapsed);
      ns.panelMove.clamp(ui.host);
      ns.panel._renderLangButtons(s.lang);
    },
    _buildLangButtons(group) {
      group.textContent = '';
      for (const l of ns.config.LANGUAGES) {
        const b = el('button', CSS.langBtn, {
          id: ID.langOption + l.code.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          type: 'button',
          'data-lang': l.code,
          'data-vc-role': 'lang-option',
          text: l.label,
        });
        b.addEventListener('mouseenter', () => {
          if (b.dataset.active === '0') b.style.background = 'rgba(255,255,255,.07)';
        });
        b.addEventListener('mouseleave', () => {
          if (b.dataset.active === '0') b.style.background = 'transparent';
        });
        b.addEventListener('click', () => {
          const s = ns.panel.getState();
          s.lang = l.code;
          ns.panel.setState(s);
        });
        group.appendChild(b);
      }
    },
    _renderLangButtons(activeLang) {
      const ui = ns.panel._ui;
      if (!ui || !ui.langGroup) return;
      for (const b of ui.langGroup.querySelectorAll('button')) {
        const active = b.dataset.lang === activeLang;
        b.dataset.active = active ? '1' : '0';
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        b.style.background = active ? '#fafafa' : 'transparent';
        b.style.color = active ? '#0a0a0a' : '#a3a3a3';
        b.style.fontWeight = active ? '600' : '500';
      }
    },
  };
})((window.VercelCN = window.VercelCN || {}));
((ns) => {
  'use strict';
  function boot() {
    if (!document.body) {
      setTimeout(boot, 100);
      return;
    }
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
