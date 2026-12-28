import {useEffect, useRef, type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import HomeDiagram from '@site/src/components/HomeDiagram';

const title = 'Anubhab Ghosh | AI, Identity & Platform Architect';
const description = 'Anubhab Ghosh designs secure architecture for identity, AI and cloud systems.';

export default function Home(): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const root: HTMLDivElement = element;
    const sections = Array.from(root.querySelectorAll<HTMLElement>('main > section[id]:not(#contact)'));
    const navigation = Array.from(root.querySelectorAll<HTMLAnchorElement>('nav a'));
    let observer: IntersectionObserver | undefined;
    let frame = 0;
    function update() {
      const line = window.innerHeight * .35 + 1;
      let current = sections[0];
      for (const section of sections) if (section.getBoundingClientRect().top <= line) current = section;
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1];
      navigation.forEach(link => {
        if (link.hash === '#' + current?.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    function queue() {
      if (!frame) frame = window.requestAnimationFrame(() => { frame = 0; update(); });
    }
    function observe() {
      observer?.disconnect();
      if ('IntersectionObserver' in window) {
        const h = window.innerHeight;
        observer = new IntersectionObserver(queue, {
          rootMargin: `-${Math.round(h * .35)}px 0px -${Math.round(h * .60)}px 0px`,
          threshold: 0,
        });
        sections.forEach(section => observer?.observe(section));
      }
      queue();
    }
    function glow(event: PointerEvent) {
      root.dataset.glowActive = 'true';
      root.style.setProperty('--glow-x', event.clientX + 'px');
      root.style.setProperty('--glow-y', event.clientY + 'px');
    }
    const motion = window.matchMedia('(min-width: 961px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    function syncGlow() {
      window.removeEventListener('pointermove', glow);
      if (motion.matches) window.addEventListener('pointermove', glow, {passive: true});
      else delete root.dataset.glowActive;
    }
    syncGlow();
    motion.addEventListener('change', syncGlow);
    window.addEventListener('scroll', queue, {passive: true});
    window.addEventListener('resize', observe);
    observe(); update();

    return () => {
      observer?.disconnect();
      motion.removeEventListener('change', syncGlow);
      window.removeEventListener('pointermove', glow);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', observe);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="https://eigenbytes.com/" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://eigenbytes.com/" />
        <meta property="og:image" content="https://eigenbytes.com/img/og-default-compressed.png" />
      </Head>
      <div className="eb-amber-home" ref={ref}>

<a className="skip" href="#about">Skip to content</a>
<div className="glow" aria-hidden="true"></div>
<div className="home-frame" id="top">
  <header className="rail">
    <div className="rail-top">
      <h1><a href="#top">Anubhab Ghosh</a></h1>
      <p className="role">AI, Identity &amp; Platform Architect</p>
      <div className="intro-with-portrait">
        <p className="tagline">I design secure architecture for identity, AI and cloud systems.</p>
        <img className="portrait" src="/portfolio/editorial-v9/portrait-crop.jpg" alt="Portrait of Anubhab Ghosh" width="68" height="68" fetchPriority="high" />
      </div>
      <nav aria-label="On this page"><ul><li><a href="#about" aria-current="location"><span className="nav-line" aria-hidden="true"></span><span>About</span></a></li><li><a href="#work"><span className="nav-line" aria-hidden="true"></span><span>Selected work</span></a></li><li><a href="#experience"><span className="nav-line" aria-hidden="true"></span><span>Experience</span></a></li><li><a href="#projects"><span className="nav-line" aria-hidden="true"></span><span>Projects</span></a></li><li><a href="#writing"><span className="nav-line" aria-hidden="true"></span><span>Writing</span></a></li><li><a href="#library"><span className="nav-line" aria-hidden="true"></span><span>Library</span></a></li></ul></nav>
    </div>
    <div className="rail-bottom">
      <div className="button-group"><a className="button primary" href="mailto:anubhab.connect@outlook.com">Get in touch</a><a className="button secondary" href="/resume">Résumé</a></div>
      <ul className="social" aria-label="Social, contact and app links"><li><a className="icon-link" href="https://github.com/anubhab-codes" aria-label="GitHub" title="GitHub"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path fill="currentColor" stroke="none" d="M12 1.6a10.5 10.5 0 0 0-3.32 20.46c.53.1.72-.23.72-.5v-2.04c-2.92.63-3.53-1.24-3.53-1.24-.48-1.21-1.17-1.54-1.17-1.54-.95-.65.08-.64.08-.64 1.06.07 1.61 1.08 1.61 1.08.94 1.61 2.47 1.15 3.07.88.1-.68.36-1.15.67-1.41-2.33-.27-4.78-1.17-4.78-5.19 0-1.14.41-2.08 1.08-2.82-.11-.27-.47-1.33.1-2.78 0 0 .88-.28 2.89 1.08a10.17 10.17 0 0 1 5.26 0c2-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.51.1 2.78.67.74 1.08 1.68 1.08 2.82 0 4.03-2.45 4.92-4.79 5.18.38.33.71.96.71 1.94v2.99c0 .28.19.61.72.5A10.5 10.5 0 0 0 12 1.6Z" /></svg></a></li><li><a className="icon-link" href="https://www.linkedin.com/in/anubhab-ghosh/" aria-label="LinkedIn" title="LinkedIn"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path fill="currentColor" stroke="none" d="M20.5 3h-17a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h17a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1ZM8.2 17.9H5.4v-9h2.8v9ZM6.8 7.7a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2Zm11.9 10.2h-2.8v-4.4c0-1.4-.3-2.3-1.7-2.3s-1.7 1.1-1.7 2.3v4.4H9.7v-9h2.7v1.2c.5-.8 1.4-1.4 2.8-1.4 2.8 0 3.5 1.8 3.5 4.1Z" /></svg></a></li><li><a className="icon-link" href="mailto:anubhab.connect@outlook.com" aria-label="Email" title="Email"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4.5 7 7.5 6 7.5-6" /></svg></a></li>
        <li><a className="icon-link" href="/game-of-tokens/" aria-label="Play Game of Tokens web app" title="Game of Tokens · Play / install web app"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m3 8 5 4 4-7 4 7 5-4-2 10H5L3 8ZM6 21h12"/><path d="m12 12 2 2.5-2 2.5-2-2.5 2-2.5Z" fill="currentColor" stroke="none"/></svg></a></li>
        <li><a className="icon-link" href="https://github.com/anubhab-codes/context-window/releases/latest" aria-label="Game of Tokens Android APK downloads" title="Game of Tokens · Android APK / ZIP"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11a8 8 0 0 1 16 0H4Zm3-7-1.5-2M17 4l1.5-2"/><circle cx="8.5" cy="8.2" r=".85" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.2" r=".85" fill="currentColor" stroke="none"/><path d="M12 14v7m-3-3 3 3 3-3"/></svg></a></li></ul>
    </div>
  </header>
  <main className="home-main" id="content">
    <section id="about" aria-labelledby="about-title" tabIndex={-1}>
      <h2 className="section-heading" id="about-title">About</h2>
      <p className="about-lead">I am drawn to problems that are not yet well defined. I work to understand them precisely, then shape a design that is clear, deliberate and ready for what comes next.</p>
      <p>I am an Engineering Manager at <strong>Deloitte</strong>, leading identity and AI architecture for enterprise clients. My recent work includes the security architecture for an enterprise AI platform and the modernization of <a href="/work/containerizing-enterprise-identity">SailPoint IdentityIQ on OpenShift</a>.</p>
      <p>I began as a full-stack developer, so I design with implementation and operations in mind. Outside client work, I am designing <a href="/building#orchestra">Orchestra</a> and <a href="/building#nexus-protocol">Nexus Protocol</a>, and building small interactive experiments to study how AI systems behave.</p>
    </section>
    <section id="work" aria-labelledby="work-title">
      <span id="problems-solved" className="legacy-anchor" aria-hidden="true"></span><span id="problems" className="legacy-anchor" aria-hidden="true"></span>
      <h2 className="section-heading" id="work-title">Selected work</h2>
      <ul className="features"><li>
  <a className="feature-card" href="/work/secure-enterprise-ai-platform">
    <div className="diagram-frame"><HomeDiagram kind="secure" /></div>
    <div className="feature-copy"><p className="status">Architecture engagement</p>
      <h3>Secure Enterprise AI Platform <span className="arrow" aria-hidden="true">↗</span></h3><p className="description">Security architecture for a shared Azure AI platform with a large enterprise footprint. Model access is governed at a central gateway, while data permissions are enforced by the services that hold the data.</p><p className="tags" aria-label="Technologies">Azure AI Foundry · API Management · Entra ID</p>
    </div>
  </a>
</li><li>
  <a className="feature-card" href="/work/containerizing-enterprise-identity">
    <div className="diagram-frame"><HomeDiagram kind="identity" /></div>
    <div className="feature-copy"><p className="status">Architecture engagement</p>
      <h3>Containerizing Enterprise Identity Platforms <span className="arrow" aria-hidden="true">↗</span></h3><p className="description">Architecture for running SailPoint IdentityIQ on OpenShift across a large enterprise footprint. Workloads are separated, capacity is planned around the database, and releases follow a controlled, auditable path.</p><p className="tags" aria-label="Technologies">SailPoint IdentityIQ · OpenShift · CI/CD</p>
    </div>
  </a>
</li></ul>
      <a className="text-link" href="/work">View all case studies <span className="arrow" aria-hidden="true">→</span></a>
    </section>
    <section id="experience" aria-labelledby="experience-title">
      <span id="journey" className="legacy-anchor" aria-hidden="true"></span>
      <h2 className="section-heading" id="experience-title">Experience</h2>
      <ol className="rows"><li className="row experience-row"><p className="date">2025 – Present</p><div>
  <h3>Engineering Manager · Deloitte</h3><p className="description">Lead identity and AI architecture for enterprise clients. Designed the security architecture for an enterprise AI platform with a large footprint, and led the modernization of a large-scale identity platform.</p><p className="tags" aria-label="Technologies">Azure AI Foundry · Entra ID · IdentityIQ · OpenShift</p>
</div></li><li className="row experience-row"><p className="date">2022 – 2025</p><div>
  <h3>IAM Solution Architect · TCS</h3><p className="description">Designed identity governance solutions on SailPoint, Saviynt, Okta and Microsoft Entra, including platform migrations, application onboarding and cross-system integration.</p><p className="tags" aria-label="Technologies">Saviynt · Okta · Microsoft Entra</p>
</div></li><li className="row experience-row"><p className="date">2015 – 2022</p><div>
  <h3>Identity Architect · TCS</h3><p className="description">Architected a custom identity governance platform for non-human identities, built on event-driven lifecycle services and graph-based identity models. Presented the design at Oktane 2019.</p><p className="tags" aria-label="Technologies">Non-human Identity · Microservices · Graph Models</p>
</div></li><li className="row experience-row"><p className="date">2012 – 2015</p><div>
  <h3>Full-Stack Developer · TCS</h3><p className="description">Built and modernized enterprise Java applications, and helped move monolithic systems toward service-oriented architecture.</p><p className="tags" aria-label="Technologies">Java · Service-oriented Architecture</p>
</div></li></ol>
      <a className="text-link" href="/resume">View full résumé <span className="arrow" aria-hidden="true">→</span></a>
    </section>
    <section id="projects" aria-labelledby="projects-title">
      <span id="building" className="legacy-anchor" aria-hidden="true"></span>
      <h2 className="section-heading" id="projects-title">Projects</h2>
      <ul className="features"><li>
  <a className="feature-card" href="/building#orchestra">
    <div className="diagram-frame"><HomeDiagram kind="orchestra" /></div>
    <div className="feature-copy"><p className="status">Working prototype</p>
      <h3>Orchestra <span className="arrow" aria-hidden="true">↗</span></h3><p className="description">Connects approved AI use cases to the agents actually deployed in Azure, and brings any unaccounted-for agents forward for review.</p>
    </div>
  </a>
</li><li>
  <a className="feature-card" href="/building#nexus-protocol">
    <div className="diagram-frame"><HomeDiagram kind="nexus" /></div>
    <div className="feature-copy"><p className="status">Architecture concept</p>
      <h3>Nexus Protocol <span className="arrow" aria-hidden="true">↗</span></h3><p className="description">An identity-aware proxy for AI agents. It separates an agent&#x27;s own access from access delegated by a user, and keeps credentials outside the agent&#x27;s reach.</p>
    </div>
  </a>
</li></ul>
      <h3 className="subheading">More experiments</h3>
      <ul className="rows experiments">
        <li><a className="row experiment-row" href="https://anubhab-codes.github.io/ai-lab-hub/"><div><h3>AI Lab <span className="arrow" aria-hidden="true">↗</span></h3><p className="description">Interactive experiments that make AI memory, retrieval and tool use visible.</p></div></a></li>
        <li><a className="row experiment-row" href="https://anubhab-codes.github.io/ml-algorithms-playground/"><div><h3>ML Playground <span className="arrow" aria-hidden="true">↗</span></h3><p className="description">Twelve machine-learning demos. Adjust the data and watch each algorithm respond.</p></div></a></li>
      </ul>
    </section>
    <section id="writing" aria-labelledby="writing-title">
      <span id="research" className="legacy-anchor" aria-hidden="true"></span><span id="architecture" className="legacy-anchor" aria-hidden="true"></span><span id="perspectives" className="legacy-anchor" aria-hidden="true"></span>
      <h2 className="section-heading" id="writing-title">Writing &amp; talks</h2>
      <ul className="rows writing"><li><a className="row writing-row" href="/publications/technical-papers/continuous-authentication"><p className="date">2025 · Thesis</p><h3>Deep Learning–Enabled Multimodal Continuous Authentication <span className="arrow" aria-hidden="true">↗</span></h3></a></li><li className="row writing-row"><p className="date">2019 · Talk</p><h3>Custom identity governance with Okta and Microsoft Entra · Oktane </h3></li><li><a className="row writing-row" href="/perspectives/why-identity-must-be-foundational-to-agentic-ai"><p className="date">Perspective</p><h3>Why identity must be foundational to agentic AI <span className="arrow" aria-hidden="true">↗</span></h3></a></li><li><a className="row writing-row" href="/perspectives/why-enterprise-ai-governance-is-an-architecture-problem"><p className="date">Perspective</p><h3>Why enterprise AI governance is an architecture problem <span className="arrow" aria-hidden="true">↗</span></h3></a></li></ul>
    </section>
    <section id="library" aria-labelledby="library-title">
      <h2 className="section-heading" id="library-title">Library</h2>
      <p className="library-intro">A working collection of the patterns, guides and templates I return to, from architecture decisions down to code and infrastructure.</p>
      <ul className="library-grid"><li><a className="library-card" href="/library"><h3>Architecture</h3><p>Reference designs for identity, AI and platforms.</p><span className="explore">Explore <span className="arrow" aria-hidden="true">→</span></span></a></li><li><a className="library-card" href="/engineering/devops/foundations"><h3>Engineering guides</h3><p>Practical notes, from Linux to production platforms.</p><span className="explore">Explore <span className="arrow" aria-hidden="true">→</span></span></a></li><li><a className="library-card" href="/templates/problem-framing-canvas"><h3>Templates &amp; playbooks</h3><p>Starting points for designing, securing and operating systems.</p><span className="explore">Explore <span className="arrow" aria-hidden="true">→</span></span></a></li></ul>
    </section>
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Have a problem that is still taking shape?</h2>
      <p>I welcome conversations about identity, AI architecture and enterprise design.</p>
      <div className="button-group">
        <a className="button primary" href="mailto:anubhab.connect@outlook.com">anubhab.connect@outlook.com</a>
        <a className="button secondary" href="https://www.linkedin.com/in/anubhab-ghosh/">LinkedIn</a>
      </div>
    </section>
    <footer className="home-footer">© 2026 Anubhab Ghosh · Designed with care for clear, considered engineering. <a href="/byte-studio/">Off the clock</a></footer>
  </main>
</div>

      </div>
    </>
  );
}
