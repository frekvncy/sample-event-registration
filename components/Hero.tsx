import { ArrowRight } from "lucide-react";
import { event } from "@/lib/event";
import { Bubble, Crown, Star } from "./Doodles";
import Petals from "./Petals";

// "Hanami Night 2027" → title "Hanami Night", year "2027" (the year is set in red).
const match = event.name.match(/^(.*\S)\s+(\d{4})$/);
const title = match ? match[1] : event.name;
const year = match?.[2];

export default function Hero({ seatsLeft, open }: { seatsLeft: number; open: boolean }) {
  return (
    <section id="top" className="hero">
      <Petals />
      <div className="container hero__inner">
        <ul className="pipe-strip hero__strip">
          <li>{event.dateLabel}</li>
          <li>{event.timeLabel}</li>
          <li>{event.venue}</li>
        </ul>

        <div className="hero__title-wrap">
          <Crown className="hero__crown doodle--draw" />
          <h1 className="hero__title">
            {title}
            {year && (
              <>
                {" "}
                <span className="hero__year">{year}</span>
              </>
            )}
          </h1>
          <Star className="hero__star hero__star--a doodle--draw" />
          <Star className="hero__star hero__star--b doodle--draw" />
          <div className="callout" aria-hidden="true">
            <Bubble className="callout__shape doodle--draw" />
            <span className="callout__text">{event.callout}</span>
          </div>
        </div>

        <p className="hero__tagline">{event.tagline}</p>
        <p className="hero__lead">{event.description}</p>

        <div className="hero__actions">
          <a href="#register" className="btn btn--primary">
            {open ? "Save my seat" : "Registration closed"} <ArrowRight size={16} aria-hidden="true" />
          </a>
          {open && (
            <p className="hero__seats">
              {seatsLeft} of {event.capacity} seats left
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
