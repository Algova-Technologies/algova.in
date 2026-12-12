# 001. Pricing plan cards

Shared by the home and pricing pages: `app/components/PlanCards.tsx`, text in `app/content/plans.ts` (en / hi / mr).

## Layout
- Tabs: **Individual** (one featured card) and **Organisations** (Business, MSME & Education, Non-profit).
- Only the featured card (Business; Individual on its tab) is shaded blue, with a filled button and a blue "Popular" tag.
  MSME & Education is white with an outlined button and a neutral "New" tag. Non-profit has a quiet "care" tone: a soft
  green wash and border, green icons and button outline, and a small hand-and-heart mark top right (sized to the name row
  so alignment holds).
- Symmetry: every card has the same six sections (header, button, price, rate box, features, hints) on shared CSS subgrid
  rows, so each section starts at the same height across cards; hints sit at the bottom.
- Rate boxes have three rows each and stretch to the same height: Business and Non-profit list the three investment slabs
  (Non-profit at 4 coins in each); MSME & Education lists MSME, Education and "Wins under ₹100: Free".
- Below the cards: "1 coin = ₹1 · Losing trades are always free". Interactive sliders live only in `FeeCalculator.tsx`.

## Numbers
Mirror `algova_webapp_api` (ADR 0008, 0016): individual 1 coin / ₹100 net profit; business 10 / 20 / 50 coins per winning
trade up to ₹25,000 / ₹50,000 / above; non-profit 4; MSME and education 1 coin / ₹100 (the default of their admin-set rates,
constants in `PlanCards.tsx`). Welcome 200 (individual) or 50 (organisations) + 50 for connecting the broker; referrals up to 365.
VIP and RM plans are internal and not shown. Change the app first, then these.

## Rules
- Each plan's `features` and its icon list in `PlanCards.tsx` stay the same length and order.
- Hints are short facts or conditions, never marketing claims.
