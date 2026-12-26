# Kria — Landing Page

Marketing landing page for **Kria**, a procurement intelligence platform for
Indian manufacturing MSMEs and industrial distributors.

> Know what you are buying. Know what you should pay. Know whom you can rely on.

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS 3** with a bespoke design system (see `tailwind.config.ts`)
- **Geist** typeface (self-hosted via the `geist` package — no runtime font fetch)
- Zero client-side data dependencies; the page is statically rendered

## Design system

The look is deliberately editorial and restrained — warm paper, ink, and a
single confident "Kria green" accent — to read as a serious B2B tool rather
than generic template. The product's own principle of *never hiding
uncertainty* drives the status-chip motif (exact / probable / incompatible /
insufficient) used throughout, including the custom Purchase Intelligence
Report mock (`components/ReportMock.tsx`).

Key tokens live in `tailwind.config.ts` (`brand.*`, `status.*`, `ink.*`,
`paper`, `line.*`). Adjust there to retune the whole site.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
```

## Build

```bash
npm run build
npm run start
```

## Deploy (Vercel)

1. Import `KriaTechnologies/landing-page` in Vercel.
2. Framework preset auto-detects **Next.js** — no build config needed.
3. Point the `trykria.com` domain at the project once it's ready to go live.

No environment variables are required. Demo CTAs currently link to
`mailto:hello@trykria.com`; swap these for a form or scheduling link when ready.

## Structure

```
app/
  layout.tsx      Fonts, metadata, global shell
  page.tsx        Full landing page composition
  globals.css     Base styles, utilities, focus + reduced-motion
  icon.svg        Favicon
components/
  Nav.tsx         Sticky nav + mobile menu
  ReportMock.tsx  Bespoke Purchase Intelligence Report visual
  StatusChip.tsx  Match / probable / incompatible / insufficient chips
  Reveal.tsx      Lightweight scroll-reveal (respects reduced motion)
  Logo.tsx        Wordmark
  icons.tsx       Stroke icon set
```
