import type { Card, Category } from "./catalog";
import type { Cat, Mode } from "./sample";

/**
 * What a catalog card earns, as percent back, in one of the app's spending
 * categories. Shared by Add a card and the welcome flow.
 */

/** Cents a point is worth, by program, at each way of using points. Cash back is always 1. */
export const CENTS: Record<Card["currency"], Record<Mode, number>> = {
  cash: { cash: 1, balanced: 1, travel: 1 },
  "chase-ur": { cash: 1, balanced: 1.25, travel: 1.7 },
  "amex-mr": { cash: 0.6, balanced: 1.2, travel: 1.6 },
  "citi-ty": { cash: 1, balanced: 1, travel: 1.3 },
  "capone-miles": { cash: 0.5, balanced: 1, travel: 1.5 },
  "usb-points": { cash: 1, balanced: 1, travel: 1 },
};

/** Which catalog categories feed each of the app's spending categories. */
const FROM: Record<Cat, Category[]> = {
  groceries: ["groceries"],
  dining: ["dining"],
  travel: ["travel"],
  online: ["online"],
  gas: ["gas"],
  streaming: ["streaming"],
  transit: ["transit"],
  other: ["other"],
};

/** Percent back a catalog card earns in one of the app's categories. */
export function catalogRate(card: Card, cat: Cat, mode: Mode) {
  const x = Math.max(...FROM[cat].map((k) => card.rates[k] ?? card.base));
  return x * CENTS[card.currency][mode];
}

