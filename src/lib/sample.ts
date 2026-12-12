import { CHAINS } from "./chains";

/**
 * Placeholder data for the redesigned screens. Everything here is sample data
 * and is labelled that way in the interface. Totals are never typed in: each
 * one is worked out from the rows under it, so every number on a screen adds
 * up to the numbers beside it.
 *
 * Today is fixed at 7 December 2026 so the screens read the same every time.
 */

export const TODAY = {
  year: 2026,
  month: 11,
  day: 7,
  daysInMonth: 31,
} as const;

export type Cat =
  | "groceries"
  | "dining"
  | "travel"
  | "online"
  | "gas"
  | "streaming"
  | "transit"
  | "other";

export const CAT_LABEL: Record<Cat, string> = {
  groceries: "Groceries",
  dining: "Dining",
  travel: "Travel",
  online: "Online shopping",
  gas: "Gas",
  streaming: "Streaming",
  transit: "Rides and transit",
  other: "Everything else",
};

/** Chart colour per category, as a CSS variable from globals.css. */
export const CAT_COLOR: Record<Cat, string> = {
  groceries: "var(--color-cat-groceries)",
  dining: "var(--color-cat-dining)",
  travel: "var(--color-cat-travel)",
  online: "var(--color-cat-online)",
  gas: "var(--color-cat-gas)",
  streaming: "var(--color-cat-streaming)",
  transit: "var(--color-cat-transit)",
  other: "var(--color-cat-other)",
};

export const CATS: Cat[] = [
  "groceries",
  "dining",
  "travel",
  "online",
  "gas",
  "streaming",
  "transit",
  "other",
];

/* ------------------------------------------------------------------ cards */

export type Program = "ur" | "mr" | "cash" | "ty";

export interface WalletCard {
  id: string;
  name: string;
  short: string;
  issuer: string;
  last4: string;
  art: string;
  fee: number;
  renews: string;
  program: Program;
  /** Points (or percent for cash back) per dollar, by category. */
  earn: Record<Cat, number>;
  /** One line for the card face: what this card is for. */
  bestFor: string;
  network: "Visa" | "Mastercard" | "American Express";
}

export const WALLET: WalletCard[] = [
  {
    id: "amex-gold",
    name: "American Express Gold Card",
    short: "Amex Gold",
    issuer: "American Express",
    last4: "1007",
    art: "/cards/amex-gold.webp",
    fee: 325,
    renews: "Aug 2027",
    program: "mr",
    earn: {
      groceries: 4,
      dining: 4,
      travel: 1,
      online: 1,
      gas: 1,
      streaming: 1,
      transit: 1,
      other: 1,
    },
    bestFor: "Dining",
    network: "American Express",
  },
  {
    id: "bcp",
    name: "Blue Cash Preferred",
    short: "Blue Cash Preferred",
    issuer: "American Express",
    last4: "3390",
    art: "/cards/bcp.webp",
    fee: 95,
    renews: "May 2027",
    program: "cash",
    earn: {
      groceries: 6,
      dining: 1,
      travel: 1,
      online: 1,
      gas: 3,
      streaming: 6,
      transit: 3,
      other: 1,
    },
    bestFor: "Groceries, streaming, gas",
    network: "American Express",
  },
  {
    id: "csp",
    name: "Chase Sapphire Preferred",
    short: "Sapphire Preferred",
    issuer: "Chase",
    last4: "4821",
    art: "/cards/csp.webp",
    fee: 95,
    renews: "Mar 2027",
    program: "ur",
    earn: {
      groceries: 1,
      dining: 3,
      travel: 2,
      online: 1,
      gas: 3,
      streaming: 3,
      transit: 2,
      other: 1,
    },
    bestFor: "Travel, gas",
    network: "Visa",
  },
  {
    id: "citi-dc",
    name: "Citi Double Cash",
    short: "Double Cash",
    issuer: "Citi",
    last4: "5512",
    art: "/cards/citi-dc.webp",
    fee: 0,
    renews: "No fee",
    program: "ty",
    earn: {
      groceries: 2,
      dining: 2,
      travel: 2,
      online: 2,
      gas: 2,
      streaming: 2,
      transit: 2,
      other: 2,
    },
    bestFor: "Everything else",
    network: "Mastercard",
  },
];

export const CARD: Record<string, WalletCard> = Object.fromEntries(
  WALLET.map((c) => [c.id, c]),
);

/* --------------------------------------------------------------- programs */

export type Mode = "cash" | "balanced" | "travel";

export const MODE_LABEL: Record<Mode, string> = {
  cash: "Cash",
  balanced: "Balanced",
  travel: "Travel",
};

export const MODE_HINT: Record<Mode, string> = {
  cash: "What you'd get as a statement credit",
  balanced: "A middle value most people can reach",
  travel: "What a good flight or hotel booking gets you",
};

export interface ProgramInfo {
  key: Program;
  name: string;
  unit: "pts" | "$";
  balance: number;
  /** Cents a point is worth in each mode. Cash back is always 1. */
  cents: Record<Mode, number>;
  /** Points earned per month on average, for "at your pace". */
  pace: number;
}

export const PROGRAMS: ProgramInfo[] = [
  {
    key: "ur",
    name: "Chase Ultimate Rewards",
    unit: "pts",
    balance: 64210,
    cents: { cash: 1, balanced: 1.25, travel: 1.7 },
    pace: 4900,
  },
  {
    key: "mr",
    name: "Amex Membership Rewards",
    unit: "pts",
    balance: 38940,
    cents: { cash: 0.6, balanced: 1.2, travel: 1.6 },
    pace: 3600,
  },
  {
    key: "cash",
    name: "Blue Cash Preferred",
    unit: "$",
    balance: 212.4,
    cents: { cash: 100, balanced: 100, travel: 100 },
    pace: 31,
  },
  {
    key: "ty",
    name: "Citi ThankYou Points",
    unit: "pts",
    balance: 9860,
    cents: { cash: 1, balanced: 1, travel: 1.3 },
    pace: 1500,
  },
];

export const PROGRAM: Record<Program, ProgramInfo> = Object.fromEntries(
  PROGRAMS.map((p) => [p.key, p]),
) as Record<Program, ProgramInfo>;

/** Dollars a program's balance is worth in a mode. */
export function programValue(p: ProgramInfo, mode: Mode) {
  return p.unit === "$" ? p.balance : (p.balance * p.cents[mode]) / 100;
}

/** Percent back a card earns in a category, at the balanced value. */
export function rateFor(card: WalletCard, cat: Cat, mode: Mode = "balanced") {
  const p = PROGRAM[card.program];
  return p.unit === "$"
    ? card.earn[cat]
    : ((card.earn[cat] * p.cents[mode]) / 100) * 100;
}

/** The card in the wallet that earns most in a category. */
export function bestCard(cat: Cat, mode: Mode = "balanced") {
  return WALLET.reduce(
    (best, c) => (rateFor(c, cat, mode) > rateFor(best, cat, mode) ? c : best),
    WALLET[0],
  );
}

/* ----------------------------------------------------------- transactions */

export interface Purchase {
  id: string;
  day: number;
  merchant: string;
  cat: Cat;
  amount: number;
  cardId: string;
}

/** December so far, newest first. */
export const DECEMBER: Purchase[] = [
  {
    id: "t12",
    day: 7,
    merchant: "Whole Foods Market",
    cat: "groceries",
    amount: 84.27,
    cardId: "bcp",
  },
  {
    id: "t11",
    day: 7,
    merchant: "Starbucks",
    cat: "dining",
    amount: 6.5,
    cardId: "amex-gold",
  },
  {
    id: "t10",
    day: 6,
    merchant: "Shell",
    cat: "gas",
    amount: 48.1,
    cardId: "citi-dc",
  },
  {
    id: "t09",
    day: 6,
    merchant: "Uber Eats",
    cat: "dining",
    amount: 17.85,
    cardId: "csp",
  },
  {
    id: "t08",
    day: 5,
    merchant: "Apple",
    cat: "online",
    amount: 129,
    cardId: "citi-dc",
  },
  {
    id: "t07",
    day: 5,
    merchant: "Netflix",
    cat: "streaming",
    amount: 15.49,
    cardId: "bcp",
  },
  {
    id: "t06",
    day: 4,
    merchant: "Delta Air Lines",
    cat: "travel",
    amount: 268.4,
    cardId: "csp",
  },
  {
    id: "t05",
    day: 3,
    merchant: "Lidl",
    cat: "groceries",
    amount: 61.32,
    cardId: "amex-gold",
  },
  {
    id: "t04",
    day: 3,
    merchant: "Uber",
    cat: "transit",
    amount: 23.75,
    cardId: "csp",
  },
  {
    id: "t03",
    day: 2,
    merchant: "Target",
    cat: "other",
    amount: 74.18,
    cardId: "citi-dc",
  },
  {
    id: "t02",
    day: 1,
    merchant: "Spotify",
    cat: "streaming",
    amount: 11.99,
    cardId: "bcp",
  },
  {
    id: "t01",
    day: 1,
    merchant: "McDonald's",
    cat: "dining",
    amount: 14.2,
    cardId: "amex-gold",
  },
];

export interface Scored extends Purchase {
  card: WalletCard;
  best: WalletCard;
  earned: number;
  missed: number;
}

export function score(p: Purchase, mode: Mode = "balanced"): Scored {
  const card = CARD[p.cardId];
  const best = bestCard(p.cat, mode);
  // Whole cents per purchase, so every total on screen equals the sum of its rows.
  const cents = (n: number) => Math.round(n * 100) / 100;
  const earned = cents((p.amount * rateFor(card, p.cat, mode)) / 100);
  const could = cents((p.amount * rateFor(best, p.cat, mode)) / 100);
  return {
    ...p,
    card,
    best,
    earned,
    missed: Math.max(0, cents(could - earned)),
  };
}

export const DECEMBER_SCORED = DECEMBER.map((p) => score(p));

export function totals(rows: Scored[]) {
  const spent = rows.reduce((s, r) => s + r.amount, 0);
  const earned = rows.reduce((s, r) => s + r.earned, 0);
  const missed = rows.reduce((s, r) => s + r.missed, 0);
  const onBest = rows.filter((r) => r.missed < 0.005).length;
  return { spent, earned, missed, onBest, count: rows.length };
}

/* ---------------------------------------------------------------- months */

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
export const MONTHS_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * How much of each category went on a card that was not the best one, for the
 * months before linking (December is worked out purchase by purchase).
 */
const OFF_BEST_SHARE: Record<Cat, number> = {
  groceries: 0.35,
  dining: 0.3,
  travel: 0.1,
  online: 0,
  gas: 0.6,
  streaming: 0,
  transit: 0.5,
  other: 0,
};

/** Second-best rate when the wrong card was used, by category. */
const OFF_BEST_RATE: Record<Cat, number> = {
  groceries: 4.8,
  dining: 3.75,
  travel: 2,
  online: 2,
  gas: 2,
  streaming: 6,
  transit: 2.5,
  other: 2,
};

/** Spending by category for January to November 2026. */
const HISTORY: Record<Cat, number>[] = [
  {
    groceries: 612,
    dining: 388,
    travel: 240,
    online: 402,
    gas: 168,
    streaming: 27,
    transit: 96,
    other: 477,
  },
  {
    groceries: 574,
    dining: 342,
    travel: 0,
    online: 365,
    gas: 151,
    streaming: 27,
    transit: 88,
    other: 633,
  },
  {
    groceries: 641,
    dining: 455,
    travel: 486,
    online: 318,
    gas: 172,
    streaming: 27,
    transit: 112,
    other: 429,
  },
  {
    groceries: 598,
    dining: 401,
    travel: 118,
    online: 377,
    gas: 160,
    streaming: 27,
    transit: 104,
    other: 570,
  },
  {
    groceries: 655,
    dining: 512,
    travel: 642,
    online: 341,
    gas: 178,
    streaming: 27,
    transit: 131,
    other: 384,
  },
  {
    groceries: 627,
    dining: 548,
    travel: 820,
    online: 296,
    gas: 204,
    streaming: 27,
    transit: 146,
    other: 452,
  },
  {
    groceries: 603,
    dining: 497,
    travel: 710,
    online: 312,
    gas: 211,
    streaming: 27,
    transit: 158,
    other: 442,
  },
  {
    groceries: 644,
    dining: 463,
    travel: 395,
    online: 366,
    gas: 196,
    streaming: 27,
    transit: 121,
    other: 493,
  },
  {
    groceries: 610,
    dining: 430,
    travel: 204,
    online: 389,
    gas: 182,
    streaming: 27,
    transit: 109,
    other: 569,
  },
  {
    groceries: 662,
    dining: 471,
    travel: 310,
    online: 455,
    gas: 177,
    streaming: 27,
    transit: 117,
    other: 571,
  },
  {
    groceries: 731,
    dining: 566,
    travel: 288,
    online: 742,
    gas: 169,
    streaming: 27,
    transit: 132,
    other: 585,
  },
];

export interface MonthSummary {
  index: number;
  label: string;
  long: string;
  partial: boolean;
  byCat: Record<Cat, number>;
  spent: number;
  earned: number;
  missed: number;
}

function summarizeHistory(i: number, byCat: Record<Cat, number>): MonthSummary {
  let spent = 0;
  let earned = 0;
  let missed = 0;
  for (const cat of CATS) {
    const amount = byCat[cat];
    const best = rateFor(bestCard(cat), cat);
    const off = amount * OFF_BEST_SHARE[cat];
    const lost = (off * Math.max(0, best - OFF_BEST_RATE[cat])) / 100;
    spent += amount;
    earned += (amount * best) / 100 - lost;
    missed += lost;
  }
  return {
    index: i,
    label: MONTHS[i],
    long: MONTHS_LONG[i],
    partial: false,
    byCat,
    spent,
    earned,
    missed,
  };
}

function summarizeDecember(): MonthSummary {
  const byCat = Object.fromEntries(CATS.map((c) => [c, 0])) as Record<
    Cat,
    number
  >;
  for (const p of DECEMBER) byCat[p.cat] += p.amount;
  const t = totals(DECEMBER_SCORED);
  return {
    index: 11,
    label: "Dec",
    long: "December",
    partial: true,
    byCat,
    spent: t.spent,
    earned: t.earned,
    missed: t.missed,
  };
}

export const YEAR: MonthSummary[] = [
  ...HISTORY.map((m, i) => summarizeHistory(i, m)),
  summarizeDecember(),
];

/** Missed money in a month, largest first, by the fix that would have saved it. */
export function fixesFor(m: MonthSummary) {
  if (m.partial) {
    const byCat = new Map<
      Cat,
      { cat: Cat; missed: number; count: number; used: Set<string> }
    >();
    for (const r of DECEMBER_SCORED) {
      if (r.missed < 0.005) continue;
      const row = byCat.get(r.cat) ?? {
        cat: r.cat,
        missed: 0,
        count: 0,
        used: new Set<string>(),
      };
      row.missed += r.missed;
      row.count += 1;
      row.used.add(r.card.short);
      byCat.set(r.cat, row);
    }
    return [...byCat.values()]
      .map((r) => ({
        cat: r.cat,
        missed: r.missed,
        best: bestCard(r.cat),
        count: r.count,
      }))
      .sort((a, b) => b.missed - a.missed);
  }
  return CATS.map((cat) => {
    const off = m.byCat[cat] * OFF_BEST_SHARE[cat];
    const lost =
      (off * Math.max(0, rateFor(bestCard(cat), cat) - OFF_BEST_RATE[cat])) /
      100;
    return {
      cat,
      missed: lost,
      best: bestCard(cat),
      count: Math.max(1, Math.round(off / 42)),
    };
  })
    .filter((r) => r.missed >= 0.005)
    .sort((a, b) => b.missed - a.missed);
}

/**
 * November by day, as a running total: the month's real total spread over
 * 30 days with the weekend bumps card spending usually has. Used to compare
 * December with the same days of November.
 */
export function cumulativeNovember() {
  const total = YEAR[10].spent;
  const weights = Array.from({ length: 30 }, (_, i) => {
    const dow = (i + 6) % 7; // 1 Nov 2026 is a Sunday
    const weekend = dow === 5 || dow === 6 ? 1.45 : 1;
    const thanksgiving = i >= 24 && i <= 28 ? 1.6 : 1;
    return weekend * thanksgiving * (0.85 + ((i * 37) % 11) / 30);
  });
  const sum = weights.reduce((a, b) => a + b, 0);
  let run = 0;
  return weights.map((w) => (run += (w / sum) * total));
}

/* --------------------------------------------------------------- credits */

export interface Credit {
  id: string;
  cardId: string;
  name: string;
  amount: number;
  used: number;
  period: string;
  /** Days left before it resets and the rest is lost. */
  daysLeft: number;
}

export const CREDITS: Credit[] = [
  {
    id: "resy",
    cardId: "amex-gold",
    name: "Resy dining credit",
    amount: 50,
    used: 0,
    period: "Jul to Dec",
    daysLeft: 24,
  },
  {
    id: "uber",
    cardId: "amex-gold",
    name: "Uber Cash",
    amount: 10,
    used: 0,
    period: "Monthly",
    daysLeft: 24,
  },
  {
    id: "dining",
    cardId: "amex-gold",
    name: "Grubhub dining credit",
    amount: 10,
    used: 6.5,
    period: "Monthly",
    daysLeft: 24,
  },
  {
    id: "dunkin",
    cardId: "amex-gold",
    name: "Dunkin' credit",
    amount: 7,
    used: 0,
    period: "Monthly",
    daysLeft: 24,
  },
  {
    id: "disney",
    cardId: "bcp",
    name: "Disney streaming credit",
    amount: 7,
    used: 7,
    period: "Monthly",
    daysLeft: 24,
  },
  {
    id: "hotel",
    cardId: "csp",
    name: "Chase Travel hotel credit",
    amount: 50,
    used: 0,
    period: "Card year",
    daysLeft: 112,
  },
];

export function creditsLeft(list = CREDITS) {
  return list.reduce((s, c) => s + (c.amount - c.used), 0);
}

/* ------------------------------------------------------------- fee check */

/**
 * Is the annual fee worth it? What the card earned over what a no-fee 2% card
 * would have earned on the same spending, plus the credits actually used,
 * minus the fee. Twelve months to the end of November.
 */
export interface FeeCheck {
  card: WalletCard;
  spentOnIt: number;
  extraRewards: number;
  creditsUsed: number;
  net: number;
  verdict: "keep" | "close" | "review";
}

/** What went on each card in the twelve months to November 30, and on what. */
const YEAR_ON_CARD: Record<
  string,
  { spent: number; mix: Partial<Record<Cat, number>>; creditsUsed: number }
> = {
  "amex-gold": {
    spent: 9840,
    mix: { dining: 0.52, groceries: 0.38, other: 0.1 },
    creditsUsed: 214,
  },
  bcp: {
    spent: 6920,
    mix: { groceries: 0.74, streaming: 0.05, gas: 0.21 },
    creditsUsed: 84,
  },
  csp: {
    spent: 7380,
    mix: { travel: 0.71, dining: 0.18, transit: 0.11 },
    creditsUsed: 50,
  },
  "citi-dc": {
    spent: 6405,
    mix: { online: 0.46, other: 0.42, gas: 0.12 },
    creditsUsed: 0,
  },
};

export interface CardYear {
  card: WalletCard;
  spent: number;
  earned: number;
  creditsUsed: number;
}

export function cardYear(card: WalletCard): CardYear {
  const y = YEAR_ON_CARD[card.id];
  let earned = 0;
  for (const [cat, share] of Object.entries(y.mix) as [Cat, number][]) {
    earned += (y.spent * share * rateFor(card, cat)) / 100;
  }
  return { card, spent: y.spent, earned, creditsUsed: y.creditsUsed };
}

export function feeCheck(card: WalletCard): FeeCheck {
  const y = cardYear(card);
  const extraRewards = y.earned - y.spent * 0.02;
  const net = extraRewards + y.creditsUsed - card.fee;
  const verdict = net > 75 ? "keep" : net > 0 ? "close" : "review";
  return {
    card,
    spentOnIt: y.spent,
    extraRewards,
    creditsUsed: y.creditsUsed,
    net,
    verdict,
  };
}

export const FEE_CHECKS: FeeCheck[] = WALLET.filter((c) => c.fee > 0).map(
  feeCheck,
);

/* -------------------------------------------------------------- the terms */

/**
 * What each card is good at and what to watch for, in plain words. Written
 * from each issuer's published terms; check them before relying on them.
 */
export const TERMS: Record<
  string,
  { good: string[]; watch: string[]; checked: string }
> = {
  "amex-gold": {
    good: [
      "4x points at restaurants worldwide, up to $50,000 a year",
      "4x points at US supermarkets, up to $25,000 a year",
      "3x points on flights booked with the airline or Amex Travel",
      "Up to $424 a year in dining, Uber, Resy and Dunkin' credits",
      "Points transfer to airline and hotel partners",
      "No fees on purchases abroad",
    ],
    watch: [
      "$325 annual fee, the highest in your wallet",
      "Most credits come in monthly pieces that don't roll over",
      "Only 1x on everything outside its bonus categories",
      "Supermarket bonus skips superstores and warehouse clubs",
      "Amex is taken at fewer places, especially abroad",
    ],
    checked: "Dec 1, 2026",
  },
  bcp: {
    good: [
      "6% back at US supermarkets on up to $6,000 a year",
      "6% back on select US streaming services",
      "3% back on US gas and on transit, rideshare included",
      "$7 a month back on the Disney streaming bundle",
      "Cash back, no point values to work out",
    ],
    watch: [
      "$95 annual fee after the first year",
      "2.7% fee on purchases made abroad",
      "Supermarket rate drops to 1% after $6,000 a year",
      "Cash back can't move to travel partners",
      "Superstores and warehouse clubs don't count as supermarkets",
    ],
    checked: "Dec 1, 2026",
  },
  csp: {
    good: [
      "5x points on travel booked through Chase Travel",
      "3x points on dining, select streaming and online groceries",
      "2x points on all other travel",
      "$50 a year back on hotels booked through Chase Travel",
      "Points transfer 1:1 to partners like Hyatt and United",
      "Trip delay and cancellation cover, primary rental car cover",
    ],
    watch: [
      "$95 annual fee",
      "Only 1x at grocery stores (3x on online groceries)",
      "Best value needs transfers to travel partners",
      "The hotel credit only works on Chase Travel bookings",
    ],
    checked: "Dec 1, 2026",
  },
  "citi-dc": {
    good: [
      "2% back on everything: 1% when you buy, 1% when you pay",
      "No annual fee",
      "Simple: no categories to track",
      "Intro 0% on balance transfers for 18 months",
    ],
    watch: [
      "3% fee on purchases made abroad",
      "No bonus categories, so specialty cards beat it there",
      "Few travel or purchase protections",
      "Balance transfers carry a fee",
    ],
    checked: "Dec 1, 2026",
  },
};

/* ------------------------------------------------------------------ goal */

/* -------------------------------------------------------------- merchants */

/**
 * Places the store search knows, each with the category its purchases land in.
 * Optional rules for the places that break the obvious guess:
 * - only: the card networks it takes (an empty list means no credit cards)
 * - fee: percent it charges to pay with a credit card
 * - note: why it lands where it does
 */
export interface Place {
  name: string;
  cat: Cat;
  only?: WalletCard["network"][];
  fee?: number;
  note?: string;
}

const RESEARCHED: Place[] = [
  { name: "Whole Foods Market", cat: "groceries" },
  { name: "Trader Joe's", cat: "groceries" },
  { name: "Kroger", cat: "groceries" },
  { name: "Safeway", cat: "groceries" },
  { name: "Publix", cat: "groceries" },
  { name: "H-E-B", cat: "groceries" },
  { name: "Wegmans", cat: "groceries" },
  { name: "Aldi", cat: "groceries" },
  { name: "Lidl", cat: "groceries" },
  { name: "Instacart", cat: "groceries" },
  { name: "H Mart", cat: "groceries" },
  { name: "99 Ranch Market", cat: "groceries" },
  { name: "Mitsuwa Marketplace", cat: "groceries" },
  { name: "Weee!", cat: "groceries" },
  { name: "Sprouts Farmers Market", cat: "groceries" },
  { name: "Erewhon", cat: "groceries" },
  { name: "Gelson's", cat: "groceries" },
  { name: "Ralphs", cat: "groceries" },
  { name: "Vons", cat: "groceries" },
  { name: "Albertsons", cat: "groceries" },
  { name: "Food Lion", cat: "groceries" },
  { name: "Giant Food", cat: "groceries" },
  { name: "Stop & Shop", cat: "groceries" },
  { name: "ShopRite", cat: "groceries" },
  { name: "Smart & Final", cat: "groceries" },
  { name: "Grocery Outlet", cat: "groceries" },
  { name: "Harris Teeter", cat: "groceries" },
  { name: "FreshDirect", cat: "groceries" },
  { name: "Starbucks", cat: "dining" },
  { name: "Chipotle", cat: "dining" },
  { name: "Sweetgreen", cat: "dining" },
  { name: "Chick-fil-A", cat: "dining" },
  { name: "Panera Bread", cat: "dining" },
  { name: "Domino's", cat: "dining" },
  { name: "McDonald's", cat: "dining" },
  { name: "Dunkin'", cat: "dining" },
  { name: "Uber Eats", cat: "dining" },
  { name: "DoorDash", cat: "dining" },
  { name: "Grubhub", cat: "dining" },
  { name: "In-N-Out Burger", cat: "dining" },
  { name: "Shake Shack", cat: "dining" },
  { name: "Five Guys", cat: "dining" },
  { name: "Taco Bell", cat: "dining" },
  { name: "Wendy's", cat: "dining" },
  { name: "Burger King", cat: "dining" },
  { name: "Jack in the Box", cat: "dining" },
  { name: "Arby's", cat: "dining" },
  { name: "Panda Express", cat: "dining" },
  { name: "Popeyes", cat: "dining" },
  { name: "KFC", cat: "dining" },
  { name: "Raising Cane's", cat: "dining" },
  { name: "Wingstop", cat: "dining" },
  { name: "Pizza Hut", cat: "dining" },
  { name: "Cava", cat: "dining" },
  { name: "Denny's", cat: "dining" },
  { name: "Chili's", cat: "dining" },
  { name: "The Cheesecake Factory", cat: "dining" },
  { name: "Din Tai Fung", cat: "dining" },
  { name: "Jollibee", cat: "dining" },
  { name: "Dutch Bros", cat: "dining" },
  { name: "Peet's Coffee", cat: "dining" },
  { name: "Paris Baguette", cat: "dining" },
  { name: "Sonic Drive-In", cat: "dining" },
  { name: "OpenTable", cat: "dining" },
  { name: "Shell", cat: "gas" },
  { name: "Chevron", cat: "gas" },
  { name: "ExxonMobil", cat: "gas" },
  { name: "BP", cat: "gas" },
  { name: "Wawa", cat: "gas" },
  { name: "Circle K", cat: "gas" },
  { name: "Speedway", cat: "gas" },
  { name: "Sunoco", cat: "gas" },
  { name: "Mobil", cat: "gas" },
  { name: "Phillips 66", cat: "gas" },
  { name: "Sheetz", cat: "gas" },
  { name: "QuikTrip", cat: "gas" },
  { name: "Buc-ee's", cat: "gas" },
  { name: "Casey's", cat: "gas" },
  { name: "Delta Air Lines", cat: "travel" },
  { name: "United Airlines", cat: "travel" },
  { name: "American Airlines", cat: "travel" },
  { name: "Southwest Airlines", cat: "travel" },
  { name: "JetBlue", cat: "travel" },
  { name: "Marriott", cat: "travel" },
  { name: "Hilton", cat: "travel" },
  { name: "Hyatt", cat: "travel" },
  { name: "Airbnb", cat: "travel" },
  { name: "Expedia", cat: "travel" },
  { name: "Booking.com", cat: "travel" },
  { name: "EVA Air", cat: "travel" },
  { name: "Alaska Airlines", cat: "travel" },
  { name: "Hawaiian Airlines", cat: "travel" },
  { name: "Spirit Airlines", cat: "travel" },
  { name: "Frontier Airlines", cat: "travel" },
  { name: "Air Canada", cat: "travel" },
  { name: "British Airways", cat: "travel" },
  { name: "Lufthansa", cat: "travel" },
  { name: "Air France", cat: "travel" },
  { name: "KLM", cat: "travel" },
  { name: "Emirates", cat: "travel" },
  { name: "Virgin Atlantic", cat: "travel" },
  { name: "Turkish Airlines", cat: "travel" },
  { name: "Singapore Airlines", cat: "travel" },
  { name: "Cathay Pacific", cat: "travel" },
  { name: "Japan Airlines", cat: "travel" },
  { name: "All Nippon Airways", cat: "travel" },
  { name: "Korean Air", cat: "travel" },
  { name: "IHG Hotels", cat: "travel" },
  { name: "Four Seasons", cat: "travel" },
  { name: "Vrbo", cat: "travel" },
  { name: "Hotels.com", cat: "travel" },
  { name: "Kayak", cat: "travel" },
  { name: "Priceline", cat: "travel" },
  { name: "Hertz", cat: "travel" },
  { name: "Enterprise Rent-A-Car", cat: "travel" },
  { name: "Avis", cat: "travel" },
  { name: "Amtrak", cat: "travel" },
  { name: "Royal Caribbean", cat: "travel" },
  { name: "Uber", cat: "transit" },
  { name: "Lyft", cat: "transit" },
  { name: "Waymo", cat: "transit" },
  { name: "Lime", cat: "transit" },
  { name: "Citi Bike", cat: "transit" },
  { name: "NJ Transit", cat: "transit" },
  { name: "ParkMobile", cat: "transit" },
  { name: "SpotHero", cat: "transit" },
  { name: "Netflix", cat: "streaming" },
  { name: "Spotify", cat: "streaming" },
  { name: "YouTube", cat: "streaming" },
  { name: "Hulu", cat: "streaming" },
  { name: "Max", cat: "streaming" },
  { name: "Disney+", cat: "streaming" },
  { name: "Peacock", cat: "streaming" },
  { name: "Prime Video", cat: "streaming" },
  { name: "Paramount+", cat: "streaming" },
  { name: "Crunchyroll", cat: "streaming" },
  { name: "Audible", cat: "streaming" },
  { name: "SiriusXM", cat: "streaming" },
  { name: "Tidal", cat: "streaming" },
  { name: "Pandora", cat: "streaming" },
  { name: "Twitch", cat: "streaming" },
  { name: "ESPN+", cat: "streaming" },
  { name: "Sling TV", cat: "streaming" },
  { name: "Amazon", cat: "online" },
  { name: "Apple", cat: "online" },
  { name: "eBay", cat: "online" },
  { name: "Etsy", cat: "online" },
  { name: "Wayfair", cat: "online" },
  { name: "Chewy", cat: "online" },
  { name: "Nike", cat: "online" },
  { name: "Canon", cat: "online" },
  { name: "B&H Photo", cat: "online" },
  { name: "Adorama", cat: "online" },
  { name: "Newegg", cat: "online" },
  { name: "Dell", cat: "online" },
  { name: "Samsung", cat: "online" },
  { name: "Microsoft", cat: "online" },
  { name: "Steam", cat: "online" },
  { name: "PlayStation", cat: "online" },
  { name: "Nintendo", cat: "online" },
  { name: "Zappos", cat: "online" },
  { name: "Warby Parker", cat: "online" },
  { name: "Glossier", cat: "online" },
  { name: "Allbirds", cat: "online" },
  { name: "SSENSE", cat: "online" },
  { name: "StockX", cat: "online" },
  { name: "Shein", cat: "online" },
  { name: "Temu", cat: "online" },
  { name: "Target", cat: "other" },
  // US Costco warehouses take Visa credit cards only.
  {
    name: "Costco",
    cat: "other",
    only: ["Visa"],
    note: "Costco warehouses take Visa credit cards only",
  },
  { name: "Walmart", cat: "other" },
  { name: "Best Buy", cat: "other" },
  { name: "Home Depot", cat: "other" },
  { name: "Lowe's", cat: "other" },
  { name: "CVS", cat: "other" },
  { name: "Walgreens", cat: "other" },
  { name: "Sephora", cat: "other" },
  { name: "IKEA", cat: "other" },
  { name: "Ralph Lauren", cat: "other" },
  { name: "Vineyard Vines", cat: "other" },
  { name: "J.Crew", cat: "other" },
  { name: "Uniqlo", cat: "other" },
  { name: "Zara", cat: "other" },
  { name: "Lululemon", cat: "other" },
  { name: "Patagonia", cat: "other" },
  { name: "REI", cat: "other" },
  { name: "Nordstrom", cat: "other" },
  { name: "Macy's", cat: "other" },
  { name: "Bloomingdale's", cat: "other" },
  { name: "Saks Fifth Avenue", cat: "other" },
  { name: "TJ Maxx", cat: "other" },
  { name: "Ulta Beauty", cat: "other" },
  { name: "Apple Store", cat: "other" },
  { name: "Williams Sonoma", cat: "other" },
  { name: "Crate & Barrel", cat: "other" },
  { name: "Sam's Club", cat: "other" },
  { name: "Dick's Sporting Goods", cat: "other" },
  { name: "Petco", cat: "other" },
  { name: "Barnes & Noble", cat: "other" },
  { name: "Coach", cat: "other" },
  // Edge cases: places where the obvious category, card or fee is wrong.
  {
    name: "BJ's Wholesale Club",
    cat: "other",
    note: "Warehouse clubs count as everything else, even for food",
  },
  {
    name: "Dollar General",
    cat: "other",
    note: "Discount stores count as everything else, even for food",
  },
  {
    name: "Walmart Pickup",
    cat: "other",
    note: "Walmart orders count as Walmart, even when it's all food",
  },
  {
    name: "Target.com",
    cat: "other",
    note: "Target counts as a superstore online too",
  },
  { name: "Kohl's", cat: "other" },
  { name: "JCPenney", cat: "other" },
  { name: "Marshalls", cat: "other" },
  { name: "Burlington", cat: "other" },
  { name: "Ross Dress for Less", cat: "other" },
  { name: "HomeGoods", cat: "other" },
  { name: "Menards", cat: "other" },
  { name: "Tractor Supply", cat: "other" },
  { name: "GameStop", cat: "other" },
  { name: "Staples", cat: "other" },
  { name: "Office Depot", cat: "other" },
  { name: "AutoZone", cat: "other" },
  { name: "O'Reilly Auto Parts", cat: "other" },
  { name: "PetSmart", cat: "other" },
  { name: "Bass Pro Shops", cat: "other" },
  { name: "Academy Sports", cat: "other" },
  { name: "Foot Locker", cat: "other" },
  {
    name: "Walt Disney World",
    cat: "other",
    note: "Theme parks count as everything else, not travel",
  },
  {
    name: "Universal Orlando",
    cat: "other",
    note: "Theme parks count as everything else, not travel",
  },
  { name: "AMC Theatres", cat: "other" },
  { name: "Fandango", cat: "other" },
  { name: "StubHub", cat: "other" },
  { name: "Planet Fitness", cat: "other" },
  {
    name: "Xbox Game Pass",
    cat: "other",
    note: "Game subscriptions aren't on your cards' streaming lists",
  },
  {
    name: "AT&T",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "T-Mobile",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Xfinity",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Con Edison",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Geico",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Progressive",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "State Farm",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Venmo",
    cat: "other",
    fee: 3,
    note: "Venmo charges 3% to pay with a credit card",
  },
  {
    name: "Cash App",
    cat: "other",
    fee: 3,
    note: "Cash App charges 3% to send with a credit card",
  },
  {
    name: "PayPal",
    cat: "other",
    fee: 2.9,
    note: "PayPal charges 2.9% plus a fixed fee to pay friends with a credit card",
  },
  {
    name: "Zelle",
    cat: "other",
    only: [],
    note: "Zelle works only with bank accounts and debit cards",
  },
  {
    name: "IRS (taxes)",
    cat: "other",
    fee: 1.75,
    note: "Card processors charge from 1.75% to pay federal taxes",
  },
  {
    name: "Tesla Supercharger",
    cat: "other",
    note: "EV charging earns 3x on Sapphire Preferred; other cards count it as everything else",
  },
  {
    name: "ChargePoint",
    cat: "other",
    note: "EV charging earns 3x on Sapphire Preferred; other cards count it as everything else",
  },
  {
    name: "Electrify America",
    cat: "other",
    note: "EV charging earns 3x on Sapphire Preferred; other cards count it as everything else",
  },
  { name: "Fry's Food", cat: "groceries" },
  { name: "King Soopers", cat: "groceries" },
  { name: "Food 4 Less", cat: "groceries" },
  { name: "Hannaford", cat: "groceries" },
  { name: "Winn-Dixie", cat: "groceries" },
  { name: "Piggly Wiggly", cat: "groceries" },
  {
    name: "Factor",
    cat: "online",
    note: "Meal kits usually don't count as groceries",
  },
  { name: "Crumbl", cat: "dining" },
  { name: "Krispy Kreme", cat: "dining" },
  { name: "Jersey Mike's", cat: "dining" },
  { name: "Whataburger", cat: "dining" },
  { name: "Waffle House", cat: "dining" },
  { name: "Seamless", cat: "dining" },
  {
    name: "Costco Gas",
    cat: "gas",
    only: ["Visa"],
    note: "Costco gas stations take Visa credit cards only",
  },
  {
    name: "Murphy USA",
    cat: "gas",
    note: "Gas stations outside Walmart still count as gas",
  },
  { name: "Marathon", cat: "gas" },
  { name: "Citgo", cat: "gas" },
  { name: "Love's", cat: "gas" },
  { name: "Pilot Flying J", cat: "gas" },
  { name: "RaceTrac", cat: "gas" },
  { name: "Maverik", cat: "gas" },
  { name: "Kwik Trip", cat: "gas" },
  { name: "Sixt", cat: "travel" },
  { name: "National Car Rental", cat: "travel" },
  { name: "Budget Car Rental", cat: "travel" },
  { name: "Carnival Cruise Line", cat: "travel" },
  { name: "Norwegian Cruise Line", cat: "travel" },
  { name: "CLEAR", cat: "travel" },
  { name: "Best Western", cat: "travel" },
  { name: "Choice Hotels", cat: "travel" },
  { name: "Allegiant Air", cat: "travel" },
  { name: "Sun Country Airlines", cat: "travel" },
  { name: "Breeze Airways", cat: "travel" },
  { name: "Qantas", cat: "travel" },
  { name: "HotelTonight", cat: "travel" },
  { name: "Hopper", cat: "travel" },
  { name: "FasTrak", cat: "transit", note: "Tolls count as transit" },
  { name: "MTA", cat: "transit" },
  { name: "BART", cat: "transit" },
  { name: "WMATA Metro", cat: "transit" },
  { name: "Greyhound", cat: "transit" },
  { name: "FlixBus", cat: "transit" },
  { name: "Bird", cat: "transit" },
  { name: "YouTube TV", cat: "streaming" },
  { name: "Fubo", cat: "streaming" },
  { name: "Apple TV+", cat: "streaming" },
  { name: "Apple Music", cat: "streaming" },
  { name: "Starz", cat: "streaming" },
  { name: "Philo", cat: "streaming" },
  {
    name: "Costco.com",
    cat: "online",
    only: ["Visa", "Mastercard"],
    note: "Costco's website takes Visa, Mastercard and Discover, not Amex",
  },
  { name: "AliExpress", cat: "online" },
  { name: "Poshmark", cat: "online" },
  { name: "Mercari", cat: "online" },
  { name: "Depop", cat: "online" },
  { name: "GOAT", cat: "online" },
  { name: "Fanatics", cat: "online" },
  { name: "Kindle Unlimited", cat: "online" },
  // Brought back with their official app icons, saved in /public/logos.
  {
    name: "Dollar Tree",
    cat: "other",
    note: "Discount stores count as everything else, even for food",
  },
  {
    name: "Family Dollar",
    cat: "other",
    note: "Discount stores count as everything else, even for food",
  },
  { name: "Five Below", cat: "other" },
  {
    name: "7-Eleven",
    cat: "other",
    note: "Inside the store this usually counts as everything else; at the pump it can count as gas",
  },
  { name: "Ace Hardware", cat: "other" },
  { name: "Michaels", cat: "other" },
  { name: "Hobby Lobby", cat: "other" },
  { name: "Ticketmaster", cat: "other" },
  { name: "Equinox", cat: "other" },
  {
    name: "Verizon",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Spectrum",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "PG&E",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  { name: "Hy-Vee", cat: "groceries" },
  { name: "Natural Grocers", cat: "groceries" },
  { name: "Price Chopper", cat: "groceries" },
  {
    name: "HelloFresh",
    cat: "online",
    note: "Meal kits usually don't count as groceries",
  },
  { name: "Tim Hortons", cat: "dining" },
  { name: "Subway", cat: "dining" },
  { name: "Olive Garden", cat: "dining" },
  { name: "Blue Bottle Coffee", cat: "dining" },
  { name: "Valero", cat: "gas" },
  { name: "Wyndham", cat: "travel" },
  { name: "Qatar Airways", cat: "travel" },
  { name: "SunPass", cat: "transit", note: "Tolls count as transit" },
  { name: "Meijer", cat: "groceries" },
  { name: "Fred Meyer", cat: "groceries" },
  { name: "Giant Eagle", cat: "groceries" },
  {
    name: "Lowes Foods",
    cat: "groceries",
    note: "Amex may count it as shopping, not groceries",
  },
  { name: "Raley's", cat: "groceries" },
  { name: "Key Food", cat: "groceries" },
  { name: "Food Bazaar", cat: "groceries" },
  { name: "Fiesta Mart", cat: "groceries" },
  { name: "Northgate Market", cat: "groceries" },
  { name: "Patel Brothers", cat: "groceries" },
  { name: "Hmart.com", cat: "groceries" },
  { name: "Amazon Fresh", cat: "groceries" },
  { name: "Thrive Market", cat: "online" },
  {
    name: "Misfits Market",
    cat: "groceries",
    note: "Amex may count it as shopping, not groceries",
  },
  { name: "Gopuff", cat: "groceries" },
  {
    name: "Blue Apron",
    cat: "online",
    note: "Meal kits usually don't count as groceries",
  },
  {
    name: "Home Chef",
    cat: "online",
    note: "Meal kits usually don't count as groceries",
  },
  {
    name: "Hungryroot",
    cat: "online",
    note: "Meal kits usually don't count as groceries",
  },
  { name: "Eataly", cat: "groceries" },
  {
    name: "Total Wine & More",
    cat: "other",
    note: "Liquor stores count as everything else, not groceries",
  },
  {
    name: "BevMo!",
    cat: "other",
    note: "Liquor stores count as everything else, not groceries",
  },
  {
    name: "Spec's",
    cat: "other",
    note: "Liquor stores count as everything else; Spec's takes 5% off for cash",
  },
  { name: "Cracker Barrel", cat: "dining" },
  { name: "Outback Steakhouse", cat: "dining" },
  { name: "Red Lobster", cat: "dining" },
  { name: "Buffalo Wild Wings", cat: "dining" },
  { name: "Red Robin", cat: "dining" },
  { name: "Ruth's Chris Steak House", cat: "dining" },
  { name: "Benihana", cat: "dining" },
  { name: "Nobu", cat: "dining" },
  { name: "Yard House", cat: "dining" },
  { name: "Pret A Manger", cat: "dining" },
  { name: "Joe & The Juice", cat: "dining" },
  { name: "Philz Coffee", cat: "dining" },
  { name: "Caribou Coffee", cat: "dining" },
  { name: "Scooter's Coffee", cat: "dining" },
  { name: "Smoothie King", cat: "dining" },
  { name: "Tropical Smoothie Cafe", cat: "dining" },
  { name: "Jamba", cat: "dining" },
  { name: "Insomnia Cookies", cat: "dining" },
  { name: "Nothing Bundt Cakes", cat: "dining" },
  { name: "Auntie Anne's", cat: "dining" },
  { name: "Cinnabon", cat: "dining" },
  { name: "Cold Stone Creamery", cat: "dining" },
  { name: "Steak 'n Shake", cat: "dining" },
  { name: "Zaxby's", cat: "dining" },
  { name: "Bojangles", cat: "dining" },
  { name: "El Pollo Loco", cat: "dining" },
  { name: "Del Taco", cat: "dining" },
  { name: "Qdoba", cat: "dining" },
  { name: "Noodles & Company", cat: "dining" },
  { name: "Potbelly", cat: "dining" },
  { name: "Firehouse Subs", cat: "dining" },
  { name: "Habit Burger Grill", cat: "dining" },
  { name: "Portillo's", cat: "dining" },
  { name: "Dave's Hot Chicken", cat: "dining" },
  { name: "Kura Sushi", cat: "dining" },
  { name: "Caviar", cat: "dining" },
  { name: "ezCater", cat: "dining" },
  { name: "Tock", cat: "dining" },
  { name: "Resy", cat: "dining" },
  { name: "Toast Takeout", cat: "dining" },
  { name: "ARCO", cat: "gas" },
  { name: "Gulf", cat: "gas" },
  { name: "Holiday Stationstores", cat: "gas" },
  { name: "Thorntons", cat: "gas" },
  { name: "GetGo", cat: "gas" },
  { name: "Kum & Go", cat: "gas" },
  { name: "Cumberland Farms", cat: "gas" },
  { name: "Royal Farms", cat: "gas" },
  { name: "Stewart's Shops", cat: "gas" },
  {
    name: "Sam's Club Fuel",
    cat: "gas",
    note: "Amex counts warehouse club gas as everything else",
  },
  {
    name: "BJ's Gas",
    cat: "gas",
    note: "Amex counts warehouse club gas as everything else",
  },
  { name: "Kroger Fuel", cat: "gas" },
  { name: "Accor", cat: "travel" },
  { name: "Radisson", cat: "travel" },
  { name: "Omni Hotels", cat: "travel" },
  { name: "Loews Hotels", cat: "travel" },
  { name: "Motel 6", cat: "travel" },
  { name: "Extended Stay America", cat: "travel" },
  { name: "Great Wolf Lodge", cat: "travel" },
  { name: "MGM Resorts", cat: "travel" },
  { name: "Caesars Entertainment", cat: "travel" },
  { name: "Sandals Resorts", cat: "travel" },
  { name: "Disney Cruise Line", cat: "travel" },
  { name: "Princess Cruises", cat: "travel" },
  { name: "Celebrity Cruises", cat: "travel" },
  { name: "MSC Cruises", cat: "travel" },
  { name: "Viking", cat: "travel" },
  { name: "Aeromexico", cat: "travel" },
  { name: "Avianca", cat: "travel" },
  { name: "Copa Airlines", cat: "travel" },
  { name: "Iberia", cat: "travel" },
  { name: "Aer Lingus", cat: "travel" },
  { name: "Icelandair", cat: "travel" },
  { name: "WestJet", cat: "travel" },
  { name: "Volaris", cat: "travel" },
  { name: "Avelo Airlines", cat: "travel" },
  { name: "Alamo Rent a Car", cat: "travel" },
  { name: "Thrifty", cat: "travel" },
  { name: "Turo", cat: "travel" },
  { name: "Zipcar", cat: "travel" },
  { name: "Trip.com", cat: "travel" },
  { name: "Agoda", cat: "travel" },
  { name: "Viator", cat: "travel" },
  { name: "GetYourGuide", cat: "travel" },
  { name: "TSA PreCheck", cat: "travel" },
  { name: "Global Entry", cat: "travel" },
  { name: "LIRR", cat: "transit" },
  { name: "Metro-North", cat: "transit" },
  { name: "SEPTA", cat: "transit" },
  { name: "CTA Ventra", cat: "transit" },
  { name: "MBTA", cat: "transit" },
  { name: "PATH", cat: "transit" },
  { name: "Caltrain", cat: "transit" },
  { name: "LA Metro", cat: "transit" },
  { name: "Brightline", cat: "transit" },
  { name: "NYC Ferry", cat: "transit" },
  { name: "Curb", cat: "transit" },
  { name: "Revel", cat: "transit" },
  { name: "LAZ Parking", cat: "transit" },
  { name: "ParkWhiz", cat: "transit" },
  { name: "The Parking Spot", cat: "transit" },
  { name: "DirecTV Stream", cat: "streaming" },
  { name: "BritBox", cat: "streaming" },
  { name: "AMC+", cat: "streaming" },
  { name: "MGM+", cat: "streaming" },
  { name: "Mubi", cat: "streaming" },
  { name: "Criterion Channel", cat: "streaming" },
  { name: "Shudder", cat: "streaming" },
  { name: "YouTube Music", cat: "streaming" },
  { name: "Amazon Music", cat: "streaming" },
  { name: "Deezer", cat: "streaming" },
  { name: "Discovery+", cat: "streaming" },
  { name: "ASOS", cat: "online" },
  { name: "Revolve", cat: "online" },
  { name: "Farfetch", cat: "online" },
  { name: "Quince", cat: "online" },
  { name: "Skims", cat: "online" },
  { name: "Fabletics", cat: "online" },
  { name: "Gymshark", cat: "online" },
  { name: "Google Store", cat: "online" },
  { name: "Sonos", cat: "online" },
  { name: "Dyson", cat: "online" },
  { name: "Article", cat: "online" },
  { name: "1-800-Flowers", cat: "online" },
  { name: "Coursera", cat: "online" },
  { name: "MasterClass", cat: "online" },
  { name: "Duolingo", cat: "online" },
  { name: "Gap", cat: "other" },
  { name: "Old Navy", cat: "other" },
  { name: "H&M", cat: "other" },
  { name: "Abercrombie & Fitch", cat: "other" },
  { name: "American Eagle", cat: "other" },
  { name: "Urban Outfitters", cat: "other" },
  { name: "Anthropologie", cat: "other" },
  { name: "Madewell", cat: "other" },
  { name: "Alo Yoga", cat: "other" },
  { name: "Adidas", cat: "other" },
  { name: "New Balance", cat: "other" },
  { name: "Nordstrom Rack", cat: "other" },
  { name: "DSW", cat: "other" },
  { name: "Bath & Body Works", cat: "other" },
  { name: "Victoria's Secret", cat: "other" },
  { name: "Sally Beauty", cat: "other" },
  { name: "Pottery Barn", cat: "other" },
  { name: "West Elm", cat: "other" },
  { name: "RH", cat: "other" },
  { name: "The Container Store", cat: "other" },
  { name: "At Home", cat: "other" },
  { name: "Micro Center", cat: "other" },
  { name: "Harbor Freight", cat: "other" },
  { name: "Advance Auto Parts", cat: "other" },
  { name: "Discount Tire", cat: "other" },
  { name: "Jiffy Lube", cat: "other" },
  { name: "Firestone", cat: "other" },
  { name: "Mister Car Wash", cat: "other" },
  {
    name: "CarMax",
    cat: "other",
    only: [],
    note: "CarMax doesn't take credit cards for buying a car",
  },
  { name: "Scheels", cat: "other" },
  { name: "Cabela's", cat: "other" },
  { name: "USPS", cat: "other" },
  { name: "The UPS Store", cat: "other" },
  { name: "FedEx Office", cat: "other" },
  { name: "U-Haul", cat: "other" },
  { name: "Public Storage", cat: "other" },
  { name: "TurboTax", cat: "other" },
  {
    name: "Bilt Rent",
    cat: "other",
    fee: 3,
    note: "Rent through Bilt costs 3% on any card but Bilt's own",
  },
  {
    name: "Coinbase",
    cat: "other",
    only: [],
    note: "Coinbase doesn't take credit cards in the U.S.",
  },
  {
    name: "DraftKings",
    cat: "other",
    only: [],
    note: "DraftKings stopped taking credit card deposits in 2025",
  },
  {
    name: "FanDuel",
    cat: "other",
    only: [],
    note: "FanDuel stopped taking credit card deposits in 2026",
  },
  { name: "One Medical", cat: "other" },
  { name: "Labcorp", cat: "other" },
  { name: "Quest Diagnostics", cat: "other" },
  { name: "Banfield Pet Hospital", cat: "other" },
  { name: "VCA Animal Hospitals", cat: "other" },
  { name: "Rover", cat: "other" },
  { name: "Hims & Hers", cat: "other" },
  {
    name: "Mint Mobile",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Google Fi",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Starlink",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Duke Energy",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "National Grid",
    cat: "other",
    note: "Bills earn your everyday rate; paying by card costs a $1.85 fee for New York homes",
  },
  {
    name: "Allstate",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Lemonade",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  { name: "American Red Cross", cat: "other" },
  { name: "Regal Cinemas", cat: "other" },
  { name: "Cinemark", cat: "other" },
  { name: "Alamo Drafthouse", cat: "other" },
  { name: "Topgolf", cat: "other" },
  { name: "Dave & Buster's", cat: "other" },
  { name: "Six Flags", cat: "other" },
  { name: "SeaWorld", cat: "other" },
  { name: "Live Nation", cat: "other" },
  { name: "SeatGeek", cat: "other" },
  { name: "Vivid Seats", cat: "other" },
  { name: "Eventbrite", cat: "other" },
  { name: "Orangetheory Fitness", cat: "other" },
  { name: "SoulCycle", cat: "other" },
  { name: "ClassPass", cat: "other" },
  { name: "Peloton", cat: "other" },
  { name: "LA Fitness", cat: "other" },
  { name: "Life Time", cat: "other" },
  { name: "Crunch Fitness", cat: "other" },
  { name: "Jewel-Osco", cat: "groceries" },
  { name: "Acme Markets", cat: "groceries" },
  { name: "Shaw's", cat: "groceries" },
  { name: "Star Market", cat: "groceries" },
  { name: "Tom Thumb", cat: "groceries" },
  { name: "Randalls", cat: "groceries" },
  { name: "Pavilions", cat: "groceries" },
  { name: "Smith's Food and Drug", cat: "groceries" },
  { name: "QFC", cat: "groceries" },
  { name: "Dillons", cat: "groceries" },
  { name: "Mariano's", cat: "groceries" },
  { name: "Pick 'n Save", cat: "groceries" },
  { name: "Baker's", cat: "groceries" },
  { name: "City Market", cat: "groceries" },
  { name: "Ingles", cat: "groceries" },
  { name: "Schnucks", cat: "groceries" },
  { name: "Market Basket", cat: "groceries" },
  { name: "Stater Bros.", cat: "groceries" },
  { name: "Save Mart", cat: "groceries" },
  { name: "Lucky Supermarkets", cat: "groceries" },
  { name: "FoodMaxx", cat: "groceries" },
  { name: "Food City", cat: "groceries" },
  { name: "Brookshire's", cat: "groceries" },
  { name: "Weis Markets", cat: "groceries" },
  { name: "Tops Markets", cat: "groceries" },
  { name: "Bashas'", cat: "groceries" },
  { name: "Cub Foods", cat: "groceries" },
  { name: "Fareway", cat: "groceries" },
  { name: "Woodman's Markets", cat: "groceries" },
  { name: "Festival Foods", cat: "groceries" },
  { name: "Dierbergs", cat: "groceries" },
  { name: "Harmons", cat: "groceries" },
  { name: "Big Y", cat: "groceries" },
  { name: "Rouses Markets", cat: "groceries" },
  { name: "Bristol Farms", cat: "groceries" },
  { name: "New Seasons Market", cat: "groceries" },
  { name: "PCC Community Markets", cat: "groceries" },
  { name: "The Fresh Market", cat: "groceries" },
  { name: "Save A Lot", cat: "groceries" },
  { name: "El Super", cat: "groceries" },
  { name: "Cardenas Markets", cat: "groceries" },
  { name: "Vallarta Supermarkets", cat: "groceries" },
  { name: "Seafood City", cat: "groceries" },
  { name: "Uwajimaya", cat: "groceries" },
  { name: "Tokyo Central", cat: "groceries" },
  { name: "Lotte Plaza Market", cat: "groceries" },
  { name: "Lazy Acres", cat: "groceries" },
  { name: "Earth Fare", cat: "groceries" },
  { name: "Pete's Fresh Market", cat: "groceries" },
  { name: "Foodtown", cat: "groceries" },
  { name: "Stew Leonard's", cat: "groceries" },
  { name: "Lunds & Byerlys", cat: "groceries" },
  { name: "Sedano's", cat: "groceries" },
  { name: "Super King Markets", cat: "groceries" },
  { name: "Shipt", cat: "groceries" },
  { name: "Martin's Food Markets", cat: "groceries" },
  {
    name: "WinCo Foods",
    cat: "groceries",
    only: [],
    note: "WinCo doesn't take credit cards",
  },
  { name: "Hornbacher's", cat: "groceries" },
  { name: "Kowalski's Markets", cat: "groceries" },
  { name: "Mollie Stone's", cat: "groceries" },
  { name: "Draeger's", cat: "groceries" },
  { name: "Applebee's", cat: "dining" },
  { name: "IHOP", cat: "dining" },
  { name: "TGI Fridays", cat: "dining" },
  { name: "Texas Roadhouse", cat: "dining" },
  { name: "LongHorn Steakhouse", cat: "dining" },
  { name: "Carrabba's Italian Grill", cat: "dining" },
  { name: "Bonefish Grill", cat: "dining" },
  { name: "P.F. Chang's", cat: "dining" },
  { name: "BJ's Restaurant & Brewhouse", cat: "dining" },
  { name: "Maggiano's", cat: "dining" },
  { name: "Bob Evans", cat: "dining" },
  { name: "Perkins", cat: "dining" },
  { name: "Ruby Tuesday", cat: "dining" },
  { name: "Hooters", cat: "dining" },
  { name: "Twin Peaks", cat: "dining" },
  { name: "California Pizza Kitchen", cat: "dining" },
  { name: "The Capital Grille", cat: "dining" },
  { name: "Morton's The Steakhouse", cat: "dining" },
  { name: "Fogo de Chão", cat: "dining" },
  { name: "STK Steakhouse", cat: "dining" },
  { name: "Seasons 52", cat: "dining" },
  { name: "Bahama Breeze", cat: "dining" },
  { name: "Eddie V's", cat: "dining" },
  { name: "First Watch", cat: "dining" },
  { name: "Another Broken Egg Cafe", cat: "dining" },
  { name: "Snooze", cat: "dining" },
  { name: "Huddle House", cat: "dining" },
  { name: "Golden Corral", cat: "dining" },
  { name: "Logan's Roadhouse", cat: "dining" },
  { name: "Miller's Ale House", cat: "dining" },
  { name: "Hard Rock Cafe", cat: "dining" },
  { name: "Rainforest Cafe", cat: "dining" },
  { name: "Bubba Gump Shrimp Co.", cat: "dining" },
  { name: "Chuy's", cat: "dining" },
  { name: "Black Bear Diner", cat: "dining" },
  { name: "Cheddar's Scratch Kitchen", cat: "dining" },
  { name: "Ocean Prime", cat: "dining" },
  { name: "Del Frisco's", cat: "dining" },
  { name: "Fleming's Steakhouse", cat: "dining" },
  { name: "Gyu-Kaku", cat: "dining" },
  { name: "Hillstone", cat: "dining" },
  { name: "True Food Kitchen", cat: "dining" },
  { name: "Lazy Dog Restaurant", cat: "dining" },
  { name: "Cooper's Hawk", cat: "dining" },
  { name: "North Italia", cat: "dining" },
  { name: "Carl's Jr.", cat: "dining" },
  { name: "Hardee's", cat: "dining" },
  { name: "Culver's", cat: "dining" },
  { name: "Checkers", cat: "dining" },
  { name: "Krystal", cat: "dining" },
  { name: "White Castle", cat: "dining" },
  { name: "Church's Texas Chicken", cat: "dining" },
  { name: "Long John Silver's", cat: "dining" },
  { name: "Dairy Queen", cat: "dining" },
  { name: "Baskin-Robbins", cat: "dining" },
  { name: "Little Caesars", cat: "dining" },
  { name: "Papa Johns", cat: "dining" },
  { name: "Papa Murphy's", cat: "dining" },
  { name: "Marco's Pizza", cat: "dining" },
  { name: "MOD Pizza", cat: "dining" },
  { name: "Blaze Pizza", cat: "dining" },
  { name: "Jimmy John's", cat: "dining" },
  { name: "Jason's Deli", cat: "dining" },
  { name: "McAlister's Deli", cat: "dining" },
  { name: "Schlotzsky's", cat: "dining" },
  { name: "Which Wich", cat: "dining" },
  { name: "Moe's Southwest Grill", cat: "dining" },
  { name: "Taco Cabana", cat: "dining" },
  { name: "Taco John's", cat: "dining" },
  { name: "Torchy's Tacos", cat: "dining" },
  { name: "Tijuana Flats", cat: "dining" },
  { name: "Rubio's", cat: "dining" },
  { name: "Chuck E. Cheese", cat: "dining" },
  { name: "Pollo Tropical", cat: "dining" },
  { name: "Slim Chickens", cat: "dining" },
  { name: "Captain D's", cat: "dining" },
  { name: "Freddy's Frozen Custard & Steakburgers", cat: "dining" },
  { name: "A&W", cat: "dining" },
  { name: "Fatburger", cat: "dining" },
  { name: "Smashburger", cat: "dining" },
  { name: "Wahlburgers", cat: "dining" },
  { name: "Mendocino Farms", cat: "dining" },
  { name: "Just Salad", cat: "dining" },
  { name: "Salad and Go", cat: "dining" },
  { name: "Chopt", cat: "dining" },
  { name: "Dig", cat: "dining" },
  { name: "Roti", cat: "dining" },
  { name: "Menchie's", cat: "dining" },
  { name: "Yogurtland", cat: "dining" },
  { name: "Rita's Italian Ice", cat: "dining" },
  { name: "Bruegger's Bagels", cat: "dining" },
  { name: "Einstein Bros. Bagels", cat: "dining" },
  { name: "Corner Bakery", cat: "dining" },
  { name: "La Madeleine", cat: "dining" },
  { name: "Le Pain Quotidien", cat: "dining" },
  { name: "Wetzel's Pretzels", cat: "dining" },
  { name: "Duck Donuts", cat: "dining" },
  { name: "Shipley Do-Nuts", cat: "dining" },
  { name: "Biggby Coffee", cat: "dining" },
  { name: "Ziggi's Coffee", cat: "dining" },
  { name: "7 Brew", cat: "dining" },
  { name: "PJ's Coffee", cat: "dining" },
  { name: "The Coffee Bean & Tea Leaf", cat: "dining" },
  { name: "La Colombe", cat: "dining" },
  { name: "Gong cha", cat: "dining" },
  { name: "Kung Fu Tea", cat: "dining" },
  { name: "85°C Bakery Cafe", cat: "dining" },
  { name: "Bonchon", cat: "dining" },
  { name: "Pieology", cat: "dining" },
  { name: "&pizza", cat: "dining" },
  { name: "Round Table Pizza", cat: "dining" },
  { name: "Hungry Howie's", cat: "dining" },
  { name: "Jet's Pizza", cat: "dining" },
  { name: "Cicis Pizza", cat: "dining" },
  { name: "Sbarro", cat: "dining" },
  { name: "Donatos", cat: "dining" },
  { name: "Mellow Mushroom", cat: "dining" },
  { name: "Dickey's Barbecue Pit", cat: "dining" },
  { name: "Sonny's BBQ", cat: "dining" },
  { name: "Famous Dave's", cat: "dining" },
  { name: "Mission BBQ", cat: "dining" },
  { name: "Nando's", cat: "dining" },
  { name: "The Halal Guys", cat: "dining" },
  { name: "Hattie B's", cat: "dining" },
  { name: "Jack's Family Restaurants", cat: "dining" },
  { name: "Runza", cat: "dining" },
  { name: "Cook Out", cat: "dining" },
  { name: "Biscuitville", cat: "dining" },
  { name: "Golden Krust", cat: "dining" },
  { name: "Teriyaki Madness", cat: "dining" },
  { name: "Pinkberry", cat: "dining" },
  { name: "Krispy Krunchy Chicken", cat: "dining" },
  { name: "Velvet Taco", cat: "dining" },
  { name: "Tupelo Honey", cat: "dining" },
  { name: "Eggs Up Grill", cat: "dining" },
  { name: "Slice", cat: "dining" },
  { name: "Wonder", cat: "dining" },
  { name: "Texaco", cat: "gas" },
  { name: "Conoco", cat: "gas" },
  { name: "76", cat: "gas" },
  { name: "Sinclair", cat: "gas" },
  { name: "QuickChek", cat: "gas" },
  { name: "Rutter's", cat: "gas" },
  { name: "Allsup's", cat: "gas" },
  { name: "Spinx", cat: "gas" },
  { name: "Kwik Fill", cat: "gas" },
  { name: "Weigel's", cat: "gas" },
  { name: "Parker's Kitchen", cat: "gas" },
  { name: "Twice Daily", cat: "gas" },
  { name: "MAPCO", cat: "gas" },
  { name: "Enmarket", cat: "gas" },
  { name: "Loaf 'N Jug", cat: "gas" },
  { name: "TravelCenters of America", cat: "gas" },
  { name: "Jacksons", cat: "gas" },
  { name: "Stripes", cat: "gas" },
  { name: "Family Express", cat: "gas" },
  { name: "Kwik Star", cat: "gas" },
  { name: "Fastrip", cat: "gas" },
  { name: "United Pacific", cat: "gas" },
  {
    name: "EVgo",
    cat: "other",
    note: "EV charging earns 3x on Sapphire Preferred; other cards count it as everything else",
  },
  {
    name: "Blink Charging",
    cat: "other",
    note: "EV charging earns 3x on Sapphire Preferred; other cards count it as everything else",
  },
  {
    name: "Shell Recharge",
    cat: "other",
    note: "EV charging earns 3x on Sapphire Preferred; other cards count it as everything else",
  },
  { name: "Air New Zealand", cat: "travel" },
  { name: "Etihad Airways", cat: "travel" },
  { name: "Swiss", cat: "travel" },
  { name: "Austrian Airlines", cat: "travel" },
  { name: "Finnair", cat: "travel" },
  { name: "SAS Scandinavian Airlines", cat: "travel" },
  { name: "TAP Air Portugal", cat: "travel" },
  { name: "LATAM Airlines", cat: "travel" },
  { name: "Philippine Airlines", cat: "travel" },
  { name: "China Airlines", cat: "travel" },
  { name: "Asiana Airlines", cat: "travel" },
  { name: "Vietnam Airlines", cat: "travel" },
  { name: "Thai Airways", cat: "travel" },
  { name: "Air India", cat: "travel" },
  { name: "El Al", cat: "travel" },
  { name: "Ethiopian Airlines", cat: "travel" },
  { name: "Porter Airlines", cat: "travel" },
  { name: "Cape Air", cat: "travel" },
  { name: "Southern Airways Express", cat: "travel" },
  { name: "Condor", cat: "travel" },
  { name: "Norse Atlantic Airways", cat: "travel" },
  { name: "Viva Aerobus", cat: "travel" },
  { name: "STARLUX Airlines", cat: "travel" },
  { name: "Fiji Airways", cat: "travel" },
  { name: "ZIPAIR", cat: "travel" },
  { name: "Caribbean Airlines", cat: "travel" },
  { name: "Cayman Airways", cat: "travel" },
  { name: "Saudia", cat: "travel" },
  { name: "Ritz-Carlton", cat: "travel" },
  { name: "Red Roof", cat: "travel" },
  { name: "Sonesta", cat: "travel" },
  { name: "Drury Hotels", cat: "travel" },
  { name: "Kimpton Hotels", cat: "travel" },
  { name: "Ace Hotel", cat: "travel" },
  { name: "Aman", cat: "travel" },
  { name: "Rosewood Hotels", cat: "travel" },
  { name: "Mandarin Oriental", cat: "travel" },
  { name: "The Peninsula Hotels", cat: "travel" },
  { name: "Fairmont", cat: "travel" },
  { name: "Shangri-La", cat: "travel" },
  { name: "Montage", cat: "travel" },
  { name: "Auberge Resorts", cat: "travel" },
  { name: "1 Hotels", cat: "travel" },
  { name: "citizenM", cat: "travel" },
  { name: "Wynn Las Vegas", cat: "travel" },
  { name: "The Venetian Resort", cat: "travel" },
  { name: "Resorts World Las Vegas", cat: "travel" },
  { name: "Hard Rock Hotels", cat: "travel" },
  { name: "Kalahari Resorts", cat: "travel" },
  { name: "Club Med", cat: "travel" },
  { name: "Hostelworld", cat: "travel" },
  { name: "Dollar Rent A Car", cat: "travel" },
  { name: "Fox Rent A Car", cat: "travel" },
  { name: "Payless Car Rental", cat: "travel" },
  { name: "Holland America Line", cat: "travel" },
  { name: "Oceania Cruises", cat: "travel" },
  { name: "Regent Seven Seas Cruises", cat: "travel" },
  { name: "Silversea", cat: "travel" },
  { name: "Cunard", cat: "travel" },
  { name: "Virgin Voyages", cat: "travel" },
  { name: "Windstar Cruises", cat: "travel" },
  { name: "Seabourn", cat: "travel" },
  { name: "Azamara", cat: "travel" },
  { name: "American Cruise Lines", cat: "travel" },
  { name: "Orbitz", cat: "travel" },
  { name: "Travelocity", cat: "travel" },
  { name: "CheapOair", cat: "travel" },
  { name: "Hotwire", cat: "travel" },
  { name: "Costco Travel", cat: "travel" },
  { name: "Klook", cat: "travel" },
  { name: "Vacasa", cat: "travel" },
  { name: "Outdoorsy", cat: "travel" },
  { name: "RVshare", cat: "travel" },
  { name: "Hipcamp", cat: "travel" },
  { name: "KOA", cat: "travel" },
  { name: "Recreation.gov", cat: "travel" },
  { name: "Priority Pass", cat: "travel" },
  { name: "Funjet Vacations", cat: "travel" },
  { name: "Delta Vacations", cat: "travel" },
  { name: "Southwest Vacations", cat: "travel" },
  { name: "Margaritaville Resorts", cat: "travel" },
  { name: "Atlantis Paradise Island", cat: "travel" },
  { name: "Gaylord Hotels", cat: "travel" },
  { name: "Clipper", cat: "transit" },
  { name: "ORCA", cat: "transit" },
  { name: "MARTA", cat: "transit" },
  { name: "DART", cat: "transit" },
  { name: "Metro Transit", cat: "transit" },
  { name: "TriMet", cat: "transit" },
  { name: "Sound Transit", cat: "transit" },
  { name: "RTD Denver", cat: "transit" },
  { name: "Valley Metro", cat: "transit" },
  { name: "Metrolink", cat: "transit" },
  { name: "Tri-Rail", cat: "transit" },
  { name: "San Diego MTS", cat: "transit" },
  { name: "SFMTA Muni", cat: "transit" },
  { name: "Megabus", cat: "transit" },
  { name: "Peter Pan Bus", cat: "transit" },
  { name: "Wanderu", cat: "transit" },
  { name: "Alto", cat: "transit" },
  { name: "Veo", cat: "transit" },
  { name: "Divvy", cat: "transit" },
  { name: "Capital Bikeshare", cat: "transit" },
  { name: "Bluebikes", cat: "transit" },
  { name: "Premium Parking", cat: "transit" },
  { name: "SP+ Parking", cat: "transit" },
  { name: "PayByPhone", cat: "transit" },
  {
    name: "E-ZPass",
    cat: "transit",
    note: "Tolls count as transit",
  },
  {
    name: "I-PASS",
    cat: "transit",
    note: "Tolls count as transit",
  },
  {
    name: "TxTag",
    cat: "transit",
    note: "Tolls count as transit",
  },
  {
    name: "Peach Pass",
    cat: "transit",
    note: "Tolls count as transit",
  },
  {
    name: "EZ TAG",
    cat: "transit",
    note: "Tolls count as transit",
  },
  {
    name: "NC Quick Pass",
    cat: "transit",
    note: "Tolls count as transit",
  },
  {
    name: "E-PASS",
    cat: "transit",
    note: "Tolls count as transit",
  },
  {
    name: "Good To Go",
    cat: "transit",
    note: "Tolls count as transit",
  },
  { name: "Washington State Ferries", cat: "transit" },
  { name: "Ace Parking", cat: "transit" },
  { name: "Metropolis", cat: "transit" },
  { name: "iHeartRadio", cat: "streaming" },
  { name: "Luminary", cat: "streaming" },
  { name: "Acorn TV", cat: "streaming" },
  { name: "Sundance Now", cat: "streaming" },
  { name: "CuriosityStream", cat: "streaming" },
  { name: "Nebula", cat: "streaming" },
  { name: "Dropout", cat: "streaming" },
  { name: "Frndly TV", cat: "streaming" },
  { name: "ViX", cat: "streaming" },
  { name: "NFL+", cat: "streaming" },
  { name: "NBA League Pass", cat: "streaming" },
  { name: "MLB.TV", cat: "streaming" },
  { name: "DAZN", cat: "streaming" },
  { name: "F1 TV", cat: "streaming" },
  { name: "Qobuz", cat: "streaming" },
  { name: "SoundCloud", cat: "streaming" },
  { name: "HIDIVE", cat: "streaming" },
  { name: "Viki", cat: "streaming" },
  { name: "Fandango at Home", cat: "streaming" },
  { name: "Libro.fm", cat: "streaming" },
  { name: "Hallmark+", cat: "streaming" },
  {
    name: "Apple Arcade",
    cat: "other",
    note: "Game subscriptions aren't on your cards' streaming lists",
  },
  {
    name: "PlayStation Plus",
    cat: "other",
    note: "Game subscriptions aren't on your cards' streaming lists",
  },
  {
    name: "Nintendo Switch Online",
    cat: "other",
    note: "Game subscriptions aren't on your cards' streaming lists",
  },
  { name: "Plex Pass", cat: "streaming" },
  { name: "Gaia", cat: "streaming" },
  { name: "Everand", cat: "streaming" },
  { name: "Lenovo", cat: "online" },
  { name: "HP", cat: "online" },
  { name: "Logitech", cat: "online" },
  { name: "Razer", cat: "online" },
  { name: "Bose", cat: "online" },
  { name: "Casper", cat: "online" },
  { name: "Purple", cat: "online" },
  { name: "Tempur-Pedic", cat: "online" },
  { name: "Saatva", cat: "online" },
  { name: "Brooklinen", cat: "online" },
  { name: "Parachute", cat: "online" },
  { name: "Burrow", cat: "online" },
  { name: "Joybird", cat: "online" },
  { name: "Castlery", cat: "online" },
  { name: "Lovesac", cat: "online" },
  { name: "Everlane", cat: "online" },
  { name: "Bonobos", cat: "online" },
  { name: "Vuori", cat: "online" },
  { name: "Rent the Runway", cat: "online" },
  { name: "Stitch Fix", cat: "online" },
  { name: "ThredUp", cat: "online" },
  { name: "The RealReal", cat: "online" },
  { name: "Grailed", cat: "online" },
  { name: "Shopbop", cat: "online" },
  { name: "Net-a-Porter", cat: "online" },
  { name: "Mytheresa", cat: "online" },
  { name: "Lulus", cat: "online" },
  { name: "Princess Polly", cat: "online" },
  { name: "Fashion Nova", cat: "online" },
  { name: "Boohoo", cat: "online" },
  { name: "Fenty Beauty", cat: "online" },
  { name: "Rare Beauty", cat: "online" },
  { name: "Ipsy", cat: "online" },
  { name: "Dermstore", cat: "online" },
  { name: "Curology", cat: "online" },
  { name: "Harry's", cat: "online" },
  { name: "Dollar Shave Club", cat: "online" },
  { name: "Manscaped", cat: "online" },
  { name: "Zenni Optical", cat: "online" },
  { name: "EyeBuyDirect", cat: "online" },
  { name: "1-800 Contacts", cat: "online" },
  { name: "BarkBox", cat: "online" },
  { name: "The Farmer's Dog", cat: "online" },
  { name: "Ollie", cat: "online" },
  { name: "Lovevery", cat: "online" },
  { name: "LEGO", cat: "online" },
  { name: "Bookshop.org", cat: "online" },
  { name: "ThriftBooks", cat: "online" },
  { name: "AbeBooks", cat: "online" },
  { name: "Adobe", cat: "online" },
  { name: "Dropbox", cat: "online" },
  { name: "Google One", cat: "online" },
  { name: "iCloud+", cat: "online" },
  { name: "Google Play", cat: "online" },
  { name: "Canva", cat: "online" },
  { name: "Notion", cat: "online" },
  { name: "ChatGPT", cat: "online" },
  { name: "Claude", cat: "online" },
  { name: "1Password", cat: "online" },
  { name: "NordVPN", cat: "online" },
  { name: "ExpressVPN", cat: "online" },
  { name: "Squarespace", cat: "online" },
  { name: "GoDaddy", cat: "online" },
  { name: "Epic Games Store", cat: "online" },
  { name: "Roblox", cat: "online" },
  { name: "Battle.net", cat: "online" },
  { name: "Udemy", cat: "online" },
  { name: "Skillshare", cat: "online" },
  { name: "LinkedIn Premium", cat: "online" },
  { name: "Babbel", cat: "online" },
  { name: "Rosetta Stone", cat: "online" },
  { name: "The New York Times", cat: "online" },
  { name: "The Wall Street Journal", cat: "online" },
  { name: "The Washington Post", cat: "online" },
  { name: "The Atlantic", cat: "online" },
  { name: "The Economist", cat: "online" },
  { name: "Substack", cat: "online" },
  { name: "Medium", cat: "online" },
  { name: "Patreon", cat: "online" },
  { name: "Tinder", cat: "online" },
  { name: "Bumble", cat: "online" },
  { name: "Hinge", cat: "online" },
  { name: "Match.com", cat: "online" },
  { name: "Strava", cat: "online" },
  { name: "Whoop", cat: "online" },
  { name: "Oura", cat: "online" },
  { name: "Calm", cat: "online" },
  { name: "Headspace", cat: "online" },
  { name: "Noom", cat: "online" },
  { name: "MyFitnessPal", cat: "online" },
  { name: "Edible Arrangements", cat: "online" },
  { name: "ProFlowers", cat: "online" },
  { name: "FTD", cat: "online" },
  { name: "Harry & David", cat: "online" },
  { name: "Omaha Steaks", cat: "online" },
  { name: "ButcherBox", cat: "online" },
  { name: "Goldbelly", cat: "online" },
  { name: "Wine.com", cat: "online" },
  { name: "Shutterfly", cat: "online" },
  { name: "Snapfish", cat: "online" },
  { name: "Minted", cat: "online" },
  { name: "Zazzle", cat: "online" },
  { name: "Vistaprint", cat: "online" },
  { name: "AXS", cat: "online" },
  { name: "DICE", cat: "online" },
  { name: "Fever", cat: "online" },
  { name: "Ancestry", cat: "online" },
  { name: "Wish", cat: "online" },
  { name: "Sweetwater", cat: "online" },
  { name: "Backcountry", cat: "online" },
  { name: "Gilt", cat: "online" },
  { name: "Nuuly", cat: "online" },
  { name: "Hanna Andersson", cat: "online" },
  { name: "Bombas", cat: "online" },
  { name: "Uncommon Goods", cat: "online" },
  { name: "Function of Beauty", cat: "online" },
  { name: "Prose", cat: "online" },
  { name: "Dillard's", cat: "other" },
  { name: "Belk", cat: "other" },
  { name: "Neiman Marcus", cat: "other" },
  { name: "Bergdorf Goodman", cat: "other" },
  { name: "Saks OFF 5TH", cat: "other" },
  { name: "Von Maur", cat: "other" },
  { name: "Boscov's", cat: "other" },
  { name: "Century 21", cat: "other" },
  { name: "Bealls", cat: "other" },
  { name: "Ollie's Bargain Outlet", cat: "other" },
  { name: "Sierra", cat: "other" },
  { name: "Homesense", cat: "other" },
  { name: "Daiso", cat: "other" },
  { name: "Muji", cat: "other" },
  { name: "Banana Republic", cat: "other" },
  { name: "Athleta", cat: "other" },
  { name: "Express", cat: "other" },
  { name: "Loft", cat: "other" },
  { name: "Ann Taylor", cat: "other" },
  { name: "Talbots", cat: "other" },
  { name: "Chico's", cat: "other" },
  { name: "White House Black Market", cat: "other" },
  { name: "J.Jill", cat: "other" },
  { name: "Lane Bryant", cat: "other" },
  { name: "Torrid", cat: "other" },
  { name: "Hollister", cat: "other" },
  { name: "Aéropostale", cat: "other" },
  { name: "PacSun", cat: "other" },
  { name: "Zumiez", cat: "other" },
  { name: "Hot Topic", cat: "other" },
  { name: "Brandy Melville", cat: "other" },
  { name: "Aritzia", cat: "other" },
  { name: "Free People", cat: "other" },
  { name: "Lucky Brand", cat: "other" },
  { name: "Levi's", cat: "other" },
  { name: "Guess", cat: "other" },
  { name: "Tommy Hilfiger", cat: "other" },
  { name: "Calvin Klein", cat: "other" },
  { name: "Michael Kors", cat: "other" },
  { name: "Kate Spade", cat: "other" },
  { name: "Tory Burch", cat: "other" },
  { name: "Brooks Brothers", cat: "other" },
  { name: "Men's Wearhouse", cat: "other" },
  { name: "Jos. A. Bank", cat: "other" },
  { name: "Suitsupply", cat: "other" },
  { name: "Burberry", cat: "other" },
  { name: "Louis Vuitton", cat: "other" },
  { name: "Gucci", cat: "other" },
  { name: "Chanel", cat: "other" },
  { name: "Hermès", cat: "other" },
  { name: "Prada", cat: "other" },
  { name: "Tiffany & Co.", cat: "other" },
  { name: "Cartier", cat: "other" },
  { name: "Kay Jewelers", cat: "other" },
  { name: "Zales", cat: "other" },
  { name: "Jared", cat: "other" },
  { name: "Blue Nile", cat: "other" },
  { name: "Mejuri", cat: "other" },
  { name: "Kendra Scott", cat: "other" },
  { name: "Famous Footwear", cat: "other" },
  { name: "Skechers", cat: "other" },
  { name: "Converse", cat: "other" },
  { name: "Vans", cat: "other" },
  { name: "Journeys", cat: "other" },
  { name: "Rack Room Shoes", cat: "other" },
  { name: "Shoe Carnival", cat: "other" },
  { name: "Hoka", cat: "other" },
  { name: "On Running", cat: "other" },
  { name: "Brooks Running", cat: "other" },
  { name: "Crocs", cat: "other" },
  { name: "Dr. Martens", cat: "other" },
  { name: "UGG", cat: "other" },
  { name: "Birkenstock", cat: "other" },
  { name: "The North Face", cat: "other" },
  { name: "Columbia Sportswear", cat: "other" },
  { name: "Under Armour", cat: "other" },
  { name: "Puma", cat: "other" },
  { name: "Reebok", cat: "other" },
  { name: "Champs Sports", cat: "other" },
  { name: "Finish Line", cat: "other" },
  { name: "JD Sports", cat: "other" },
  { name: "Big 5 Sporting Goods", cat: "other" },
  { name: "Hibbett", cat: "other" },
  { name: "Dunham's Sports", cat: "other" },
  { name: "Sportsman's Warehouse", cat: "other" },
  { name: "Golf Galaxy", cat: "other" },
  { name: "PGA Tour Superstore", cat: "other" },
  { name: "Orvis", cat: "other" },
  { name: "L.L.Bean", cat: "other" },
  { name: "Duluth Trading", cat: "other" },
  { name: "Carhartt", cat: "other" },
  { name: "Yeti", cat: "other" },
  { name: "Arc'teryx", cat: "other" },
  { name: "Rogue Fitness", cat: "other" },
  { name: "Ashley", cat: "other" },
  { name: "Rooms To Go", cat: "other" },
  { name: "Bob's Discount Furniture", cat: "other" },
  { name: "Living Spaces", cat: "other" },
  { name: "Raymour & Flanigan", cat: "other" },
  { name: "Ethan Allen", cat: "other" },
  { name: "Mattress Firm", cat: "other" },
  { name: "Sleep Number", cat: "other" },
  { name: "La-Z-Boy", cat: "other" },
  { name: "Arhaus", cat: "other" },
  { name: "Room & Board", cat: "other" },
  { name: "Design Within Reach", cat: "other" },
  { name: "CB2", cat: "other" },
  { name: "Sur La Table", cat: "other" },
  { name: "World Market", cat: "other" },
  { name: "Floor & Decor", cat: "other" },
  { name: "84 Lumber", cat: "other" },
  { name: "True Value", cat: "other" },
  { name: "Do it Best", cat: "other" },
  { name: "Sherwin-Williams", cat: "other" },
  { name: "Northern Tool", cat: "other" },
  { name: "Spirit Halloween", cat: "other" },
  { name: "Blick Art Materials", cat: "other" },
  { name: "Guitar Center", cat: "other" },
  { name: "Books-A-Million", cat: "other" },
  { name: "Half Price Books", cat: "other" },
  { name: "Build-A-Bear Workshop", cat: "other" },
  {
    name: "Cricket Wireless",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Boost Mobile",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Metro by T-Mobile",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Visible",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Consumer Cellular",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Cox",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Optimum",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Frontier",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Google Fiber",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "DirecTV",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Dish",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "USAA",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Liberty Mutual",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Farmers Insurance",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Nationwide",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Travelers",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  {
    name: "Root Insurance",
    cat: "other",
    note: "Bills earn your everyday rate on every card",
  },
  { name: "GNC", cat: "other" },
  { name: "The Vitamin Shoppe", cat: "other" },
  { name: "LensCrafters", cat: "other" },
  { name: "Pearle Vision", cat: "other" },
  { name: "Visionworks", cat: "other" },
  { name: "America's Best", cat: "other" },
  { name: "Aspen Dental", cat: "other" },
  { name: "Bluemercury", cat: "other" },
  { name: "MAC Cosmetics", cat: "other" },
  { name: "Lush", cat: "other" },
  { name: "Kiehl's", cat: "other" },
  { name: "Aesop", cat: "other" },
  { name: "Great Clips", cat: "other" },
  { name: "Supercuts", cat: "other" },
  { name: "Sport Clips", cat: "other" },
  { name: "European Wax Center", cat: "other" },
  { name: "Drybar", cat: "other" },
  { name: "Massage Envy", cat: "other" },
  { name: "Hand & Stone", cat: "other" },
  { name: "Pep Boys", cat: "other" },
  { name: "NAPA Auto Parts", cat: "other" },
  { name: "Valvoline Instant Oil Change", cat: "other" },
  { name: "Take 5 Oil Change", cat: "other" },
  { name: "Meineke", cat: "other" },
  { name: "Midas", cat: "other" },
  { name: "Les Schwab", cat: "other" },
  { name: "Mavis Tires & Brakes", cat: "other" },
  { name: "Goodyear Auto Service", cat: "other" },
  { name: "Safelite", cat: "other" },
  { name: "AAA", cat: "other" },
  { name: "Zips Car Wash", cat: "other" },
  { name: "Main Event", cat: "other" },
  { name: "Round1", cat: "other" },
  { name: "Sky Zone", cat: "other" },
  { name: "Urban Air", cat: "other" },
  {
    name: "Cedar Point",
    cat: "other",
    note: "Theme parks count as everything else, not travel",
  },
  {
    name: "Knott's Berry Farm",
    cat: "other",
    note: "Theme parks count as everything else, not travel",
  },
  {
    name: "Busch Gardens",
    cat: "other",
    note: "Theme parks count as everything else, not travel",
  },
  {
    name: "Legoland",
    cat: "other",
    note: "Theme parks count as everything else, not travel",
  },
  {
    name: "Hersheypark",
    cat: "other",
    note: "Theme parks count as everything else, not travel",
  },
  {
    name: "Dollywood",
    cat: "other",
    note: "Theme parks count as everything else, not travel",
  },
  {
    name: "Kings Island",
    cat: "other",
    note: "Theme parks count as everything else, not travel",
  },
  {
    name: "Disneyland Resort",
    cat: "other",
    note: "Theme parks count as everything else, not travel",
  },
  {
    name: "Universal Studios Hollywood",
    cat: "other",
    note: "Theme parks count as everything else, not travel",
  },
  { name: "Marcus Theatres", cat: "other" },
  { name: "Harkins Theatres", cat: "other" },
  { name: "Studio Movie Grill", cat: "other" },
  { name: "Cinépolis", cat: "other" },
  { name: "GolfNow", cat: "other" },
  { name: "24 Hour Fitness", cat: "other" },
  { name: "Gold's Gym", cat: "other" },
  { name: "Anytime Fitness", cat: "other" },
  { name: "YMCA", cat: "other" },
  { name: "Pure Barre", cat: "other" },
  { name: "F45 Training", cat: "other" },
  { name: "Barry's", cat: "other" },
  { name: "Club Pilates", cat: "other" },
  { name: "CorePower Yoga", cat: "other" },
  { name: "Solidcore", cat: "other" },
  { name: "Blink Fitness", cat: "other" },
  { name: "EoS Fitness", cat: "other" },
  { name: "H&R Block", cat: "other" },
  { name: "Jackson Hewitt", cat: "other" },
  { name: "TaxAct", cat: "other" },
  { name: "FreeTaxUSA", cat: "other" },
  { name: "LegalZoom", cat: "other" },
  { name: "Care.com", cat: "other" },
  { name: "Thumbtack", cat: "other" },
  { name: "Angi", cat: "other" },
  { name: "TaskRabbit", cat: "other" },
  { name: "Wag!", cat: "other" },
  { name: "Extra Space Storage", cat: "other" },
  { name: "CubeSmart", cat: "other" },
  { name: "PODS", cat: "other" },
  { name: "Penske Truck Rental", cat: "other" },
  { name: "Budget Truck Rental", cat: "other" },
  { name: "DHL", cat: "other" },
  { name: "Goodwill", cat: "other" },
  { name: "Savers", cat: "other" },
  { name: "Plato's Closet", cat: "other" },
  {
    name: "ABC Fine Wine & Spirits",
    cat: "other",
    note: "Liquor stores count as everything else, not groceries",
  },
  {
    name: "Binny's Beverage Depot",
    cat: "other",
    note: "Liquor stores count as everything else, not groceries",
  },
  { name: "Godiva", cat: "other" },
  { name: "See's Candies", cat: "other" },
  { name: "Lindt", cat: "other" },
  { name: "Ghirardelli", cat: "other" },
  { name: "Rocky Mountain Chocolate Factory", cat: "other" },
  { name: "Dylan's Candy Bar", cat: "other" },
  { name: "Pet Supplies Plus", cat: "other" },
  { name: "Carter's", cat: "other" },
  { name: "The Children's Place", cat: "other" },
  { name: "Janie and Jack", cat: "other" },
  { name: "Rural King", cat: "other" },
  { name: "Atwoods", cat: "other" },
  { name: "Bomgaars", cat: "other" },
  { name: "Blain's Farm & Fleet", cat: "other" },
  { name: "Fleet Farm", cat: "other" },
  { name: "Camping World", cat: "other" },
  { name: "West Marine", cat: "other" },
  { name: "Altar'd State", cat: "other" },
  { name: "Buckle", cat: "other" },
  { name: "Tilly's", cat: "other" },
  { name: "Cato", cat: "other" },
  { name: "Maurices", cat: "other" },
  { name: "Soma", cat: "other" },
  { name: "Aerie", cat: "other" },
  { name: "Savage X Fenty", cat: "other" },
  { name: "Spanx", cat: "other" },
  { name: "Johnston & Murphy", cat: "other" },
  { name: "Allen Edmonds", cat: "other" },
  { name: "Clarks", cat: "other" },
  { name: "Steve Madden", cat: "other" },
  { name: "Aldo", cat: "other" },
  { name: "Cole Haan", cat: "other" },
  { name: "Timberland", cat: "other" },
  { name: "Teva", cat: "other" },
  { name: "Sunglass Hut", cat: "other" },
  { name: "Ray-Ban", cat: "other" },
  { name: "Oakley", cat: "other" },
  { name: "Swarovski", cat: "other" },
  { name: "Fossil", cat: "other" },
  { name: "Brilliant Earth", cat: "other" },
  { name: "Helzberg Diamonds", cat: "other" },
  { name: "Hallmark", cat: "other" },
  { name: "Yankee Candle", cat: "other" },
  { name: "Pottery Barn Kids", cat: "other" },
  { name: "Serena & Lily", cat: "other" },
  { name: "Lamps Plus", cat: "other" },
  { name: "Batteries Plus", cat: "other" },
  { name: "uBreakiFix", cat: "other" },
  { name: "Kumon", cat: "other" },
  { name: "Sylvan Learning", cat: "other" },
  { name: "Mathnasium", cat: "other" },
  { name: "Goldfish Swim School", cat: "other" },
  { name: "The Little Gym", cat: "other" },
  { name: "KinderCare", cat: "other" },
  { name: "Bright Horizons", cat: "other" },
  { name: "Rocket Lawyer", cat: "other" },
  { name: "Zola", cat: "other" },
  { name: "St. Jude", cat: "other" },
  { name: "UNICEF USA", cat: "other" },
  { name: "Salvation Army", cat: "other" },
  { name: "Feeding America", cat: "other" },
  { name: "ASPCA", cat: "other" },
  { name: "Doctors Without Borders", cat: "other" },
  { name: "Wikimedia Foundation", cat: "other" },
  { name: "NPR", cat: "other" },
  { name: "PBS", cat: "other" },
];

/** Rules that hold for every place of a kind, for the wider store list. */
const NOTE_BY_CODE: Record<number, string> = {
  5300: "Warehouse clubs count as everything else, even for food",
  5331: "Discount stores count as everything else, even for food",
  5921: "Liquor stores count as everything else, not groceries",
  7996: "Theme parks count as everything else, not travel",
  5552: "EV charging earns 3x on Sapphire Preferred; other cards count it as everything else",
};

/** The researched stores first, then the wider list of US chains and places. */
export const PLACES: Place[] = [
  ...RESEARCHED,
  ...CHAINS.map(([name, cat, mcc]) =>
    NOTE_BY_CODE[mcc] ? { name, cat, note: NOTE_BY_CODE[mcc] } : { name, cat },
  ),
];

/* ------------------------------------------------------------ formatting */

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const usd0 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const int = new Intl.NumberFormat("en-US");

/** $1,234.56 */
/** Where this person shops most, busiest first. Sample data, like the rest. */
export const USUAL: string[] = [
  "Whole Foods Market",
  "Starbucks",
  "Costco",
  "Shell",
  "Trader Joe's",
  "Uber Eats",
  "Target",
  "Chipotle",
  "Amazon",
  "Netflix",
  "Uber",
  "CVS",
  "Spotify",
  "Delta Air Lines",
  "McDonald's",
  "Venmo",
];

const PLACE_BY_NAME = new Map(PLACES.map((p) => [p.name, p]));
export const placeNamed = (name: string) => PLACE_BY_NAME.get(name);

export const money = (n: number) => usd.format(n);
/** $1,235 */
export const money0 = (n: number) => usd0.format(n);
/** Short axis label: $4k, $2.5k, $800. */
export const moneyK = (n: number) =>
  n >= 1000 ? `$${Number((n / 1000).toFixed(1))}k` : `$${Math.round(n)}`;
/** 64,210 */
export const count = (n: number) => int.format(Math.round(n));
/** 4.8% */
export const pct = (n: number, digits = 1) =>
  `${n.toFixed(digits).replace(/\.0$/, "")}%`;
