# Responsive audit, 2026-12-12

Scope: all 25 sitemap URLs (11 en pages, 7 hi, 7 mr) at the six sizes in spec 002, plus the Organisations tab on home
and pricing, the opened mobile menu, and dark mode on tablet. 150+ page renders, automated checks plus visual review.

## Result
No horizontal scroll and no element past the viewport on any page, size or language, before or after the fixes.

## Fixed
| Where | Problem | Fix |
|---|---|---|
| Pricing · fee calculator (360) | Plan buttons wrapped ("Non-profit", "Education") | Options wrap as whole pills, `whitespace-nowrap` |
| Pricing · fee calculator (phones) | Result labels squeezed to one word per line | Label above coins ⇄ ₹ below `sm` |
| Plan cards · rate boxes (phones, tablet) | Slab labels and notes wrapped badly | Labels `nowrap`; price stacked over its unit |
| Plan cards (tablet 768) | Non-profit card alone on the left | Centred on its row at `md` |
| Waitlist · account type (360) | Three tiles too narrow, notes one word per line | Full-width rows (icon, name over note) below 440px |
| Waitlist · account type | Business note still said "school or college" (now Education) | "Company, MSME or institute" (en / hi / mr) |
| Home / How it works · "Early access" card | Border showed only as a top-left arc on tall cards | Faint full border under the glow arc |
| Home hero (phones) | Floating badge 4px from the screen edge | Inset 8px below `sm` |
| Mobile menu | Hero text showed through the 95%-opaque panel | Opaque panel with shadow while open |

## Checked, intended
- "Skip to content" link: `sr-only` until focused.
- How it works step tabs: icon above label by design, not wrapped text.
- Waitlist marquee: chips fade at the edges (mask), scrolling by design.
