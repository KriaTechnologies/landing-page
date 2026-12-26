# Kria — Landing Page

Marketing landing page for **Kria**, a procurement intelligence platform for
Indian manufacturing MSMEs and industrial distributors.

> Every purchase, backed by proof.

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS 3** with a bespoke design system (see `tailwind.config.ts`)
- **Hanken Grotesk** (display/body) and **IBM Plex Mono** (data), self-hosted via
  `next/font/local` from `app/fonts/` (no runtime font fetch)
- Node 22 pinned (`engines` + `.nvmrc`) for a clean Vercel build
- Statically rendered; no client-side data dependencies

## Design

Product-led and premium: the page is carried by realistic Kria product UI, not
decoration. Clean warm-white canvas, generous whitespace, one confident green
accent, and minimal copy. The product mockups in `components/mocks.tsx` are the
heart of the page:

- `ComparisonWorkspace` — the hero: a full comparison screen with supplier
  columns, GST/freight breakdown and the recommended pick.
- `QuotationVerification` — source document beside extracted, confidence-checked
  fields.
- `SupplierScorecard` — reliability metrics built from real orders.
- `PurchaseReport` — the single-page Purchase Intelligence Report.

The product's *never hide uncertainty* principle drives the status-chip motif
(exact / probable / incompatible). Key tokens live in `tailwind.config.ts`
(`accent.*`, `status.*`, `ink`, `paper`, `line.*`, `app.*`).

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
  layout.tsx      Local fonts, metadata, global shell
  page.tsx        Full landing page composition
  globals.css     Base styles, utilities, focus + reduced-motion
  icon.svg        Favicon
  fonts/          Self-hosted Hanken Grotesk + IBM Plex Mono (woff2)
components/
  Nav.tsx         Sticky nav + mobile menu
  mocks.tsx       Product UI visuals (comparison, verification, scorecard, report)
  Chip.tsx        Match / probable / incompatible status chips
  Reveal.tsx      Lightweight scroll-reveal (respects reduced motion)
  icons.tsx       Stroke icon set + Logo
```
