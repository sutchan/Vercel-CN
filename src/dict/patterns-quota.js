/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：额度与起价句动态规则
 * path: src/dict/patterns-quota.js
 * version: 0.47.7
 *
 * 定价页把额度与单价写成成列的短句（`Up to 10`、`Up to 250`、`Starting at $0.05 per 1K`…），
 * 数量随套餐调整而变，逐条列举必然滞后，改用两条规则统一处理：
 *   `Up to N`              → 最多 N
 *   `Starting at $X per K` → 每 K 起价 $X（K 为 1K / 1M / 1B 这类总量单位，原样保留）
 * 数字与货币原样保留，只译结构词，避免把金额或单位算错。
 * 注意模板里的 `$$$1`：`$$` 是字面 `$`（`String.replace` 的转义），紧跟的 `$1` 才是分组引用；
 * 写成 `$$1` 会被解析成「字面 $ + 字符 1」，金额直接退化成 `$1`（2027-01-02 被抽样用例拦下）。
 */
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
    // Analytics 文档：`$20 trial credit`，金额随套餐调整
    {
      test: /^\$([\d.,]+) trial credit$/,
      'zh-CN': '$$$1 试用额度',
      'zh-TW': '$$$1 試用額度',
    },
  ]);
})((window.VercelCN = window.VercelCN || {}));
