"use client";

import { useState } from "react";
import type { Cat } from "@/lib/sample";
import { CAT_COLOR } from "@/lib/sample";
import TONE from "./logo-tone.json";
import { cx } from "./ui";

/**
 * Real brand logos: each company's own site or app icon, saved into
 * public/logos at 96 to 128 px so no merchant name leaves the device. They
 * belong to their owners and are shown only to say where a purchase happened.
 *
 * White backgrounds were cut away when the files were made, so a logo sits
 * straight on any surface. Marks drawn in near-black (logo-tone.json) turn
 * white on dark tiles. A logo that fails to load falls back to its initials
 * on its category tint.
 */
const DOMAIN: Record<string, string> = {
  "99 ranch market": "99ranch.com",
  "academy sports": "academy.com",
  adorama: "adorama.com",
  "air canada": "aircanada.com",
  "air france": "airfrance.com",
  airbnb: "airbnb.com",
  "alaska airlines": "alaskaair.com",
  albertsons: "albertsons.com",
  aldi: "aldi.us",
  aliexpress: "aliexpress.com",
  "all nippon airways": "ana.co.jp",
  allbirds: "allbirds.com",
  "allegiant air": "allegiantair.com",
  amazon: "amazon.com",
  "amc theatres": "amctheatres.com",
  "american airlines": "aa.com",
  "american express": "americanexpress.com",
  amtrak: "amtrak.com",
  apple: "apple.com",
  "arby's": "arbys.com",
  "at&t": "att.com",
  audible: "audible.com",
  autozone: "autozone.com",
  avis: "avis.com",
  "b&h photo": "bhphotovideo.com",
  "bank of america": "bankofamerica.com",
  "barnes & noble": "barnesandnoble.com",
  "bass pro shops": "basspro.com",
  "best buy": "bestbuy.com",
  "best western": "bestwestern.com",
  bilt: "biltrewards.com",
  bird: "bird.co",
  "bj's wholesale club": "bjs.com",
  "bloomingdale's": "bloomingdales.com",
  "booking.com": "booking.com",
  bp: "bp.com",
  "breeze airways": "flybreeze.com",
  "british airways": "britishairways.com",
  "buc-ee's": "buc-ees.com",
  "budget car rental": "budget.com",
  "burger king": "bk.com",
  burlington: "burlington.com",
  canon: "usa.canon.com",
  "capital one": "capitalone.com",
  "carnival cruise line": "carnival.com",
  "casey's": "caseys.com",
  "cash app": "cash.app",
  "cathay pacific": "cathaypacific.com",
  cava: "cava.com",
  chargepoint: "chargepoint.com",
  chase: "chase.com",
  chevron: "chevron.com",
  chewy: "chewy.com",
  "chick-fil-a": "chick-fil-a.com",
  "chili's": "chilis.com",
  chipotle: "chipotle.com",
  "choice hotels": "choicehotels.com",
  "circle k": "circlek.com",
  citgo: "citgo.com",
  citi: "citi.com",
  "citi bike": "citibikenyc.com",
  clear: "clearme.com",
  coach: "coach.com",
  "con edison": "coned.com",
  costco: "costco.com",
  "crate & barrel": "crateandbarrel.com",
  crumbl: "crumblcookies.com",
  crunchyroll: "crunchyroll.com",
  cvs: "cvs.com",
  dell: "dell.com",
  "delta air lines": "delta.com",
  "denny's": "dennys.com",
  depop: "depop.com",
  "dick's sporting goods": "dickssportinggoods.com",
  "din tai fung": "dintaifungusa.com",
  discover: "discover.com",
  disney: "disneyplus.com",
  "dollar general": "dollargeneral.com",
  "domino's": "dominos.com",
  doordash: "doordash.com",
  "dunkin'": "dunkindonuts.com",
  "dutch bros": "dutchbros.com",
  ebay: "ebay.com",
  "electrify america": "electrifyamerica.com",
  emirates: "emirates.com",
  "enterprise rent-a-car": "enterprise.com",
  erewhon: "erewhon.com",
  "espn+": "espn.com",
  etsy: "etsy.com",
  "eva air": "evaair.com",
  expedia: "expedia.com",
  exxonmobil: "exxon.com",
  factor: "factor75.com",
  fanatics: "fanatics.com",
  fandango: "fandango.com",
  fastrak: "bayareafastrak.org",
  "five guys": "fiveguys.com",
  flixbus: "flixbus.com",
  "food 4 less": "food4less.com",
  "food lion": "foodlion.com",
  "foot locker": "footlocker.com",
  "four seasons": "fourseasons.com",
  freshdirect: "freshdirect.com",
  "frontier airlines": "flyfrontier.com",
  "fry's food": "frysfood.com",
  fubo: "fubo.tv",
  gamestop: "gamestop.com",
  geico: "geico.com",
  "gelson's": "gelsons.com",
  "giant food": "giantfood.com",
  glossier: "glossier.com",
  goat: "goat.com",
  greyhound: "greyhound.com",
  "grocery outlet": "groceryoutlet.com",
  grubhub: "grubhub.com",
  "h mart": "hmart.com",
  "h-e-b": "heb.com",
  hannaford: "hannaford.com",
  "harris teeter": "harristeeter.com",
  "hawaiian airlines": "hawaiianairlines.com",
  hertz: "hertz.com",
  hilton: "hilton.com",
  "home depot": "homedepot.com",
  homegoods: "homegoods.com",
  hopper: "hopper.com",
  "hotels.com": "hotels.com",
  hoteltonight: "hoteltonight.com",
  hulu: "hulu.com",
  hyatt: "hyatt.com",
  "ihg hotels": "ihg.com",
  ikea: "ikea.com",
  "in-n-out burger": "in-n-out.com",
  instacart: "instacart.com",
  "j.crew": "jcrew.com",
  "jack in the box": "jackinthebox.com",
  "japan airlines": "jal.co.jp",
  jcpenney: "jcpenney.com",
  "jersey mike's": "jerseymikes.com",
  jetblue: "jetblue.com",
  jollibee: "jollibee.com",
  kayak: "kayak.com",
  kfc: "kfc.com",
  "kindle unlimited": "amazon.com",
  "king soopers": "kingsoopers.com",
  klm: "klm.com",
  "kohl's": "kohls.com",
  "korean air": "koreanair.com",
  "krispy kreme": "krispykreme.com",
  kroger: "kroger.com",
  "kwik trip": "kwiktrip.com",
  lidl: "lidl.com",
  lime: "li.me",
  "love's": "loves.com",
  "lowe's": "lowes.com",
  lufthansa: "lufthansa.com",
  lululemon: "lululemon.com",
  lyft: "lyft.com",
  "macy's": "macys.com",
  marathon: "marathonbrand.com",
  marriott: "marriott.com",
  marshalls: "marshalls.com",
  mastercard: "mastercard.com",
  maverik: "maverik.com",
  max: "max.com",
  "mcdonald's": "mcdonalds.com",
  menards: "menards.com",
  mercari: "mercari.com",
  microsoft: "microsoft.com",
  "mitsuwa marketplace": "mitsuwa.com",
  mobil: "mobil.com",
  "murphy usa": "murphyusa.com",
  "national car rental": "nationalcar.com",
  netflix: "netflix.com",
  newegg: "newegg.com",
  nike: "nike.com",
  nintendo: "nintendo.com",
  "nj transit": "njtransit.com",
  nordstrom: "nordstrom.com",
  "norwegian cruise line": "ncl.com",
  "o'reilly auto parts": "oreillyauto.com",
  "office depot": "officedepot.com",
  opentable: "opentable.com",
  "panda express": "pandaexpress.com",
  pandora: "pandora.com",
  "panera bread": "panerabread.com",
  "paramount+": "paramountplus.com",
  "paris baguette": "parisbaguette.com",
  parkmobile: "parkmobile.io",
  patagonia: "patagonia.com",
  paypal: "paypal.com",
  peacock: "peacocktv.com",
  "peet's coffee": "peets.com",
  petco: "petco.com",
  petsmart: "petsmart.com",
  "phillips 66": "phillips66.com",
  philo: "philo.com",
  "piggly wiggly": "pigglywiggly.com",
  "pilot flying j": "pilotflyingj.com",
  "pizza hut": "pizzahut.com",
  "planet fitness": "planetfitness.com",
  playstation: "playstation.com",
  popeyes: "popeyes.com",
  poshmark: "poshmark.com",
  priceline: "priceline.com",
  "prime video": "primevideo.com",
  progressive: "progressive.com",
  publix: "publix.com",
  qantas: "qantas.com",
  quiktrip: "quiktrip.com",
  racetrac: "racetrac.com",
  "raising cane's": "raisingcanes.com",
  "ralph lauren": "ralphlauren.com",
  ralphs: "ralphs.com",
  rei: "rei.com",
  resy: "resy.com",
  "ross dress for less": "rossstores.com",
  "royal caribbean": "royalcaribbean.com",
  safeway: "safeway.com",
  "saks fifth avenue": "saksfifthavenue.com",
  "sam's club": "samsclub.com",
  samsung: "samsung.com",
  seamless: "seamless.com",
  sephora: "sephora.com",
  "shake shack": "shakeshack.com",
  sheetz: "sheetz.com",
  shein: "shein.com",
  shell: "shell.com",
  shoprite: "shoprite.com",
  "singapore airlines": "singaporeair.com",
  siriusxm: "siriusxm.com",
  sixt: "sixt.com",
  "sling tv": "sling.com",
  "smart & final": "smartandfinal.com",
  "sonic drive-in": "sonicdrivein.com",
  "southwest airlines": "southwest.com",
  speedway: "speedway.com",
  "spirit airlines": "spirit.com",
  spothero: "spothero.com",
  spotify: "spotify.com",
  "sprouts farmers market": "sprouts.com",
  ssense: "ssense.com",
  staples: "staples.com",
  starbucks: "starbucks.com",
  starz: "starz.com",
  "state farm": "statefarm.com",
  steam: "steampowered.com",
  stockx: "stockx.com",
  "stop & shop": "stopandshop.com",
  stubhub: "stubhub.com",
  "sun country airlines": "suncountry.com",
  sunoco: "sunoco.com",
  sweetgreen: "sweetgreen.com",
  "t-mobile": "t-mobile.com",
  "taco bell": "tacobell.com",
  target: "target.com",
  temu: "temu.com",
  "tesla supercharger": "tesla.com",
  "the cheesecake factory": "thecheesecakefactory.com",
  tidal: "tidal.com",
  "tj maxx": "tjmaxx.com",
  "tractor supply": "tractorsupply.com",
  "trader joe's": "traderjoes.com",
  "turkish airlines": "turkishairlines.com",
  twitch: "twitch.tv",
  "u.s. bank": "usbank.com",
  uber: "uber.com",
  "uber eats": "ubereats.com",
  "ulta beauty": "ulta.com",
  uniqlo: "uniqlo.com",
  "united airlines": "united.com",
  "universal orlando": "universalorlando.com",
  venmo: "venmo.com",
  "vineyard vines": "vineyardvines.com",
  "virgin atlantic": "virginatlantic.com",
  visa: "visa.com",
  vons: "vons.com",
  vrbo: "vrbo.com",
  "waffle house": "wafflehouse.com",
  walgreens: "walgreens.com",
  walmart: "walmart.com",
  "walt disney world": "disneyworld.disney.go.com",
  "warby parker": "warbyparker.com",
  wawa: "wawa.com",
  wayfair: "wayfair.com",
  waymo: "waymo.com",
  "weee!": "sayweee.com",
  wegmans: "wegmans.com",
  "wells fargo": "wellsfargo.com",
  "wendy's": "wendys.com",
  whataburger: "whataburger.com",
  "whole foods market": "wholefoodsmarket.com",
  "williams sonoma": "williams-sonoma.com",
  wingstop: "wingstop.com",
  "winn-dixie": "winndixie.com",
  "wmata metro": "wmata.com",
  "xbox game pass": "xbox.com",
  xfinity: "xfinity.com",
  youtube: "youtube.com",
  zappos: "zappos.com",
  zara: "zara.com",
  zelle: "zellepay.com",
  "dollar tree": "local:dollar-tree",
  "family dollar": "local:family-dollar",
  "five below": "local:five-below",
  "7-eleven": "local:7-eleven",
  "ace hardware": "local:ace-hardware",
  michaels: "local:michaels",
  "hobby lobby": "local:hobby-lobby",
  ticketmaster: "local:ticketmaster",
  equinox: "local:equinox",
  verizon: "local:verizon",
  spectrum: "local:spectrum",
  "hy-vee": "local:hy-vee",
  "natural grocers": "local:natural-grocers",
  "price chopper": "local:price-chopper",
  hellofresh: "local:hellofresh",
  "tim hortons": "local:tim-hortons",
  subway: "local:subway",
  "olive garden": "local:olive-garden",
  "blue bottle coffee": "local:blue-bottle-coffee",
  valero: "local:valero",
  wyndham: "local:wyndham",
  "qatar airways": "local:qatar-airways",
  sunpass: "local:sunpass",
};

/** Sharper copies than the favicon service has for these brands. */

/** Which brand a name is about: "Uber Cash" is Uber, "Chase Travel hotel credit" is Chase. */
function brandOf(name: string) {
  const n = name.toLowerCase();
  if (DOMAIN[n]) return n;
  const keys = Object.keys(DOMAIN).sort((a, b) => b.length - a.length);
  return (
    keys.find((k) => n.startsWith(k) || n.includes(` ${k}`)) ??
    (n.includes("disney") ? "disney" : undefined)
  );
}

/** Brands whose square icon crops the mark, so the full vector logo is used. */
const VECTOR = new Set(["starbucks.com"]);

export function logoUrl(name: string) {
  const brand = brandOf(name);
  if (!brand) return undefined;
  const domain = DOMAIN[brand];
  if (domain.startsWith("local:")) return `/logos/${domain.slice(6)}.png`;
  if (VECTOR.has(domain)) return `/logos/d/${domain.replace(/\./g, "-")}.svg`;
  return `/logos/d/${domain.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
}

export function Logo({
  name,
  cat,
  size = 40,
}: {
  name: string;
  cat?: Cat;
  size?: number;
}) {
  const src = logoUrl(name);
  const [failed, setFailed] = useState(false);

  // Near-black marks would vanish on the dark tile, so there they turn white.
  const dark = (TONE as Record<string, string>)[src?.slice(7, -4) ?? ""] === "dark";
  if (src && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- remote brand icons at a fixed small size
      <img
        src={src}
        alt=""
        aria-hidden
        width={size}
        height={size}
        loading="lazy"
        onError={() => setFailed(true)}
        className={cx("shrink-0 object-contain", dark && "[.on-dark_&]:brightness-0 [.on-dark_&]:invert [[data-theme=dark]_&]:brightness-0 [[data-theme=dark]_&]:invert")}
        style={{
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.24),
        }}
      />
    );
  }

  // Agencies go by their letters (IRS, MTA, BART); everything else by initials.
  const first = name.split(" ")[0];
  const letters = /^[A-Z&]{2,4}$/.test(first)
    ? first
    : name
        .replace(/[^A-Za-z ]/g, "")
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase();
  return (
    <span
      aria-hidden
      className="relative inline-flex shrink-0 items-center justify-center overflow-hidden font-semibold text-ink shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.08)]"
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.24),
        fontSize: Math.max(10, size * (letters.length > 2 ? 0.25 : 0.31)),
      }}
    >
      <span
        className="absolute inset-0 opacity-40"
        style={{ background: cat ? CAT_COLOR[cat] : "var(--color-well)" }}
      />
      <span className="relative">{letters}</span>
    </span>
  );
}
