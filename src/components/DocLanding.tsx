import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';

export function DocHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead: ReactNode;
}) {
  return (
    <div className="eb-doc-hero">
      <span className="eb-doc-hero__eyebrow">{eyebrow}</span>
      <h1 className="eb-doc-hero__title">{title}</h1>
      <p className="eb-doc-hero__lead">{lead}</p>
    </div>
  );
}

export function DocGrid({children, columns = 2}: {children: ReactNode; columns?: 2 | 3}) {
  return (
    <div className={`eb-doc-grid${columns === 3 ? ' eb-doc-grid--three' : ''}`}>{children}</div>
  );
}

export function DocCard({
  index,
  title,
  description,
  href,
  meta,
}: {
  index?: string;
  title: string;
  description: string;
  href: string;
  meta?: string;
}) {
  return (
    <Link className="eb-doc-card" to={href}>
      {index ? <span className="eb-doc-card__index">{index}</span> : null}
      <h3 className="eb-doc-card__title">{title}</h3>
      <p className="eb-doc-card__desc">{description}</p>
      <span className="eb-doc-card__meta">
        <span>{meta ?? 'Read'}</span>
        <span className="arrow">→</span>
      </span>
    </Link>
  );
}

export function DocNote({children}: {children: ReactNode}) {
  return <div className="eb-doc-note">{children}</div>;
}

export function PathSteps({steps}: {steps: {label: string; title: string}[]}) {
  return (
    <div className="eb-path">
      {steps.map((step) => (
        <div className="eb-path__step" key={step.title}>
          <b>{step.label}</b>
          {step.title}
        </div>
      ))}
    </div>
  );
}
