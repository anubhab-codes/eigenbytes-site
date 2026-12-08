import Link from '@docusaurus/Link';
import {profile} from '@site/src/data/profile';
import Icon from './Icon';

export default function ResumeSnapshot() {
  return (
    <div className="eb-resume-snap">
      <div className="eb-resume-snap__head">
        <div className="eb-resume-snap__id">
          <span className="eb-resume-snap__avatar">{profile.initials}</span>
          <div>
            <div className="eb-resume-snap__name">{profile.name}</div>
            <div className="eb-resume-snap__role">
              {profile.role} · {profile.specialty}
            </div>
          </div>
        </div>
        <Link className="eb-btn eb-btn--ghost eb-btn--sm" to="/resume">
          Full résumé
          <Icon name="ArrowUpRight" size={15} />
        </Link>
      </div>

      <div className="eb-resume-snap__layout">
        <div className="eb-resume-snap__main">
          <p className="eb-snap-label">Experience</p>
          <ul className="eb-timeline">
            {profile.experience.map((role) => (
              <li className="eb-timeline__item" key={`${role.role}-${role.period}`}>
                <div className="eb-timeline__role">{role.role}</div>
                <div className="eb-timeline__meta">
                  <span>{role.org}</span>
                  <span>·</span>
                  <span>{role.period}</span>
                </div>
                <p className="eb-timeline__desc">{role.summary}</p>
              </li>
            ))}
          </ul>
        </div>

        <aside className="eb-resume-snap__side">
          <div>
            <p className="eb-snap-label">Core architecture areas</p>
            <ul className="eb-mini-list">
              {profile.coreAreas.slice(0, 4).map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eb-snap-label">Education</p>
            <ul className="eb-mini-list">
              {profile.education.map((item) => (
                <li key={item.degree}>
                  <b>{item.degree}</b> — {item.field}
                  <br />
                  {item.school}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eb-snap-label">Recognition</p>
            <ul className="eb-mini-list">
              {profile.recognition.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
