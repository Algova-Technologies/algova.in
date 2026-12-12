# algova.in

Public marketing website: React Router + Vite, deployed on Netlify (Firebase config present). Completely independent from the engine, API and apps. Never wire it into them.

Docs: `docs/README.md`, `docs/specs/`, `CHANGELOG.md`.

## Commands
- Dev: `npm run dev`
- Type check: `npm run typecheck`
- Build: `npm run build`

## Known issues
- `app/content/faqs.ts` quotes trade fees that differ from the real plans (see algova_webapp_api ADR 0008).
