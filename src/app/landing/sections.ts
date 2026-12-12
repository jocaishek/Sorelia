import {
  FEE_CHECKS,
  PLACES,
  WALLET,
  CREDITS,
  CAT_LABEL,
  creditsLeft,
} from "@/lib/sample";
import { KIND_CHIPS, kindPlace, pickAt, valuesFor } from "@/lib/where";

/**
 * The figures below the hero, all computed from the app's own sample data
 * and picker, so the page says what the app would. Cards are numbered by
 * their place in the sample wallet, as in Fig. 1.
 */

const indexOf = new Map(WALLET.map((c, i) => [c.id, i]));
const cardNo = (id: string) => (indexOf.get(id) ?? -1) + 1;

/**
 * Plain names for the sample cards, by what each is best at (see `earn` in
 * lib/sample.ts), so a visitor with no cards added can follow the example
 * without any card brands on the page. In wallet order.
 */
export const CARD_NAMES = [
  "Dining card",
  "Grocery card",
  "Travel card",
  "2% card",
];

/** The kinds of place the hero offers, in the order it cycles them, with the
    short names that let all eight sit in one row of the band. */
const HERO_KINDS: Record<string, string> = {
  supermarket: "Grocery",
  restaurant: "Dining",
  gas: "Gas",
  "coffee & fast food": "Coffee",
  online: "Online",
  streaming: "Streaming",
  transit: "Transit",
  travel: "Travel",
};

export interface KindAnswer {
  key: string;
  label: string;
  phrase: string;
  /** In wallet order: percent back for Card 1 to Card 4. */
  rates: number[];
  /** Card number (1 to 4) the app picks here. */
  pick: number;
  /** How often the pick is the best way to pay here, 0 to 1. */
  wins: number;
  /** The next best card's number and rate. */
  next: { no: number; rate: number };
}

/** The hero: kinds of place, with each sample card's rate there. */
export function kindAnswers(): KindAnswer[] {
  const values = valuesFor("balanced");
  return Object.entries(HERO_KINDS).map(([key, short]) => {
    const k = KIND_CHIPS.find((c) => c.key === key);
    if (!k) throw new Error(`No kind of place "${key}"`);
    const { pick, ranked } = pickAt(kindPlace(k.key), { values });
    const rates = WALLET.map(
      (c) => ranked.find((r) => r.key === c.id)?.net ?? 0,
    );
    const top = ranked.find((r) => r.key === pick)!;
    const next = ranked.find((r) => r.key !== pick)!;
    return {
      key: k.key,
      label: short,
      phrase: k.phrase,
      rates,
      pick: cardNo(pick),
      wins: top.wins,
      next: { no: cardNo(next.key), rate: next.net },
    };
  });
}

/**
 * Rules that change the answer at a store, as the app words them.
 * Picked by exact text so the page breaks the build if the data changes.
 */
const RULES = [
  "Bills earn your everyday rate on every card",
  "Meal kits usually don't count as groceries",
  "Discount stores count as everything else, even for food",
  "Liquor stores count as everything else, not groceries",
  "Theme parks count as everything else, not travel",
  "Tolls count as transit",
  "Warehouse clubs count as everything else, even for food",
  "Game subscriptions aren't on your cards' streaming lists",
];

export interface StoreRules {
  rows: { rule: string; kind: string; stores: number }[];
  /** Stores with any rule like these. */
  noted: number;
  /** Stores that take only some card networks. */
  only: number;
  /** Stores that charge to pay by card. */
  fee: number;
}

export function storeRules(): StoreRules {
  return {
    rows: RULES.map((rule) => {
      const at = PLACES.filter((p) => p.note === rule);
      if (!at.length) throw new Error(`No store has the rule "${rule}"`);
      return { rule, kind: CAT_LABEL[at[0].cat], stores: at.length };
    }),
    noted: PLACES.filter((p) => p.note).length,
    only: PLACES.filter((p) => p.only).length,
    fee: PLACES.filter((p) => p.fee).length,
  };
}

export interface FeeRow {
  no: number;
  fee: number;
  spent: number;
  /** Rewards over what a no-fee 2% card would have paid on the same spending. */
  extra: number;
  credits: number;
  net: number;
  verdict: "keep" | "close" | "review";
}

/** The fee check for each card that has a fee, and credits left. */
export function feeChecks() {
  const rows: FeeRow[] = FEE_CHECKS.map((f) => ({
    no: cardNo(f.card.id),
    fee: f.card.fee,
    spent: f.spentOnIt,
    extra: f.extraRewards,
    credits: f.creditsUsed,
    net: f.net,
    verdict: f.verdict,
  }));
  const soon = Math.min(
    ...CREDITS.filter((c) => c.used < c.amount).map((c) => c.daysLeft),
  );
  return {
    rows,
    creditsLeft: creditsLeft(),
    creditsSoon: CREDITS.filter((c) => c.used < c.amount && c.daysLeft === soon)
      .length,
    soonDays: soon,
  };
}

export type FeeChecks = ReturnType<typeof feeChecks>;
