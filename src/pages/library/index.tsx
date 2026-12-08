import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {domains} from '@site/src/data/domains';
import Icon from '@site/src/components/Icon';

export default function LibraryIndex(): ReactNode {
  return (
    <Layout
      title="Architecture & Engineering — Anubhab Ghosh"
      description="An architect's body of technical knowledge across platform engineering, identity, AI architecture and AI security.">
      <main className="eb-library-page">
        <div className="eb-container">
          <header className="eb-library-page__hero">
            <span className="eb-eyebrow">Architecture &amp; Engineering</span>
            <h1>The body of technical knowledge behind the work.</h1>
            <p>
              Four domains, organised the way I use them: architecture patterns, design decisions,
              reference architectures and technical deep dives. The engineering notes remain the
              underlying reference; this is the architectural view across them.
            </p>
          </header>

          <div className="eb-domains">
            {domains.map((domain) => (
              <Link className="eb-domain" to={`/library/${domain.slug}`} key={domain.slug}>
                <div className="eb-domain__icon">
                  <Icon name={domain.icon} size={20} />
                </div>
                <h3>{domain.title}</h3>
                <p>{domain.description}</p>
                <div className="eb-domain__topics">
                  <span>Architecture patterns</span>
                  <span>Design decisions</span>
                  <span>Reference architectures</span>
                  <span>Technical deep dives</span>
                </div>
                <span className="eb-domain__link">
                  Explore domain
                  <Icon name="ArrowRight" size={14} />
                </span>
              </Link>
            ))}
          </div>

          <div className="eb-library-page__note">
            <span>Technical reference</span>
            <p>
              Looking for the implementation-level notes? The{' '}
              <Link to="/engineering">engineering library</Link> holds the Linux, container,
              Kubernetes and platform engineering reference material.
            </p>
          </div>
        </div>
      </main>
    </Layout>
  );
}
