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
