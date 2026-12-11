import {
  CARDS,
  CARD_BY_ID,
  CATEGORY_LABEL,
  fitsCredit,
  PERIODS_PER_YEAR,
  type Card,
  type Credit,
  type Category,
  type CreditBand,
  type Currency,
} from "./catalog";
import { MERCHANT_BY_ID, type Merchant } from "./merchants";

export type Mode = "cash" | "balanced" | "travel";

export const MODE_LABEL: Record<Mode, string> = {
  cash: "Cash",
  balanced: "Balanced",
  travel: "Travel",
};

export const MODE_HINT: Record<Mode, string> = {
  cash: "I’ll cash points out or use them as a statement credit.",
  balanced: "I’ll use points on travel sometimes, without much effort.",
  travel: "I move points to airlines and hotels for big redemptions.",
};

type Range = [number, number];

/**
 * Cents per point, by currency and mode. Ranges, never one number. The travel
 * ranges match the "Move to airlines and hotels" rows in redeem.ts, so Pay and
 * Rewards show the same value.
 */
const VALUES: Record<Currency, Record<Mode, Range>> = {
  cash: { cash: [1, 1], balanced: [1, 1], travel: [1, 1] },
  "chase-ur": { cash: [1, 1], balanced: [1.25, 1.5], travel: [1.5, 2.2] },
  "amex-mr": { cash: [0.6, 1], balanced: [1, 1.5], travel: [1.5, 2.2] },
  "capone-miles": { cash: [0.5, 1], balanced: [1, 1.4], travel: [1.4, 2] },
  "citi-ty": { cash: [1, 1], balanced: [1, 1], travel: [1, 1] },
  "usb-points": { cash: [1, 1], balanced: [1, 1], travel: [1, 1] },
};

/** Citi points with Strata Premier in the wallet can move to airlines. */
const CITI_PREMIER: Record<Mode, Range> = { cash: [1, 1], balanced: [1, 1.4], travel: [1.4, 1.9] };

export const CURRENCY_LABEL: Record<Currency, string> = {
  cash: "cash back",
  "chase-ur": "Chase points",
  "amex-mr": "Amex points",
  "capone-miles": "Capital One miles",
  "citi-ty": "Citi points",
  "usb-points": "U.S. Bank points",
};

export interface Purchase {
  category: Category;
  merchant?: Merchant;
}

export interface Pick {
  card: Card;
  rate: number;
  rateSource: "merchant" | "category" | "base";
  /** Cents per point. */
  cpp: Range;
  /** Cents back per dollar spent. */
  value: Range;
  accepted: boolean;
  notes: string[];
  /**
   * The wallet card whose points value this pick borrows, when the points
   * pool with it. Pay can say "Points moved to Sapphire Reserve".
   */
  pooledVia?: Card;
}

function hasSapphire(wallet: Card[]) {
  return wallet.some((c) => c.id === "csp" || c.id === "csr");
}

function hasCitiPremier(wallet: Card[]) {
  return wallet.some((c) => c.id === "citi-premier");
}

/**
 * The card in the wallet that lifts a whole program's value, if any:
 * a Sapphire card for Chase points, Strata Premier for Citi points.
 * Returns undefined when the card is that card itself or nothing lifts it.
 */
export function poolSource(card: Card, wallet: Card[]): Card | undefined {
  const pick = (ids: string[]) => ids.map((id) => wallet.find((c) => c.id === id)).find(Boolean);
  if (card.currency === "chase-ur") {
    const via = pick(["csr", "csp"]);
    return via && via.id !== card.id && card.id !== "csr" && card.id !== "csp" ? via : undefined;
  }
  if (card.currency === "citi-ty") {
    const via = pick(["citi-premier"]);
    return via && via.id !== card.id ? via : undefined;
  }
  return undefined;
}

export function cppFor(card: Card, wallet: Card[], mode: Mode): { cpp: Range; note?: string; via?: Card } {
  if (card.currency === "chase-ur" && !hasSapphire(wallet)) {
    return {
      cpp: [1, 1],
      note:
        mode === "cash"
          ? undefined
          : "Chase points are worth 1¢ here. They’d be worth more if you also had a Sapphire card.",
    };
  }
  if (card.currency === "citi-ty") {
    if (!hasCitiPremier(wallet)) {
      return {
        cpp: [1, 1],
        note: mode === "cash" ? undefined : "Citi points are worth 1¢ here. They’d be worth more if you also had Strata Premier.",
      };
    }
    return { cpp: CITI_PREMIER[mode], via: poolSource(card, wallet) };
  }
  return { cpp: VALUES[card.currency][mode], via: poolSource(card, wallet) };
}

export function evaluate(card: Card, p: Purchase, wallet: Card[], mode: Mode): Pick {
  const notes: string[] = [];
  let rate = card.base;
  let rateSource: Pick["rateSource"] = "base";

  const catRate = card.rates[p.category];
  if (catRate !== undefined && catRate > rate) {
    rate = catRate;
    rateSource = "category";
    const cap = card.caps?.[p.category];
    if (cap) notes.push(cap);
  }
  const mRate = p.merchant ? card.merchantRates?.[p.merchant.id] : undefined;
  if (mRate !== undefined && mRate > rate) {
    rate = mRate;
    rateSource = "merchant";
    if (card.caps?.merchant) notes.push(card.caps.merchant);
  }
  if (rateSource === "base") {
    // A note about this kind of place still matters when it earns the base
    // rate, like Sapphire Preferred's online-only grocery bonus.
    const catNote = p.category !== "other" ? card.caps?.[p.category] : undefined;
    if (catNote) notes.push(catNote);
    if (card.caps?.other) notes.push(card.caps.other);
  }

  const { cpp, note, via } = cppFor(card, wallet, mode);
  if (note && card.currency !== "cash") notes.push(note);

  const accepted = !p.merchant?.accepts || p.merchant.accepts.includes(card.network);
  if (!accepted) {
    notes.unshift(`${p.merchant!.name} doesn’t take ${networkName(card.network)}.`);
  }

  return {
    card,
    rate,
    rateSource,
    cpp,
    value: [round(rate * cpp[0]), round(rate * cpp[1])],
    accepted,
    notes,
    pooledVia: via,
  };
}

export function rank(wallet: Card[], p: Purchase, mode: Mode): Pick[] {
  return wallet
    .map((c) => evaluate(c, p, wallet, mode))
    .sort(
      (a, b) =>
        Number(b.accepted) - Number(a.accepted) ||
        mid(b.value) - mid(a.value) ||
        b.value[1] - a.value[1] ||
        a.card.annualFee - b.card.annualFee,
    );
}

export function mid(r: Range) {
  return (r[0] + r[1]) / 2;
}

function round(n: number) {
  return Math.round(n * 100) / 100;
}

export function networkName(n: Card["network"]) {
  return { visa: "Visa", mastercard: "Mastercard", amex: "American Express", discover: "Discover" }[n];
}

/* ----------------------------- Formatting ------------------------------ */

/** Up to `digits` decimals, with trailing zeros dropped: 1, 1.5, 1.25. */
function trim(n: number, digits: number) {
  return String(Number(n.toFixed(digits)));
}

/** Cents per point. Two decimals when needed, so 1.25¢ stays 1.25¢. */
export function fmtCents(r: Range) {
  const a = trim(r[0], 2);
  const b = trim(r[1], 2);
  return a === b ? `${a}¢` : `${a}–${b}¢`;
}

/**
 * Cents back per $1 is the same number as "% back", which reads faster.
 * fmtBack shows the middle estimate; fmtBackRange shows low–high.
 */
export function fmtBack(r: Range) {
  const v = Math.round(mid(r) * 10) / 10;
  return `${v.toFixed(1)}%`;
}

export function fmtBackRange(r: Range) {
  const a = trim(r[0], 1);
  const b = trim(r[1], 1);
  return a === b ? `${a}%` : `${a}–${b}%`;
}

/** The middle of a dollar range, for headlines and totals. */
export function fmtAbout(r: Range, digits = 2) {
  return fmtUSD(mid(r), digits);
}

export function fmtRate(card: Card, rate: number, plain: boolean) {
  const r = Number.isInteger(rate) ? rate.toFixed(0) : rate.toString();
  if (card.currency === "cash") return `${r}%`;
  if (plain) return `${r} pts per $1`;
  return `${r}x`;
}

export function fmtUSD(n: number, digits = 2) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function fmtUSDRange(r: Range, digits = 2) {
  const [a, b] = r[0] <= r[1] ? r : [r[1], r[0]];
  // Compare what people will read, so $8.40 to $8.45 at 0 digits is "$8".
  const lo = fmtUSD(a, digits);
  const hi = fmtUSD(b, digits);
  return lo === hi ? lo : `${lo}–${hi}`;
}

/* ---------------------------- Cheat sheet ------------------------------ */

export const SHEET_CATEGORIES: Category[] = [
  "dining",
  "groceries",
  "gas",
  "travel",
  "transit",
  "streaming",
  "drugstore",
  "online",
  "superstore",
  "wholesale",
  "other",
];

export function cheatSheet(wallet: Card[], mode: Mode) {
  return SHEET_CATEGORIES.map((category) => {
    const merchant = category === "wholesale" ? MERCHANT_BY_ID.costco : undefined;
    const picks = rank(wallet, { category, merchant }, mode);
    return { category, label: CATEGORY_LABEL[category], best: picks[0], runnerUp: picks[1] };
  });
}

/* ------------------------- Sample transactions ------------------------- */

export interface Txn {
  id: string;
  date: string; // ISO
  merchantId: string;
  amount: number;
  cardId: string;
}

/**
 * SAMPLE DATA. Stands in for Plaid Transactions until bank linking is wired.
 * A month of believable spending; the card used is assigned from the
 * person's own wallet the way people really pay: mostly one default card.
 */
const SAMPLE_MONTH: Omit<Txn, "id" | "cardId">[] = [
  { date: "2026-10-01", merchantId: "starbucks", amount: 6.45 },
  { date: "2026-10-01", merchantId: "netflix", amount: 17.99 },
  { date: "2026-10-02", merchantId: "kroger", amount: 84.12 },
  { date: "2026-10-03", merchantId: "shell", amount: 48.3 },
  { date: "2026-10-03", merchantId: "chipotle", amount: 13.85 },
  { date: "2026-10-04", merchantId: "amazon", amount: 36.99 },
  { date: "2026-10-05", merchantId: "target", amount: 62.4 },
  { date: "2026-10-05", merchantId: "spotify", amount: 11.99 },
  { date: "2026-10-06", merchantId: "uber", amount: 18.6 },
  { date: "2026-10-07", merchantId: "dunkin", amount: 5.29 },
  { date: "2026-10-08", merchantId: "traderjoes", amount: 71.08 },
  { date: "2026-10-09", merchantId: "doordash", amount: 32.4 },
  { date: "2026-10-10", merchantId: "cvs", amount: 22.15 },
  { date: "2026-10-11", merchantId: "costco", amount: 186.73 },
  { date: "2026-10-12", merchantId: "sweetgreen", amount: 15.9 },
  { date: "2026-10-12", merchantId: "disney", amount: 9.99 },
  { date: "2026-10-13", merchantId: "chevron", amount: 52.11 },
  { date: "2026-10-14", merchantId: "wholefoods", amount: 58.64 },
  { date: "2026-10-15", merchantId: "delta", amount: 342.2 },
  { date: "2026-10-16", merchantId: "starbucks", amount: 7.1 },
  { date: "2026-10-17", merchantId: "grubhub", amount: 27.5 },
  { date: "2026-10-18", merchantId: "walmart", amount: 44.83 },
  { date: "2026-10-18", merchantId: "lyft", amount: 14.2 },
  { date: "2026-10-19", merchantId: "kroger", amount: 96.4 },
  { date: "2026-10-20", merchantId: "homedepot", amount: 128.55 },
  { date: "2026-10-21", merchantId: "fiveguys", amount: 21.34 },
  { date: "2026-10-22", merchantId: "marriott", amount: 214.0 },
  { date: "2026-10-23", merchantId: "ubereats", amount: 26.8 },
  { date: "2026-10-24", merchantId: "shell", amount: 44.9 },
  { date: "2026-10-25", merchantId: "amazon", amount: 64.25 },
  { date: "2026-10-25", merchantId: "walgreens", amount: 18.4 },
  { date: "2026-10-26", merchantId: "safeway", amount: 63.71 },
  { date: "2026-10-27", merchantId: "chipotle", amount: 12.6 },
  { date: "2026-10-28", merchantId: "apple", amount: 29.0 },
  { date: "2026-10-29", merchantId: "mta", amount: 34.0 },
  { date: "2026-10-30", merchantId: "starbucks", amount: 5.95 },
  { date: "2026-10-31", merchantId: "traderjoes", amount: 49.22 },
];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function sampleTransactions(wallet: Card[]): Txn[] {
  if (wallet.length === 0) return [];
  const defaultCard = wallet[0];
  return SAMPLE_MONTH.map((t, i) => {
    const id = `t${i}`;
    const m = MERCHANT_BY_ID[t.merchantId];
    // Mostly the default card; sometimes another card from the wallet.
    let card = hash(id + t.merchantId) % 10 < 7 ? defaultCard : wallet[hash(t.merchantId) % wallet.length];
    // People can't use a card the store doesn't take.
    if (m.accepts && !m.accepts.includes(card.network)) {
      card = wallet.find((c) => m.accepts!.includes(c.network)) ?? card;
    }
    return { ...t, id, cardId: card.id };
  });
}

/* --------------------------- Missed rewards ---------------------------- */

export interface TxnResult {
  txn: Txn;
  merchant: Merchant;
  used: Pick;
  best: Pick;
  /** Dollars missed at low and high point values. */
  missed: Range;
  earned: Range;
  /** Store doesn't take any card in the wallet. */
  unpayable: boolean;
}

export function analyze(wallet: Card[], txns: Txn[], mode: Mode): TxnResult[] {
  return txns.map((txn) => {
    const merchant = MERCHANT_BY_ID[txn.merchantId];
    const p: Purchase = { category: merchant.category, merchant };
    const picks = rank(wallet, p, mode);
    const used = picks.find((x) => x.card.id === txn.cardId) ?? evaluate(CARD_BY_ID[txn.cardId], p, wallet, mode);
    const best = picks[0];
    const d = (i: 0 | 1) => !best.accepted ? 0 : Math.max(0, (txn.amount * (best.value[i] - used.value[i])) / 100);
    const missed: Range = [d(0), d(1)].sort((a, b) => a - b) as Range;
    const earned: Range = [(txn.amount * used.value[0]) / 100, (txn.amount * used.value[1]) / 100];
    return { txn, merchant, used, best, missed, earned, unpayable: !best.accepted };
  });
}

export function sumRange(rs: Range[]): Range {
  return rs.reduce<Range>((acc, r) => [acc[0] + r[0], acc[1] + r[1]], [0, 0]);
}

/** Best no-fee card not in the wallet, by what it would have added. Neutral: no issuer pays for this. */
export function suggestNoFeeCard(wallet: Card[], txns: Txn[], mode: Mode, band: CreditBand | null = null) {
  const current = sumRange(analyze(wallet, txns, mode).map((r) => bestEarned(r)));
  let best: { card: Card; added: Range } | null = null;
  for (const card of CARDS) {
    if (card.annualFee > 0 || wallet.some((w) => w.id === card.id) || !fitsCredit(card, band)) continue;
    const next = [...wallet, card];
    const total = sumRange(analyze(next, txns, mode).map((r) => bestEarned(r)));
    const added: Range = [total[0] - current[0], total[1] - current[1]];
    if (!best || mid(added) > mid(best.added)) best = { card, added };
  }
  return best && mid(best.added) > 0.5 ? best : null;
}

function bestEarned(r: TxnResult): Range {
  return [(r.txn.amount * r.best.value[0]) / 100, (r.txn.amount * r.best.value[1]) / 100];
}

/* ------------------------------ Credits -------------------------------- */

export interface CreditStatus {
  card: Card;
  credit: NonNullable<Card["credits"]>[number];
  used: number;
  matches: { txn: Txn; merchant: Merchant }[];
  detectable: boolean;
}

export function creditStatus(wallet: Card[], txns: Txn[]): CreditStatus[] {
  const out: CreditStatus[] = [];
  for (const card of wallet) {
    for (const credit of card.credits ?? []) {
      const matches = txns
        .filter((t) => t.cardId === card.id && credit.merchants.includes(t.merchantId))
        .map((txn) => ({ txn, merchant: MERCHANT_BY_ID[txn.merchantId] }));
      const spent = matches.reduce((s, m) => s + m.txn.amount, 0);
      out.push({
        card,
        credit,
        used: Math.min(spent, credit.amount),
        matches,
        detectable: credit.merchants.length > 0,
      });
    }
  }
  return out;
}

/* --------------------------- Keep or cancel ---------------------------- */

/** One credit's share of a fee verdict, for the Cards popup. */
export interface FeeCreditLine {
  credit: Credit;
  /** Most it can be worth in a year. */
  max: number;
  /** What we counted toward the verdict, per year. */
  counted: number;
  /** "purchases": seen on this card. "marked": marked used. "unused": nothing counted. */
  source: "purchases" | "marked" | "unused";
}

export interface FeeVerdict {
  card: Card;
  /** Extra rewards a year this card earns over your best no-fee option. */
  edge: Range;
  /** Total of `creditLines[].counted`. */
  credits: number;
  creditLines: FeeCreditLine[];
  fee: number;
  net: Range;
  verdict: "keep" | "close-call" | "rethink";
  baseline: string;
}

export function feeVerdicts(wallet: Card[], txns: Txn[], mode: Mode, manualCredits: Record<string, boolean>): FeeVerdict[] {
  return wallet
    .filter((c) => c.annualFee > 0)
    .map((card) => {
      // What would the wallet earn without this card? Use a 2% no-fee card
      // as the floor, since anyone can get one.
      const without = wallet.filter((c) => c.id !== card.id);
      const floor = CARD_BY_ID["citi-dc"];
      const altWallet = without.some((c) => c.id === floor.id) ? without : [...without, floor];
      const withResults = analyze(wallet, txns, mode);
      const altResults = analyze(altWallet, txns, mode);
      const monthWith = sumRange(withResults.map(bestEarned));
      const monthAlt = sumRange(altResults.map(bestEarned));
      const edge: Range = [Math.max(0, (monthWith[0] - monthAlt[0]) * 12), Math.max(0, (monthWith[1] - monthAlt[1]) * 12)];

      // Only purchases really made on this card count, the same way the
      // Credits grid sees them. Credits we can't see count once marked used.
      const creditLines: FeeCreditLine[] = creditStatus([card], txns).map((s) => {
        const perYear = PERIODS_PER_YEAR[s.credit.period];
        const max = s.credit.amount * perYear;
        if (manualCredits[s.credit.id]) return { credit: s.credit, max, counted: max, source: "marked" };
        if (s.detectable && s.used > 0) {
          // One sample month: monthly credits repeat 12 times, others count once.
          const counted = Math.min(max, s.used * (s.credit.period === "month" ? 12 : 1));
          return { credit: s.credit, max, counted, source: "purchases" };
        }
        return { credit: s.credit, max, counted: 0, source: "unused" };
      });
      const credits = creditLines.reduce((sum, l) => sum + l.counted, 0);
      const net: Range = [edge[0] + credits - card.annualFee, edge[1] + credits - card.annualFee];
      const verdict: FeeVerdict["verdict"] =
        net[0] >= card.annualFee * 0.25 ? "keep" : net[1] >= 0 ? "close-call" : "rethink";
      return {
        card,
        edge,
        credits,
        creditLines,
        fee: card.annualFee,
        net,
        verdict,
        baseline: without.length ? "your other cards plus a 2% no-fee card" : "a 2% no-fee card",
      };
    });
}

/* ------------------------------ Rewards -------------------------------- */

/** Cents per point for a whole program, as the wallet and mode allow. */
export function cppForCurrency(currency: Currency, wallet: Card[], mode: Mode): Range {
  if (currency === "chase-ur" && !hasSapphire(wallet)) return [1, 1];
  if (currency === "citi-ty") return hasCitiPremier(wallet) ? CITI_PREMIER[mode] : [1, 1];
  return VALUES[currency][mode];
}

export const CURRENCY_UNIT: Record<Currency, string> = {
  cash: "$",
  "chase-ur": "pts",
  "amex-mr": "pts",
  "capone-miles": "mi",
  "citi-ty": "pts",
  "usb-points": "pts",
};

export const CURRENCY_PROGRAM: Record<Currency, string> = {
  cash: "Cash back",
  "chase-ur": "Chase Ultimate Rewards",
  "amex-mr": "Amex Membership Rewards",
  "capone-miles": "Capital One Miles",
  "citi-ty": "Citi ThankYou Points",
  "usb-points": "U.S. Bank Points",
};

/** How to get the most from each program, in one line. */
export function redeemTip(currency: Currency, wallet: Card[]): string {
  switch (currency) {
    case "chase-ur":
      return hasSapphire(wallet)
        ? "Book through Chase Travel or move them to Hyatt or United for more. Cashing out gets 1¢."
        : "Worth 1¢ each as cash. Adding a Sapphire card would make them worth more.";
    case "amex-mr":
      return "Move them to airline partners like Delta or ANA. Paying at checkout with points gets well under 1¢.";
    case "capone-miles":
      return "Erase travel purchases at 1¢ each, or move them to airline partners for more.";
    case "citi-ty":
      return hasCitiPremier(wallet)
        ? "Move them to airline partners like Turkish or Virgin Atlantic for more. Cashing out gets 1¢."
        : "Worth 1¢ each as cash or a statement credit.";
    case "usb-points":
      return "Worth 1¢ each toward travel or as a statement credit.";
    default:
      return "Worth exactly what it says. Take it as a statement credit any time.";
  }
}

/** A balance someone tracks: pooled points by program, or cash back per card. */
export interface Program {
  key: string;
  currency: Currency;
  label: string;
  cards: Card[];
}

export function programsFor(wallet: Card[]): Program[] {
  const out: Program[] = [];
  for (const card of wallet) {
    if (card.currency === "cash") {
      out.push({ key: `card:${card.id}`, currency: "cash", label: `${card.name} cash back`, cards: [card] });
      continue;
    }
    const existing = out.find((p) => p.key === card.currency);
    if (existing) existing.cards.push(card);
    else out.push({ key: card.currency, currency: card.currency, label: CURRENCY_PROGRAM[card.currency], cards: [card] });
  }
  return out;
}

/** Dollar value of a balance. Cash balances are dollars already. */
export function balanceValue(p: Program, amount: number, wallet: Card[], mode: Mode): Range {
  if (p.currency === "cash") return [amount, amount];
  const cpp = cppForCurrency(p.currency, wallet, mode);
  return [(amount * cpp[0]) / 100, (amount * cpp[1]) / 100];
}

export interface Earned {
  card: Card;
  spend: number;
  count: number;
  /** Points or miles earned. For cash cards, dollars. */
  units: number;
  value: Range;
}

/** What each card actually earned on the purchases it was used for. */
export function earnedByCard(wallet: Card[], txns: Txn[], mode: Mode): Earned[] {
  const results = analyze(wallet, txns, mode);
  return wallet
    .map((card) => {
      const mine = results.filter((r) => r.txn.cardId === card.id);
      const spend = mine.reduce((s, r) => s + r.txn.amount, 0);
      const units = mine.reduce((s, r) => s + (r.txn.amount * r.used.rate) / (card.currency === "cash" ? 100 : 1), 0);
      return { card, spend, count: mine.length, units, value: sumRange(mine.map((r) => r.earned)) };
    })
    .filter((e) => e.count > 0)
    .sort((a, b) => mid(b.value) - mid(a.value));
}

export function fmtUnits(currency: Currency, n: number) {
  if (currency === "cash") return fmtUSD(n);
  return `${Math.round(n).toLocaleString("en-US")} ${CURRENCY_UNIT[currency]}`;
}
