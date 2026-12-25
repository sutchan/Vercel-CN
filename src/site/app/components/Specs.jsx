/**
 * 展示页运行约束区块
 * path: src/site/app/components/Specs.jsx
 * version: 0.45.20
 */
const ROWS = [
  ['作用域', 'vercel.com / *.vercel.com', true],
  ['授权', '@grant none', true],
  ['改写范围', '文本节点 + 4 类展示属性', false],
  ['不翻译', '代码块 / 表单值 / 富文本', false],
  ['网络请求', '无（完全离线）', false],
  ['许可证', 'MIT', false],
];

export default function Specs() {
  return (
    <section id="specs">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="heading-specs">运行约束</h2>
          <p>边界写得越清楚，越不容易误伤你的页面。</p>
        </div>
        <div className="spec" id="spec-rows">
          {ROWS.map(([label, value, mono]) => (
            <div className="row" key={label}>
              <span>{label}</span>
              <b className={mono ? 'mono' : undefined}>{value}</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
