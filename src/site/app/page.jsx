/**
 * 展示页首页：组合静态区块与客户端交互组件
 * path: src/site/app/page.jsx
 * version: 0.45.20
 */
import SiteNav from './components/SiteNav.jsx';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import Shots from './components/Shots.jsx';
import InstallSteps from './components/InstallSteps.jsx';
import Specs from './components/Specs.jsx';
import Faq from './components/Faq.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import { getSiteFacts } from '../lib/site-facts.mjs';

export default async function HomePage() {
  const { version, entries, patterns } = await getSiteFacts();
  return (
    <>
      <a className="visually-hidden" href="#main">跳到正文</a>
      <SiteNav />
      <main id="main">
        <Hero version={version} entries={entries} patterns={patterns} />
        <Features entries={entries} />
        <Shots />
        <InstallSteps />
        <Specs />
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
