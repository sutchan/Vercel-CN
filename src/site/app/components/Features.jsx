/**
 * 展示页功能卡片区块
 * path: src/site/app/components/Features.jsx
 * version: 0.45.20
 */
const ITEMS = [
  { ico: '⟳', title: '实时跟随页面', body: '监听 DOM 新增节点、文本改写与四类展示属性，页面动态渲染的新内容同样会被翻译。' },
  { ico: '⌘', title: '整句级词典', body: 'ENTRIES 条离线词条按业务域组织，长句整段收录，不拆半句；术语以独立术语表为唯一口径。' },
  { ico: '↺', title: '完全可逆', body: '关闭开关或切回 English，逐字还原原文与 placeholder / title / aria-label / alt，不残留中文。' },
  { ico: '◈', title: '不碰代码与表单', body: '跳过代码块、pre、输入框与富文本，只翻译界面文案，日志与命令始终可直接复制。' },
  { ico: '⏻', title: '零网络请求', body: '词条内置在脚本中，不请求接口、不上报页面内容、不读取登录态数据，离线也能用。' },
  { ico: '◎', title: '中文控制面板', body: '右下角浮动面板：一键开关、简繁切换、拖动与收起，位置与偏好本地记住。' },
];

export default function Features({ entries }) {
  return (
    <section id="features">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="heading-features">为什么用它</h2>
          <p>为「每天都要看英文控制台」的人设计：翻译要准、要可逆、要不打扰。</p>
        </div>
        <div className="cards" id="feature-cards">
          {ITEMS.map((item) => (
            <article className="card" key={item.title}>
              <div className="ico">{item.ico}</div>
              <h3>{item.title}</h3>
              <p>{item.body.replace('ENTRIES', String(entries))}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
