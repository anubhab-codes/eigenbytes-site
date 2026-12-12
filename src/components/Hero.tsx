import Link from '@docusaurus/Link';
import {profile} from '@site/src/data/profile';
import Icon from './Icon';

function IdentityGraph() {
  return (
    <div className="eb-graph" aria-hidden="true">
      <div className="eb-graph__head">
        <span>identity.system / topology</span>
        <span className="eb-graph__lights">
          <i />
          <i />
          <i />
        </span>
      </div>

      <svg viewBox="0 0 480 300">
        <defs>
          <linearGradient id="ebEdge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <radialGradient id="ebCore" cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#5eead4" />
            <stop offset="100%" stopColor="#0e7c86" />
          </radialGradient>
        </defs>

        <g stroke="url(#ebEdge)" strokeWidth="1.4" opacity="0.55">
          <line x1="240" y1="150" x2="104" y2="86" />
          <line x1="240" y1="150" x2="376" y2="86" />
          <line x1="240" y1="150" x2="104" y2="216" />
          <line x1="240" y1="150" x2="376" y2="216" />
        </g>

        <g stroke="var(--eb-border-strong)" strokeWidth="1" strokeDasharray="4 5" opacity="0.8">
          <line x1="128" y1="78" x2="352" y2="78" />
          <line x1="128" y1="224" x2="352" y2="224" />
          <line x1="80" y1="110" x2="80" y2="192" />
          <line x1="400" y1="110" x2="400" y2="192" />
        </g>

        <g fill="var(--eb-surface)" stroke="var(--eb-border-strong)" strokeWidth="1.5">
          <circle cx="80" cy="78" r="26" />
          <circle cx="400" cy="78" r="26" />
          <circle cx="80" cy="224" r="26" />
          <circle cx="400" cy="224" r="26" />
        </g>

        <g fill="var(--eb-primary)" opacity="0.9">
          <circle cx="80" cy="78" r="5" />
          <circle cx="400" cy="78" r="5" />
          <circle cx="80" cy="224" r="5" />
          <circle cx="400" cy="224" r="5" />
        </g>

        <circle cx="240" cy="150" r="42" fill="var(--eb-primary-soft)" />
        <circle cx="240" cy="150" r="34" fill="url(#ebCore)" />
        <circle cx="240" cy="150" r="34" fill="none" stroke="var(--eb-teal-300)" strokeWidth="1" opacity="0.7" />

        <g fill="var(--eb-text)" fontFamily="var(--eb-font-mono)" fontSize="10" textAnchor="middle">
          <text x="80" y="118">Workforce</text>
          <text x="400" y="118">CIAM</text>
          <text x="80" y="264">Non-human</text>
          <text x="400" y="264">Access</text>
        </g>

        <g fill="var(--eb-surface-2)" fontFamily="var(--eb-font-mono)" fontSize="9" textAnchor="middle">
          <text x="240" y="147" fill="#04211d">IDENTITY</text>
          <text x="240" y="159" fill="#04211d" opacity="0.75">GRAPH</text>
        </g>

        <g fill="var(--eb-ember-500)">
          <circle cx="162" cy="150" r="3" />
          <circle cx="318" cy="150" r="3" />
          <circle cx="240" cy="64" r="3" />
          <circle cx="240" cy="236" r="3" />
        </g>
      </svg>

      <div className="eb-graph__caption">
        <span className="eb-graph__legend">
          <i /> governed
        </span>
        <span className="eb-graph__legend">
          <i className="amber" /> analyzed
        </span>
        <span>v2026</span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="eb-hero">
      <div className="eb-container eb-hero__grid">
        <div className="eb-hero__copy">
          <p className="eb-hero__kicker"><span>{profile.name}</span> · AI, Identity &amp; Platform Architect</p>
          <h1 className="eb-hero__statement">I lead the design of secure AI platforms and enterprise identity systems.</h1>
          <p className="eb-hero__sub">
            I design the controls that let teams share infrastructure without sharing access,
            and build the deployment paths that make those controls repeatable.
          </p>
          <div className="eb-portfolio-actions">
            <Link className="eb-btn eb-btn--primary" to="#problems">
              View selected work <Icon name="ArrowRight" size={16} />
            </Link>
            <Link className="eb-btn eb-btn--ghost" to="/resume">Résumé</Link>
          </div>
        </div>

        <div className="eb-hero__visual">
          <IdentityGraph />
          <span className="eb-hero__graph-mark" aria-hidden="true">
            <svg viewBox="0 0 72 36" width="72" height="36" fill="none">
              <path d="M10 18h52M36 18l16-12M36 18l16 12" stroke="currentColor" opacity=".6" />
              <circle cx="36" cy="18" r="7" fill="currentColor" />
              <circle cx="10" cy="18" r="3" fill="currentColor" />
              <circle cx="62" cy="18" r="3" fill="currentColor" />
              <circle cx="52" cy="6" r="2" fill="currentColor" />
              <circle cx="52" cy="30" r="2" fill="currentColor" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}
