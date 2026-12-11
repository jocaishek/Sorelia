# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) web app, mobile-first, installable as a PWA. Chosen by the user over Expo for the first build. The rewards engine lives in plain TypeScript so a later Expo app can reuse it.

## Users

People with one to many credit cards who want to know which card to use at a given store, without studying reward charts. Four segments from the PRD: the one-or-two-card beginner, the 3–6 card optimizer, the points traveler, and the household manager. The real moment of use is standing at a register or a checkout page with seconds to decide.

## Product Purpose

Sorelia tells you which card to use for each purchase, shows what you missed by using the wrong one, tracks credits and annual fees, and tells you whether a card is worth keeping. Success is a person reaching a useful "use this card for that" cheat sheet in under 60 seconds, before linking any bank.

## Positioning

"The card app that shows its work." Value before linking; every estimate shown as a range with its assumptions and the date rates were last checked; no money from banks at launch, so recommendations stay neutral; tells people carrying a balance to pay it down first. Competitors: CardPointers (manual entry, iPhone-first, $99.99/yr), MaxRewards (stored credentials), Kudos/Credit Karma/NerdWallet (paid by card referrals).

## Operating Context

Used on a phone at the register, in a browser at online checkout, and occasionally on desktop for the monthly missed-rewards review and the keep-or-cancel decision before an annual fee.

## Capabilities and Constraints

- First build: card picker onboarding, cheat sheet, "which card here?" lookup, sample-data bank link, missed-rewards report, credits tracker, keep-or-cancel check.
- Bank linking uses clearly labeled sample transactions. Plaid is a marked stub, not wired.
- Card reward data is a hand-maintained catalog with a "last checked" date per card; it is illustrative and must be verified before launch.
- Point values have three modes: Cash, Balanced, Travel.
- Plans: Free, Plus at $4.99/mo or $39.99/yr, Household $59.99/yr (from the PRD; not yet validated).

## Brand Commitments

Name "Sorelia" (trademark check pending). Plain-language voice; a plain-language mode exists. Spanish is planned.

## Evidence on Hand

No real users, testimonials, partners, or press. Never fabricate them. All transactions in the build are synthetic and labeled as sample data.

## Product Principles

1. Useful before asking for anything.
2. Show the math; never a bare number.
3. Neutral: no issuer money shapes a recommendation.
4. Works for one card as well as ten.
5. Fast at the register beats complete in a settings screen.

## Accessibility & Inclusion

WCAG 2.2 AA. Large tap targets for one-handed use at a register. Plain-language mode. Card identity never relies on color alone.
