import { event } from "@/lib/event";

const links = [
  { href: "#details", label: "Details" },
  { href: "#schedule", label: "Schedule" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <a href="#top" className="nav__logo" aria-label={`${event.name}, back to top`}>
          {event.shortName}
        </a>
        <nav aria-label="Primary">
          <ul className="nav__links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <a href="#register" className="btn btn--primary btn--small">
                Register
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
