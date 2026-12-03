import { event } from "@/lib/event";
import { Smiley } from "./Doodles";
import FadeUp from "./FadeUp";

export default function Schedule() {
  return (
    <section id="schedule" className="section section--cream">
      <div className="container">
        <FadeUp className="section__head section__head--center">
          <p className="eyebrow">Schedule</p>
          <h2 className="schedule__heading">
            How the evening unfolds
            <Smiley className="schedule__smiley doodle--draw" />
          </h2>
        </FadeUp>
        <ol className="lineup">
          {event.schedule.map((s, i) => (
            <FadeUp as="li" key={s.time} delay={i * 60} className="lineup__item">
              <p className="lineup__time">{s.time}</p>
              <div>
                <h3>{s.title}</h3>
                <p>{s.detail}</p>
              </div>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  );
}
