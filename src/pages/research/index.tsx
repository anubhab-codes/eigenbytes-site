import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {perspectives} from '@site/src/data/perspectives';
import Icon from '@site/src/components/Icon';

export default function Research(): ReactNode {
  return (
    <Layout
      title="Research & Publications — Anubhab Ghosh"
      description="Academic research and original perspectives on AI, identity, architecture and security.">
      <main className="eb-research-page">
        <div className="eb-container">
          <Link className="eb-back" to="/">
            <Icon name="ArrowLeft" size={15} />
            Home
          </Link>

          <header className="eb-research-page__hero">
            <span className="eb-eyebrow">Research &amp; Publications</span>
            <h1>Academic depth, applied to enterprise problems.</h1>
            <p>
              Research on continuous authentication and a body of original perspectives on AI
              governance, identity and architecture.
            </p>
          </header>

          <article className="eb-research-page__feature">
            <div className="eb-research-page__label">Academic research</div>
            <h2>Multimodal Continuous Authentication</h2>
            <p>
              Research at the intersection of artificial intelligence, biometrics and identity
              security. The work explores how behavioural and physiological signals can support
              continuous authentication without treating identity as a one-time checkpoint.
            </p>
            <p className="eb-research-page__meta">
              Master of Technology · Artificial Intelligence &amp; Machine Learning
            </p>
            <Link
              className="eb-btn eb-btn--primary"
              to="/publications/technical-papers/continuous-authentication">
              View research publication
              <Icon name="ArrowRight" size={15} />
            </Link>
          </article>

          <section className="eb-research-page__perspectives">
            <div className="eb-research-page__section-head">
              <span className="eb-eyebrow">Architecture Perspectives</span>
              <h2>Original thinking on the problems behind the technology.</h2>
            </div>
            <div className="eb-perspectives">
              {perspectives.map((perspective) => (
                <Link
                  className="eb-perspective"
                  to={`/perspectives/${perspective.slug}`}
                  key={perspective.slug}>
                  <div className="eb-perspective__top">
                    <span>{perspective.readTime}</span>
                  </div>
                  <h3>{perspective.title}</h3>
                  <p>{perspective.description}</p>
                  <span className="eb-perspective__link">
                    Read perspective
                    <Icon name="ArrowRight" size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
}
