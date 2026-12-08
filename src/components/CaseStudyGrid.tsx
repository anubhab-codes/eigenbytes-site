import Link from '@docusaurus/Link';
import {caseStudies} from '@site/src/data/caseStudies';
import Icon from './Icon';

export default function CaseStudyGrid() {
  return (
    <div className="eb-cases">
      {caseStudies.map((study, index) => (
        <Link className="eb-case" to={`/work/${study.slug}`} key={study.slug}>
          <div className="eb-case__top">
            <span className="eb-case__tag">{study.tags.join(' · ')}</span>
            <span className="eb-case__index">
              {String(index + 1).padStart(2, '0')} / {String(caseStudies.length).padStart(2, '0')}
            </span>
          </div>

          <h3 className="eb-case__title">{study.title}</h3>
          <p className="eb-case__outcome">{study.summary}</p>

          <div className="eb-case__foot">
            <span className="eb-case__period">{study.period}</span>
            <span className="eb-case__link">
              Read case study
              <Icon name="ArrowRight" size={15} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
