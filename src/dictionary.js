/**
 * Vercel 中文翻译油猴脚本 — 内置词典模块
 * path: src/dictionary.js
 * version: 0.1.0
 *
 * 结构：
 *   entries  精确词条：英文原文 -> { 'zh-CN': 简体, 'zh-TW': 繁体 }
 *   patterns 动态规则：{ test: 正则, 'zh-CN': 模板, 'zh-TW': 模板 }（模板用 $1/$2 占位）
 * 繁体使用台湾用语习惯（設定/搜尋/複製/檔案/專案…）。
 */
((ns) => {
  'use strict';

  ns.dictionary = {
    entries: {
      // ── 导航 / 账号 ──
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

      // ── 项目概览 ──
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

      // ── 部署状态 ──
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

      // ── 通用操作 ──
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
      'Search': { 'zh-CN': '搜索', 'zh-TW': '搜尋' },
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

      // ── 状态 / 其他 ──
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
      'Add Member': { 'zh-CN': '添加成员', 'zh-TW': '新增成員' },
      'Invite': { 'zh-CN': '邀请', 'zh-TW': '邀請' },
      'Role': { 'zh-CN': '角色', 'zh-TW': '角色' },
      'Owner': { 'zh-CN': '所有者', 'zh-TW': '擁有者' },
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
      'New Project': { 'zh-CN': '新建项目', 'zh-TW': '新建專案' },
      'Import Git Repository': { 'zh-CN': '导入 Git 仓库', 'zh-TW': '匯入 Git 儲存庫' },
      'All': { 'zh-CN': '全部', 'zh-TW': '全部' },
    },

    patterns: [
      { test: /^just now$/i, 'zh-CN': '刚刚', 'zh-TW': '剛剛' },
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
    ],
  };
})((window.VercelCN = window.VercelCN || {}));
