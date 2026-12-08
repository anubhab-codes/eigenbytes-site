import Link from '@docusaurus/Link';
import {domains} from '@site/src/data/domains';
import Icon from './Icon';

export default function DomainGrid() {
  return (
    <div className="eb-domains">
      {domains.map((domain) => (
        <Link className="eb-domain" to={`/library/${domain.slug}`} key={domain.slug}>
          <div className="eb-domain__icon">
            <Icon name={domain.icon} size={20} />
          </div>
          <h3>{domain.title}</h3>
          <p>{domain.description}</p>
          <div className="eb-domain__topics">
            <span>Architecture patterns</span>
            <span>Design decisions</span>
            <span>Reference architectures</span>
            <span>Technical deep dives</span>
          </div>
          <span className="eb-domain__link">
            Explore domain
            <Icon name="ArrowRight" size={14} />
          </span>
        </Link>
      ))}
    </div>
  );
}
