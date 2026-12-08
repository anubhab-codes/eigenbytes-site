import Link from '@docusaurus/Link';
import type {ReactNode} from 'react';

type SectionHeaderProps = {
  eyebrow: string;
  id?: string;
  title: ReactNode;
  lead?: ReactNode;
  link?: string;
  linkLabel?: string;
};

export default function SectionHeader({
  eyebrow,
  id,
  title,
  lead,
  link,
  linkLabel,
}: SectionHeaderProps) {
  return (
    <div className="eb-section-head">
      <div>
        <span className="eb-eyebrow">{eyebrow}</span>
        <h2 className="eb-h2" id={id}>{title}</h2>
        {lead ? <p className="eb-lead">{lead}</p> : null}
      </div>
      {link && linkLabel ? (
        <Link className="eb-section-head__link" to={link}>
          {linkLabel} →
        </Link>
      ) : null}
    </div>
  );
}
