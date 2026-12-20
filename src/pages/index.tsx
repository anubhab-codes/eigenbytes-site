import {useEffect, useRef, type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import mountPortfolio from '@site/src/components/PortfolioHome/interactions';

const title = 'Anubhab Ghosh | Identity & Platform Architect';
const description = 'Identity and AI platform architecture. Selected work, research, and engineering notes.';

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
        <link rel="stylesheet" href="/portfolio/style.css?v=editorial-11" />
        <link rel="stylesheet" href="/portfolio/portfolio.css?v=editorial-11" />
      </Head>
      <noscript>
        <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <div className="load-line" aria-hidden="true" />
      <div className="eb-editorial-home" ref={root}>
        <a className="skip" href="#about">Skip to content</a><div className="glow" aria-hidden="true"></div>
        <div className="frame" id="top">
        <header className="rail">
         <div>
          <div className="identity-heading">
           <div className="portrait"><img src="/portfolio/anubhab-portrait.jpg" alt="Portrait of Anubhab Ghosh" width="2048" height="1536" decoding="async" /></div>
           <div><h1><a href="#top">Anubhab Ghosh</a></h1>
           <p className="role">Identity &amp; Platform Architect · Deloitte USI</p></div>
          </div>
          <p className="intro">I design secure identity and AI platforms. I turn unclear problems into simple systems, then build the first version that proves they work.</p>
          <a className="rail-cta" href="mailto:anubhab.connect@outlook.com">Let’s talk <span aria-hidden="true">↗</span></a>
          <nav className="nav" aria-label="On this page">
           <a href="#about" aria-current="location">About</a>
           <a href="#experience">Experience</a>
           <a href="#problems-solved">Work</a>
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
          <p>Most identity and AI problems are not tool problems. They are about boundaries: who owns a decision, what data can move, and what happens when something fails. I make those boundaries clear, then design the simplest architecture that holds.</p>
          <p>At <strong>Deloitte</strong>, I lead identity and AI platform architecture for US financial services clients. I also build <button className="inline-open" data-open="orchestra">Orchestra</button>, which checks whether Azure agents match the use case a team approved.</p>
         </section>
         <section data-reveal="" className="section" id="experience" aria-labelledby="experience-title">
          <span id="journey" className="eb-legacy-home-anchor" aria-hidden="true" />
          <h2 className="section-title" id="experience-title">Experience</h2>
          <ol className="timeline rows">
           <li data-reveal="" className="entry"><span className="meta">2025 — Present<br />Deloitte USI</span><div><h3>Advisory Solution Manager, Identity &amp; AI Architecture</h3><p>Lead identity and AI platform architecture for US financial services clients.</p></div></li>
           <li data-reveal="" className="entry"><span className="meta">2022 — 2025<br />TCS</span><div><h3>IAM Solution Architect</h3><p>Owned IAM architecture across design, delivery, and operations for US and global media clients.</p></div></li>
           <li data-reveal="" className="entry"><span className="meta">2015 — 2022<br />TCS</span><div><h3>Identity Architect</h3><p>Built an identity governance platform for non-human identities at enterprise scale.</p></div></li>
           <li data-reveal="" className="entry"><span className="meta">2012 — 2015<br />TCS</span><div><h3>Full-Stack Developer</h3><p>Modernized enterprise publishing platforms from monoliths to services.</p></div></li>
          </ol>
          <a className="text-link" href="/resume">View full résumé</a>
         </section>
         <section data-reveal="" className="section" id="problems-solved" aria-labelledby="problems-title">
          <span id="problems" className="eb-legacy-home-anchor" aria-hidden="true" />
          <h2 className="section-title" id="problems-title">Selected work</h2>
          <ol className="rows">
           <li data-reveal="" className="entry project case-detail">
            <span className="case-visual">
             <img src="/portfolio/secure-map.svg" alt="Secure Enterprise AI Platform: two teams call a shared model through API Management while each team can read only its own data; cross-team reads are denied." width="360" height="460" loading="lazy" />
             <span className="case-hover" aria-hidden="true">↗</span>
            </span>
            <div className="case-copy">
             <div className="case-meta" aria-label="Architecture engagement. Enterprise AI program."><span>Architecture engagement</span><span>Enterprise AI program</span></div>
             <h3><button className="title-link" data-open="secure">Secure Enterprise AI Platform</button></h3>
             <p>Shared model access with separate team identities. Reviewers can prove an approved model call cannot reach another team’s data.</p>
             <div className="tags"><span>Azure</span><span>AI Gateway</span><span>Managed Identity</span></div>
             <a className="case-link" href="/work/secure-enterprise-ai-platform">View case study <span aria-hidden="true">→</span></a>
            </div>
           </li>
           <li data-reveal="" className="entry project case-detail">
            <span className="case-visual">
             <img src="/portfolio/identity-map.svg" alt="Containerizing Enterprise Identity Platforms: one reviewed release deploys web pods, task pods and data processing with separate resource boundaries while sharing a database with an explicit connection budget." width="360" height="460" loading="lazy" />
             <span className="case-hover" aria-hidden="true">↗</span>
            </span>
            <div className="case-copy">
             <div className="case-meta" aria-label="Development rollout. Platform modernization."><span>Development rollout</span><span>Platform modernization</span></div>
             <h3><button className="title-link" data-open="identity">Containerizing Enterprise Identity Platforms</button></h3>
             <p>Moved SailPoint IdentityIQ to OpenShift with isolated workloads, repeatable deploys, and capacity that holds at peak.</p>
             <div className="tags"><span>SailPoint IdentityIQ</span><span>OpenShift</span><span>CI/CD</span></div>
             <a className="case-link" href="/work/containerizing-enterprise-identity">View case study <span aria-hidden="true">→</span></a>
            </div>
           </li>
          </ol>
          <a className="text-link" href="/work">View all case studies</a>
         </section>
         <section data-reveal="" className="section" id="projects" aria-labelledby="projects-title">
          <span id="building" className="eb-legacy-home-anchor" aria-hidden="true" />
          <h2 className="section-title" id="projects-title">Projects</h2>
          <ol className="rows">
           <li data-reveal="" className="entry project project-detail">
            <img src="/portfolio/orchestra-map.svg" alt="Orchestra flow: an approved use case becomes agents and identities, runs in Azure, and is compared with cloud discovery to find matched or unmatched resources." width="360" height="420" loading="lazy" />
            <div className="project-copy">
             <div className="project-title-row"><span className="project-status">Working prototype</span><h3><button className="title-link" data-open="orchestra">Orchestra</button></h3></div>
             <p>Connects an approved AI use case to the agents actually running in Azure.</p>
             <ul className="project-points">
              <li><strong>One record.</strong> The use case, its agents, identities, and data stay together.</li>
              <li><strong>Two views.</strong> Cloud discovery is compared with the approval record.</li>
              <li><strong>One action.</strong> Unmatched agents are flagged for the owner to explain.</li>
             </ul>
             <div className="tags"><span>Azure</span><span>SSO</span><span>Compliance</span><span>Monitoring</span></div>
             <a className="project-link" href="/building#orchestra">Read the full project note <span aria-hidden="true">→</span></a>
            </div>
           </li>
           <li data-reveal="" className="entry project project-detail">
            <img src="/portfolio/nexus-map.svg" alt="Nexus Protocol flow: an agent sends a connection reference and action to a proxy, the Nexus Authority checks caller and user context, and a scoped downstream token is used only inside the proxy." width="360" height="420" loading="lazy" />
            <div className="project-copy">
             <div className="project-title-row"><span className="project-status">Architecture concept</span><h3><button className="title-link" data-open="nexus">Nexus Protocol</button></h3></div>
             <p>Explores how agents can request enterprise actions without holding downstream credentials.</p>
             <ul className="project-points">
              <li><strong>Separate identities.</strong> Agent-owned calls are distinct from delegated user access.</li>
              <li><strong>Scoped permission.</strong> Each action gets a short-lived permission, not a standing credential.</li>
              <li><strong>Contained tokens.</strong> The proxy holds the downstream token; the agent never sees it.</li>
             </ul>
             <div className="tags"><span>Agent Identity</span><span>Delegation</span><span>Policy</span><span>Short-lived Tokens</span></div>
             <a className="project-link" href="/building#nexus-protocol">Read the full project note <span aria-hidden="true">→</span></a>
            </div>
           </li>
          </ol>
         </section>
         <section data-reveal="" className="section" id="research" aria-labelledby="research-title">
          <span id="architecture" className="eb-legacy-home-anchor" aria-hidden="true" /><span id="perspectives" className="eb-legacy-home-anchor" aria-hidden="true" />
          <h2 className="section-title" id="research-title">Writing</h2>
          <ol className="rows writing">
           <li data-reveal="" className="entry"><span className="meta">2025 · Thesis</span><div><h3><a href="/publications/technical-papers/continuous-authentication">Multimodal Continuous Authentication</a></h3><p>How behaviour and physiology can keep authentication continuous after sign-in.</p></div></li>
           <li data-reveal="" className="entry"><span className="meta">Perspective</span><div><h3><a href="/perspectives/why-identity-must-be-foundational-to-agentic-ai">Why identity must be foundational to agentic AI</a></h3></div></li>
           <li data-reveal="" className="entry"><span className="meta">Perspective</span><div><h3><a href="/perspectives/why-enterprise-ai-governance-is-an-architecture-problem">Why enterprise AI governance is an architecture problem</a></h3></div></li>
          </ol>
          <a className="text-link" href="/library">Explore the engineering library</a>
         </section>
         <footer data-reveal="" className="foot"><p>Notes on identity, AI platforms, and the architecture that connects them.</p><a href="#top">Back to top</a></footer>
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
