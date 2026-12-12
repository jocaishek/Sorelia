/**
 * Merchant codes for the wider store list (chains.ts). Each place has one
 * code that fits its kind of business, from the Visa Merchant Data
 * Standards Manual, so it's never marked high: "medium" where the kind of
 * business maps to one code, "low" where it could be coded several ways.
 * The ways of paying follow the same rules as the researched stores.
 */
import { CHAINS } from "./chains";
import type { StoreCodes, Way } from "./place-codes";

/** Codes a place of each kind is also seen using. */
const NEIGHBOURS: Record<number, number[]> = {
  5411: [5499],
  5812: [5814, 5499],
  5814: [5812, 5499],
  5813: [5812],
  5462: [5814, 5499],
  5541: [5542, 5499],
  5542: [5541, 5499],
  5552: [5541, 7523],
  4899: [5815, 5818],
  5815: [4899, 5818],
  5816: [5815, 5818],
  7011: [4722],
  7996: [7999],
  7998: [7999],
  7991: [7999],
};

const BY_NAME = new Map(CHAINS.map((c) => [c[0], c]));

export function chainCodes(name: string): StoreCodes | undefined {
  const c = BY_NAME.get(name);
  if (!c) return undefined;
  const [, cat, mcc, conf] = c;
  const way = (p: number, label: string, charge: Way["charge"]): Way => ({
    p,
    label,
    charge,
  });
  let ways: Way[];
  if (cat === "groceries" && mcc === 5411) {
    ways = [
      way(0.86, "In store", { mcc }),
      way(0.14, "Pickup or delivery", { mcc, online: true }),
    ];
  } else if (cat === "gas" && (mcc === 5541 || mcc === 5542)) {
    ways = [
      way(0.7, "Gas pumps", { mcc: 5542 }),
      way(0.3, "Inside the store", { mcc: 5541 }),
    ];
  } else if (cat === "streaming") {
    ways = [
      way(0.85, "Subscription", { mcc, online: true }),
      way(0.15, "Billed through Apple or Google", {
        mcc,
        online: true,
        thirdParty: true,
      }),
    ];
  } else {
    ways = [
      way(1, "Purchase", cat === "online" ? { mcc, online: true } : { mcc }),
    ];
  }
  return {
    conf: conf === "m" ? "medium" : "low",
    alt: NEIGHBOURS[mcc] ?? [5999],
    ways,
  };
}
