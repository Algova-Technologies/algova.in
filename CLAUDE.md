# algova.in

Public marketing website: React Router + Vite, deployed on Netlify (Firebase config present). Completely independent from the engine, API and apps. Never wire it into them.

Docs: `docs/README.md`, `docs/specs/`, `CHANGELOG.md`.

## Commands
- Dev: `npm run dev`
- Type check: `npm run typecheck`
- Build: `npm run build`

## Pricing
- Fee numbers mirror `algova_webapp_api` (ADR 0008, 0016); MSME / education show the admin rate's default (1 per ₹100). Change the app first.
- Plan cards: `docs/specs/001-pricing-plan-cards.md`.

## Layout
- Every page must hold at 360, 390, phone landscape, tablet (both) and desktop, in en / hi / mr: `docs/specs/002-responsive-layout.md`.
