import {profile} from '@site/src/data/profile';
import Icon from './Icon';

export default function ContactCTA() {
  return (
    <section className="eb-contact" id="contact">
      <div className="eb-container">
        <div className="eb-contact__card">
          <div className="eb-contact__inner">
            <div>
              <span className="eb-contact__eyebrow">Open to the next problem</span>
              <h2 className="eb-contact__title">Let’s architect something that lasts.</h2>
              <p className="eb-contact__text">
                I work with organizations that need an architect who can design the system, build
                the first version, and lead the team that takes it to steady state. If that is the
                problem in front of you, let’s talk.
              </p>
              <div className="eb-contact__actions">
                <a className="eb-btn eb-btn--primary" href={`mailto:${profile.email}`}>
                  <Icon name="Mail" size={16} />
                  Start a conversation
                </a>
                <a
                  className="eb-btn eb-btn--ghost"
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer">
                  Connect on LinkedIn
                  <Icon name="ArrowUpRight" size={15} />
                </a>
              </div>
            </div>

            <div className="eb-contact__facts">
              <div className="eb-contact__fact">
                <span>Email</span>
                <span>{profile.email}</span>
              </div>
              <div className="eb-contact__fact">
                <span>Based in</span>
                <span>{profile.location}</span>
              </div>
              <div className="eb-contact__fact">
                <span>Focus</span>
                <span>Identity · AI · Platforms</span>
              </div>
              <div className="eb-contact__fact">
                <span>Status</span>
                <span>{profile.availability}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
