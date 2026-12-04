/**
 * 术语一致性门禁：禁止在词典中出现的不统一写法
 * path: scripts/glossary.mjs
 *
 * 每项：field（检查的译文语言）、re（命中即报错）、fix（应改用的写法）。
 * 权威术语表见 docs/术语表.md，新增条目须先更新术语表再改词典。
 */
export const BANNED_TERMS = [
  // 繁体：Agent 统一用「智慧代理」，不用「智能體」
  { field: 'zh-TW', re: /智能體/, fix: '智慧代理' },
  // 繁体：Key 统一用「金鑰」，不用「密鑰」
  { field: 'zh-TW', re: /密鑰/, fix: '金鑰' },
  // 简体：Vercel Storage 的 Store 统一叫「存储库」，不简写成「存储」
  { field: 'zh-CN', re: /创建存储(?!库)/, fix: '创建存储库' },
  { field: 'zh-CN', re: /连接存储(?!库)/, fix: '连接存储库' },
  { field: 'zh-CN', re: /存储名称/, fix: '存储库名称' },
];
