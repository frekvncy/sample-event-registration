# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page event registration site in Next.js (App Router), meant to become a GitHub template: each later event runs on it. The sample event is "Hanami Night 2027" (the package name `nezuko-fan-page` is left over from the original fan page). The repo has no security tooling of its own: repos made from the template need GitHub Advanced Security turned on.

**Read `AGENTS.md` first.** This is Next.js 16 with React 19 and TypeScript 7, and its APIs differ from older versions. Before writing Next.js code, read the relevant guide in `node_modules/next/dist/docs/` (`app/`, `architecture/`, etc.) and heed deprecation notices. `next dev` rewrites the `AGENTS.md` block itself, so commit that change with your work if it appears.

## Commands

Requires Node 20.9+.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (also type-checks)
npm run start   # serve the production build
```

There is no lint script, no test runner and no tests. To check types alone, run `npx tsc --noEmit`.

## Architecture

- **`lib/event.ts` is the template knob.** Everything specific to one event lives there: name, tagline, hero `callout`, date and time labels, venue, `registrationClosesAt` (an ISO instant) plus its display label, `capacity`, `maxGuests`, ticket types, schedule, FAQs and contact email. The page, the form and the server checks all read from it, so a new event should need no component changes.
- **Registration flow:** `components/RegisterForm.tsx` (client, `useActionState`) → `app/actions.ts` `register` (Server Action) → `lib/registrations.ts`. The action validates every field again on the server, because any POST can call it. It also rejects closed registration, unknown ticket ids, a guest count over `maxGuests`, duplicate emails (lowercased) and over-capacity sign-ups, and it ignores bots that fill the hidden `website` honeypot. On error it returns the submitted `values` so the form refills through `defaultValue`.
- **Storage** is a JSON file at `data/registrations.json` (gitignored, holds personal data), written through an in-process queue with an atomic temp-file rename. It works only on a host with a lasting disk and a single server process. To change backends, replace `getSeatsTaken` and `addRegistration`. Seats count each registrant plus their guests.
- `app/page.tsx` calls `await connection()` so it renders per request: seats left and open/closed are live. Keep this, or the counts freeze at build time. The action calls `revalidatePath("/")` after a successful sign-up.
- Sections render in order: Nav, Hero, Details, Schedule, Register, Faq, Footer. Section anchors (`#top`, `#details`, `#schedule`, `#register`, `#faq`) must match the links in `Nav.tsx` and `Footer.tsx`. Only `FadeUp.tsx` and `RegisterForm.tsx` are client components. Keep interactivity in small client components like these.
- **Styling is plain global CSS:** no Tailwind, CSS modules or CSS-in-JS. All styles live in `app/globals.css`, split into `/* ---------- Section ---------- */` blocks with BEM-ish class names (`register__intro`, `ticket__price`). The blocks end with Responsive and Reduced-motion sections. Under `prefers-reduced-motion` only opacity fades remain: petals, doodle draw-ins, the spinner and movement stay off.
- **Design tokens:** `DESIGN.md` is the source of truth for the palette, type, textures, layout (1120px max width, 4–104px spacing scale, sharp corners of 2px at most) and motion (400ms fade and 12px rise, ease-out). The tokens are CSS variables in `:root` of `globals.css`, plus per-section theme variables (`--fg`, `--line`, `--surface`…) set by `.section--ink`, `.section--cream` and `.section--blush`. The font variables are not defined there: `next/font/google` sets `--font-display`, `--font-script`, `--font-label` and `--font-body` on `<html>` in `app/layout.tsx` (Rock Salt, Caveat, Syncopate, Inter).
- **Doodles** (star, crown, underline, callout bubble, smiley) are inline SVGs in `components/Doodles.tsx`; `Scribbled` wraps heading text with the hand-drawn underline.
- **Assets:** use original art only. Use WebP for images (`next.config.ts` serves WebP only) and `lucide-react` for icons.
- Import with the `@/*` path alias, which points at the repo root.
