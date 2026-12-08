import {profile} from '@site/src/data/profile';

export default function TechMarquee() {
  const items = [...profile.techStack, ...profile.techStack];

  return (
    <div className="eb-marquee" aria-hidden="true">
      <div className="eb-marquee__track">
        {items.map((item, index) => (
          <span className="eb-marquee__item" key={`${item}-${index}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
