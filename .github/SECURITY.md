# 安全策略（Security Policy）

## 支持范围

本仓库交付物是单个 Tampermonkey 用户脚本（`dist/vercel-cn.user.js`），只做浏览器端 DOM 文案替换。仅最新发布版本获得安全修复。

| 版本 | 支持 |
|---|---|
| 最新 `VERSION`（0.45.x，当前 0.45.27） | ✅ |
| 更早版本 | ❌ 建议升级 |

> 表内版本号随每次发布人工核对：`0.45.x` 是范围表述、由发布流程维护，精确版本槽位由 `npm run version:check` 校验。

## 报告漏洞

请**不要**用公开 issue 报告安全问题。请通过以下任一方式私下联系维护者：

- GitHub 私信：[@sutchan](https://github.com/sutchan)
- 或在仓库 Security 标签页使用「Report a vulnerability」（私有安全公告）

请在报告中包含：

- 影响版本与浏览器 / Tampermonkey 版本
- 复现步骤、最小样例页面或截图
- 影响描述（例如：能否读取敏感数据、能否向第三方发送请求、能否越权改写页面）

## 本项目关注的安全边界

- 脚本 `@grant none`，不申请 GM_* 特权 API
- 只读写当前页面的文本节点与 `placeholder` / `title` / `aria-label` / `alt`
- 不发网络请求、不加载远程代码、不读取 Cookie 或登录凭据
- 持久化只用 `localStorage` 的 `vercel-cn:settings` 键

任何导致上述边界被突破的改动都视为安全问题。

## 响应时间

- 3 个工作日内确认收到
- 7 个工作日内给出初步评估与修复计划
- 修复发布后会在 Release 说明中致谢（如你同意署名）

## 不在范围内

- Vercel 平台自身的安全问题（请报告给 Vercel）
- 浏览器或 Tampermonkey 自身的漏洞
- 需受害者安装恶意脚本才能触发的场景
