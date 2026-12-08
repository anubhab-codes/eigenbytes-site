import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Hero from '@site/src/components/Hero';
import SectionHeader from '@site/src/components/SectionHeader';
import Reveal from '@site/src/components/Reveal';
import CaseStudyGrid from '@site/src/components/CaseStudyGrid';
import DomainGrid from '@site/src/components/DomainGrid';
import BuildingGrid from '@site/src/components/BuildingGrid';
import ResearchFeature from '@site/src/components/ResearchFeature';
import PerspectiveGrid from '@site/src/components/PerspectiveGrid';
import JourneyTimeline from '@site/src/components/JourneyTimeline';
import ContactCTA from '@site/src/components/ContactCTA';
import Icon from '@site/src/components/Icon';

export default function Home(): ReactNode {
  return (
    <Layout
      title="Anubhab Ghosh — Architect. Engineer. Builder."
      description="Anubhab Ghosh designs and builds enterprise platforms across identity, platform engineering and artificial intelligence.">
      <main className="eb-home">
        <Hero />

        <section className="eb-section" id="problems">
          <div className="eb-container">
            <Reveal>
              <SectionHeader
                eyebrow="01 — Problems I've worked on"
                title="Problems I've worked on"
                lead="Experience and architectural credibility."
                link="/work"
                linkLabel="All six problems"
              />
            </Reveal>
            <Reveal delay={80}>
              <CaseStudyGrid />
            </Reveal>
          </div>
        </section>

        <section className="eb-section eb-section--alt" id="architecture">
          <div className="eb-container">
            <Reveal>
              <SectionHeader
                eyebrow="02 — Architecture & Engineering"
                title="Architecture & Engineering"
                lead="Technical depth across four domains."
                link="/library"
                linkLabel="Enter the library"
              />
            </Reveal>
            <Reveal delay={80}>
              <DomainGrid />
            </Reveal>
            <Reveal delay={140}>
              <div className="eb-inline-links">
                <span>Templates &amp; playbooks</span>
                <Link to="/templates">
                  Problem framing, ADRs, solution design, migration, threat models, runbooks
                  <Icon name="ArrowRight" size={15} />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="eb-section" id="building">
          <div className="eb-container">
            <Reveal>
              <SectionHeader
                eyebrow="03 — What I'm building"
                title="What I'm building"
                lead="Hands-on engineering capability."
                link="/building"
                linkLabel="See the initiatives"
              />
            </Reveal>
            <Reveal delay={80}>
              <BuildingGrid />
            </Reveal>
          </div>
        </section>

        <section className="eb-section eb-section--alt" id="research">
          <div className="eb-container">
            <Reveal>
              <SectionHeader
                eyebrow="04 — Research & Publications"
                title="Research & Publications"
                lead="Academic and intellectual depth."
                link="/research"
                linkLabel="Explore research"
              />
            </Reveal>
            <Reveal delay={80}>
              <ResearchFeature />
            </Reveal>
          </div>
        </section>

        <section className="eb-section" id="perspectives">
          <div className="eb-container">
            <Reveal>
              <SectionHeader
                eyebrow="05 — Architecture Perspectives"
                title="Architecture Perspectives"
                lead="Original thinking and technical leadership."
                link="/perspectives"
                linkLabel="All perspectives"
              />
            </Reveal>
            <Reveal delay={80}>
              <PerspectiveGrid />
            </Reveal>
          </div>
        </section>

        <section className="eb-section eb-section--alt" id="journey">
          <div className="eb-container">
            <Reveal>
              <SectionHeader
                eyebrow="06 — Professional journey"
                title="Professional journey"
                lead="Career progression and experience."
                link="/about"
                linkLabel="More about me"
              />
            </Reveal>
            <Reveal delay={80}>
              <JourneyTimeline />
            </Reveal>
          </div>
        </section>

        <ContactCTA />
      </main>
    </Layout>
  );
}
