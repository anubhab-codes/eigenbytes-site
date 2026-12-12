import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Layout from '@theme/Layout';
import Mermaid from '@theme/Mermaid';
import CodeBlock from '@theme/CodeBlock';
import {initiatives} from '@site/src/data/building';
import Icon from '@site/src/components/Icon';

export default function Building(): ReactNode {
  const brokenLinks = useBrokenLinks();
  initiatives.forEach(({slug}) => brokenLinks.collectAnchor(slug));
  return (
    <Layout
      title="What I’m building | Anubhab Ghosh"
      description="Orchestra, a working AI governance prototype, and Nexus Protocol, an architecture concept for credential isolation and agent delegation.">
      <main className="eb-building-page">
        <div className="eb-container">
          <Link className="eb-back" to="/">
            <Icon name="ArrowLeft" size={15} />
            Home
          </Link>
          <header className="eb-building-page__hero">
            <span className="eb-eyebrow">In development</span>
            <h1>What I’m building</h1>
            <p>Two projects on a shared question: how do we know what an agent is approved to do, and how do we enforce it?</p>
          </header>

          <div className="eb-building-page__list">
            {initiatives.map((initiative, index) => (
              <article className="eb-initiative" id={initiative.slug} aria-labelledby={`${initiative.slug}-title`} key={initiative.slug}>
                <div className="eb-initiative__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="eb-initiative__body">
                  <div className="eb-initiative__head">
                    <h2 id={`${initiative.slug}-title`}>{initiative.title}</h2>
                    <span>{initiative.status}</span>
                  </div>
                  <p className="eb-initiative__summary">{initiative.summary}</p>
                  <h3>The problem</h3>
                  <p>{initiative.problem}</p>
                  <h3>The decision</h3>
                  <p>{initiative.decision}</p>
                  <h3>How it works</h3>
                  <p>{initiative.design}</p>
                  <div className="eb-portfolio-diagram"><Mermaid value={initiative.diagram} /></div>
                  {initiative.requestExample && (
                    <CodeBlock language="json" title="Illustrative agent request">{initiative.requestExample}</CodeBlock>
                  )}
                  <h3>Where it stands</h3>
                  <p>{initiative.stage}</p>
                  <h3>What I’m testing next</h3>
                  <p>{initiative.next}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="eb-portfolio-index__links margin-top--lg">
            <Link to="/work/continuous-compliance-graph-intelligence">Related work: continuous compliance <Icon name="ArrowRight" size={14} /></Link>
            <Link to="/library">Engineering library <Icon name="ArrowRight" size={14} /></Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
