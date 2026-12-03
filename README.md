# Vercel 中文翻译（Tampermonkey 油猴脚本）

将 https://vercel.com/ 的英文界面实时翻译为中文，支持简体中文 / 繁体中文 / 英文切换与翻译开关。

## 功能

- 覆盖静态渲染与动态加载的文本内容（`MutationObserver` 监听 + 增量翻译）
- 保持页面布局不被破坏（仅改写文本节点，跳过代码 / 输入框 / 富文本区域）
- 内置词典，离线、零依赖、零 CORS 请求
- 浮动控制面板：翻译开关 + 语言切换，偏好持久化到 `localStorage`
- 语言优先级：简体中文（默认）→ 繁体中文 → 英文

## 安装

1. 安装 Tampermonkey 浏览器扩展。
2. 构建脚本：

```bash
npm run build
```

3. 打开 Tampermonkey 管理面板 → 新建脚本，将 `dist/vercel-cn.user.js` 内容粘贴保存；或在 Tampermonkey 中选择「实用工具 → 从文件导入」。

> `@match` 已限定 `https://vercel.com/*` 与 `https://*.vercel.com/*`，仅在这些域名生效。

## 开发

```bash
npm run build   # 合并 src/ 模块 → dist/vercel-cn.user.js
npm run check   # 语法检查 + 词典完整性 + 翻译引擎抽样
```

## 目录结构

```
src/config.js       配置与常量（语言、存储键、跳过选择器）
src/dictionary.js   内置词典（静态词条 + 动态规则）
src/translator.js   翻译引擎（查询 / 缓存 / API 扩展点）
src/scanner.js      DOM 扫描与动态监听
src/panel.js        控制面板 UI 与持久化
src/main.js         主入口编排
scripts/build.mjs   打包脚本
scripts/check.mjs   校验脚本
```

## 扩展词典

编辑 `src/dictionary.js`：

- 精确词条：`entries` 对象中新增 `'原文': { 'zh-CN': '简体', 'zh-TW': '繁体' }`
- 动态规则：`patterns` 数组中新增 `{ test: /正则/, 'zh-CN': '模板', 'zh-TW': '模板' }`（模板用 `$1`/`$2` 占位）

修改后运行 `npm run check` 校验、`npm run build` 重新打包。

## 局限（见 docs/tasks.md 后续增强）

- 仅翻译文本节点，不翻译 `placeholder` / `title` / `aria-label` 等属性
- 词典未覆盖的文案保持英文原文（预留了 API 翻译扩展点，默认关闭）
