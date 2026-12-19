import Link from '@docusaurus/Link';
import {caseStudies} from '@site/src/data/caseStudies';
import Icon from './Icon';

const featuredSlugs = ['secure-enterprise-ai-platform', 'containerizing-enterprise-identity'];

export default function CaseStudyGrid({featured = false}: {featured?: boolean}) {
  const studies = featured
    ? featuredSlugs.flatMap((slug) => caseStudies.filter((study) => study.slug === slug))
    : caseStudies;
  return (
    <div className={featured ? "eb-cases eb-portfolio-featured" : "eb-cases"}>
      {studies.map((study, index) => (
        <Link className="eb-case" to={`/work/${study.slug}`} key={study.slug}>
          <div className="eb-case__top">
            <div className="eb-case__tags">
              {study.tags.map((tag) => (
                <span className="eb-case__tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <span className="eb-case__index">
              {featured ? study.status : `${String(index + 1).padStart(2, '0')} / ${String(studies.length).padStart(2, '0')}`}
            </span>
          </div>

          <h3 className="eb-case__title">{study.title}</h3>
          <p className="eb-case__outcome">{featured ? study.proof?.outcome ?? study.summary : study.summary}</p>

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
