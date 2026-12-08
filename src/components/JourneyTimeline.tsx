import {journey} from '@site/src/data/journey';

export default function JourneyTimeline() {
  return (
    <div className="eb-journey">
      {journey.map((item) => (
        <div className="eb-journey__item" key={`${item.period}-${item.org}`}>
          <div className="eb-journey__period">{item.period}</div>
          <div className="eb-journey__body">
            <div className="eb-journey__org">{item.org}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
