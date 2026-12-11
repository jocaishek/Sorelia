/**
 * Which card earns most on a purchase, from the rules each issuer publishes.
 *
 * Issuers don't see store names, they see what the card network sends: a
 * merchant category code (MCC), whether the card was present, and the
 * merchant's name. So every rule here is keyed on those, plus the few named
 * lists issuers publish (streaming services, supermarkets they exclude, and
 * so on). A store is described by the charges it can produce, each with how
 * likely it is; the pick is the card with the best expected return there.
 *
 * Sources (read 2026-12-08): Amex rewards-info retail and travel category
 * pages and card pages; Chase RewardsCategoryFAQs, Sapphire Preferred terms
 * and the June 15, 2026 press release; Citi Double Cash page. MCC ranges are
 * mapped from the standard definitions onto the issuers' wording, since
 * neither Amex nor Chase publishes MCC lists.
 *
 * This file imports nothing so the simulator can run it directly in Node.
 */

export type CardKey = "amex-gold" | "bcp" | "csp" | "citi-dc";
export type Network = "Visa" | "Mastercard" | "American Express";

/** One way a purchase can reach the card network. */
export interface Charge {
  mcc: number;
  /** Card not present: web, app, pickup or delivery orders. */
  online?: boolean;
  /** Lowercase brand, for the issuers' named lists. */
  brand?: string;
  /** Amex counts it as a superstore, warehouse club or online superstore. */
  superstore?: boolean;
  /** Meal-kit delivery (HelloFresh, Factor): Amex excludes it from supermarkets. */
  mealKit?: boolean;
  /** Billed by an app store, carrier or bundle instead of the service itself. */
  thirdParty?: boolean;
  /** Money transfers and other cash-like charges earn nothing anywhere. */
  noRewards?: boolean;
}

/** One possible charge at a store, with how often it happens. */
export interface Outcome {
  p: number;
  charge: Charge;
  /** Short words for this case, shown when it changes the answer. */
  label?: string;
}

/** Spend so far this calendar year in the capped categories, in dollars. */
export interface Ytd {
  goldSupermarket: number;
  goldDining: number;
  bcpSupermarket: number;
}

export const NO_YTD: Ytd = {
  goldSupermarket: 0,
  goldDining: 0,
  bcpSupermarket: 0,
};

export interface Context {
  ytd?: Ytd;
  /** Paying in another country (foreign transaction fees, U.S.-only bonuses). */
  abroad?: boolean;
  /** Cents a point is worth to this person, by card, if not the default. */
  values?: Partial<Record<CardKey, number>>;
}

export interface CardRule {
  key: CardKey;
  network: Network;
  /** Cents one point is worth. Cash back is 1. */
  cents: number;
  /** Foreign transaction fee, percent. */
  fx: number;
  earn: (c: Charge, ctx: Required<Context>) => number;
}

/* ------------------------------------------------------------ code ranges */

const inRange = (m: number, lo: number, hi: number) => m >= lo && m <= hi;

export const MCC = {
  restaurant: (m: number) => m === 5812 || m === 5814,
  bar: (m: number) => m === 5813,
  supermarket: (m: number) => m === 5411,
  gas: (m: number) => m === 5541 || m === 5542,
  ev: (m: number) => m === 5552,
  airline: (m: number) => m === 4511 || inRange(m, 3000, 3350),
  hotel: (m: number) => m === 7011 || m === 7012 || inRange(m, 3501, 3999),
  carRental: (m: number) => m === 7512 || inRange(m, 3351, 3500),
  cruise: (m: number) => m === 4411,
  agency: (m: number) => m === 4722,
  campground: (m: number) => m === 7033,
  /** Trains, commuter transit, buses, rideshare and taxis, tolls, parking. */
  transit: (m: number) =>
    m === 4111 ||
    m === 4112 ||
    m === 4121 ||
    m === 4131 ||
    m === 4784 ||
    m === 7523 ||
    m === 4789,
};

const chaseTravel = (m: number) =>
  MCC.airline(m) ||
  MCC.hotel(m) ||
  MCC.carRental(m) ||
  MCC.cruise(m) ||
  MCC.agency(m) ||
  MCC.campground(m) ||
  MCC.transit(m);

/* ------------------------------------------------------------ named lists */

/** Amex Blue Cash Preferred: the 32 "select U.S. streaming subscriptions". */
export const AMEX_STREAMING = new Set([
  "amazon music unlimited",
  "amc+",
  "apple music",
  "apple tv+",
  "audible",
  "britbox",
  "directv stream",
  "discovery+",
  "disney+",
  "espn",
  "espn+",
  "fubo",
  "hbo max",
  "max",
  "hulu",
  "iheartradio",
  "kindle unlimited",
  "luminary",
  "mgm+",
  "mlb.tv",
  "nba league pass",
  "netflix",
  "pandora",
  "paramount+",
  "peacock",
  "prime video",
  "sling tv",
  "siriusxm",
  "spotify",
  "starz",
  "tidal",
  "youtube music premium",
  "youtube premium",
  "youtube",
  "youtube tv",
]);

/** Chase Sapphire Preferred: the 18 "top streaming services". */
export const CHASE_STREAMING = new Set([
  "apple music",
  "apple tv+",
  "disney+",
  "espn+",
  "fubo",
  "max",
  "hbo max",
  "hulu",
  "netflix",
  "pandora",
  "paramount+",
  "peacock",
  "showtime",
  "siriusxm",
  "sling tv",
  "spotify",
  "youtube premium",
  "youtube",
  "youtube tv",
  "vudu",
]);

/** Sapphire Preferred 3x when booked directly with these vacation-home brands. */
export const CHASE_VACATION_HOMES = new Set([
  "airbnb",
  "vrbo",
  "plum guide",
  "homeaway",
  "vacasa",
]);

/* ------------------------------------------------------------------ rules */

export const RULES: Record<CardKey, CardRule> = {
  // Amex Gold: 4x restaurants (to $50k a year), 4x U.S. supermarkets (to
  // $25k), 3x flights booked with the airline, 1x everything else.
  "amex-gold": {
    key: "amex-gold",
    network: "American Express",
    cents: 1.2,
    fx: 0,
    earn(c, { ytd, abroad }) {
      if (c.noRewards) return 0;
      if (MCC.restaurant(c.mcc)) return ytd.goldDining < 50000 ? 4 : 1;
      if (MCC.supermarket(c.mcc) && !c.superstore && !c.mealKit && !abroad)
        return ytd.goldSupermarket < 25000 ? 4 : 1;
      if (MCC.airline(c.mcc)) return 3;
      return 1;
    },
  },
  // Blue Cash Preferred: 6% U.S. supermarkets (to $6k a year), 6% on the
  // named streaming services, 3% U.S. gas stations (not superstore or club
  // fuel), 3% transit, 1% everything else.
  bcp: {
    key: "bcp",
    network: "American Express",
    cents: 1,
    fx: 2.7,
    earn(c, { ytd, abroad }) {
      if (c.noRewards) return 0;
      if (MCC.supermarket(c.mcc) && !c.superstore && !c.mealKit && !abroad)
        return ytd.bcpSupermarket < 6000 ? 6 : 1;
      if (c.brand && AMEX_STREAMING.has(c.brand) && !c.thirdParty) return 6;
      if (MCC.gas(c.mcc) && !c.superstore && !abroad) return 3;
      if (MCC.transit(c.mcc)) return 3;
      return 1;
    },
  },
  // Sapphire Preferred: 3x dining, online grocery (not Target, Walmart or
  // clubs), named streaming, gas, EV charging and direct vacation homes;
  // 2x other travel; Lyft in the app 5x through Sept 30, 2027; 1x else.
  csp: {
    key: "csp",
    network: "Visa",
    cents: 1.25,
    fx: 0,
    earn(c) {
      if (c.noRewards) return 0;
      if (c.brand === "lyft") return 5;
      if (MCC.restaurant(c.mcc) || MCC.bar(c.mcc)) return 3;
      if (c.online && (MCC.supermarket(c.mcc) || c.mealKit) && !c.superstore)
        return 3;
      if (c.brand && CHASE_STREAMING.has(c.brand) && !c.thirdParty) return 3;
      if (MCC.gas(c.mcc) || MCC.ev(c.mcc)) return 3;
      if (c.brand && CHASE_VACATION_HOMES.has(c.brand)) return 3;
      if (chaseTravel(c.mcc)) return 2;
      return 1;
    },
  },
  // Double Cash: 2% on everything.
  "citi-dc": {
    key: "citi-dc",
    network: "Mastercard",
    cents: 1,
    fx: 3,
    earn(c) {
      return c.noRewards ? 0 : 2;
    },
  },
};

/** Percent of the purchase a card returns on one charge, after any foreign fee. */
export function returnOn(card: CardRule, charge: Charge, ctx: Context = {}) {
  const full: Required<Context> = {
    ytd: ctx.ytd ?? NO_YTD,
    abroad: ctx.abroad ?? false,
    values: ctx.values ?? {},
  };
  const back = card.earn(charge, full) * (full.values[card.key] ?? card.cents);
  return full.abroad ? back - card.fx : back;
}

export interface Place {
  outcomes: Outcome[];
  /** Networks the place takes; empty means no credit cards at all. */
  only?: Network[];
  /** Percent the place charges to pay by credit card. */
  fee?: number;
}

export interface Ranked {
  key: CardKey;
  /** Expected percent back before the place's card fee. */
  rate: number;
  /** After the fee. */
  net: number;
  ok: boolean;
  /** How often this card is the best one across the ways of paying here. */
  wins: number;
}

/** Two cards this close on average are a near-tie; the one that wins more often goes first. */
export const NEAR_TIE = 0.25;

/** Your cards for a place, best expected return first. */
export function rank(
  keys: CardKey[],
  place: Place,
  ctx: Context = {},
): Ranked[] {
  const total = place.outcomes.reduce((s, o) => s + o.p, 0) || 1;
  const fee = place.fee ?? 0;
  const ok = (key: CardKey) =>
    !place.only || place.only.includes(RULES[key].network);
  // Return of every card on every way of paying.
  const table = place.outcomes.map((o) =>
    keys.map((key) => returnOn(RULES[key], o.charge, ctx)),
  );
  const wins = keys.map(() => 0);
  table.forEach((row, i) => {
    const best = Math.max(...row.filter((_, j) => ok(keys[j])));
    const tied = row.map((r, j) => ok(keys[j]) && r >= best - 1e-9);
    const n = tied.filter(Boolean).length || 1;
    tied.forEach((t, j) => t && (wins[j] += place.outcomes[i].p / total / n));
  });
  const ranked = keys
    .map((key, j) => {
      const rate = table.reduce(
        (s, row, i) => s + (place.outcomes[i].p / total) * row[j],
        0,
      );
      return { key, rate, net: rate - fee, ok: ok(key), wins: wins[j] };
    })
    .sort((a, b) => Number(b.ok) - Number(a.ok) || b.net - a.net);
  const [first, second] = ranked;
  if (
    second?.ok &&
    first.net - second.net < NEAR_TIE &&
    second.wins > first.wins
  ) {
    ranked[0] = second;
    ranked[1] = first;
  }
  return ranked;
}

/**
 * What to tell the person: a card, or pay from the bank when no card is
 * accepted or every card's reward is eaten by the fee.
 */
export function decide(keys: CardKey[], place: Place, ctx: Context = {}) {
  const ranked = rank(keys, place, ctx);
  const top = ranked[0];
  if (!top || !top.ok) return { pick: "none" as const, ranked };
  if (top.net <= 0) return { pick: "bank" as const, ranked };
  return { pick: top.key, ranked };
}

export type Pick = ReturnType<typeof decide>["pick"];

/**
 * The ways of paying at a place whose best card differs, so the app can ask
 * "what are you paying for?". Empty when one card wins every way.
 */
export function splits(keys: CardKey[], place: Place, ctx: Context = {}) {
  const labels = [...new Set(place.outcomes.map((o) => o.label ?? ""))];
  if (labels.length < 2) return [];
  const parts = labels.map((label) => {
    const outcomes = place.outcomes.filter((o) => (o.label ?? "") === label);
    return {
      label,
      p: outcomes.reduce((s, o) => s + o.p, 0),
      pick: decide(keys, { ...place, outcomes }, ctx).pick,
    };
  });
  return new Set(parts.map((x) => x.pick)).size > 1
    ? parts.sort((a, b) => b.p - a.p)
    : [];
}

/** The same place, narrowed to one way of paying. */
export const only = (place: Place, label: string): Place => ({
  ...place,
  outcomes: place.outcomes.filter((o) => (o.label ?? "") === label),
});

/** How sure the store research is, as the chance its main code is right. */
export const SURE = { high: 0.97, medium: 0.9, low: 0.75 } as const;

/**
 * Research can be wrong, so spread the main way's odds over the other codes
 * the store has been seen using, in proportion to how unsure the research is.
 */
export function hedge(
  outcomes: Outcome[],
  conf: keyof typeof SURE,
  alt: number[],
): Outcome[] {
  if (!outcomes.length || !alt.length) return outcomes;
  const [main, ...rest] = outcomes;
  const sure = SURE[conf];
  return [
    { ...main, p: main.p * sure },
    ...alt.map((mcc) => ({
      ...main,
      p: (main.p * (1 - sure)) / alt.length,
      charge: { ...main.charge, mcc },
    })),
    ...rest,
  ];
}

/**
 * Kinds of place, for somewhere the app doesn't list. Each is what such
 * places usually code as: a bakery-cafe can ring up as fast food, a bar
 * that serves food as a restaurant.
 */
export const KINDS: Record<string, Outcome[]> = {
  supermarket: [
    { p: 0.9, charge: { mcc: 5411 } },
    { p: 0.1, charge: { mcc: 5499 } },
  ],
  restaurant: [
    { p: 0.95, charge: { mcc: 5812 } },
    { p: 0.05, charge: { mcc: 5813 } },
  ],
  "coffee & fast food": [{ p: 1, charge: { mcc: 5814 } }],
  bar: [
    { p: 0.8, charge: { mcc: 5813 } },
    { p: 0.2, charge: { mcc: 5812 } },
  ],
  bakery: [
    { p: 0.75, charge: { mcc: 5462 } },
    { p: 0.25, charge: { mcc: 5814 } },
  ],
  "specialty food": [
    { p: 0.7, charge: { mcc: 5499 } },
    { p: 0.15, charge: { mcc: 5411 } },
    { p: 0.15, charge: { mcc: 5462 } },
  ],
};

/**
 * What the person's own linked purchases showed: for a way of paying at a
 * store (by its label), the code the charge actually came through as. It
 * replaces the research for that way, since it's what this person's bank
 * really saw. Learned on the device; nothing is sent anywhere.
 */
export function learned(
  outcomes: Outcome[],
  seen: Record<string, number> | undefined,
): Outcome[] {
  if (!seen) return outcomes;
  const out: Outcome[] = [];
  const done = new Set<string>();
  for (const o of outcomes) {
    const label = o.label ?? "";
    const mcc = seen[label];
    if (mcc === undefined) out.push(o);
    else if (!done.has(label)) {
      // One certain outcome for the way, carrying all of its odds.
      const p = outcomes
        .filter((x) => (x.label ?? "") === label)
        .reduce((s, x) => s + x.p, 0);
      out.push({ ...o, p, charge: { ...o.charge, mcc } });
      done.add(label);
    }
  }
  return out;
}

/**
 * Codes many people's linked purchases showed for a store, pooled: for each
 * way of paying, how often each code came through. The research stays in as
 * a prior worth `k` sightings, so one odd charge can't flip a store, but a
 * store the research got wrong is corrected after a few. Only the store and
 * code are pooled, never who bought what.
 */
export function pooled(
  outcomes: Outcome[],
  counts: Record<string, Record<number, number>> | undefined,
  k = 2,
): Outcome[] {
  if (!counts) return outcomes;
  const out: Outcome[] = [];
  const labels = [...new Set(outcomes.map((o) => o.label ?? ""))];
  for (const label of labels) {
    const group = outcomes.filter((o) => (o.label ?? "") === label);
    const seen = counts[label];
    const n = seen ? Object.values(seen).reduce((s, x) => s + x, 0) : 0;
    if (!seen || !n) {
      out.push(...group);
      continue;
    }
    const total = group.reduce((s, o) => s + o.p, 0);
    const prior = new Map<number, number>();
    for (const o of group)
      prior.set(o.charge.mcc, (prior.get(o.charge.mcc) ?? 0) + o.p / total);
    const codes = new Set([...prior.keys(), ...Object.keys(seen).map(Number)]);
    for (const mcc of codes) {
      const p = (k * (prior.get(mcc) ?? 0) + (seen[mcc] ?? 0)) / (k + n);
      if (p <= 0) continue;
      const like = group.find((o) => o.charge.mcc === mcc) ?? group[0];
      out.push({ ...like, p: total * p, charge: { ...like.charge, mcc } });
    }
  }
  return out;
}
