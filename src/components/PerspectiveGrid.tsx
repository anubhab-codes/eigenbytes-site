import Link from '@docusaurus/Link';
import {perspectives} from '@site/src/data/perspectives';
import Icon from './Icon';

export default function PerspectiveGrid() {
  return (
    <div className="eb-perspectives">
      {perspectives.map((perspective, index) => (
        <Link
          className="eb-perspective"
          to={`/perspectives/${perspective.slug}`}
          key={perspective.slug}>
          <div className="eb-perspective__top">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span>{perspective.readTime}</span>
          </div>
          <h3>{perspective.title}</h3>
          <p>{perspective.description}</p>
          <span className="eb-perspective__link">
            Read perspective
            <Icon name="ArrowRight" size={14} />
          </span>
        </Link>
      ))}
    </div>
  );
}
