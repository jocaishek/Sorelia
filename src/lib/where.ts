/**
 * The app's side of the card pick: turns a store, or a kind of place, into
 * what the engine needs, and the engine's answer back into wallet cards.
 * The rules live in pick.ts; the store codes in place-codes.ts.
 */
import { chainCodes } from "./chain-codes";
import { CODES } from "./place-codes";

/** A store's codes: researched where we have them, else from its kind. */
const codesOf = (name: string) => CODES[name] ?? chainCodes(name);
import {
  decide,
  hedge,
  KINDS,
  only,
  splits,
  type CardKey,
  type Context,
  type Outcome,
  type Place,
  type Ranked,
} from "./pick";
import {
  CARD,
  DECEMBER,
  PLACES,
  placeNamed,
  PROGRAM,
  USUAL,
  WALLET,
  type Cat,
  type Mode,
  type WalletCard,
} from "./sample";

export { only, splits };

const KEYS = WALLET.map((c) => c.id as CardKey);

/** A listed store: its ways of paying, hedged by how sure the research is. */
export function placeFor(name: string): Place | undefined {
  const codes = codesOf(name);
  const p = placeNamed(name);
  if (!codes || !p) return undefined;
  return {
    outcomes: hedge(codes.ways, codes.conf, codes.alt),
    only: p.only,
    fee: p.fee,
  };
}

/** The kinds of place a person can pick when the store isn't listed. */
export const KIND_CHIPS: {
  key: string;
  label: string;
  phrase: string;
  cat: Cat;
}[] = [
  {
    key: "supermarket",
    label: "Supermarket",
    phrase: "At a supermarket",
    cat: "groceries",
  },
  {
    key: "restaurant",
    label: "Restaurant",
    phrase: "At a restaurant",
    cat: "dining",
  },
  {
    key: "coffee & fast food",
    label: "Coffee & fast food",
    phrase: "For coffee or fast food",
    cat: "dining",
  },
  {
    key: "gas",
    label: "Gas",
    phrase: "For gas",
    cat: "gas",
  },
  {
    key: "online",
    label: "Online",
    phrase: "Shopping online",
    cat: "online",
  },
  {
    key: "streaming",
    label: "Streaming",
    phrase: "For streaming",
    cat: "streaming",
  },
  {
    key: "bar",
    label: "Bar",
    phrase: "At a bar",
    cat: "dining",
  },
  {
    key: "bakery",
    label: "Bakery",
    phrase: "At a bakery",
    cat: "dining",
  },
  {
    key: "specialty food",
    label: "Specialty food",
    phrase: "At a specialty food shop",
    cat: "groceries",
  },
  {
    key: "transit",
    label: "Transit & parking",
    phrase: "For transit and parking",
    cat: "transit",
  },
  {
    key: "travel",
    label: "Travel",
    phrase: "For travel",
    cat: "travel",
  },
];

/** How many kinds show before "More": the everyday ones. */
export const COMMON_KINDS = 6;

/**
 * Every researched store of a category, equally likely, for kinds with no
 * fixed code. The wider list only knows a code per kind of business, so it
 * stays out of the average.
 */
function categoryOutcomes(cat: Cat): Outcome[] {
  const names = PLACES.filter(
    (p) => p.cat === cat && !p.only && !p.fee && CODES[p.name],
  ).map((p) => p.name);
  return names.flatMap((n) =>
    CODES[n].ways.map((w) => ({ ...w, p: w.p / names.length })),
  );
}

/**
 * Where this person's own purchases of a category went (the sample's
 * December list stands in for a linked bank), so a broad chip leans on the
 * places they actually go. Needs at least three purchases to count.
 */
function habitOutcomes(cat: Cat): Outcome[] | undefined {
  const mine = DECEMBER.filter((p) => p.cat === cat && CODES[p.merchant]);
  if (mine.length < 3) return undefined;
  return mine.flatMap((p) =>
    CODES[p.merchant].ways.map((w) => ({ ...w, p: w.p / mine.length })),
  );
}

export function kindPlace(key: string): Place {
  if (KINDS[key]) return { outcomes: KINDS[key] };
  const cat = KIND_CHIPS.find((k) => k.key === key)?.cat ?? "other";
  return { outcomes: habitOutcomes(cat) ?? categoryOutcomes(cat) };
}

/** Your usual places of a category, for one-tap picks under a chip. */
/** The kind of place a store's main code stands for, where it maps to one. */
const KIND_OF_CODE: Record<number, string> = {
  5411: "supermarket",
  5812: "restaurant",
  5814: "coffee & fast food",
  5813: "bar",
  5462: "bakery",
  5499: "specialty food",
};

/**
 * Your usual places for a kind of place: under Bar, your bars, not every
 * place you eat. Kinds with a fixed code match stores by their code; the
 * rest match by category.
 */
export function usualOf(kind: string, n = 3) {
  const chip = KIND_CHIPS.find((k) => k.key === kind);
  const byCode = Object.values(KIND_OF_CODE).includes(kind);
  return USUAL.map((name) => PLACES.find((p) => p.name === name)!)
    .filter((p) =>
      byCode
        ? KIND_OF_CODE[CODES[p.name]?.ways[0].charge.mcc] === kind
        : p.cat === chip?.cat,
    )
    .slice(0, n);
}

/** Cents each card's points are worth in the chosen valuation. */
export function valuesFor(mode: Mode): Partial<Record<CardKey, number>> {
  return Object.fromEntries(
    WALLET.map((c) => {
      const p = PROGRAM[c.program];
      return [c.id, p.unit === "$" ? 1 : p.cents[mode]];
    }),
  );
}

export interface Pick {
  pick: CardKey | "bank" | "none";
  ranked: (Ranked & { card: WalletCard })[];
}

export function pickAt(place: Place, ctx: Context = {}): Pick {
  const d = decide(KEYS, place, ctx);
  return {
    pick: d.pick,
    ranked: d.ranked.map((r) => ({ ...r, card: CARD[r.key] })),
  };
}

export const waysAt = (place: Place, ctx: Context = {}) =>
  splits(KEYS, place, ctx);
