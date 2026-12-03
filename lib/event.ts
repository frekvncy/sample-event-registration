/**
 * Everything specific to one event lives here. To run a new event from this
 * template, edit this file: the page, the form and the server-side checks
 * all read from it.
 */

export type Ticket = {
  id: string;
  name: string;
  price: string;
  description: string;
};

export type ScheduleItem = { time: string; title: string; detail: string };
export type Faq = { q: string; a: string };

export const event = {
  shortName: "Hanami Night",
  name: "Hanami Night 2027",
  tagline: "An evening under the cherry blossoms",
  /** Short, decorative line for the hero's callout bubble. */
  callout: "Bring a blanket",
  description:
    "Lanterns, live music and street food in the garden as the sakura reach full bloom. Bring friends, bring a blanket, stay until the last song.",

  // Shown as written. Keep them in the event's local time.
  dateLabel: "Saturday, 3 April 2027",
  timeLabel: "5:00 PM – 10:00 PM",
  venue: "Riverside Garden Pavilion",
  address: "12 Lantern Walk, Riverside",

  /** Registration closes at this instant (ISO 8601 with offset)... */
  registrationClosesAt: "2027-04-01T23:59:00+05:30",
  /** ...and this is how that is shown on the page. */
  registrationClosesLabel: "1 April 2027, 11:59 PM",

  /** Total seats, counting each registrant plus their guests. */
  capacity: 150,

  /** Most guests one registrant may bring. */
  maxGuests: 3,

  tickets: [
    {
      id: "general",
      name: "General",
      price: "Free",
      description: "Entry to the garden, lantern walk and stage.",
    },
    {
      id: "supporter",
      name: "Supporter",
      price: "₹499",
      description: "Everything in General, plus a tea set and reserved seating near the stage.",
    },
  ] satisfies Ticket[],

  schedule: [
    { time: "5:00 PM", title: "Gates open", detail: "Check in at the east gate and pick up your lantern." },
    { time: "5:45 PM", title: "Lantern walk", detail: "A slow loop along the river under the blossoms." },
    { time: "7:00 PM", title: "Live music", detail: "Acoustic sets on the garden stage." },
    { time: "8:30 PM", title: "Food stalls & tea", detail: "Street food and a matcha tasting by the pond." },
    { time: "9:30 PM", title: "Closing song", detail: "Everyone gathers by the stage for the last set." },
  ] satisfies ScheduleItem[],

  faqs: [
    {
      q: "Do I need to print anything?",
      a: "No. Give your name or reference number at the gate.",
    },
    {
      q: "Can I bring guests?",
      a: "Yes, up to three. Add them when you register so we can save them a seat.",
    },
    {
      q: "What if it rains?",
      a: "The pavilion is covered and the event goes ahead. We will email you if anything changes.",
    },
    {
      q: "How do I cancel?",
      a: "Reply to your confirmation email and we will free up your seats for someone else.",
    },
  ] satisfies Faq[],

  contactEmail: "hello@example.com",
};

export function isRegistrationOpen(now = Date.now()) {
  return now < Date.parse(event.registrationClosesAt);
}
