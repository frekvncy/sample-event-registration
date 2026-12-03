"use server";

import { revalidatePath } from "next/cache";
import { event, isRegistrationOpen } from "@/lib/event";
import { addRegistration } from "@/lib/registrations";

export type Field = "name" | "email" | "phone" | "ticket" | "guests" | "notes" | "consent";

export type RegisterState =
  | { status: "idle" }
  | {
      status: "error";
      message: string;
      errors: Partial<Record<Field, string>>;
      values: Partial<Record<Field, string>>;
    }
  | {
      status: "success";
      id: string;
      name: string;
      email: string;
      ticket: string;
      seats: number;
    };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+\d][\d\s()-]{6,24}$/;

const text = (fd: FormData, key: string) => {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim() : "";
};

// Server Actions can be called by any POST, so every check here runs on the
// server even though the form also checks in the browser.
export async function register(_prev: RegisterState, formData: FormData): Promise<RegisterState> {
  const values = {
    name: text(formData, "name"),
    email: text(formData, "email").toLowerCase(),
    phone: text(formData, "phone"),
    ticket: text(formData, "ticket"),
    guests: text(formData, "guests") || "0",
    notes: text(formData, "notes"),
    consent: formData.get("consent") === "on" ? "on" : "",
  };

  // Honeypot: people never see this field, bots tend to fill it.
  // Pretend it worked so the bot moves on, but store nothing.
  if (text(formData, "website")) {
    return { status: "success", id: "--------", name: values.name, email: values.email, ticket: "", seats: 0 };
  }

  const fail = (message: string, errors: Partial<Record<Field, string>> = {}): RegisterState => ({
    status: "error",
    message,
    errors,
    values,
  });

  if (!isRegistrationOpen()) return fail("Registration for this event has closed.");

  const errors: Partial<Record<Field, string>> = {};
  if (values.name.length < 2 || values.name.length > 80) errors.name = "Enter your full name (2–80 characters).";
  if (!EMAIL.test(values.email) || values.email.length > 254) errors.email = "Enter a valid email address.";
  if (values.phone && !PHONE.test(values.phone)) errors.phone = "Enter a valid phone number, or leave it blank.";
  const ticket = event.tickets.find((t) => t.id === values.ticket);
  if (!ticket) errors.ticket = "Choose a ticket type.";
  const guests = Number(values.guests);
  if (!Number.isInteger(guests) || guests < 0 || guests > event.maxGuests)
    errors.guests = `Choose between 0 and ${event.maxGuests} guests.`;
  if (values.notes.length > 500) errors.notes = "Keep notes under 500 characters.";
  if (!values.consent) errors.consent = "Please agree so we can contact you about the event.";

  if (Object.keys(errors).length > 0 || !ticket) {
    return fail("Please fix the highlighted fields.", errors);
  }

  const result = await addRegistration(
    {
      name: values.name,
      email: values.email,
      phone: values.phone,
      ticket: ticket.id,
      guests,
      notes: values.notes,
    },
    event.capacity,
  );

  if (!result.ok) {
    if (result.reason === "duplicate") {
      return fail("This email is already registered.", { email: "This email is already registered." });
    }
    return result.seatsLeft > 0
      ? fail(`Only ${result.seatsLeft} seat${result.seatsLeft === 1 ? "" : "s"} left. Bring fewer guests.`, {
          guests: `At most ${result.seatsLeft - 1} guest${result.seatsLeft - 1 === 1 ? "" : "s"}.`,
        })
      : fail("Sorry, the event is now full.");
  }

  revalidatePath("/");
  return {
    status: "success",
    id: result.registration.id,
    name: result.registration.name,
    email: result.registration.email,
    ticket: ticket.name,
    seats: 1 + guests,
  };
}
