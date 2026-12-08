import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import CaseStudyGrid from '@site/src/components/CaseStudyGrid';
import Icon from '@site/src/components/Icon';
import {profile} from '@site/src/data/profile';

export default function WorkIndex(): ReactNode {
  return (
    <Layout
      title="Problems I&apos;ve worked on — Anubhab Ghosh"
      description="Anonymised architecture and engineering engagements across identity, platform engineering, AI architecture, and AI security.">
      <main className="eb-work">
        <div className="eb-container">
          <header className="eb-work__hero">
            <span className="eb-eyebrow">Problems I&apos;ve worked on</span>
            <h1 className="eb-work__title">Problems first. Technology second.</h1>
            <p className="eb-work__lead">
              Six anonymised engagements across identity, platform engineering, AI architecture, and
              AI security. Each one shows the problem, the thinking, the architecture, and the
              impact — without publishing client metrics.
            </p>
            <div className="eb-work__facts">
              <div>
                <b>6</b>
                <span>Case studies</span>
              </div>
              <div>
                <b>4</b>
                <span>Architecture domains</span>
              </div>
              <div>
                <b>Prod + R&amp;D</b>
                <span>Implementation and research</span>
              </div>
              <div>
                <b>US · UK</b>
                <span>Regulated environments</span>
              </div>
            </div>
          </header>

          <CaseStudyGrid />

          <div className="eb-work__cta">
            <div>
              <span className="eb-eyebrow">Next step</span>
              <h2>Bring me the problem that does not fit a playbook.</h2>
              <p>
                I work with teams that need an architect who can set direction, build the first
                version, and lead the people who take it to steady state.
              </p>
            </div>
            <div className="eb-work__actions">
              <a className="eb-btn eb-btn--primary" href={`mailto:${profile.email}`}>
                Start a conversation
                <Icon name="Mail" size={16} />
              </a>
              <Link className="eb-btn eb-btn--ghost" to="/resume">
                View résumé
                <Icon name="ArrowRight" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
