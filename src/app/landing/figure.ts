import { PLACES, WALLET, type Cat } from "@/lib/sample";
import { pickAt, placeFor, valuesFor } from "@/lib/where";

/**
 * The hero's figure: every store Sorelia knows, grouped by kind of place,
 * each marked with the card in the sample wallet that pays most there.
 * Computed with the same picker the app uses (balanced point values), so
 * the landing page can't drift from what the app would answer.
 */

/** Kinds of place in the order the figure draws them, with short labels. */
const KINDS: { cat: Cat; label: string; phrase: string }[] = [
  { cat: "groceries", label: "Groceries", phrase: "groceries" },
  { cat: "dining", label: "Dining", phrase: "dining" },
  { cat: "travel", label: "Travel", phrase: "travel" },
  { cat: "online", label: "Online", phrase: "online" },
  { cat: "gas", label: "Gas", phrase: "gas" },
  { cat: "streaming", label: "Streaming", phrase: "streaming" },
  { cat: "transit", label: "Transit", phrase: "transit" },
  { cat: "other", label: "Everything else", phrase: "everything else" },
];

export interface StoreFigure {
  /** One entry per store: the winning card's index in the wallet, or -1. */
  ticks: number[];
  /** How many stores each kind of place has, in drawing order. */
  kinds: { cat: Cat; label: string; count: number }[];
  /** Per card: how many stores it wins, and where mostly. */
  cards: { wins: number; mostly: string; kinds: Cat[] }[];
}

const list = (xs: string[]) =>
  xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;

export function storeFigure(): StoreFigure {
  const values = valuesFor("balanced");
  const index = new Map(WALLET.map((c, i) => [c.id, i]));

  const rows = PLACES.flatMap((p) => {
    const place = placeFor(p.name);
    if (!place) return [];
    const { pick } = pickAt(place, { values });
    return [{ cat: p.cat, card: index.get(pick) ?? -1 }];
  });

  const order = (cat: Cat) => KINDS.findIndex((k) => k.cat === cat);
  // Within a kind, by card, with stores no card works at last.
  const rank = (card: number) => (card < 0 ? WALLET.length : card);
  rows.sort((a, b) => order(a.cat) - order(b.cat) || rank(a.card) - rank(b.card));

  const cards = WALLET.map((_, i) => {
    const mine = rows.filter((r) => r.card === i);
    // The kinds that make up at least a sixth of a card's wins, biggest first.
    const top = KINDS.map((k) => ({ ...k, n: mine.filter((r) => r.cat === k.cat).length }))
      .filter((k) => k.n >= mine.length / 6)
      .sort((a, b) => b.n - a.n);
    return {
      wins: mine.length,
      mostly: `Mostly ${list(top.map((k) => k.phrase))}`,
      kinds: top.map((k) => k.cat),
    };
  });

  return {
    ticks: rows.map((r) => r.card),
    kinds: KINDS.map((k) => ({ cat: k.cat, label: k.label, count: rows.filter((r) => r.cat === k.cat).length })),
    cards,
  };
}
