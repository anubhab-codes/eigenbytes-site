import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import {profile} from '@site/src/data/profile';
import Icon from '@site/src/components/Icon';

export default function Resume(): ReactNode {
  return (
    <Layout
      title="Résumé — Anubhab Ghosh"
      description="Résumé of Anubhab Ghosh, an architect, engineer and builder working across identity, platform engineering and AI.">
      <main className="eb-resume">
        <div className="eb-container">
          <header className="eb-resume__hero">
            <div className="eb-resume__hero-inner">
              <div>
                <div className="eb-resume__kicker">Résumé · {profile.specialty}</div>
                <h1 className="eb-resume__name">{profile.name}</h1>
                <p className="eb-resume__role">{profile.role} · {profile.specialty}</p>
                <p className="eb-resume__location">{profile.location}</p>
                <p className="eb-resume__contact">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  <span>·</span>
                  <a href={profile.links.linkedin}>linkedin.com/in/anubhab-ghosh</a>
                  <span>·</span>
                  <a href={profile.links.github}>github.com/anubhab-codes</a>
                </p>
                <div className="eb-resume__badges">
                  <span className="eb-chip eb-chip--accent">13+ years</span>
                  <span className="eb-chip">Architect</span>
                  <span className="eb-chip">Engineer</span>
                  <span className="eb-chip">Builder</span>
                  <span className="eb-chip">Identity · Platforms · AI</span>
                </div>
              </div>

              <div className="eb-resume__actions">
                <a
                  className="eb-btn eb-btn--primary"
                  href={profile.links.resumePdf}
                  download>
                  <Icon name="Download" size={16} />
                  Download PDF
                </a>
                <a className="eb-btn eb-btn--ghost" href={`mailto:${profile.email}`}>
                  <Icon name="Mail" size={16} />
                  Email
                </a>
                <a
                  className="eb-btn eb-btn--ghost"
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer">
                  LinkedIn
                  <Icon name="ArrowUpRight" size={15} />
                </a>
              </div>
            </div>
          </header>

          <div className="eb-resume__layout">
            <aside className="eb-resume__rail">
              <section className="eb-panel">
                <h2 className="eb-panel__title">Profile</h2>
                {profile.profileSummary.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </section>

              <section className="eb-panel">
                <h2 className="eb-panel__title">Core architecture areas</h2>
                <ul className="eb-fact-list">
                  {profile.coreAreas.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </section>

              <section className="eb-panel">
                <h2 className="eb-panel__title">Selected AI &amp; platform work</h2>
                <ul className="eb-fact-list">
                  {profile.aiWork.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="eb-panel">
                <h2 className="eb-panel__title">Education</h2>
                <ul className="eb-fact-list">
                  {profile.education.map((item) => (
                    <li key={item.degree}>
                      <b>{item.degree}</b> — {item.field}
                      <br />
                      {item.school}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="eb-panel">
                <h2 className="eb-panel__title">Recognition</h2>
                <ul className="eb-fact-list">
                  {profile.recognition.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </aside>

            <div className="eb-resume__main">
              <section className="eb-panel">
                <h2 className="eb-panel__title">Professional experience</h2>
                {profile.experienceDetail.map((role) => (
                  <article className="eb-role" key={`${role.role}-${role.period}`}>
                    <div className="eb-role__head">
                      <h3 className="eb-role__title">{role.role}</h3>
                      <span className="eb-role__time">{role.period}</span>
                    </div>
                    <p className="eb-role__org">
                      {role.org} · {role.context}
                    </p>
                    <ul className="eb-role__list">
                      {role.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </section>

              <blockquote className="eb-resume__quote">
                “{profile.quote.text}”
                <span>{profile.quote.caption}</span>
              </blockquote>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
