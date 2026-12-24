import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {profile} from '@site/src/data/profile';
import Icon from '@site/src/components/Icon';

const skills = [
  {
    area: 'Identity',
    focus: 'Identity governance, access management, and lifecycle design',
    tools: 'SailPoint IdentityIQ, Saviynt, Okta, Microsoft Entra',
  },
  {
    area: 'Platform engineering',
    focus: 'Cloud platforms, workload isolation, and automated delivery',
    tools: 'Azure, AWS, OpenShift, Kubernetes, Terraform, Argo CD, GitHub Actions',
  },
  {
    area: 'AI architecture & security',
    focus: 'Model access, workload identity, and data isolation',
    tools: 'Azure Foundry, Azure API Management, Python, graph analytics',
  },
];

export default function Resume(): ReactNode {
  const portrait = useBaseUrl('/portfolio/editorial-v9/portrait-crop.jpg');
  const pdf = useBaseUrl(profile.links.resumePdf);
  const illustration = useBaseUrl('/img/resume-off-the-clock.png');
  const studio = useBaseUrl('/byte-studio/');

  return (
    <Layout
      title="Résumé — Anubhab Ghosh"
      description="Anubhab Ghosh’s experience, skills, and education in identity, platform engineering, and AI architecture."
      noFooter>
      <main className="eb-resume">
        <div className="eb-resume__grid">
          <div className="eb-resume__sidebar">
            <header className="eb-resume__identity">
              <div className="eb-resume__portrait">
                <img src={portrait} alt="Portrait of Anubhab Ghosh" width={448} height={448} fetchPriority="high" decoding="async" />
              </div>
              <div className="eb-resume__identity-text">
                <p className="eb-resume__eyebrow">Résumé</p>
                <h1>{profile.name}</h1>
                <p className="eb-resume__role">AI, Identity &amp; Platform Architect</p>
                <p className="eb-resume__location">{profile.location}</p>
              </div>
              <address className="eb-resume__contact">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <div>
                  <a href={profile.links.linkedin}>LinkedIn</a>
                  <a href={profile.links.github}>GitHub</a>
                </div>
              </address>
              <a className="eb-resume__download" href={pdf} download>
                <Icon name="Download" size={17} /> Download PDF
              </a>
            </header>
            <figure className="eb-resume__aside-art">
              <a href={studio} className="eb-resume__studio-link">
                <img src={illustration} alt="" width={560} height={315} loading="lazy" decoding="async" />
                <span>Play Byte Studio</span>
              </a>
              <figcaption>Off the clock.</figcaption>
            </figure>
          </div>

          <div className="eb-resume__content">
            <section className="eb-resume__section" aria-labelledby="resume-experience">
              <h2 id="resume-experience">Experience</h2>
              <ol className="eb-resume__timeline">
                {profile.experienceDetail.map((role) => (
                  <li className="eb-resume__entry" key={`${role.role}-${role.period}`}>
                    <span className="eb-resume__period">{role.period}</span>
                    <article>
                      <h3>{role.role}</h3>
                      <p className="eb-resume__org">{role.org}</p>
                      <ul className="eb-resume__points">
                        {role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                      </ul>
                    </article>
                  </li>
                ))}
              </ol>
            </section>

            <section className="eb-resume__section" aria-labelledby="resume-skills">
              <h2 id="resume-skills">Skills</h2>
              <dl className="eb-resume__skills">
                {skills.map(({area, focus, tools}) => (
                  <div className="eb-resume__skill" key={area}>
                    <dt>{area}</dt>
                    <dd>{focus}<span>{tools}</span></dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="eb-resume__section" aria-labelledby="resume-education">
              <h2 id="resume-education">Education</h2>
              <ul className="eb-resume__education">
                {profile.education.map(({degree, field, school}) => (
                  <li key={degree}>
                    <h3>{degree} · {field}</h3>
                    <p>{school}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
    </Layout>
  );
}
