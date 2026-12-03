import { ChevronDown } from "lucide-react";
import { event } from "@/lib/event";
import { Scribbled } from "./Doodles";

export default function Faq() {
  return (
    <section id="faq" className="section section--blush">
      <div className="container faq__inner">
        <div className="section__head">
          <p className="eyebrow">FAQ</p>
          <h2>
            <Scribbled>Good to know</Scribbled>
          </h2>
          <p className="section__lead">
            Still wondering? Write to <a href={`mailto:${event.contactEmail}`}>{event.contactEmail}</a>.
          </p>
        </div>
        <div className="faq__list">
          {event.faqs.map((f) => (
            <details key={f.q} className="faq__item">
              <summary>
                {f.q} <ChevronDown size={18} aria-hidden="true" className="faq__chev" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
