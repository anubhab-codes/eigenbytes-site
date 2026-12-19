import {useEffect, useRef, type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import mountPortfolio from '@site/src/components/PortfolioHome/interactions';

const title = 'Anubhab Ghosh | Identity & Platform Architect';
const description = 'An architect who builds secure enterprise identity, platforms, and AI systems.';

export default function Home(): ReactNode {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => root.current ? mountPortfolio(root.current) : undefined, []);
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
        <link rel="stylesheet" href="/portfolio/style.css?v=editorial" />
        <link rel="stylesheet" href="/portfolio/portfolio.css?v=editorial" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion')}",
          }}
        />
      </Head>
      <noscript>
        <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <div className="eb-editorial-home" ref={root}>
        <a className="skip" href="#about">Skip to content</a><div className="glow" aria-hidden="true"></div>
        <div className="frame" id="top">
        <header className="rail">
         <div>
          <div className="identity-heading">
           <div className="portrait"><img src="/portfolio/anubhab-portrait.jpg" alt="Portrait of Anubhab Ghosh" width="2048" height="1536" decoding="async" /></div>
           <div><h1><a href="#top">Anubhab Ghosh</a></h1>
           <p className="role">Identity &amp; Platform Architect</p></div>
          </div>
          <p className="intro">I’m an architect who builds. I bring clarity to ambiguous problems and design for what comes next.</p>
          <nav className="nav" aria-label="On this page">
           <a href="#about" aria-current="location">About</a>
           <a href="#experience">Experience</a>
           <a href="#problems-solved">Problems Solved</a>
           <a href="#projects">Projects</a>
           <a href="#research">Writing</a>
          </nav>
         </div>
         <ul className="social" aria-label="Social links">
          <li><a href="https://github.com/anubhab-codes" aria-label="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.6a10.5 10.5 0 0 0-3.32 20.46c.53.1.72-.23.72-.5v-2.04c-2.92.63-3.53-1.24-3.53-1.24-.48-1.21-1.17-1.54-1.17-1.54-.95-.65.08-.64.08-.64 1.06.07 1.61 1.08 1.61 1.08.94 1.6 2.45 1.14 3.04.87.09-.68.36-1.14.66-1.41-2.33-.27-4.78-1.17-4.78-5.19 0-1.14.41-2.08 1.08-2.82-.11-.27-.47-1.33.1-2.78 0 0 .88-.28 2.89 1.08a10.17 10.17 0 0 1 5.26 0c2-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.51.1 2.78.67.74 1.08 1.68 1.08 2.82 0 4.03-2.45 4.92-4.79 5.18.38.33.71.96.71 1.94v2.99c0 .28.19.61.72.5A10.5 10.5 0 0 0 12 1.6Z"></path></svg></a></li>
          <li><a href="https://www.linkedin.com/in/anubhab-ghosh/" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 3h-17a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h17a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1ZM8.2 17.9H5.4v-9h2.8v9ZM6.8 7.7a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2Zm11.9 10.2h-2.8v-4.4c0-1 0-2.3-1.4-2.3s-1.7 1.1-1.7 2.2v4.5H10v-9h2.7v1.2h.1c.4-.7 1.3-1.4 2.6-1.4 2.9 0 3.3 1.9 3.3 4.3v4.9Z"></path></svg></a></li>
          <li><a href="mailto:anubhab.connect@outlook.com" aria-label="Email"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m4.5 7 7.5 6 7.5-6"></path></svg></a></li>
          <li><a href="/resume" aria-label="Résumé"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M7 3h7l4 4v13H6V4a1 1 0 0 1 1-1Z"></path><path d="M14 3v5h4M9 12h6m-6 4h6"></path></svg></a></li>
         </ul>
        </header>
        <main id="content">
         <section data-reveal="" className="section about" id="about" tabIndex={-1} aria-labelledby="about-title">
          <h2 className="section-title" id="about-title">About</h2>
          <p>When an engineering problem is ambiguous, I make it clear enough to act on. Then I build a solution that works today and leaves room for the next few changes, so the team doesn’t have to start over. I move fastest when the work involves <strong>identity, platforms, or AI</strong>.</p>
          <p>At <strong>Deloitte</strong>, I work on enterprise AI platforms and the security that makes them usable. One design choice I led: teams can share an AI model without giving their agents access to each other’s documents. I’m also building <button className="inline-open" data-open="orchestra">Orchestra</button> to help teams see whether the agents running in Azure match what they approved.</p>
         </section>
         <section data-reveal="" className="section" id="experience" aria-labelledby="experience-title">
          <span id="journey" className="eb-legacy-home-anchor" aria-hidden="true" />
          <h2 className="section-title" id="experience-title">Experience</h2>
          <ol className="timeline rows">
           <li data-reveal="" className="entry"><span className="meta">2025 — Present</span><div><h3>Security architecture and AI platform leadership · Deloitte</h3><p>Lead architecture work spanning secure enterprise AI platforms, workload identity, and engineering adoption. Design shared controls that platform teams can operate and application teams can build on.</p><div className="tags"><span>AI Architecture</span><span>AI Security</span><span>Azure</span></div></div></li>
           <li data-reveal="" className="entry"><span className="meta">2011 — 2024</span><div><h3>Enterprise identity and engineering modernization · TCS</h3><p>Worked across enterprise identity, governance, and platform modernization. Turned deployment runbooks and repeated identity changes into reproducible delivery patterns for engineering teams.</p><div className="tags"><span>Identity Governance</span><span>Platform Engineering</span><span>CI/CD</span></div></div></li>
          </ol>
          <a className="text-link" href="/resume">View full résumé</a>
         </section>
         <section data-reveal="" className="section" id="problems-solved" aria-labelledby="problems-title">
          <span id="problems" className="eb-legacy-home-anchor" aria-hidden="true" />
          <h2 className="section-title" id="problems-title">Problems Solved</h2>
          <ol className="rows">
           <li data-reveal="" className="entry project"><img src="/portfolio/secure.svg" alt="" width="144" height="82" loading="lazy" /><div><h3><button className="title-link" data-open="secure">Secure Enterprise AI Platform</button></h3><p>Shared model access with separate team data permissions. Reviewers could test that an allowed model call didn’t also grant cross-team retrieval.</p><div className="tags"><span>Azure</span><span>AI Gateway</span><span>Managed Identity</span></div></div></li>
           <li data-reveal="" className="entry project"><img src="/portfolio/identity.svg" alt="" width="144" height="82" loading="lazy" /><div><h3><button className="title-link" data-open="identity">Containerizing Enterprise Identity Platforms</button></h3><p>Moved SailPoint IdentityIQ onto OpenShift, with isolated workloads, repeatable development deploys, and scheduled capacity for predictable peaks.</p><div className="tags"><span>SailPoint IdentityIQ</span><span>OpenShift</span><span>CI/CD</span></div></div></li>
          </ol>
          <a className="text-link" href="/work">View all case studies</a>
         </section>
         <section data-reveal="" className="section" id="projects" aria-labelledby="projects-title">
          <span id="building" className="eb-legacy-home-anchor" aria-hidden="true" />
          <h2 className="section-title" id="projects-title">Projects</h2>
          <ol className="rows">
           <li data-reveal="" className="entry project"><img src="/portfolio/orchestra.svg" alt="" width="144" height="82" loading="lazy" /><div><h3><button className="title-link" data-open="orchestra">Orchestra</button></h3><p>A working prototype that connects the AI use case a team approved with the agents running in Azure.</p><div className="tags"><span>Working Prototype</span><span>AI Governance</span></div></div></li>
           <li data-reveal="" className="entry project"><img src="/portfolio/nexus.svg" alt="" width="144" height="82" loading="lazy" /><div><h3><button className="title-link" data-open="nexus">Nexus Protocol</button></h3><p>An architecture concept for agents to request specific actions without holding provider credentials or assuming a user’s identity.</p><div className="tags"><span>Architecture Concept</span><span>Agent Identity</span></div></div></li>
          </ol>
         </section>
         <section data-reveal="" className="section" id="research" aria-labelledby="research-title">
          <span id="architecture" className="eb-legacy-home-anchor" aria-hidden="true" /><span id="perspectives" className="eb-legacy-home-anchor" aria-hidden="true" />
          <h2 className="section-title" id="research-title">Research &amp; writing</h2>
          <ol className="rows writing">
           <li data-reveal="" className="entry"><span className="meta">2025 · Thesis</span><div><h3><a href="/publications/technical-papers/continuous-authentication">Multimodal Continuous Authentication</a></h3><p>How behavioural and physiological signals can support continuous authentication after sign-in.</p></div></li>
           <li data-reveal="" className="entry"><span className="meta">Perspective</span><div><h3><a href="/perspectives/why-identity-must-be-foundational-to-agentic-ai">Why identity must be foundational to agentic AI</a></h3></div></li>
           <li data-reveal="" className="entry"><span className="meta">Perspective</span><div><h3><a href="/perspectives/why-enterprise-ai-governance-is-an-architecture-problem">Why enterprise AI governance is an architecture problem</a></h3></div></li>
          </ol>
          <a className="text-link" href="/library">Explore the engineering library</a>
         </section>
         <footer data-reveal="" className="foot"><p>EigenBytes is my home for architecture work, research, and engineering notes.</p><a href="#top">Back to top</a></footer>
        </main>
        </div>
        <dialog className="detail" id="detail" aria-labelledby="detail-title">
         <div className="detail-top"><span className="eyebrow" id="detail-kind"></span><form method="dialog"><button className="close" aria-label="Close overview" autoFocus>Close <span aria-hidden="true">×</span></button></form></div>
         <header><h2 id="detail-title"></h2><p id="detail-lead"></p></header><div id="detail-body"></div>
        </dialog>
      </div>
    </>
  );
}
