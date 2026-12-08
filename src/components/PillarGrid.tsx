import {profile} from '@site/src/data/profile';
import Icon from './Icon';

export default function PillarGrid() {
  return (
    <div className="eb-pillars">
      {profile.pillars.map((pillar, index) => (
        <article className="eb-pillar" key={pillar.title}>
          <div className="eb-pillar__num">{String(index + 1).padStart(2, '0')}</div>
          <div className="eb-pillar__icon">
            <Icon name={pillar.icon} size={20} />
          </div>
          <h3 className="eb-pillar__title">{pillar.title}</h3>
          <p className="eb-pillar__text">{pillar.text}</p>
        </article>
      ))}
    </div>
  );
}
