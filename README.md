# Sample Template Registration
- Iska template mein convert maar denge. Baad ke saare events isi template pe chalenge.
- No security here -> template using repos will need [advanced security](https://github.com/frekvncy/sample-event-registration/settings/security_analysis).

## Run locally

Requires Node 20.9+.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Running a new event

Edit [`lib/event.ts`](lib/event.ts): name, date, venue, closing time, capacity, tickets, schedule and FAQs. Nothing else needs to change.

Registrations are saved to `data/registrations.json`, which is gitignored. That file only lasts on a host with a lasting disk (a VPS, or `next start` on one machine). For serverless hosting, swap the two functions in `lib/registrations.ts` for a database.

## Theme

The theme follows [DESIGN.md](DESIGN.md). The tokens live in `app/globals.css`, the fonts load through `next/font` in `app/layout.tsx`, and each page section is a component in `components/`.
