# 001. Pricing plan cards

Shared by the home and pricing pages: `app/components/PlanCards.tsx`, text in `app/content/plans.ts` (en / hi / mr).

## Layout
- Tabs: **Individual** (one featured card) and **Organisations** (Business featured, MSME & Education with a "New" banner, Non-profit).
- Each card, top to bottom: plan name, headline, one-line pitch, "Join the waitlist" button (filled when featured, outlined
  otherwise), price, optional rate box, features with one icon each, grey hints pinned to the bottom.
- Rate boxes: Business lists its three investment slabs; MSME & Education lists both types at their per-₹100 rate.
- Below the cards: "1 coin = ₹1 · Losing trades are always free". Interactive sliders live only in `FeeCalculator.tsx`.

## Numbers
Mirror `algova_webapp_api` (ADR 0008, 0016): individual 1 coin / ₹100 net profit; business 10 / 20 / 50 coins per winning
trade up to ₹25,000 / ₹50,000 / above; non-profit 4; MSME and education 1 coin / ₹100 (the default of their admin-set rates,
constants in `PlanCards.tsx`). Welcome 200 (individual) or 50 (organisations) + 50 for connecting the broker; referrals up to 365.
VIP and RM plans are internal and not shown. Change the app first, then these.

## Rules
- Each plan's `features` and its icon list in `PlanCards.tsx` stay the same length and order.
- Hints are short facts or conditions, never marketing claims.
