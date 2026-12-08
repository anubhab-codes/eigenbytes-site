import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import JourneyTimeline from '@site/src/components/JourneyTimeline';
import {profile} from '@site/src/data/profile';
import Icon from '@site/src/components/Icon';

export default function About(): ReactNode {
  return (
    <Layout
      title="About — Anubhab Ghosh"
      description="Anubhab Ghosh is an architect, engineer and builder working across identity, platform engineering and artificial intelligence.">
      <main className="eb-about-page">
        <div className="eb-container">
          <Link className="eb-back" to="/">
            <Icon name="ArrowLeft" size={15} />
            Home
          </Link>

          <header className="eb-about-page__hero">
            <span className="eb-eyebrow">About</span>
            <h1>Architect. Engineer. Builder.</h1>
            <p>
              I design and build enterprise platforms across identity, platform engineering and
              artificial intelligence. My work focuses on solving complex architectural problems
              and translating them into secure, scalable and operational solutions. I set technical
              direction, lead engineering teams, and stay hands-on enough to prove the architecture
              in code.
            </p>
            <div className="eb-about-page__links">
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
                <Icon name="ArrowUpRight" size={14} />
              </a>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
                GitHub
                <Icon name="ArrowUpRight" size={14} />
              </a>
              <Link to="/resume">
                Résumé
                <Icon name="ArrowRight" size={14} />
              </Link>
            </div>
          </header>

          <section className="eb-about-page__section">
            <h2>How I work</h2>
            <p>
              I start with the problem, not the platform. That means understanding who owns the
              outcome, what is fixed, what is negotiable, and where the real constraints sit. The
              architecture follows from those answers.
            </p>
            <p>
              I stay close to delivery. I prototype the first version, test the assumptions that
              matter, and work with engineering teams until the design is operable. The measure of
              an architecture is not the diagram. It is whether the system can be built, changed and
              supported by the people who inherit it.
            </p>
          </section>

          <section className="eb-about-page__section">
            <h2>Professional journey</h2>
            <JourneyTimeline />
          </section>

          <section className="eb-about-page__section">
            <h2>Focus</h2>
            <div className="eb-about-page__focus">
              {['Identity architecture', 'Platform engineering', 'AI architecture', 'AI security', 'Agent governance', 'Compliance intelligence'].map(
                (item) => (
                  <span className="eb-chip" key={item}>
                    {item}
                  </span>
                ),
              )}
            </div>
          </section>

          <section className="eb-about-page__personal">
            <div className="eb-about-page__personal-copy">
              <span className="eb-eyebrow">{profile.personal.eyebrow}</span>
              <h2>{profile.personal.title}</h2>
              <p>{profile.personal.body}</p>
              <p>{profile.personal.note}</p>
            </div>

            <aside className="eb-about-page__personal-note">
              <span className="eb-about-page__personal-label">Working principle</span>
              <blockquote>“{profile.quote.text}”</blockquote>
              <div className="eb-about-page__character">
                {profile.personal.character.map((word) => (
                  <span key={word}>{word}</span>
                ))}
              </div>
            </aside>
          </section>
        </div>
      </main>
    </Layout>
  );
}
