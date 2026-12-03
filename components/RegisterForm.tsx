"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { register, type Field, type RegisterState } from "@/app/actions";
import type { Ticket } from "@/lib/event";

type Props = {
  tickets: Ticket[];
  maxGuests: number;
  seatsLeft: number;
};

/** Remounting the inner form via `key` clears its action state for "register someone else". */
export default function RegisterForm(props: Props) {
  const [round, setRound] = useState(0);
  return <Form key={round} {...props} onReset={() => setRound((n) => n + 1)} />;
}

function Form({ tickets, maxGuests, seatsLeft, onReset }: Props & { onReset: () => void }) {
  const [state, action, pending] = useActionState<RegisterState, FormData>(register, { status: "idle" });

  if (state.status === "success") {
    return (
      <div className="card register__done" role="status">
        <CheckCircle2 className="register__done-icon" size={40} aria-hidden="true" />
        <h3>You&apos;re in, {state.name.split(" ")[0]}!</h3>
        <p>
          We saved {state.seats} seat{state.seats === 1 ? "" : "s"} on a <strong>{state.ticket}</strong> ticket.
          Give this reference at the gate:
        </p>
        <p className="register__ref">{state.id}</p>
        <p className="register__small">We&apos;ll write to {state.email} if anything changes.</p>
        <button type="button" className="btn btn--ghost" onClick={onReset}>
          Register someone else
        </button>
      </div>
    );
  }

  const err = state.status === "error" ? state.errors : {};
  const val = state.status === "error" ? state.values : {};
  const guestOptions = Math.max(0, Math.min(maxGuests, seatsLeft - 1));

  const describedBy = (f: Field) => (err[f] ? `${f}-error` : undefined);
  const fieldError = (f: Field) =>
    err[f] ? (
      <p id={`${f}-error`} className="field__error">
        {err[f]}
      </p>
    ) : null;

  return (
    <form action={action} className="card form">
      {state.status === "error" && (
        <p className="form__alert" role="alert">
          {state.message}
        </p>
      )}

      <div className="field">
        <label htmlFor="name">Full name</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={80}
          defaultValue={val.name}
          aria-invalid={!!err.name}
          aria-describedby={describedBy("name")}
        />
        {fieldError("name")}
      </div>

      <div className="form__row">
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            defaultValue={val.email}
            aria-invalid={!!err.email}
            aria-describedby={describedBy("email")}
          />
          {fieldError("email")}
        </div>
        <div className="field">
          <label htmlFor="phone">
            Phone <span className="field__opt">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={25}
            defaultValue={val.phone}
            aria-invalid={!!err.phone}
            aria-describedby={describedBy("phone")}
          />
          {fieldError("phone")}
        </div>
      </div>

      <fieldset className="field tickets" aria-describedby={describedBy("ticket")}>
        <legend>Ticket</legend>
        {tickets.map((t, i) => (
          <label key={t.id} className="ticket">
            <input
              type="radio"
              name="ticket"
              value={t.id}
              required
              defaultChecked={val.ticket ? val.ticket === t.id : i === 0}
            />
            <span className="ticket__body">
              <span className="ticket__head">
                <span className="ticket__name">{t.name}</span>
                <span className="ticket__price">{t.price}</span>
              </span>
              <span className="ticket__desc">{t.description}</span>
            </span>
          </label>
        ))}
        {fieldError("ticket")}
      </fieldset>

      <div className="field">
        <label htmlFor="guests">Guests coming with you</label>
        <select
          id="guests"
          name="guests"
          defaultValue={val.guests ?? "0"}
          aria-invalid={!!err.guests}
          aria-describedby={describedBy("guests")}
        >
          {Array.from({ length: guestOptions + 1 }, (_, n) => (
            <option key={n} value={n}>
              {n === 0 ? "Just me" : `${n} guest${n === 1 ? "" : "s"}`}
            </option>
          ))}
        </select>
        {fieldError("guests")}
      </div>

      <div className="field">
        <label htmlFor="notes">
          Anything we should know? <span className="field__opt">(optional)</span>
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          maxLength={500}
          placeholder="Accessibility needs, dietary preferences…"
          defaultValue={val.notes}
          aria-invalid={!!err.notes}
          aria-describedby={describedBy("notes")}
        />
        {fieldError("notes")}
      </div>

      {/* Honeypot, hidden from people and screen readers. */}
      <div className="form__hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="field">
        <label className="check">
          <input
            type="checkbox"
            name="consent"
            required
            defaultChecked={val.consent === "on"}
            aria-invalid={!!err.consent}
            aria-describedby={describedBy("consent")}
          />
          <span>I agree to be contacted by email about this event.</span>
        </label>
        {fieldError("consent")}
      </div>

      <button type="submit" className="btn btn--primary form__submit" disabled={pending}>
        {pending ? (
          <>
            <Loader2 size={18} className="spin" aria-hidden="true" /> Registering…
          </>
        ) : (
          "Complete registration"
        )}
      </button>
    </form>
  );
}
