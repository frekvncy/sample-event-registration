import { Check } from "lucide-react";
import { event } from "@/lib/event";
import RegisterForm from "./RegisterForm";

export default function Register({ seatsLeft, open }: { seatsLeft: number; open: boolean }) {
  const full = seatsLeft <= 0;

  return (
    <section id="register" className="section section--ink">
      <div className="container register">
        <div className="register__intro">
          <p className="eyebrow">Register</p>
          <h2>Save your seat</h2>
          <p>We&apos;d love to see you there. Signing up takes about a minute.</p>
          <ul className="register__perks">
            <li>
              <Check size={20} aria-hidden="true" /> A reference number to give at the gate
            </li>
            <li>
              <Check size={20} aria-hidden="true" /> Bring up to {event.maxGuests} guests along
            </li>
            <li>
              <Check size={20} aria-hidden="true" /> Open until {event.registrationClosesLabel} or until all {event.capacity}{" "}
              seats are taken
            </li>
          </ul>
          <p className="register__small">
            Questions? Write to <a href={`mailto:${event.contactEmail}`}>{event.contactEmail}</a>.
          </p>
        </div>

        <div className="register__panel">
          {!open ? (
            <div className="card register__done">
              <h3>Registration has closed</h3>
              <p>Thank you for your interest. See you at the next one.</p>
            </div>
          ) : full ? (
            <div className="card register__done">
              <h3>We&apos;re full</h3>
              <p>
                Every seat is taken. If plans change, write to{" "}
                <a href={`mailto:${event.contactEmail}`}>{event.contactEmail}</a> and we&apos;ll let you know when
                one opens up.
              </p>
            </div>
          ) : (
            <RegisterForm tickets={event.tickets} maxGuests={event.maxGuests} seatsLeft={seatsLeft} />
          )}
        </div>
      </div>
    </section>
  );
}
