import {useEffect, useRef, type ReactNode} from 'react';
import Head from '@docusaurus/Head';

const title = 'Anubhab Ghosh | AI, Identity & Platform Architect';
const description = 'Identity, AI and platform architecture. Selected work and projects by Anubhab Ghosh.';

export default function Home(): ReactNode {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const links = Array.from(element.querySelectorAll<HTMLAnchorElement>('nav a'));
    const sections = Array.from(element.querySelectorAll<HTMLElement>('main > section[id]'));
    let frame = 0;
    function active() {
      const threshold = Math.max(120, Math.min(160, window.innerHeight * .25));
      let index = 0;
      sections.forEach((section, i) => {
        if (section && section.getBoundingClientRect().top <= threshold) index = i;
      });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10) index = sections.length - 1;
      links.forEach(link => link.hash === '#' + sections[index]?.id ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'));
    }
    function scroll() {
      if (!frame) frame = window.requestAnimationFrame(() => {active(); frame = 0;});
    }
    function glow(event: PointerEvent) {
      element!.style.setProperty('--x', event.clientX + 'px');
      element!.style.setProperty('--y', event.clientY + 'px');
    }
    window.addEventListener('scroll', scroll, {passive:true});
    window.addEventListener('resize', active);
    const pointer = window.matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches;
    if (pointer) window.addEventListener('pointermove', glow, {passive:true});
    active();
    return () => {
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', active);
      if (pointer) window.removeEventListener('pointermove', glow);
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
        <link rel="stylesheet" href="/portfolio/editorial-v9/editorial.css?v=entrance-3" />
      </Head>
      <div className="eb-preview-home" ref={root}>
<a className="skip" href="#about">Skip to content</a><div className="glow" aria-hidden="true"></div><div className="frame" id="top">
        <header className="rail"><div className="identity"><h1><a href="#top">Anubhab Ghosh</a></h1><p className="role">AI, Identity &amp; Platform Architect</p><div className="intro-with-portrait"><p className="intro">I design and build secure platforms across identity, AI and cloud engineering.</p><img className="portrait" src="/portfolio/editorial-v9/portrait-crop.jpg" alt="Anubhab Ghosh" width="68" height="68" fetchPriority="high" /></div>
        <nav aria-label="On this page"><a href="#about" aria-current="location"><span></span>About</a><a href="#experience"><span></span>Experience</a><a href="#work"><span></span>Selected work</a><a href="#projects"><span></span>Projects</a><a href="#writing"><span></span>Writing</a><a href="#library"><span></span>Engineering library</a></nav></div><ul className="social" aria-label="Contact and profile links">
        <li><a href="https://github.com/anubhab-codes" aria-label="GitHub" title="GitHub"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path fill="currentColor" stroke="none" d="M12 1.6a10.5 10.5 0 0 0-3.32 20.46c.53.1.72-.23.72-.5v-2.04c-2.92.63-3.53-1.24-3.53-1.24-.48-1.21-1.17-1.54-1.17-1.54-.95-.65.08-.64.08-.64 1.06.07 1.61 1.08 1.61 1.08.94 1.6 2.45 1.08 3.04.87.09-.68.36-1.14.66-1.41-2.33-.27-4.78-1.17-4.78-5.19 0-1.14.41-2.08 1.08-2.82-.11-.27-.47-1.33.1-2.78 0 0 .88-.28 2.89 1.08a10.17 10.17 0 0 1 5.26 0c2-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.51.1 2.78.67.74 1.08 1.68 1.08 2.82 0 4.03-2.45 4.92-4.79 5.18.37.33.71.96.71 1.94v2.99c0 .28.19.61.72.5A10.5 10.5 0 0 0 12 1.6Z" /></svg></a></li>
        <li><a href="https://www.linkedin.com/in/anubhab-ghosh/" aria-label="LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path fill="currentColor" stroke="none" d="M20.5 3h-17a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h17a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1ZM8.2 17.9H5.4v-9h2.8v9ZM6.8 7.7a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2Zm11.9 10.2h-2.8v-4.4c0-1.4-.3-2.3-1.7-2.3s-1.7 1-1.7 2.3v4.4H9.7v-9h2.7v1.2c.5-.8 1.4-1.4 2.8-1.4 2.8 0 3.5 1.8 3.5 4.1Z" /></svg></a></li>
        <li><a href="mailto:anubhab.connect@outlook.com" aria-label="Email" title="Email"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4.5 7 7.5 6 7.5-6" /></svg></a></li>
        <li><a href="/resume.pdf" aria-label="Résumé PDF" title="Résumé PDF"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M7 3h7l4 4v13H6V4a1 1 0 0 1 1-1Z" /><path d="M14 3v5h4M9 12h6m-6 4h6" /></svg></a></li></ul></header>
        <nav className="mobile-section-nav" aria-label="On this page"><a href="#about" aria-current="location"><span></span>About</a><a href="#experience"><span></span>Experience</a><a href="#work"><span></span>Selected work</a><a href="#projects"><span></span>Projects</a><a href="#writing"><span></span>Writing</a><a href="#library"><span></span>Engineering library</a></nav>
        <main id="content">
        <section aria-labelledby="about-title" id="about" tabIndex={-1}><h2 id="about-title">About</h2><p>I like engineering problems that are not well defined yet. I enjoy finding clarity in the mess, designing a solution and building the first version that proves it works. What interests me most is creating systems that solve the problem now and are ready for what comes next.</p><p>Currently, I'm an Advisory Solution Manager at <strong>Deloitte USI</strong>, where I lead identity and AI platform architecture for financial-services clients. My recent work includes designing secure access to shared AI models and modernizing <a href="/work/containerizing-enterprise-identity">SailPoint IdentityIQ on OpenShift</a>. I care about how a system behaves when someone else has to operate it.</p><p>I started out as a software developer before moving into identity architecture. Outside client work, I'm building <a href="/building#orchestra">Orchestra</a> and exploring agent identity through <a href="/building#nexus-protocol">Nexus Protocol</a>. I also enjoy making <a href="https://anubhab-codes.github.io/ai-lab-hub/">small interactive experiments</a> that help me understand how AI systems work.</p></section>

        <section aria-labelledby="experience-title" id="experience"><span className="legacy-anchor" id="journey" aria-hidden="true"></span><h2 id="experience-title">Experience</h2><ol className="entries">
        <li className="entry experience"><div className="meta">2025 – Present</div><div><h3>Advisory Solution Manager · Deloitte USI</h3><p>Lead architecture and engineering for identity and AI platforms in financial services. Design access boundaries for shared model and data services, build AI-assisted migration analysis, and develop repeatable deployment patterns for IdentityIQ on OpenShift.</p><ul className="tags" aria-label="Skills">
        <li>Azure Foundry</li>
        <li>Azure API Management</li>
        <li>Managed Identity</li>
        <li>SailPoint IdentityIQ</li>
        <li>OpenShift</li>
        <li>AI-assisted analysis</li></ul></div></li>
        <li className="entry experience"><div className="meta">2022 – 2025</div><div><h3>IAM Solution Architect · TCS</h3><p>Designed and delivered identity platforms for global media and publishing clients using Saviynt, Okta and Microsoft Entra. Built services to extend platform capabilities and worked across engineering and operations to make identity change repeatable.</p><ul className="tags" aria-label="Skills">
        <li>Saviynt</li>
        <li>Okta</li>
        <li>Microsoft Entra</li>
        <li>Identity Governance</li>
        <li>Integration Services</li></ul></div></li>
        <li className="entry experience"><div className="meta">2015 – 2022</div><div><h3>Identity Architect · TCS</h3><p>Architected a custom identity governance platform for non-human identities. Designed event-driven lifecycle services, modeled identity relationships using graphs, and guided architecture and delivery across enterprise identity programs.</p><ul className="tags" aria-label="Skills">
        <li>Non-human Identity</li>
        <li>Microservices</li>
        <li>Event-driven Services</li>
        <li>Graph Models</li>
        <li>Access Controls</li></ul></div></li>
        <li className="entry experience"><div className="meta">2012 – 2015</div><div><h3>Full-Stack Developer · TCS</h3><p>Developed and modernized enterprise publishing applications. Built full-stack Java solutions and helped transition monolithic applications toward service-oriented architectures.</p><ul className="tags" aria-label="Skills">
        <li>Java</li>
        <li>Full-stack Development</li>
        <li>Service-oriented Architecture</li></ul></div></li></ol><a className="text-link" href="/resume.pdf">View Full <span className="link-ending">Résumé <span className="arrow" aria-hidden="true">↗</span></span></a></section>

        <section aria-labelledby="work-title" id="work"><span className="legacy-anchor" id="problems-solved" aria-hidden="true"></span><span className="legacy-anchor" id="problems" aria-hidden="true"></span><h2 id="work-title">Selected work</h2><ol className="entries">
        <li className="entry project"><img src="/portfolio/secure-map.svg" alt="" loading="lazy" /><div><div className="meta status">Architecture engagement</div><h3><a href="/work/secure-enterprise-ai-platform">Secure Enterprise AI <span className="link-ending">Platform <span className="arrow" aria-hidden="true">↗</span></span></a></h3><p>Architecture for a shared Azure AI platform where teams can use the same models without sharing their data. Model access is authorized at the gateway, with retrieval permissions checked independently by the underlying services.</p><ul className="tags" aria-label="Skills">
        <li>Azure Foundry</li>
        <li>API Management</li>
        <li>Managed Identity</li>
        <li>Data Authorization</li></ul></div></li>
        <li className="entry project"><img src="/portfolio/identity-map.svg" alt="" loading="lazy" /><div><div className="meta status">Development rollout</div><h3><a href="/work/containerizing-enterprise-identity">Containerizing Enterprise Identity <span className="link-ending">Platforms <span className="arrow" aria-hidden="true">↗</span></span></a></h3><p>Modernized SailPoint IdentityIQ on OpenShift by separating interactive and background workloads and planning capacity around the database. Delivered an automated development rollout, scheduled scaling and a runbook for repeatable setup.</p><ul className="tags" aria-label="Skills">
        <li>SailPoint IdentityIQ</li>
        <li>OpenShift</li>
        <li>CI/CD</li>
        <li>Persistent Storage</li></ul></div></li></ol><a className="text-link" href="/work">View all case <span className="link-ending">studies <span className="arrow" aria-hidden="true">↗</span></span></a></section>

        <section aria-labelledby="projects-title" id="projects"><span className="legacy-anchor" id="building" aria-hidden="true"></span><h2 id="projects-title">Projects</h2><ol className="entries">
        <li className="entry project"><img src="/portfolio/orchestra-map.svg" alt="" loading="lazy" /><div><div className="meta status">Working prototype</div><h3><a href="/building#orchestra"><span className="link-ending">Orchestra <span className="arrow" aria-hidden="true">↗</span></span></a></h3><p>An Azure-connected prototype that links approved AI use cases to deployed agents. It compares inventory and approval records, highlighting unmatched resources for an operator to investigate.</p><ul className="tags" aria-label="Skills">
        <li>Azure</li>
        <li>SSO</li>
        <li>Agent Governance</li>
        <li>Inventory &amp; Monitoring</li></ul></div></li>
        <li className="entry project"><img src="/portfolio/nexus-map.svg" alt="" loading="lazy" /><div><div className="meta status">Architecture concept</div><h3><a href="/building#nexus-protocol">Nexus <span className="link-ending">Protocol <span className="arrow" aria-hidden="true">↗</span></span></a></h3><p>A proposed identity-aware proxy for AI agents. It separates agent-owned access from delegated user access, keeps downstream credentials outside the agent and rejects denied requests without falling back to a privileged account.</p><ul className="tags" aria-label="Skills">
        <li>Agent Identity</li>
        <li>Delegated Access</li>
        <li>Policy Enforcement</li>
        <li>Short-lived Tokens</li></ul></div></li>
        <li className="entry project"><div className="lab-icon" aria-hidden="true"><svg viewBox="0 0 64 48"><path d="M12 24h14m12 0h14M32 6v12m0 12v12" /><circle cx="32" cy="24" r="7" /><circle cx="9" cy="24" r="3" /><circle cx="55" cy="24" r="3" /><circle cx="32" cy="6" r="3" /><circle cx="32" cy="42" r="3" /></svg></div><div><div className="meta status">Live demos</div><h3><a href="https://anubhab-codes.github.io/ai-lab-hub/">AI <span className="link-ending">Lab <span className="arrow" aria-hidden="true">↗</span></span></a></h3><p>A collection of interactive browser apps for understanding AI memory, retrieval and tool use. Designed to make the underlying mechanics visible rather than hide them behind a chatbot.</p><ul className="tags" aria-label="Skills">
        <li>React</li>
        <li>TypeScript</li>
        <li>RAG</li>
        <li>Agent Tools</li></ul></div></li>
        <li className="entry project"><div className="lab-icon" aria-hidden="true"><svg viewBox="0 0 64 48"><path d="M8 5v36h48M13 35L51 9" strokeDasharray="3 2" /><g fill="currentColor"><circle cx="17" cy="31" r="2" /><circle cx="24" cy="22" r="2" /><circle cx="30" cy="27" r="2" /><circle cx="38" cy="14" r="2" /><circle cx="48" cy="16" r="2" /></g></svg></div><div><div className="meta status">Live demos</div><h3><a href="https://anubhab-codes.github.io/ml-algorithms-playground/">ML <span className="link-ending">Playground <span className="arrow" aria-hidden="true">↗</span></span></a></h3><p>A hands-on collection of 12 machine-learning demos. Change the training data, adjust parameters and see algorithms respond in real time.</p><ul className="tags" aria-label="Skills">
        <li>Machine Learning</li>
        <li>TensorFlow.js</li>
        <li>TypeScript</li></ul></div></li></ol><a className="text-link" href="https://github.com/anubhab-codes">Explore the project <span className="link-ending">archive <span className="arrow" aria-hidden="true">↗</span></span></a></section>

        <section aria-labelledby="writing-title" id="writing"><span className="legacy-anchor" id="research" aria-hidden="true"></span><span className="legacy-anchor" id="architecture" aria-hidden="true"></span><span className="legacy-anchor" id="perspectives" aria-hidden="true"></span><h2 id="writing-title">Writing</h2><ol className="entries writing">
        <li className="entry thesis"><div className="meta">2025 · Thesis</div><div><h3><a href="/publications/technical-papers/continuous-authentication">Deep Learning–Enabled Multimodal Continuous <span className="link-ending">Authentication <span className="arrow" aria-hidden="true">↗</span></span></a></h3><p>My master’s research at IIT Patna explores how behavioral and biometric signals, combined with deep learning, can verify identity throughout an active session. I studied accuracy, usability and the trade-offs of deploying continuous authentication.</p></div></li>
        <li className="entry"><div className="meta">Perspective</div><h3><a href="/perspectives/why-identity-must-be-foundational-to-agentic-ai">Why identity must be foundational to agentic <span className="link-ending">AI <span className="arrow" aria-hidden="true">↗</span></span></a></h3></li>
        <li className="entry"><div className="meta">Perspective</div><h3><a href="/perspectives/why-enterprise-ai-governance-is-an-architecture-problem">Why enterprise AI governance is an architecture <span className="link-ending">problem <span className="arrow" aria-hidden="true">↗</span></span></a></h3></li></ol></section>

        <section id="library" aria-labelledby="library-title"><h2 id="library-title">Engineering library</h2><p className="library-intro">I keep an engineering library for the things I come back to: architecture patterns, implementation guides and templates I can use on the next problem. It’s a place to explore how systems work, from the design decisions down to the code and infrastructure.</p><ul className="library-groups">
        <li><h3>Architecture</h3><p>Patterns and reference designs for the systems I architect.</p><ul className="library-links">
        <li><a href="/library/platform-engineering">Platform engineering</a></li>
        <li><a href="/library/identity">Identity</a></li>
        <li><a href="/library/ai-architecture">AI architecture</a></li>
        <li><a href="/library/ai-security">AI security</a></li></ul></li>
        <li><h3>Engineering guides</h3><p>Practical notes that go from how servers work to running production platforms.</p><ul className="library-links">
        <li><a href="/engineering/devops/foundations">Linux &amp; networking</a></li>
        <li><a href="/engineering/devops/source-control">Git &amp; GitHub</a></li>
        <li><a href="/engineering/devops/containers">Containers</a></li>
        <li><a href="/engineering/devops/kubernetes">Kubernetes</a></li>
        <li><a href="/engineering/devops/platform-engineering">CI/CD &amp; GitOps</a></li>
        <li><a href="/engineering/devops/reference">Troubleshooting &amp; cheatsheets</a></li></ul></li>
        <li><h3>Templates &amp; playbooks</h3><p>Reusable starting points for designing, securing and operating systems.</p><ul className="library-links">
        <li><a href="/templates/problem-framing-canvas">Problem framing</a></li>
        <li><a href="/templates/architecture-decision-record">Architecture decisions</a></li>
        <li><a href="/templates/solution-design-document">Solution design</a></li>
        <li><a href="/templates/identity-migration-plan">Identity migration</a></li>
        <li><a href="/templates/threat-model">Threat modeling</a></li>
        <li><a href="/templates/operations-runbook">Operations runbook</a></li></ul></li></ul><a className="text-link" href="/library">Explore the full library</a></section>

        <footer>Built with care for clear, useful engineering. <a href="/byte-studio/">Off the clock</a>.</footer></main></div>
      </div>
    </>
  );
}
