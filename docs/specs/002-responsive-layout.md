# 002. Responsive layout

Every page must hold at each of these sizes, in en / hi / mr, light and dark:

| Name | Viewport | Tailwind |
|---|---|---|
| Small phone | 360 × 740 | base |
| Phone | 390 × 844 | base |
| Phone landscape | 844 × 390 | `sm` / `md` |
| Tablet portrait | 768 × 1024 | `md` |
| Tablet landscape | 1024 × 768 | `lg` |
| Desktop | 1440 × 900 | `lg`+ (content max 6xl) |

## Rules
- No horizontal page scroll and nothing past the viewport edge (decorative `aria-hidden` / `pointer-events-none` layers excepted).
- Short labels never wrap: buttons, tabs, pills, chips and rate labels use `whitespace-nowrap`; a selector that can't fit
  its options on one row wraps whole options (`flex-wrap`), never words inside one.
- When a row is too narrow for label + value side by side, stack it (value above its unit; label above the numbers)
  rather than squeezing text to one word per line.
- A lone card in a two-column row is centred, not left-hugging.
- Floating badges keep at least 8px from the screen edge on phones.
- Overlay panels (mobile menu) are opaque so page text never shows through.
- Cards that sit side by side align their sections on CSS subgrid rows (plan cards: spec 001).

## How to check
Run a headless browser over every sitemap URL at the sizes above and flag: page `scrollWidth` > viewport, elements past
the edges, clipped or `nowrap` text overflowing, and short pills taller than two lines. Then review full-page screenshots
by eye. Last run: `docs/reports/2026-12-12-responsive-audit.md`.
