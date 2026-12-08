import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {initiatives} from '@site/src/data/building';
import Icon from '@site/src/components/Icon';

export default function Building(): ReactNode {
  return (
    <Layout
      title="What I'm building — Anubhab Ghosh"
      description="Selected engineering initiatives: enterprise AI governance, continuous compliance intelligence, and engineering labs.">
      <main className="eb-building-page">
        <div className="eb-container">
          <Link className="eb-back" to="/">
            <Icon name="ArrowLeft" size={15} />
            Home
          </Link>

          <header className="eb-building-page__hero">
            <span className="eb-eyebrow">What I&apos;m building</span>
            <h1>Architecture that becomes working software.</h1>
            <p>
              Selected initiatives where I am designing the model and building the first version.
              Some are production work, some are research prototypes. I label the difference.
            </p>
          </header>

          <div className="eb-building-page__list">
            {initiatives.map((initiative, index) => (
              <article className="eb-initiative" key={initiative.slug}>
                <div className="eb-initiative__index">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="eb-initiative__body">
                  <div className="eb-initiative__head">
                    <h2>{initiative.title}</h2>
                    <span>{initiative.status}</span>
                  </div>
                  <p className="eb-initiative__summary">{initiative.summary}</p>
                  <p>{initiative.description}</p>
                  <div className="eb-initiative__focus">
                    {initiative.focus.map((item) => (
                      <span className="eb-chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
