# Sorelia

Which card to use, with the math shown. First build of the MVP from the Sorelia PRD: a Next.js web app that works on phones and desktops.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Everything is stored in the browser (localStorage); there is no account or server yet.

## What's in this build

| Screen | Route | What it does |
| --- | --- | --- |
| Onboarding | `/start` | Pick cards, choose how you use points, answer the balance question, get the cheat sheet. No login. |
| Which card | `/` | Category keypad and store search. Prints the best card with its math, then your other cards. Handles stores that only take some networks (Costco takes Visa only). |
| Cheat sheet | `/sheet` | Best card for each kind of place. Point-value modes, plain-words mode, print. |
| Rewards | `/rewards` | What you earned and saved last month (rewards plus credits), the yearly pace, what wrong-card purchases cost, your point balances and what they're worth, a "Can I afford it?" search (trips, hotels, things, or any dollar amount) that checks every balance and prints the cheapest way to get it, and every way to spend each program's points, best first, with what your balance turns into (flights, hotel nights, cash). |
| Card | `/card/[id]` | Everything one card gives you: earn rates, credits, purchase and travel protections, perks, fees to watch for. |
| Missed | `/missed` | Loads sample purchases and prints what went on the wrong card and what it cost. Suggests one no-fee card when the wallet is small. |
| Wallet | `/wallet` | Add/remove cards, credits ticked off from purchases, annual-fee keep-or-cancel check, settings. |

The rewards engine is plain TypeScript in `src/lib/` (`catalog.ts`, `merchants.ts`, `engine.ts`) so the planned Expo app can reuse it.

## Replace before launch

These are illustrative and labelled as such in the UI:

- **Card terms** — `src/lib/catalog.ts`. Rates, caps, fees and credits were entered by hand and change often. Each card has a `checked` date shown in the UI.
- **Store coding** — `src/lib/merchants.ts`. How each store is coded (dining, superstore, etc.) needs checking against real statements (PRD phase 0).
- **Point values** — `VALUES` in `src/lib/engine.ts`.
- **Purchases** — `SAMPLE_MONTH` in `src/lib/engine.ts` stands in for bank data.
- **Bank linking** — `src/lib/bank.ts` is a stub. Its header lists the steps to wire Plaid.

## Design

The look is an adding machine: enamel body, graphite keys, answers printed on paper tape. Product facts live in `PRODUCT.md`; the visual system is in `DESIGN.md`.
