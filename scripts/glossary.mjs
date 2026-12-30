/**
 * 术语一致性门禁：禁止在词典中出现的不统一写法
 * path: scripts/glossary.mjs
 * version: 0.45.27
 *
 * 每项：field（检查的译文语言）、re（命中即报错）、fix（应改用的写法）。
 * 权威术语表见 docs/术语表.md，新增条目须先更新术语表再改词典。
 *
 * 口径分三类，逐条对应 docs/术语表.md 的哪一节写在注释里：
 *   1) 繁体核心术语（「核心术语」表的备注列明确禁用写法）
 *   2) 繁体用词约定（「繁体用词约定」列出的台湾用词，左列大陆用词为禁用写法）
 *   3) 简体同源反向校验（繁体专有译名不得混入简体译文）
 * 只机械拦截「同一概念已有唯一指定写法」的词；含义随上下文变化、或两种写法在
 * 目标地区都合法的词（如繁「項目」作条目讲、繁「文件」作文档讲、繁「支持」「保存」）
 * 不入机械门禁，仍属人工约定，边界见 docs/术语表.md「机械门禁覆盖范围」。
 */
export const BANNED_TERMS = [
  // ── 1) 繁体核心术语 ──
  // 繁体：Agent 统一用「智慧代理」，不用「智能體」
  { field: 'zh-TW', re: /智能體/, fix: '智慧代理' },
  // 繁体：Key 统一用「金鑰」，不用「密鑰」
  { field: 'zh-TW', re: /密鑰/, fix: '金鑰' },
  // 繁体：Deployment 统一用「部署」，不用「佈署」
  { field: 'zh-TW', re: /佈署/, fix: '部署' },
  // 繁体：Account 统一用「帳戶」，不用「賬戶」
  { field: 'zh-TW', re: /賬戶/, fix: '帳戶' },
  // ── 2) 繁体用词约定 ──
  // 信息 → 資訊
  { field: 'zh-TW', re: /信息/, fix: '資訊' },
  // 数据 → 資料
  { field: 'zh-TW', re: /數據/, fix: '資料' },
  // 代码 → 程式碼
  { field: 'zh-TW', re: /代碼/, fix: '程式碼' },
  // 视频 → 影片
  { field: 'zh-TW', re: /視頻/, fix: '影片' },
  // 网络 → 網路
  { field: 'zh-TW', re: /網絡/, fix: '網路' },
  // 默认 → 預設
  { field: 'zh-TW', re: /默認/, fix: '預設' },
  // 加载 → 載入
  { field: 'zh-TW', re: /加載/, fix: '載入' },
  // 搜索 → 搜尋
  { field: 'zh-TW', re: /搜索/, fix: '搜尋' },
  // 设置 → 設定
  { field: 'zh-TW', re: /設置/, fix: '設定' },
  // 创建 → 建立
  { field: 'zh-TW', re: /創建/, fix: '建立' },
  // 用户 → 使用者；但 client 惯用「用戶端」是台湾合法写法，故排除「用戶端」
  { field: 'zh-TW', re: /用戶(?!端)/, fix: '使用者' },
  // ── 3) 简体：正向规则 + 繁体专有译名不得混入简体 ──
  // 简体：Vercel Storage 的 Store 统一叫「存储库」，不简写成「存储」
  { field: 'zh-CN', re: /创建存储(?!库)/, fix: '创建存储库' },
  { field: 'zh-CN', re: /连接存储(?!库)/, fix: '连接存储库' },
  { field: 'zh-CN', re: /存储名称/, fix: '存储库名称' },
  // 简体不出现繁体专有译名（Agency / 应用程式 / 权杖 / 网域 / 范本 / 快取 等）
  { field: 'zh-CN', re: /智慧代理/, fix: '智能体' },
  { field: 'zh-CN', re: /專案/, fix: '项目' },
  { field: 'zh-CN', re: /帳戶/, fix: '账户' },
  { field: 'zh-CN', re: /函式/, fix: '函数' },
  { field: 'zh-CN', re: /檔案/, fix: '文件' },
  { field: 'zh-CN', re: /網路/, fix: '网络' },
  { field: 'zh-CN', re: /權杖/, fix: '令牌' },
  { field: 'zh-CN', re: /網域/, fix: '域名' },
  { field: 'zh-CN', re: /範本/, fix: '模板' },
  { field: 'zh-CN', re: /快取/, fix: '缓存' },
  { field: 'zh-CN', re: /應用程式/, fix: '应用' },
  { field: 'zh-CN', re: /使用者/, fix: '用户' },
];
