import { CalendarDays, MapPin, Ticket } from "lucide-react";
import { event } from "@/lib/event";
import { Scribbled } from "./Doodles";
import FadeUp from "./FadeUp";

const prices = event.tickets.map((t) => `${t.name}: ${t.price}`).join(" · ");

const items = [
  { icon: CalendarDays, label: "When", lines: [event.dateLabel, event.timeLabel] },
  { icon: MapPin, label: "Where", lines: [event.venue, event.address] },
  { icon: Ticket, label: "Tickets", lines: [prices, `Bring up to ${event.maxGuests} guests`] },
];

export default function Details() {
  return (
    <section id="details" className="section section--ink">
      <div className="container">
        <FadeUp className="section__head section__head--center">
          <p className="eyebrow">The details</p>
          <h2>
            <Scribbled>Everything you need to know</Scribbled>
          </h2>
        </FadeUp>
        <ul className="details">
          {items.map(({ icon: Icon, label, lines }, i) => (
            <FadeUp as="li" key={label} delay={i * 80} className="card detail">
              <Icon className="detail__icon" size={24} strokeWidth={1.5} aria-hidden="true" />
              <h3>{label}</h3>
              {lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  );
}
