import { CATEGORY_LABEL, type Category, type Network } from "./catalog";
import { CATALOG } from "./merchant-catalog";

/**
 * Merchants and how card companies usually code them.
 *
 * Issuers pay bonuses on the merchant category code (MCC) the store's
 * payment processor reports, not on what the store sells. The `note` field
 * says so whenever the coding surprises people. Like the catalog, this is
 * illustrative and needs checking against real statements (PRD phase 0).
 */
export interface Merchant {
  id: string;
  name: string;
  category: Category;
  /** Only these networks are accepted, when the store restricts them. */
  accepts?: Network[];
  note?: string;
  aliases?: string[];
}

export const MERCHANTS: Merchant[] = [
  { id: "starbucks", name: "Starbucks", category: "dining" },
  { id: "chipotle", name: "Chipotle", category: "dining" },
  { id: "dunkin", name: "Dunkin'", category: "dining", aliases: ["dunkin donuts"] },
  { id: "fiveguys", name: "Five Guys", category: "dining" },
  { id: "sweetgreen", name: "Sweetgreen", category: "dining" },
  { id: "doordash", name: "DoorDash", category: "dining", note: "Most issuers code delivery apps as dining." },
  { id: "ubereats", name: "Uber Eats", category: "dining", note: "Coded as dining, even though it's an Uber charge." },
  { id: "grubhub", name: "Grubhub", category: "dining" },
  { id: "wholefoods", name: "Whole Foods", category: "groceries", aliases: ["whole foods market"] },
  { id: "amazonfresh", name: "Amazon Fresh", category: "groceries", aliases: ["amazon fresh"] },
  { id: "traderjoes", name: "Trader Joe's", category: "groceries", aliases: ["trader joes"] },
  { id: "kroger", name: "Kroger", category: "groceries" },
  { id: "safeway", name: "Safeway", category: "groceries" },
  { id: "publix", name: "Publix", category: "groceries" },
  { id: "aldi", name: "Aldi", category: "groceries" },
  { id: "walmart", name: "Walmart", category: "superstore", note: "Walmart is coded as a superstore, so most grocery bonuses don't apply here." },
  { id: "target", name: "Target", category: "superstore", note: "Target is coded as a superstore, not a supermarket, even for groceries." },
  { id: "costco", name: "Costco", category: "wholesale", accepts: ["visa"], note: "Costco warehouses in the U.S. take Visa only. Costco gas stations count as gas." },
  { id: "costcogas", name: "Costco Gas", category: "gas", accepts: ["visa"], aliases: ["costco gas station"], note: "Costco gas stations take Visa only and count as gas." },
  { id: "samsclub", name: "Sam's Club", category: "wholesale", note: "Warehouse clubs don't count as supermarkets for most grocery bonuses." },
  { id: "shell", name: "Shell", category: "gas" },
  { id: "chevron", name: "Chevron", category: "gas" },
  { id: "exxon", name: "Exxon", category: "gas", aliases: ["exxonmobil", "mobil"] },
  { id: "amazon", name: "Amazon", category: "online" },
  { id: "etsy", name: "Etsy", category: "online" },
  { id: "netflix", name: "Netflix", category: "streaming" },
  { id: "spotify", name: "Spotify", category: "streaming" },
  { id: "disney", name: "Disney+", category: "streaming", aliases: ["disney plus", "hulu"] },
  { id: "peacock", name: "Peacock", category: "streaming" },
  { id: "cvs", name: "CVS", category: "drugstore" },
  { id: "walgreens", name: "Walgreens", category: "drugstore" },
  { id: "uber", name: "Uber", category: "transit" },
  { id: "lyft", name: "Lyft", category: "transit" },
  { id: "mta", name: "Subway & bus fare", category: "transit", aliases: ["omny", "metro", "transit"] },
  { id: "delta", name: "Delta", category: "travel" },
  { id: "united", name: "United", category: "travel" },
  { id: "marriott", name: "Marriott", category: "travel" },
  { id: "hilton", name: "Hilton", category: "travel" },
  { id: "airbnb", name: "Airbnb", category: "travel", note: "Most issuers code Airbnb as travel." },
  { id: "apple", name: "Apple Store", category: "other", aliases: ["apple"] },
  { id: "nike", name: "Nike", category: "other" },
  { id: "homedepot", name: "Home Depot", category: "other" },
  { id: "bestbuy", name: "Best Buy", category: "other" },
  // Everyday chains. No special coding, so they follow their kind of place.
  { id: "mcdonalds", name: "McDonald's", category: "dining" },
  { id: "innoutburger", name: "In-N-Out Burger", category: "dining", aliases: ["in n out", "innout"] },
  { id: "chickfila", name: "Chick-fil-A", category: "dining", aliases: ["chickfila"] },
  { id: "tacobell", name: "Taco Bell", category: "dining" },
  { id: "wendys", name: "Wendy's", category: "dining" },
  { id: "burgerking", name: "Burger King", category: "dining" },
  { id: "subway", name: "Subway", category: "dining" },
  { id: "panerabread", name: "Panera Bread", category: "dining", aliases: ["panera"] },
  { id: "dominos", name: "Domino's", category: "dining", aliases: ["dominos"] },
  { id: "pizzahut", name: "Pizza Hut", category: "dining" },
  { id: "papajohns", name: "Papa John's", category: "dining" },
  { id: "shakeshack", name: "Shake Shack", category: "dining" },
  { id: "wingstop", name: "Wingstop", category: "dining" },
  { id: "pandaexpress", name: "Panda Express", category: "dining" },
  { id: "popeyes", name: "Popeyes", category: "dining" },
  { id: "kfc", name: "KFC", category: "dining" },
  { id: "jackinthebox", name: "Jack in the Box", category: "dining" },
  { id: "sonic", name: "Sonic", category: "dining" },
  { id: "arbys", name: "Arby's", category: "dining" },
  { id: "raisingcanes", name: "Raising Cane's", category: "dining", aliases: ["canes"] },
  { id: "whataburger", name: "Whataburger", category: "dining" },
  { id: "jerseymikes", name: "Jersey Mike's", category: "dining" },
  { id: "jimmyjohns", name: "Jimmy John's", category: "dining" },
  { id: "firehousesubs", name: "Firehouse Subs", category: "dining" },
  { id: "cava", name: "Cava", category: "dining" },
  { id: "qdoba", name: "Qdoba", category: "dining" },
  { id: "deltaco", name: "Del Taco", category: "dining" },
  { id: "elpolloloco", name: "El Pollo Loco", category: "dining" },
  { id: "culvers", name: "Culver's", category: "dining" },
  { id: "dairyqueen", name: "Dairy Queen", category: "dining", aliases: ["dq"] },
  { id: "krispykreme", name: "Krispy Kreme", category: "dining" },
  { id: "timhortons", name: "Tim Hortons", category: "dining" },
  { id: "dutchbros", name: "Dutch Bros", category: "dining" },
  { id: "peetscoffee", name: "Peet's Coffee", category: "dining", aliases: ["peets"] },
  { id: "bluebottle", name: "Blue Bottle", category: "dining" },
  { id: "olivegarden", name: "Olive Garden", category: "dining" },
  { id: "applebees", name: "Applebee's", category: "dining" },
  { id: "chilis", name: "Chili's", category: "dining" },
  { id: "texasroadhouse", name: "Texas Roadhouse", category: "dining" },
  { id: "cheesecakefactory", name: "Cheesecake Factory", category: "dining" },
  { id: "buffalowildwings", name: "Buffalo Wild Wings", category: "dining", aliases: ["bww"] },
  { id: "redlobster", name: "Red Lobster", category: "dining" },
  { id: "outbacksteakhouse", name: "Outback Steakhouse", category: "dining" },
  { id: "ihop", name: "IHOP", category: "dining" },
  { id: "dennys", name: "Denny's", category: "dining" },
  { id: "wafflehouse", name: "Waffle House", category: "dining" },
  { id: "crackerbarrel", name: "Cracker Barrel", category: "dining" },
  { id: "pfchangs", name: "P.F. Chang's", category: "dining", aliases: ["pf changs"] },
  { id: "noodlescompany", name: "Noodles & Company", category: "dining" },
  { id: "jamba", name: "Jamba", category: "dining" },
  { id: "smoothieking", name: "Smoothie King", category: "dining" },
  { id: "crumbl", name: "Crumbl", category: "dining" },
  { id: "postmates", name: "Postmates", category: "dining" },
  { id: "caviar", name: "Caviar", category: "dining" },
  { id: "instacart", name: "Instacart", category: "groceries" },
  { id: "heb", name: "H-E-B", category: "groceries", aliases: ["heb"] },
  { id: "wegmans", name: "Wegmans", category: "groceries" },
  { id: "albertsons", name: "Albertsons", category: "groceries" },
  { id: "vons", name: "Vons", category: "groceries" },
  { id: "ralphs", name: "Ralphs", category: "groceries" },
  { id: "foodlion", name: "Food Lion", category: "groceries" },
  { id: "giant", name: "Giant", category: "groceries" },
  { id: "stopshop", name: "Stop & Shop", category: "groceries" },
  { id: "sprouts", name: "Sprouts", category: "groceries" },
  { id: "meijer", name: "Meijer", category: "groceries" },
  { id: "shoprite", name: "ShopRite", category: "groceries" },
  { id: "hyvee", name: "Hy-Vee", category: "groceries" },
  { id: "winndixie", name: "Winn-Dixie", category: "groceries" },
  { id: "harristeeter", name: "Harris Teeter", category: "groceries" },
  { id: "freshmarket", name: "Fresh Market", category: "groceries" },
  { id: "lidl", name: "Lidl", category: "groceries" },
  { id: "food4less", name: "Food 4 Less", category: "groceries" },
  { id: "winco", name: "WinCo", category: "groceries" },
  { id: "smartfinal", name: "Smart & Final", category: "groceries" },
  { id: "99ranch", name: "99 Ranch", category: "groceries" },
  { id: "hmart", name: "H Mart", category: "groceries" },
  { id: "bp", name: "BP", category: "gas" },
  { id: "sunoco", name: "Sunoco", category: "gas" },
  { id: "valero", name: "Valero", category: "gas" },
  { id: "circlek", name: "Circle K", category: "gas" },
  { id: "speedway", name: "Speedway", category: "gas" },
  { id: "marathon", name: "Marathon", category: "gas" },
  { id: "arco", name: "Arco", category: "gas" },
  { id: "76", name: "76", category: "gas" },
  { id: "phillips66", name: "Phillips 66", category: "gas" },
  { id: "citgo", name: "Citgo", category: "gas" },
  { id: "wawa", name: "Wawa", category: "gas" },
  { id: "sheetz", name: "Sheetz", category: "gas" },
  { id: "quiktrip", name: "QuikTrip", category: "gas", aliases: ["qt"] },
  { id: "bucees", name: "Buc-ee's", category: "gas", aliases: ["bucees"] },
  { id: "caseys", name: "Casey's", category: "gas" },
  { id: "7eleven", name: "7-Eleven", category: "gas", aliases: ["7 eleven", "seven eleven", "7-11"] },
  { id: "kmart", name: "Kmart", category: "superstore" },
  { id: "fredmeyer", name: "Fred Meyer", category: "superstore" },
  { id: "bjswholesale", name: "BJ's Wholesale", category: "wholesale", aliases: ["bjs"] },
  { id: "riteaid", name: "Rite Aid", category: "drugstore" },
  { id: "ebay", name: "eBay", category: "online" },
  { id: "wayfair", name: "Wayfair", category: "online" },
  { id: "chewy", name: "Chewy", category: "online" },
  { id: "temu", name: "Temu", category: "online" },
  { id: "shein", name: "Shein", category: "online" },
  { id: "walmartcom", name: "Walmart.com", category: "online", aliases: ["walmart online"] },
  { id: "youtubepremium", name: "YouTube Premium", category: "streaming", aliases: ["youtube tv"] },
  { id: "max", name: "Max", category: "streaming", aliases: ["hbo max", "hbo"] },
  { id: "paramount", name: "Paramount+", category: "streaming", aliases: ["paramount plus"] },
  { id: "appletv", name: "Apple TV+", category: "streaming", aliases: ["apple tv"] },
  { id: "applemusic", name: "Apple Music", category: "streaming" },
  { id: "amazonprimevideo", name: "Amazon Prime Video", category: "streaming", aliases: ["prime video"] },
  { id: "siriusxm", name: "Sirius XM", category: "streaming", aliases: ["siriusxm"] },
  { id: "crunchyroll", name: "Crunchyroll", category: "streaming" },
  { id: "amtrak", name: "Amtrak", category: "transit" },
  { id: "lime", name: "Lime", category: "transit" },
  { id: "bird", name: "Bird", category: "transit" },
  { id: "parking", name: "Parking", category: "transit", aliases: ["parkwhiz", "spothero"] },
  { id: "tolls", name: "Tolls", category: "transit", aliases: ["ez pass", "ezpass", "fastrak"] },
  { id: "citibike", name: "Citi Bike", category: "transit" },
  { id: "waymo", name: "Waymo", category: "transit" },
  { id: "americanairlines", name: "American Airlines", category: "travel", aliases: ["aa"] },
  { id: "southwest", name: "Southwest", category: "travel" },
  { id: "jetblue", name: "JetBlue", category: "travel" },
  { id: "alaskaairlines", name: "Alaska Airlines", category: "travel" },
  { id: "spirit", name: "Spirit", category: "travel" },
  { id: "frontier", name: "Frontier", category: "travel" },
  { id: "hyatt", name: "Hyatt", category: "travel" },
  { id: "ihg", name: "IHG", category: "travel", aliases: ["holiday inn"] },
  { id: "hertz", name: "Hertz", category: "travel" },
  { id: "enterprise", name: "Enterprise", category: "travel" },
  { id: "avis", name: "Avis", category: "travel" },
  { id: "expedia", name: "Expedia", category: "travel" },
  { id: "bookingcom", name: "Booking.com", category: "travel", aliases: ["booking"] },
  { id: "hotelscom", name: "Hotels.com", category: "travel" },
  { id: "vrbo", name: "Vrbo", category: "travel" },
  { id: "kayak", name: "Kayak", category: "travel" },
  { id: "carnival", name: "Carnival", category: "travel" },
  { id: "royalcaribbean", name: "Royal Caribbean", category: "travel" },
  { id: "lowes", name: "Lowe's", category: "other" },
  { id: "ikea", name: "IKEA", category: "other" },
  { id: "macys", name: "Macy's", category: "other" },
  { id: "nordstrom", name: "Nordstrom", category: "other" },
  { id: "tjmaxx", name: "TJ Maxx", category: "other", aliases: ["tjmaxx"] },
  { id: "marshalls", name: "Marshalls", category: "other" },
  { id: "ross", name: "Ross", category: "other" },
  { id: "oldnavy", name: "Old Navy", category: "other" },
  { id: "gap", name: "Gap", category: "other" },
  { id: "zara", name: "Zara", category: "other" },
  { id: "hm", name: "H&M", category: "other", aliases: ["hm"] },
  { id: "uniqlo", name: "Uniqlo", category: "other" },
  { id: "sephora", name: "Sephora", category: "other" },
  { id: "ulta", name: "Ulta", category: "other" },
  { id: "lululemon", name: "Lululemon", category: "other" },
  { id: "adidas", name: "Adidas", category: "other" },
  { id: "footlocker", name: "Foot Locker", category: "other" },
  { id: "gamestop", name: "GameStop", category: "other" },
  { id: "staples", name: "Staples", category: "other" },
  { id: "petco", name: "Petco", category: "other" },
  { id: "petsmart", name: "PetSmart", category: "other" },
  { id: "planetfitness", name: "Planet Fitness", category: "other" },
  { id: "equinox", name: "Equinox", category: "other" },
  { id: "att", name: "AT&T", category: "other", aliases: ["att"] },
  { id: "verizon", name: "Verizon", category: "other" },
  { id: "tmobile", name: "T-Mobile", category: "other", aliases: ["tmobile"] },
  { id: "comcast", name: "Comcast", category: "other", aliases: ["xfinity"] },
  { id: "dickssportinggoods", name: "Dick's Sporting Goods", category: "other", aliases: ["dicks"] },
  { id: "rei", name: "REI", category: "other" },
  { id: "bedbathbeyond", name: "Bed Bath & Beyond", category: "other" },
  { id: "michaels", name: "Michaels", category: "other" },
  { id: "hobbylobby", name: "Hobby Lobby", category: "other" },
  { id: "barnesnoble", name: "Barnes & Noble", category: "other" },
  { id: "amctheatres", name: "AMC Theatres", category: "other", aliases: ["amc"] },
  { id: "regal", name: "Regal", category: "other" },
  { id: "ticketmaster", name: "Ticketmaster", category: "other" },
  { id: "stubhub", name: "StubHub", category: "other" },
];

/** The big brand and store list, minus anything already above. */
function fromCatalog(known: Merchant[]): Merchant[] {
  const taken = new Set(known.flatMap((m) => [m.id, ...[m.name, ...(m.aliases ?? [])].map((x) => norm(x).replace(/ /g, ""))]));
  const out: Merchant[] = [];
  for (const [category, entries] of Object.entries(CATALOG) as [Category, string[]][]) {
    for (const entry of entries) {
      const [name, ...aliases] = entry.split("|");
      const id = norm(name).replace(/ /g, "");
      if (!id || taken.has(id)) continue;
      taken.add(id);
      out.push({ id, name, category, ...(aliases.length ? { aliases } : {}) });
    }
  }
  return out;
}

MERCHANTS.push(...fromCatalog(MERCHANTS));

export const MERCHANT_BY_ID: Record<string, Merchant> = Object.fromEntries(
  MERCHANTS.map((m) => [m.id, m]),
);

/** Lowercase letters, digits and single spaces. ".com" becomes its own word, which search ignores. */
export function norm(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\.com\b/g, " com")
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Words that say nothing about which store someone means. */
const SKIP = new Set(["the", "and", "of", "com", "store", "shop", "inc", "co"]);

/** Other ways people name each kind of place. */
const CATEGORY_WORDS: Record<Category, string[]> = {
  dining: ["restaurant", "restaurants", "food", "food truck", "cafe", "coffee", "coffee shop", "bar", "takeout", "fast food", "food delivery"],
  groceries: ["grocery", "groceries", "grocery store", "supermarket", "supermarkets", "market"],
  superstore: ["superstore", "big box store"],
  wholesale: ["warehouse", "warehouse club", "wholesale", "wholesale club"],
  gas: ["gas", "gas station", "fuel", "gasoline", "petrol"],
  travel: ["flight", "flights", "airline", "airlines", "hotel", "hotels", "airfare", "car rental", "rental car", "cruise", "vacation"],
  transit: ["rideshare", "ride share", "taxi", "cab", "train", "bus", "public transit", "commute"],
  streaming: ["streaming", "subscription", "subscriptions"],
  drugstore: ["pharmacy", "drugstore", "drug store", "drugstores", "chemist"],
  online: ["online", "online shopping", "online store", "ecommerce"],
  other: ["other", "everything else", "anything else"],
};

/** How a kind of place reads in search, like "Gas (any gas station)". */
export const CATEGORY_ANY: Record<Category, string> = {
  dining: "any restaurant or café",
  groceries: "any supermarket",
  superstore: "any superstore",
  wholesale: "any warehouse club",
  gas: "any gas station",
  travel: "any flight or hotel",
  transit: "any ride, train or bus",
  streaming: "any streaming service",
  drugstore: "any drugstore",
  online: "any online store",
  other: "anywhere else",
};

/** Kinds of place that match what someone typed, like "gas" or "grocery store". */
export function searchCategories(q: string): Category[] {
  const n = norm(q);
  if (!n) return [];
  const out: Category[] = [];
  for (const c of Object.keys(CATEGORY_LABEL) as Category[]) {
    const terms = [CATEGORY_LABEL[c], ...CATEGORY_WORDS[c]].map(norm);
    if (terms.some((t) => t === n || (n.length >= 4 && t.startsWith(n)))) out.push(c);
  }
  return out;
}

function score(name: string, n: string, compact: string, words: string[]) {
  const nameCompact = name.replace(/ /g, "");
  const nameWords = name.split(" ");
  if (name === n || nameCompact === compact) return 100;
  if (nameCompact.startsWith(compact)) return 80;
  let hits = 0;
  for (const w of words) if (nameWords.some((x) => x.startsWith(w))) hits++;
  if (hits > 0) return 10 * hits + (words.some((w) => nameCompact.startsWith(w)) ? 5 : 0);
  if (n.length >= 3 && name.includes(n)) return 2;
  return -1;
}

/** Stores matching what someone typed, best first. `min` drops loose word matches. */
export function searchMerchants(q: string, limit = 6, min = 0): Merchant[] {
  const n = norm(q);
  if (!n) return [];
  const compact = n.replace(/ /g, "");
  const all = n.split(" ");
  const words = all.length === 1 ? all : all.filter((w) => w.length >= 2 && !SKIP.has(w));
  const scored: [number, Merchant][] = [];
  for (const m of MERCHANTS) {
    const best = Math.max(...[m.name, ...(m.aliases ?? [])].map((x) => score(norm(x), n, compact, words)));
    if (best >= Math.max(0, min)) scored.push([best, m]);
  }
  return scored
    .sort((a, b) => b[0] - a[0] || a[1].name.localeCompare(b[1].name))
    .slice(0, limit)
    .map(([, m]) => m);
}
