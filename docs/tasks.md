# Vercel 中文翻译油猴脚本 — 任务清单

> 本文档是本项目的**唯一任务来源**（single source of truth）。所有待办、进行中、已完成任务均在此维护；其他文档不维护第二份任务状态。
>
> 版本唯一权威来源：`package.json` 的 `version` 字段；构建脚本据此注入脚本头 `@version`。

## 项目概述

为 https://vercel.com/ 开发一款 Tampermonkey 油猴脚本，实现页面 UI 字符串的实时中文化翻译。

### 核心需求

1. 覆盖静态渲染与动态加载的文本内容
2. 保持页面布局不被破坏
3. 支持翻译开关
4. 支持语言切换（简体中文 / 繁体中文 / 英文）

### 技术方案

- 运行环境：Tampermonkey 油猴脚本（`@grant none`，单文件 `.user.js` 分发）
- 翻译来源：内置词典（英文 → 简体中文 / 繁体中文），离线、零 CORS、零依赖；预留 API 翻译扩展点
- 动态内容：`MutationObserver` 监听 DOM 变化，防抖后增量翻译新增文本节点
- 布局安全：仅改写 `Text.nodeValue`，跳过 `<script>/<style>/<input>/<textarea>/<code>/<pre>` 等；控制面板为 `position:fixed` 独立浮层，不进入页面布局流
- 持久化：`localStorage`（键 `vercel-cn:settings`），枚举校验
- 语言优先级：简体中文（默认）→ 繁体中文 → 英文

### 目录结构

```
src/config.js       配置与常量
src/dictionary.js   内置词典（静态词条 + 动态规则）
src/translator.js   翻译引擎（查询 / 缓存 / 扩展点）
src/scanner.js      DOM 扫描与动态监听
src/panel.js        控制面板 UI 与持久化
src/main.js         主入口编排
scripts/build.mjs   打包脚本（模块合并 → dist/vercel-cn.user.js）
scripts/check.mjs   校验脚本（词典完整性 + 语法检查）
```

## 任务清单

### 阶段一：项目骨架
- [x] T-01 配置与常量模块（`src/config.js`）
- [x] T-02 内置词典模块（`src/dictionary.js`）
- [x] T-03 翻译引擎模块（`src/translator.js`）

### 阶段二：核心翻译
- [x] T-04 DOM 扫描与动态监听模块（`src/scanner.js`）
- [x] T-05 控制面板 UI 模块（`src/panel.js`）
- [x] T-06 主入口编排（`src/main.js`）

### 阶段三：工程化与交付
- [x] T-07 打包脚本（`scripts/build.mjs`）
- [x] T-08 校验脚本（`scripts/check.mjs`）
- [x] T-09 项目配置（`package.json` / `.gitignore`）
- [x] T-10 使用文档（`README.md`）

### 阶段四：词典完善
- [x] T-11 词典按业务域拆分为多模块（解除单文件 200 行限制）
- [x] T-12 扩充导航 / 账号 / 团队角色词条
- [x] T-13 扩充项目 / 部署 / 域名 / 存储 / 环境变量词条
- [x] T-14 扩充通用操作 / 状态 / 账单 / 提示词条
- [x] T-15 扩充动态规则（更长的时间单位 / 数量短语）
- [x] T-16 同步构建与校验脚本的模块清单，更新文档

## 进度与状态

| 任务 | 状态 | 说明 |
|------|------|------|
| T-01 ~ T-10 | 已完成 | 全部模块已实现并通过 `npm run check` 校验 |
| T-11 ~ T-16 | 已完成 | 词典按业务域拆分为 4 个子模块，217 词条 / 12 规则，校验通过 |

## 后续增强（backlog，暂不实施）

- [ ] 属性翻译（`placeholder` / `title` / `aria-label` / `alt`）
- [ ] 外部翻译 API 兜底（未命中词典时）
- [ ] 词典在线更新 / 用户自定义词典
- [ ] 控制面板拖拽与位置记忆
