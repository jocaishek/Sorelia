/**
 * Card catalog.
 *
 * ILLUSTRATIVE DATA. Earn rates, caps, fees and credits below were entered by
 * hand from public card terms and change often. Every card carries a
 * `checked` date the UI shows next to its numbers. Verify each card against
 * the issuer's current terms before launch (PRD: "rates show when they were
 * last checked").
 */

export type Category =
  | "dining"
  | "groceries"
  | "superstore"
  | "wholesale"
  | "gas"
  | "travel"
  | "transit"
  | "streaming"
  | "drugstore"
  | "online"
  | "other";

export const CATEGORY_LABEL: Record<Category, string> = {
  dining: "Dining",
  groceries: "Groceries",
  superstore: "Superstores",
  wholesale: "Warehouse clubs",
  gas: "Gas",
  travel: "Travel",
  transit: "Rides & transit",
  streaming: "Streaming",
  drugstore: "Drugstores",
  online: "Online shopping",
  other: "Everything else",
};

/**
 * One place of each kind, for sentences like "We think this is a drugstore."
 * Use `aCategory()` to get the right "a" or "an".
 */
export const CATEGORY_SINGULAR: Record<Category, string> = {
  dining: "restaurant",
  groceries: "grocery store",
  superstore: "superstore",
  wholesale: "warehouse club",
  gas: "gas station",
  travel: "travel booking",
  transit: "ride or transit service",
  streaming: "streaming service",
  drugstore: "drugstore",
  online: "online store",
  other: "regular store",
};

/** "a drugstore", "an online store". */
export function aCategory(c: Category) {
  const w = CATEGORY_SINGULAR[c];
  return `${/^[aeiou]/i.test(w) ? "an" : "a"} ${w}`;
}

/** Plain-language hint shown under each category key. */
export const CATEGORY_HINT: Record<Category, string> = {
  dining: "Restaurants, cafés, delivery",
  groceries: "Supermarkets",
  superstore: "Walmart, Target",
  wholesale: "Costco, Sam’s Club",
  gas: "Gas stations",
  travel: "Flights, hotels",
  transit: "Uber, Lyft, trains",
  streaming: "Netflix, Spotify",
  drugstore: "CVS, Walgreens",
  online: "Online stores",
  other: "Anything else",
};

export type Currency =
  | "cash"
  | "chase-ur"
  | "amex-mr"
  | "capone-miles"
  | "citi-ty"
  | "usb-points";

export type Network = "visa" | "mastercard" | "amex" | "discover";

/** Self-reported credit score bands. We never check anyone's credit. */
export type CreditBand = "building" | "fair" | "good" | "excellent";

export const CREDIT_BANDS: CreditBand[] = ["building", "fair", "good", "excellent"];

export const CREDIT_LABEL: Record<CreditBand, string> = {
  building: "Building credit",
  fair: "Fair",
  good: "Good",
  excellent: "Excellent",
};

export const CREDIT_RANGE: Record<CreditBand, string> = {
  building: "Under 580, or no history yet",
  fair: "580–669",
  good: "670–739",
  excellent: "740 and up",
};

export type CreditPeriod = "month" | "quarter" | "half-year" | "year" | "4-year";

export interface Credit {
  id: string;
  label: string;
  /** Dollar value per period. */
  amount: number;
  period: CreditPeriod;
  /**
   * Merchant ids that use up this credit when charged to this card. Empty
   * means we can't see it in purchases, so the person marks it used.
   */
  merchants: string[];
  /** One or two short sentences on what counts and how to get it. */
  detail: string;
  /** Resets on the card anniversary instead of January 1. */
  anniversary?: boolean;
}

/** How often a credit comes back, for "$15 a month". */
export const PERIOD_LABEL: Record<CreditPeriod, string> = {
  month: "a month",
  quarter: "a quarter",
  "half-year": "twice a year",
  year: "a year",
  "4-year": "every 4 years",
};

/** Short form, for "$15/mo". */
export const PERIOD_SHORT: Record<CreditPeriod, string> = {
  month: "mo",
  quarter: "qtr",
  "half-year": "6mo",
  year: "yr",
  "4-year": "4yr",
};

/** How many times a credit comes back in a year. */
export const PERIODS_PER_YEAR: Record<CreditPeriod, number> = {
  month: 12,
  quarter: 4,
  "half-year": 2,
  year: 1,
  "4-year": 0.25,
};

export interface Card {
  id: string;
  issuer: string;
  name: string;
  network: Network;
  currency: Currency;
  annualFee: number;
  /** Earn rate per dollar, by category. Missing categories use `base`. */
  rates: Partial<Record<Category, number>>;
  base: number;
  /** Earn rate at specific merchants, beating category rates. */
  merchantRates?: Record<string, number>;
  /** Plain notes on caps and fine print, shown with the math. */
  caps?: Partial<Record<Category | "merchant", string>>;
  credits?: Credit[];
  /** Plate colour for the card face. Never the only identifier. */
  plate: string;
  ink: "light" | "dark";
  /** Date the terms were last checked (ISO). */
  checked: string;
  popular?: boolean;
}

const CHECKED = "2026-11-01";

export const CARDS: Card[] = [
  {
    id: "csp",
    issuer: "Chase",
    name: "Sapphire Preferred",
    network: "visa",
    currency: "chase-ur",
    annualFee: 95,
    rates: { dining: 3, streaming: 3, travel: 2, transit: 2 },
    base: 1,
    caps: {
      groceries: "3x only on online grocery orders. In-store groceries earn 1x.",
      travel: "5x on travel booked through Chase Travel. 2x on other travel.",
    },
    credits: [
      {
        id: "csp-hotel",
        label: "Hotel credit (Chase Travel)",
        amount: 50,
        period: "year",
        merchants: [],
        detail: "Up to $50 back on a hotel booked through Chase Travel. Resets on your card anniversary.",
        anniversary: true,
      },
    ],
    plate: "#1f3a5f",
    ink: "light",
    checked: CHECKED,
    popular: true,
  },
  {
    id: "csr",
    issuer: "Chase",
    name: "Sapphire Reserve",
    network: "visa",
    currency: "chase-ur",
    annualFee: 795,
    rates: { dining: 3, travel: 4 },
    base: 1,
    caps: { travel: "4x on flights and hotels booked directly. Other travel earns 1x after the travel credit." },
    credits: [
      {
        id: "csr-travel",
        label: "Travel credit",
        amount: 300,
        period: "year",
        merchants: [],
        detail: "The first $300 of any travel each card year comes back to you. Mark it used once you’ve spent it.",
        anniversary: true,
      },
    ],
    plate: "#24292f",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "cfu",
    issuer: "Chase",
    name: "Freedom Unlimited",
    network: "visa",
    currency: "chase-ur",
    annualFee: 0,
    rates: { dining: 3, drugstore: 3 },
    base: 1.5,
    plate: "#2f6fb3",
    ink: "light",
    checked: CHECKED,
    popular: true,
  },
  {
    id: "amex-gold",
    issuer: "American Express",
    name: "Gold Card",
    network: "amex",
    currency: "amex-mr",
    annualFee: 325,
    rates: { dining: 4, groceries: 4 },
    base: 1,
    merchantRates: { delta: 3, united: 3 },
    caps: {
      dining: "4x up to $50,000 a year, then 1x.",
      groceries: "4x at U.S. supermarkets up to $25,000 a year. Walmart, Target and Costco don’t count.",
      merchant: "3x only on flights booked directly with the airline. Hotels earn 1x.",
    },
    credits: [
      {
        id: "gold-uber",
        label: "Uber Cash",
        amount: 10,
        period: "month",
        merchants: ["uber", "ubereats"],
        detail: "$10 in Uber Cash each month for rides or Uber Eats. Add the card to your Uber account first.",
      },
      {
        id: "gold-dining",
        label: "Dining credit (Grubhub, Five Guys and others)",
        amount: 10,
        period: "month",
        merchants: ["grubhub", "fiveguys"],
        detail: "Grubhub, Five Guys, The Cheesecake Factory and others. Up to $10 back each month. Enroll first.",
      },
      {
        id: "gold-dunkin",
        label: "Dunkin’ credit",
        amount: 7,
        period: "month",
        merchants: ["dunkin"],
        detail: "Up to $7 back each month at Dunkin’. Enroll first.",
      },
    ],
    plate: "#b8913a",
    ink: "dark",
    checked: CHECKED,
    popular: true,
  },
  {
    id: "amex-plat",
    issuer: "American Express",
    name: "Platinum Card",
    network: "amex",
    currency: "amex-mr",
    annualFee: 895,
    rates: {},
    base: 1,
    merchantRates: { delta: 5, united: 5 },
    caps: { merchant: "5x only on flights booked directly with the airline, up to $500,000 a year." },
    credits: [
      {
        id: "plat-uber",
        label: "Uber Cash",
        amount: 15,
        period: "month",
        merchants: ["uber", "ubereats"],
        detail: "$15 in Uber Cash each month, plus $20 extra in December. Add the card to your Uber account first.",
      },
      {
        id: "plat-stream",
        label: "Digital entertainment credit",
        amount: 25,
        period: "month",
        merchants: ["disney", "peacock"],
        detail: "Disney+, Peacock and others. Up to $25 back each month. Enroll first.",
      },
      {
        id: "plat-walmart",
        label: "Walmart+ credit",
        amount: 12.95,
        period: "month",
        merchants: [],
        detail: "Pays for a monthly Walmart+ membership. Store purchases don’t count.",
      },
      {
        id: "plat-resy",
        label: "Resy dining credit",
        amount: 100,
        period: "quarter",
        merchants: [],
        detail: "Up to $100 back each quarter at Resy restaurants in the U.S. Enroll first.",
      },
      {
        id: "plat-lulu",
        label: "lululemon credit",
        amount: 75,
        period: "quarter",
        merchants: [],
        detail: "Up to $75 back each quarter at lululemon stores and online in the U.S. Enroll first.",
      },
      {
        id: "plat-hotel",
        label: "Hotel credit (Amex Travel)",
        amount: 300,
        period: "half-year",
        merchants: [],
        detail: "Up to $300 back twice a year on prepaid Fine Hotels + Resorts or The Hotel Collection stays.",
      },
      {
        id: "plat-airline",
        label: "Airline fee credit",
        amount: 200,
        period: "year",
        merchants: [],
        detail: "Bag and seat fees on one airline you choose. Not tickets.",
      },
      {
        id: "plat-clear",
        label: "CLEAR Plus credit",
        amount: 209,
        period: "year",
        merchants: [],
        detail: "Pays for a CLEAR Plus membership for faster airport security.",
      },
      {
        id: "plat-ge",
        label: "Global Entry or TSA PreCheck credit",
        amount: 120,
        period: "4-year",
        merchants: [],
        detail: "Pays the application fee once every 4 years.",
      },
    ],
    plate: "#a7adb3",
    ink: "dark",
    checked: CHECKED,
  },
  {
    id: "bcp",
    issuer: "American Express",
    name: "Blue Cash Preferred",
    network: "amex",
    currency: "cash",
    annualFee: 95,
    rates: { groceries: 6, streaming: 6, gas: 3, transit: 3 },
    base: 1,
    caps: { groceries: "6% at U.S. supermarkets up to $6,000 a year, then 1%." },
    credits: [
      {
        id: "bcp-disney",
        label: "Disney streaming credit",
        amount: 7,
        period: "month",
        merchants: ["disney"],
        detail: "Up to $7 back each month on a Disney Bundle of $9.99 or more. Enroll first.",
      },
    ],
    plate: "#3d7dd8",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "bce",
    issuer: "American Express",
    name: "Blue Cash Everyday",
    network: "amex",
    currency: "cash",
    annualFee: 0,
    rates: { groceries: 3, online: 3, gas: 3 },
    base: 1,
    caps: { groceries: "3% up to $6,000 a year in each bonus category." },
    plate: "#6ea8e8",
    ink: "dark",
    checked: CHECKED,
  },
  {
    id: "citi-dc",
    issuer: "Citi",
    name: "Double Cash",
    network: "mastercard",
    currency: "cash",
    annualFee: 0,
    rates: {},
    base: 2,
    caps: { other: "1% when you buy, 1% when you pay." },
    plate: "#3c4a57",
    ink: "light",
    checked: CHECKED,
    popular: true,
  },
  {
    id: "costco",
    issuer: "Citi",
    name: "Costco Anywhere Visa",
    network: "visa",
    currency: "cash",
    annualFee: 0,
    rates: { gas: 4, dining: 3, travel: 3 },
    base: 1,
    merchantRates: { costco: 2 },
    caps: { gas: "4% on gas up to $7,000 a year, then 1%." },
    plate: "#1d4e89",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "savor",
    issuer: "Capital One",
    name: "Savor",
    network: "mastercard",
    currency: "cash",
    annualFee: 0,
    rates: { dining: 3, groceries: 3, streaming: 3 },
    base: 1,
    plate: "#7a2e2a",
    ink: "light",
    checked: CHECKED,
    popular: true,
  },
  {
    id: "venture-x",
    issuer: "Capital One",
    name: "Venture X",
    network: "visa",
    currency: "capone-miles",
    annualFee: 395,
    rates: {},
    base: 2,
    credits: [
      {
        id: "vx-travel",
        label: "Travel credit (Capital One Travel)",
        amount: 300,
        period: "year",
        merchants: [],
        detail: "Up to $300 back on bookings through Capital One Travel. Resets on your card anniversary.",
        anniversary: true,
      },
    ],
    plate: "#202733",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "venture",
    issuer: "Capital One",
    name: "Venture",
    network: "visa",
    currency: "capone-miles",
    annualFee: 95,
    rates: {},
    base: 2,
    plate: "#2c4b6e",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "wf-active",
    issuer: "Wells Fargo",
    name: "Active Cash",
    network: "visa",
    currency: "cash",
    annualFee: 0,
    rates: {},
    base: 2,
    plate: "#9c2a2a",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "wf-autograph",
    issuer: "Wells Fargo",
    name: "Autograph",
    network: "visa",
    currency: "cash",
    annualFee: 0,
    rates: { dining: 3, travel: 3, gas: 3, transit: 3, streaming: 3 },
    base: 1,
    plate: "#33302c",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "boa-cc",
    issuer: "Bank of America",
    name: "Customized Cash",
    network: "visa",
    currency: "cash",
    annualFee: 0,
    rates: { gas: 3, groceries: 2, wholesale: 2 },
    base: 1,
    caps: {
      gas: "3% in your chosen category (gas shown). 3% and 2% share a $2,500 quarterly cap.",
    },
    plate: "#b3262d",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "apple",
    issuer: "Apple",
    name: "Apple Card",
    network: "mastercard",
    currency: "cash",
    annualFee: 0,
    rates: {},
    base: 2,
    merchantRates: { apple: 3, uber: 3, ubereats: 3, walgreens: 3, exxon: 3, nike: 3 },
    caps: { other: "2% assumes you pay with Apple Pay. The physical card earns 1%." },
    plate: "#eceae6",
    ink: "dark",
    checked: CHECKED,
  },
  {
    id: "prime-visa",
    issuer: "Chase",
    name: "Prime Visa",
    network: "visa",
    currency: "cash",
    annualFee: 0,
    rates: { dining: 2, gas: 2, transit: 2 },
    base: 1,
    merchantRates: { amazon: 5, wholefoods: 5 },
    caps: { merchant: "5% at Amazon and Whole Foods needs a Prime membership." },
    plate: "#232f3e",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "target-circle",
    issuer: "Target",
    name: "Target Circle Card",
    network: "mastercard",
    currency: "cash",
    annualFee: 0,
    rates: {},
    base: 1,
    merchantRates: { target: 5 },
    caps: { merchant: "5% off at Target only. The credit version earns 1% elsewhere. The debit version earns nothing." },
    plate: "#c8102e",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "usb-altgo",
    issuer: "U.S. Bank",
    name: "Altitude Go",
    network: "visa",
    currency: "usb-points",
    annualFee: 0,
    rates: { dining: 4, groceries: 2, gas: 2, streaming: 2 },
    base: 1,
    caps: { dining: "4x on dining up to $2,000 a quarter." },
    plate: "#4a4e54",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "discover-it",
    issuer: "Discover",
    name: "Discover it Cash Back",
    network: "discover",
    currency: "cash",
    annualFee: 0,
    rates: {},
    base: 1,
    caps: { other: "5% rotating categories each quarter need activating. Not counted here." },
    plate: "#e3741c",
    ink: "dark",
    checked: CHECKED,
  },
  {
    id: "cff",
    issuer: "Chase",
    name: "Freedom Flex",
    network: "mastercard",
    currency: "chase-ur",
    annualFee: 0,
    rates: { dining: 3, drugstore: 3 },
    base: 1,
    caps: { other: "5% rotating categories each quarter need activating. Not counted here." },
    plate: "#1f5fa8",
    ink: "light",
    checked: CHECKED,
    popular: true,
  },
  {
    id: "cfr",
    issuer: "Chase",
    name: "Freedom Rise",
    network: "visa",
    currency: "chase-ur",
    annualFee: 0,
    rates: {},
    base: 1.5,
    caps: { other: "Made for building credit. Having a Chase checking account helps approval." },
    plate: "#3b82c4",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "amex-green",
    issuer: "American Express",
    name: "Green Card",
    network: "amex",
    currency: "amex-mr",
    annualFee: 150,
    rates: { dining: 3, travel: 3, transit: 3 },
    base: 1,
    plate: "#4f7a5a",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "quicksilver",
    issuer: "Capital One",
    name: "Quicksilver",
    network: "mastercard",
    currency: "cash",
    annualFee: 0,
    rates: {},
    base: 1.5,
    plate: "#9aa3ad",
    ink: "dark",
    checked: CHECKED,
    popular: true,
  },
  {
    id: "qs-secured",
    issuer: "Capital One",
    name: "Quicksilver Secured",
    network: "mastercard",
    currency: "cash",
    annualFee: 0,
    rates: {},
    base: 1.5,
    caps: { other: "Needs a refundable deposit, usually $200, which becomes your limit." },
    plate: "#6f7882",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "citi-custom",
    issuer: "Citi",
    name: "Custom Cash",
    network: "mastercard",
    currency: "citi-ty",
    annualFee: 0,
    rates: { dining: 5 },
    base: 1,
    caps: { dining: "5% on whichever category you spend most in each month, up to $500. We assume dining here." },
    plate: "#0f6db3",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "citi-premier",
    issuer: "Citi",
    name: "Strata Premier",
    network: "mastercard",
    currency: "citi-ty",
    annualFee: 95,
    rates: { dining: 3, groceries: 3, gas: 3, travel: 3 },
    base: 1,
    plate: "#1a2f4f",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "discover-secured",
    issuer: "Discover",
    name: "Discover it Secured",
    network: "discover",
    currency: "cash",
    annualFee: 0,
    rates: { dining: 2, gas: 2 },
    base: 1,
    caps: { dining: "2% on gas and dining up to $1,000 a quarter, then 1%.", gas: "2% on gas and dining up to $1,000 a quarter, then 1%.", other: "Needs a refundable deposit, from $200." },
    plate: "#d9732a",
    ink: "dark",
    checked: CHECKED,
  },
  {
    id: "robinhood-gold",
    issuer: "Robinhood",
    name: "Gold Card",
    network: "visa",
    currency: "cash",
    annualFee: 50,
    rates: { travel: 5 },
    base: 3,
    caps: { travel: "5% only on travel booked through Robinhood’s travel portal.", other: "Needs a Robinhood Gold membership, about $50 a year, counted here as the fee." },
    plate: "#c9a45c",
    ink: "dark",
    checked: CHECKED,
  },
  {
    id: "usb-cashplus",
    issuer: "U.S. Bank",
    name: "Cash+",
    network: "visa",
    currency: "cash",
    annualFee: 0,
    rates: { groceries: 2, gas: 2 },
    base: 1,
    caps: { other: "5% on two categories you pick each quarter, up to $2,000. Not counted here." },
    plate: "#1d3d78",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "discover-student",
    issuer: "Discover",
    name: "Discover it Student Cash Back",
    network: "discover",
    currency: "cash",
    annualFee: 0,
    rates: {},
    base: 1,
    caps: { other: "5% rotating categories each quarter need activating. Not counted here." },
    plate: "#ef8a2b",
    ink: "dark",
    checked: CHECKED,
  },
  {
    id: "savor-student",
    issuer: "Capital One",
    name: "Savor Student",
    network: "mastercard",
    currency: "cash",
    annualFee: 0,
    rates: { dining: 3, groceries: 3, streaming: 3 },
    base: 1,
    caps: { groceries: "3% at grocery stores. Walmart and Target don’t count." },
    plate: "#5c2624",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "venture-one",
    issuer: "Capital One",
    name: "VentureOne",
    network: "mastercard",
    currency: "capone-miles",
    annualFee: 0,
    rates: {},
    base: 1.25,
    caps: { travel: "5X on hotels, vacation rentals and rental cars booked through Capital One Travel. Not counted here." },
    plate: "#173a6e",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "quicksilver-one",
    issuer: "Capital One",
    name: "QuicksilverOne",
    network: "mastercard",
    currency: "cash",
    annualFee: 39,
    rates: {},
    base: 1.5,
    caps: { travel: "5% on hotels, vacation rentals and rental cars booked through Capital One Travel. Not counted here." },
    plate: "#7d8791",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "citi-strata",
    issuer: "Citi",
    name: "Strata",
    network: "mastercard",
    currency: "citi-ty",
    annualFee: 0,
    rates: { groceries: 3, gas: 3, transit: 3, streaming: 3, dining: 2 },
    base: 1,
    caps: {
      streaming: "3X on one category you pick. It starts as streaming; you can switch it to fitness clubs, live entertainment, salons or pet stores.",
      travel: "5X on hotels, car rentals and attractions booked on cititravel.com. Not counted here.",
    },
    plate: "#dfe3e8",
    ink: "dark",
    checked: CHECKED,
  },
  {
    id: "fidelity",
    issuer: "Fidelity",
    name: "Rewards Visa Signature",
    network: "visa",
    currency: "cash",
    annualFee: 0,
    rates: {},
    base: 2,
    caps: { other: "2% only when rewards go into an eligible Fidelity account. Issued by Elan Financial Services." },
    plate: "#2e6b35",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "citi-strata-elite",
    issuer: "Citi",
    name: "Strata Elite",
    network: "mastercard",
    currency: "citi-ty",
    annualFee: 595,
    rates: { dining: 3 },
    base: 1.5,
    caps: {
      dining: "6X at restaurants Friday and Saturday 6 PM to 6 AM ET, 3X any other time. We count 3X.",
      travel: "12X on hotels, car rentals and attractions and 6X on flights booked on cititravel.com. Not counted here.",
    },
    credits: [
      {
        id: "elite-hotel",
        label: "Hotel benefit (cititravel.com)",
        amount: 300,
        period: "year",
        merchants: [],
        detail: "Up to $300 off a hotel stay of 2 nights or more booked through cititravel.com, once each calendar year.",
      },
      {
        id: "elite-splurge",
        label: "Splurge credit",
        amount: 200,
        period: "year",
        merchants: [],
        detail: "Up to $200 a year at up to 2 brands you choose: 1stDibs, American Airlines, Best Buy, Future Personal Training or Live Nation.",
      },
      {
        id: "elite-blacklane",
        label: "Blacklane credit",
        amount: 100,
        period: "half-year",
        merchants: [],
        detail: "Up to $100 on Blacklane chauffeur rides January through June, and again July through December.",
      },
    ],
    plate: "#1b1b1d",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "wf-journey",
    issuer: "Wells Fargo",
    name: "Autograph Journey",
    network: "visa",
    currency: "cash",
    annualFee: 95,
    rates: { travel: 4, dining: 3, transit: 3 },
    base: 1,
    caps: { travel: "5X on hotels, 4X on airlines, 3X on other travel. We count 4X." },
    credits: [
      {
        id: "journey-airline",
        label: "Airline credit",
        amount: 50,
        period: "year",
        merchants: [],
        detail: "A $50 statement credit each year once you spend $50 or more with an airline.",
      },
    ],
    plate: "#2d2a2a",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "usb-connect",
    issuer: "U.S. Bank",
    name: "Altitude Connect",
    network: "visa",
    currency: "usb-points",
    annualFee: 0,
    rates: { travel: 4, gas: 4, dining: 2, groceries: 2, streaming: 2 },
    base: 1,
    caps: {
      gas: "4X at gas and EV charging stations on the first $1,000 each quarter, then 1X.",
      travel: "5X on prepaid hotels and car rentals booked in the U.S. Bank Travel Center. Not counted here.",
    },
    plate: "#2f5fe0",
    ink: "light",
    checked: CHECKED,
  },
  {
    id: "discover-miles",
    issuer: "Discover",
    name: "Discover it Miles",
    network: "discover",
    currency: "cash",
    annualFee: 0,
    rates: {},
    base: 1.5,
    caps: { other: "1.5X miles on everything; 100 miles are worth $1 in cash or travel credit." },
    plate: "#1d4c8f",
    ink: "light",
    checked: CHECKED,
  },
];

export const CARD_BY_ID: Record<string, Card> = Object.fromEntries(
  CARDS.map((c) => [c.id, c]),
);

/**
 * The credit band a card is usually approved for, from issuers' own guidance
 * and public approval data. Illustrative, not a promise of approval.
 */
const CREDIT_NEEDED: Record<string, CreditBand> = {
  csp: "good", csr: "excellent", cfu: "good", cff: "good", cfr: "building", "prime-visa": "good",
  "amex-gold": "good", "amex-plat": "excellent", "amex-green": "good", bcp: "good", bce: "good",
  "citi-dc": "good", "citi-custom": "good", "citi-premier": "good", costco: "good",
  savor: "good", "venture-x": "excellent", venture: "good", quicksilver: "good", "qs-secured": "building",
  "wf-active": "good", "wf-autograph": "good", "boa-cc": "good", apple: "fair", "target-circle": "fair",
  "usb-altgo": "good", "usb-cashplus": "good", "discover-it": "fair", "discover-secured": "building",
  "robinhood-gold": "good", "discover-student": "building", "savor-student": "fair",
  "venture-one": "excellent", "quicksilver-one": "fair",
};

export function creditNeeded(c: Card): CreditBand {
  return CREDIT_NEEDED[c.id] ?? "good";
}

/** True when someone in `band` is usually approved. Unknown band counts as a fit. */
export function fitsCredit(c: Card, band: CreditBand | null): boolean {
  if (!band) return true;
  return CREDIT_BANDS.indexOf(band) >= CREDIT_BANDS.indexOf(creditNeeded(c));
}

export function cardName(c: Card) {
  // "Apple Card", not "Apple Apple Card"
  if (c.name.startsWith(c.issuer)) return c.name;
  return `${c.issuer} ${c.name}`;
}

/* ------------------------------ Benefits ------------------------------- */

/**
 * ILLUSTRATIVE DATA, like the rates above. Protections and perks change and
 * have fine print; verify each one against the issuer's benefit guide.
 */
export interface Benefit {
  id: string;
  label: string;
  /** Short figure printed on the right of the tape, like "$500" or "3%". */
  value?: string;
  /** One plain sentence on what it does. */
  detail: string;
  group: "shopping" | "travel" | "perk" | "watch";
  /** Categories where it matters at the register. "always" shows everywhere. */
  when: Category[] | "always" | "never";
  merchants?: string[];
}

const SHOP: Category[] = ["online", "superstore", "wholesale", "other"];
const TRIP: Category[] = ["travel"];

const b = {
  noFtf: { id: "noftf", label: "No foreign transaction fee", detail: "No extra charge when you pay in another currency or abroad.", group: "travel", when: TRIP },
  ftf3: { id: "ftf", label: "Foreign transaction fee", value: "3%", detail: "Adds 3% to anything you buy abroad or in another currency.", group: "watch", when: TRIP },
  ftf27: { id: "ftf", label: "Foreign transaction fee", value: "2.7%", detail: "Adds 2.7% to anything you buy abroad or in another currency.", group: "watch", when: TRIP },
  purchase: (v: string) => ({ id: "purchase", label: "Purchase protection", value: v, detail: `Covers new things you buy if they’re stolen or damaged soon after, up to ${v} per claim.`, group: "shopping", when: SHOP }),
  warranty: { id: "warranty", label: "Extended warranty", value: "+1 yr", detail: "Adds a year to manufacturer warranties of 3 years or less.", group: "shopping", when: SHOP },
  rentalPrimary: { id: "rental", label: "Rental car cover (primary)", detail: "Pays for rental car damage before your own insurance does. Decline the counter’s cover.", group: "travel", when: TRIP },
  rentalSecondary: { id: "rental", label: "Rental car cover (secondary)", detail: "Pays what your own car insurance doesn’t for rental damage.", group: "travel", when: TRIP },
  delay: (v: string, h: number) => ({ id: "delay", label: "Trip delay cover", value: v, detail: `Pays for meals and a hotel if your trip is delayed ${h}+ hours, up to ${v} per ticket.`, group: "travel", when: TRIP }),
  cancel: (v: string) => ({ id: "cancel", label: "Trip cancellation cover", value: v, detail: `Refunds prepaid trips cancelled for covered reasons like illness, up to ${v} per person.`, group: "travel", when: TRIP }),
  phone: (v: string) => ({ id: "phone", label: "Cell phone protection", value: v, detail: `Covers theft or damage to your phone when you pay the phone bill with this card, up to ${v} per claim.`, group: "perk", when: "never" }),
  lounges: (which: string) => ({ id: "lounge", label: "Airport lounges", detail: `Free entry to ${which}.`, group: "travel", when: TRIP }),
  globalEntry: { id: "ge", label: "Global Entry or TSA PreCheck credit", value: "$120", detail: "Pays the application fee every four years.", group: "travel", when: "never" },
} satisfies Record<string, Benefit | ((...a: never[]) => Benefit)>;

export const BENEFITS: Record<string, Benefit[]> = {
  cff: [b.ftf3, b.phone("$800"), b.purchase("$500"), b.warranty],
  cfr: [b.ftf3],
  "amex-green": [b.noFtf, b.rentalSecondary],
  quicksilver: [b.noFtf],
  "qs-secured": [b.noFtf],
  "citi-custom": [b.ftf3],
  "citi-premier": [b.noFtf],
  "discover-secured": [b.noFtf],
  "robinhood-gold": [b.noFtf],
  "usb-cashplus": [b.ftf3],
  csp: [b.noFtf, b.rentalPrimary, b.delay("$500", 12), b.cancel("$10,000"), b.purchase("$500"), b.warranty],
  csr: [b.lounges("Priority Pass and Chase Sapphire lounges"), b.noFtf, b.rentalPrimary, b.delay("$500", 6), b.cancel("$10,000"), b.purchase("$10,000"), b.warranty, b.globalEntry],
  cfu: [b.ftf3, b.rentalSecondary, b.cancel("$1,500"), b.purchase("$500"), b.warranty],
  "amex-gold": [b.noFtf, b.rentalSecondary, b.purchase("$10,000")],
  "amex-plat": [
    b.lounges("Centurion, Delta Sky Club (when flying Delta) and Priority Pass lounges"),
    { id: "status", label: "Hotel elite status", detail: "Marriott and Hilton Gold status: room upgrades and late checkout when available.", group: "travel", when: TRIP },
    b.noFtf, b.delay("$500", 6), b.cancel("$10,000"), b.purchase("$10,000"), b.warranty, b.phone("$800"), b.globalEntry,
  ],
  bcp: [b.ftf27, b.rentalSecondary, b.purchase("$1,000"), b.warranty],
  bce: [b.ftf27, b.rentalSecondary, b.purchase("$1,000"), b.warranty],
  "citi-dc": [b.ftf3],
  costco: [b.noFtf, b.rentalSecondary, b.warranty],
  savor: [b.noFtf, b.warranty],
  "venture-x": [
    b.lounges("Capital One and Priority Pass lounges"),
    { id: "anniv", label: "Anniversary bonus", value: "10,000 mi", detail: "10,000 miles each year on your card anniversary.", group: "perk", when: "never" },
    b.noFtf, b.rentalPrimary, b.delay("$500", 6), b.cancel("$2,000"), b.purchase("$10,000"), b.warranty, b.phone("$800"), b.globalEntry,
  ],
  venture: [b.noFtf, b.rentalSecondary, b.warranty, b.globalEntry],
  "wf-active": [b.ftf3, b.phone("$600")],
  "wf-autograph": [b.noFtf, b.rentalSecondary, b.phone("$600")],
  "boa-cc": [b.ftf3],
  apple: [
    b.noFtf,
    { id: "daily", label: "Daily Cash", detail: "Cash back lands every day, not once a month.", group: "perk", when: "never" },
    { id: "nofees", label: "No fees at all", detail: "No annual, late, or foreign fees.", group: "perk", when: "always" },
  ],
  "prime-visa": [b.noFtf, b.rentalSecondary, b.purchase("$500"), b.warranty],
  "target-circle": [
    { id: "returns", label: "Extra 30 days to return", detail: "Returns at Target get 30 more days than the usual window.", group: "shopping", when: "never", merchants: ["target"] },
    { id: "ship", label: "Free 2-day shipping", detail: "On most items from Target.com, no minimum.", group: "shopping", when: "never", merchants: ["target"] },
  ],
  "usb-altgo": [
    b.noFtf,
    { id: "stream", label: "Streaming credit", value: "$15/yr", detail: "$15 back after 11 months of streaming subscriptions on this card.", group: "perk", when: ["streaming"] },
  ],
  "discover-student": [b.noFtf],
  "savor-student": [b.noFtf],
  "venture-one": [b.noFtf],
  "quicksilver-one": [b.noFtf],
  fidelity: [b.noFtf],
  "citi-strata-elite": [b.lounges("Priority Pass Select lounges, plus 4 Admirals Club passes a year"), b.noFtf],
  "usb-connect": [b.noFtf],
  "discover-it": [
    b.noFtf,
    { id: "match", label: "First-year Cashback Match", detail: "Discover doubles all the cash back you earn in your first year.", group: "perk", when: "never" },
  ],
};

export function benefitsOf(card: Card): Benefit[] {
  return BENEFITS[card.id] ?? [];
}

/** Benefits worth knowing about at the register for this purchase. */
export function benefitsFor(card: Card, category: Category, merchantId?: string): Benefit[] {
  return benefitsOf(card).filter(
    (x) =>
      (merchantId && x.merchants?.includes(merchantId)) ||
      x.when === "always" ||
      (Array.isArray(x.when) && x.when.includes(category)),
  );
}

export const BENEFIT_GROUP_LABEL: Record<Benefit["group"], string> = {
  shopping: "When you shop",
  travel: "When you travel",
  perk: "Other perks",
  watch: "Watch out for",
};
