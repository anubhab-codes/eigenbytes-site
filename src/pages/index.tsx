import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Layout from '@theme/Layout';
import Hero from '@site/src/components/Hero';
import SectionHeader from '@site/src/components/SectionHeader';
import CaseStudyGrid from '@site/src/components/CaseStudyGrid';
import BuildingGrid from '@site/src/components/BuildingGrid';
import ContactCTA from '@site/src/components/ContactCTA';
import Icon from '@site/src/components/Icon';

const reading = [
  {title: 'Engineering library', to: '/library'},
  {title: 'Research & publications', to: '/research'},
  {title: 'Architecture perspectives', to: '/perspectives'},
  {title: 'Templates & playbooks', to: '/templates'},
];

export default function Home(): ReactNode {
  useBrokenLinks().collectAnchor('problems');
  return (
    <Layout
      title="Anubhab Ghosh | AI, Identity & Platform Architect"
      description="Anubhab Ghosh leads the design of secure AI platforms and enterprise identity systems. Explore selected architecture work and current builds.">
      <main className="eb-home eb-portfolio">
        <Hero />

        <section className="eb-section" id="problems" aria-labelledby="selected-work">
          <div className="eb-container">
            <SectionHeader
              id="selected-work"
              eyebrow="01 / Case studies"
              title="Selected work"
              link="/work"
              linkLabel="All case studies"
            />
            <CaseStudyGrid featured />
          </div>
        </section>

        <section className="eb-section eb-section--alt" id="building" aria-labelledby="current-builds">
          <div className="eb-container">
            <SectionHeader id="current-builds" eyebrow="02 / In development" title="What I’m building" />
            <BuildingGrid />
          </div>
        </section>

        <section className="eb-section eb-portfolio-index" id="architecture" aria-labelledby="reading-index">
          <div className="eb-container">
            <SectionHeader id="reading-index" eyebrow="03 / Notes & references" title="From the library" />
            <ul className="eb-portfolio-index__links">
              {reading.map(({title, to}) => (
                <li key={to}>
                  <Link to={to}>{title}<Icon name="ArrowRight" size={14} /></Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ContactCTA />
      </main>
    </Layout>
  );
}
