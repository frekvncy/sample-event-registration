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

The theme follows [DESIGN.md](DESIGN.md). The tokens live in `app/globals.css`, the fonts load through `next/font` in `app/layout.tsx`, and each page section is a component in `components/`.
