import Link from '@docusaurus/Link';
import {initiatives} from '@site/src/data/building';
import Icon from './Icon';

export default function BuildingGrid() {
  return (
    <div className="eb-building-grid">
      {initiatives.map((initiative, index) => (
        <Link className="eb-building-card" to={`/building#${initiative.slug}`} key={initiative.slug}>
          <div className="eb-building-card__top">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span className="eb-building-card__status">{initiative.status}</span>
          </div>
          <h3>{initiative.title}</h3>
          <p>{initiative.summary}</p>
          <span className="eb-building-card__link">
            Explore project
            <Icon name="ArrowRight" size={14} />
          </span>
        </Link>
      ))}
    </div>
  );
}
