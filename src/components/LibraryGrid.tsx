import Link from '@docusaurus/Link';
import {libraryTracks} from '@site/src/data/library';
import Icon from './Icon';

export default function LibraryGrid() {
  return (
    <>
      <div className="eb-library">
        {libraryTracks.map((track) => (
          <Link className="eb-track" to={track.href} key={track.title}>
            <span className="eb-track__icon">
              <Icon name={track.icon} size={19} />
            </span>
            <h3 className="eb-track__title">{track.title}</h3>
            <p className="eb-track__desc">{track.description}</p>
            <span className="eb-track__meta">
              <span>
                {track.label} · {track.count}
              </span>
              <span className="eb-track__arrow">→</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="eb-library__foot">
        <p>
          <strong>40+ documents</strong> across foundations, Kubernetes, platform engineering,
          reference, research, and templates — written to be read, not skimmed.
        </p>
        <Link className="eb-btn eb-btn--ghost eb-btn--sm" to="/engineering">
          Browse the full library
          <Icon name="ArrowRight" size={15} />
        </Link>
      </div>
    </>
  );
}
