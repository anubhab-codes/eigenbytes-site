import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Icon from './Icon';

export type DomainLink = {
  title: string;
  description: string;
  href: string;
  meta?: string;
};

export type DomainSection = {
  title: string;
  intro: string;
  links: DomainLink[];
};

export default function DomainPage({
  title,
  description,
  intro,
  sections,
}: {
  title: string;
  description: string;
  intro: string;
  sections: DomainSection[];
}): ReactNode {
  return (
    <Layout title={`${title} — Anubhab Ghosh`} description={description}>
      <main className="eb-domain-page">
        <div className="eb-container">
          <Link className="eb-back" to="/library">
            <Icon name="ArrowLeft" size={15} />
            Architecture &amp; Engineering
          </Link>

          <header className="eb-domain-page__hero">
            <span className="eb-eyebrow">Architecture domain</span>
            <h1>{title}</h1>
            <p>{intro}</p>
          </header>

          <div className="eb-domain-page__sections">
            {sections.map((section) => (
              <section className="eb-domain-section" key={section.title}>
                <div className="eb-domain-section__head">
                  <h2>{section.title}</h2>
                  <p>{section.intro}</p>
                </div>
                <div className="eb-domain-list">
                  {section.links.map((link) => (
                    <Link className="eb-domain-item" to={link.href} key={link.href}>
                      <div>
                        {link.meta ? <span className="eb-domain-item__meta">{link.meta}</span> : null}
                        <h3>{link.title}</h3>
                        <p>{link.description}</p>
                      </div>
                      <Icon name="ArrowRight" size={15} />
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
