import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Mermaid from '@theme/Mermaid';
import {caseStudies} from '@site/src/data/caseStudies';
import {profile} from '@site/src/data/profile';
import Icon from './Icon';

type Study = (typeof caseStudies)[number];

export default function CaseStudyPage({study}: {study: Study}): ReactNode {
  const index = caseStudies.findIndex((item) => item.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <Layout title={`${study.title} — Anubhab Ghosh`} description={study.summary}>
      <main className="eb-case-page">
        <div className="eb-container">
          <Link className="eb-back" to="/work">
            <Icon name="ArrowLeft" size={15} />
            Problems I&apos;ve worked on
          </Link>

          <header className="eb-case-page__hero">
            <div className="eb-case-page__kicker-row">
              <span className="eb-case-page__kicker">{study.tags.join(' · ')}</span>
              <span className="eb-case-page__status">{study.status}</span>
            </div>
            <h1 className="eb-case-page__title">{study.title}</h1>
            <p className="eb-case-page__outcome">{study.summary}</p>

            <div className="eb-case-page__meta">
              <div>
                <span>Role</span>
                <b>{study.role}</b>
              </div>
              <div>
                <span>Period</span>
                <b>{study.period}</b>
              </div>
              <div>
                <span>Scope</span>
                <b>{study.scope}</b>
              </div>
            </div>
          </header>

          <div className="eb-case-page__layout">
            <article className="eb-case-page__body">
              {study.proof && (
                <div className="eb-portfolio-proof">
                  <p><strong>The decision:</strong> {study.proof.decision}</p>
                  <p><strong>What it enabled:</strong> {study.proof.outcome}</p>
                </div>
              )}
              <section>
                <h2>The problem</h2>
                <p>{study.problem}</p>
              </section>

              <section>
                <h2>The thought process</h2>
                {study.thoughtProcess.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>

              <section>
                <h2>The solution</h2>
                <ul>
                  {study.solution.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {study.diagram && (
                  <div className="eb-portfolio-diagram"><Mermaid value={study.diagram} /></div>
                )}
              </section>

              <section>
                <h2>{study.proof && study.status === 'Architecture engagement' ? 'How to verify the design' : 'The impact'}</h2>
                <ul>
                  {study.impact.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <aside className="eb-case-page__lesson">
                <span>What I took from it</span>
                <p>{study.lesson}</p>
              </aside>
            </article>

            <aside className="eb-case-page__rail">
              <div className="eb-case-page__panel">
                <span className="eb-case-page__label">Architecture &amp; engineering</span>
                <div className="eb-case-page__stack">
                  {study.stack.map((item) => (
                    <span className="eb-chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="eb-case-page__panel">
                <span className="eb-case-page__label">Next problem</span>
                <Link className="eb-case-page__next" to={`/work/${next.slug}`}>
                  {next.title}
                  <Icon name="ArrowRight" size={15} />
                </Link>
              </div>

              <div className="eb-case-page__panel eb-case-page__panel--cta">
                <span className="eb-case-page__label">Similar problem?</span>
                <p>Tell me what is at stake, what is fixed, and who owns the outcome.</p>
                <a className="eb-btn eb-btn--primary eb-btn--sm" href={`mailto:${profile.email}`}>
                  Let&apos;s talk
                  <Icon name="Mail" size={15} />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </Layout>
  );
}
