import { event } from "@/lib/event";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__sign">{event.tagline}</p>
        <ul className="pipe-strip footer__strip">
          <li>{event.name}</li>
          <li>{event.venue}</li>
          <li>
            <a href={`mailto:${event.contactEmail}`} className="pipe-strip__email">
              {event.contactEmail}
            </a>
          </li>
          <li><a href="#details">Details</a></li>
          <li><a href="#schedule">Schedule</a></li>
          <li><a href="#register">Register</a></li>
          <li><a href="#top">Back to top</a></li>
        </ul>
      </div>
    </footer>
  );
}
