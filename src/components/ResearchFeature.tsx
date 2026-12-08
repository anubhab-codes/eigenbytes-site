import Link from '@docusaurus/Link';
import Icon from './Icon';

export default function ResearchFeature() {
  return (
    <div className="eb-research">
      <div className="eb-research__label">Academic research</div>
      <div className="eb-research__body">
        <div>
          <h3>Multimodal Continuous Authentication</h3>
          <p>
            Research at the intersection of artificial intelligence, biometrics and identity
            security. The work explores how behavioural and physiological signals can support
            continuous authentication without turning identity into a one-time checkpoint.
          </p>
          <p className="eb-research__meta">
            Master of Technology · Artificial Intelligence &amp; Machine Learning
          </p>
        </div>
        <Link
          className="eb-btn eb-btn--ghost"
          to="/publications/technical-papers/continuous-authentication">
          View research publication
          <Icon name="ArrowRight" size={15} />
        </Link>
      </div>
    </div>
  );
}
