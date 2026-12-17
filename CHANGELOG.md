# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). One line per user-visible or schema change.

## [Unreleased]

## [0.2.2] - 2026-12-17
Deployed to production 2026-12-17 (Netlify env vars set, rebuilt from git).

### Fixed
- Waitlist and contact forms always failed ("Sorry, we couldn't send your details") since the 2026-12-16 01:51 IST build: Netlify's git builds had no Firebase settings (they were only in the local `.env`). Set in Netlify on 2026-12-17 and rebuilt.

## [0.2.1] - 2026-12-16
Deployed to production 2026-12-16 (Netlify, website only).

### Removed
- Privacy Policy and Delete Account pages: every Sync contacts passage (the app no longer has contact sync, API ADR 0021). The "Choose from contacts" referral picker paragraph stays (nothing uploaded). Policy dated December 16, 2026.

## [0.2.0] - 2026-12-16
Deployed to production 2026-12-16 01:46 IST (Netlify).

### Changed
- Delete Account steps: confirm with the login PIN instead of an OTP (API ADR 0020).

### Added
- `/delete-account/` page (en / hi / mr routes, English text like other legal pages): how to delete an Algova account and what is deleted or kept, for the Google Play data-safety form.

### Changed
- Privacy Policy and Delete Account pages: optional Android contact sync (what is uploaded, analytics only, never shared or messaged, deleted when turned off or on account deletion; API ADR 0019).
- Responsive pass over every page at 360 / 390 / landscape / tablet / desktop (spec 002, report 2026-12-12): calculator, rate boxes, waitlist account types, early-access card border, hero badge inset, opaque mobile menu, centred lone plan card on tablet.
- Non-profit plan card: subtle green "care" tone with a hand-and-heart mark.
- Plan cards made symmetric: sections aligned across cards, three-row rate box on each, only the popular Business card shaded blue (tags replace the MSME banner).
- Plan cards redesigned: Individual / Organisations tabs; Business, MSME & Education and Non-profit cards with a call to action, rate box, icon per feature and grey hints at the bottom. Sliders now live only in the fee calculator.

### Added
- MSME and Education plans on the plan cards, fee calculator and FAQs (1 coin per ₹100 of net profit); non-profit lists no longer name schools and colleges.

### Added
- Pricing page: fee calculator (plan, profit or investment → fee in coins and ₹, and what the free coins on joining are worth).

### Changed
- Schools and colleges are business accounts (business fee tiers), no longer non-profits.

## [0.1.0] - 2026-12-12

First locked version: public marketing website (en/hi/mr).
