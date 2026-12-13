"use client";

import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { useSearchParams } from "next/navigation";
import {
  AirplaneTilt,
  Bread,
  CaretUp,
  Cheese,
  Coffee,
  DotsThree,
  ForkKnife,
  GasPump,
  MagnifyingGlass,
  Martini,
  Package,
  ShoppingCart,
  Television,
  Train,
  X,
  type Icon,
} from "@phosphor-icons/react";
import { Shell } from "@/components/shell";
import { Logo } from "@/components/logo";
import { useStore } from "@/lib/store";
import {
  KIND_CHIPS,
  kindPlace,
  only,
  pickAt,
  placeFor,
  usualOf,
  valuesFor,
  waysAt,
} from "@/lib/where";
import { ShareButton } from "@/components/share";
import { CardArt, cx, Delta, More, Num, Page, Tile } from "@/components/ui";
import {
  CAT_COLOR,
  CAT_LABEL,
  cumulativeNovember,
  DECEMBER_SCORED,
  fixesFor,
  money,
  money0,
  pct,
  placeNamed,
  PLACES,
  type Place,
  TODAY,
  totals,
  USUAL,
  YEAR,
  type Cat,
  type MonthSummary,
} from "@/lib/sample";

export default function Home() {
  return (
    <Shell>
      <HomePage />
    </Shell>
  );
}

const MONTH = totals(DECEMBER_SCORED);
const PREV = cumulativeNovember();
/** November's earnings up to the same day, at November's own rate of return. */
const PREV_EARNED_SAME_DAY =
  YEAR[10].earned * (PREV[TODAY.day - 1] / YEAR[10].spent);
const PROJECTED = (MONTH.earned / TODAY.day) * TODAY.daysInMonth;

/** Each kind of place as a tile on phones: an icon and a word that fits. */
const KIND_TILE: Record<string, { icon: Icon; short: string }> = {
  supermarket: { icon: ShoppingCart, short: "Grocery" },
  restaurant: { icon: ForkKnife, short: "Restaurant" },
  "coffee & fast food": { icon: Coffee, short: "Coffee" },
  gas: { icon: GasPump, short: "Gas" },
  online: { icon: Package, short: "Online" },
  streaming: { icon: Television, short: "Streaming" },
  bar: { icon: Martini, short: "Bar" },
  bakery: { icon: Bread, short: "Bakery" },
  "specialty food": { icon: Cheese, short: "Specialty" },
  transit: { icon: Train, short: "Transit" },
  travel: { icon: AirplaneTilt, short: "Travel" },
};
/** Kind tiles shown before More: two rows of four on phones, one row of eight wider. */
const FIRST_TILES = 7;

function HomePage() {
  return (
    <Page
      title="Where are you paying?"
      sub="Search a store or pick a kind of place. Your cards sort themselves"
      subOnPhone={false}
    >
      {/* The sidebar's places open here as ?at=Store. */}
      <Suspense
        fallback={
          <div className="col-span-12 h-[520px] rounded-[24px] bg-frame" />
        }
      >
        <PayHere />
      </Suspense>

      <EarnedSoFar />

      <Fixes month={YEAR[YEAR.length - 1]} />
    </Page>
  );
}

/* ---------------------------------------------------------- earned so far */

function EarnedSoFar() {
  const backRate = (MONTH.earned / MONTH.spent) * 100;
  const earnedDiff = MONTH.earned - PREV_EARNED_SAME_DAY;
  const possible = MONTH.earned + MONTH.missed;
  return (
    <Tile span={4} label="Earned in December" bodyClassName="gap-6">
      <ShareButton
        className="absolute right-5 top-5 lg:right-6 lg:top-6"
        story={{
          label: "Earned in rewards this December",
          value: `+${money(MONTH.earned)}`,
          detail: `${pct(backRate)} back on ${money0(MONTH.spent)} spent, ${TODAY.daysInMonth - TODAY.day} days to go`,
          rows: [
            { label: "Back", value: pct(backRate), sun: true },
            { label: "Spent", value: money0(MONTH.spent) },
            {
              label: "Days to go",
              value: String(TODAY.daysInMonth - TODAY.day),
            },
          ],
          text: `I've earned ${money(MONTH.earned)} in card rewards so far this December, ${pct(backRate)} back on what I spent.`,
          file: "sorelia-december",
        }}
      />
      <div>
        <p className="text-[14px] text-ink-2">Earned in December</p>
        <p className="mt-2 text-[44px] text-ink">
          <Num value={MONTH.earned} format={money} cents className="figure" />
        </p>
        <div className="mt-3">
          <Delta
            value={earnedDiff}
            text={money(Math.abs(earnedDiff))}
            vs="vs the same days in November"
          />
        </div>
      </div>
      <dl className="grid grid-cols-3 divide-x divide-ink/10">
        <MiniStat label="Spent" value={money0(MONTH.spent)} />
        <MiniStat label="Back" value={pct(backRate)} />
        <MiniStat label="Missed" value={money(MONTH.missed)} tone="miss" />
      </dl>
      <div className="mt-auto">
        <div className="flex items-baseline justify-between gap-3 text-[13px]">
          <span className="text-ink-2">Best card every time</span>
          <span className="font-medium text-ink">{money(possible)}</span>
        </div>
        <div
          className="mt-2 flex h-2.5 overflow-hidden rounded-full bg-well"
          role="img"
          aria-label={`${money(MONTH.earned)} earned of ${money(possible)} possible, ${money(MONTH.missed)} missed`}
        >
          <span
            className="h-full bg-sol"
            style={{ width: `${(MONTH.earned / possible) * 100}%` }}
          />
          <span
            className="hatch-miss h-full"
            style={{ width: `${(MONTH.missed / possible) * 100}%` }}
          />
        </div>
        <p className="mt-2 text-[12px] text-ink-3">
          About {money0(PROJECTED)} by Dec 31 at this pace
        </p>
      </div>
    </Tile>
  );
}

function MiniStat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "miss";
}) {
  return (
    <div className="px-4 first:pl-0 last:pr-0">
      <dt className="text-[12px] text-ink-3">{label}</dt>
      <dd
        className={cx(
          "mt-1 text-[17px] font-medium tracking-[-0.01em]",
          tone === "miss" ? "text-miss" : "text-ink",
        )}
      >
        {value}
      </dd>
    </div>
  );
}

/* ------------------------------------------------------------------ fixes */

function Fixes({ month }: { month: MonthSummary }) {
  // The three biggest fixes, then everything smaller together, so the
  // list always adds up to the month's missed total.
  const all = fixesFor(month);
  const fixes = all.slice(0, 3);
  const smaller = all.slice(3).reduce((sum, f) => sum + f.missed, 0);
  const total = all.reduce((sum, f) => sum + f.missed, 0);
  return (
    <Tile
      span={8}
      action={<More href="/purchases">All purchases</More>}
      title={
        total > 0
          ? `${money(total)} missed in ${month.long}. Here's the fix`
          : `Nothing missed in ${month.long}`
      }
    >
      <ul className="flex flex-col gap-3">
        {fixes.map((f) => (
          <li
            key={f.cat}
            className="flex items-center gap-4 rounded-[16px] bg-sunk p-3 pr-4"
          >
            <span className="w-[64px] shrink-0">
              <CardArt
                card={f.best}
                className="shadow-[0_1px_2px_rgb(var(--hair)/0.2)]"
              />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-medium leading-5 text-ink">
                Use {f.best.short} for {CAT_LABEL[f.cat].toLowerCase()}
              </span>
              <span className="block text-[12px] text-ink-3">
                {f.count} {f.count === 1 ? "purchase" : "purchases"} went on
                another card
              </span>
            </span>
            <span className="shrink-0 text-right">
              <span className="block text-[14px] font-medium text-miss">
                {money(f.missed)}
              </span>
              <span className="block text-[12px] text-ink-3">missed</span>
            </span>
          </li>
        ))}
        {smaller >= 0.005 && (
          <li className="flex items-center justify-between gap-4 px-3 text-[13px] text-ink-2">
            <span>
              {all.length - 3} smaller {all.length - 3 === 1 ? "one" : "ones"}
            </span>
            <span className="font-medium text-miss">{money(smaller)}</span>
          </li>
        )}
        {fixes.length === 0 && (
          <li className="text-[14px] text-ink-2">
            Every purchase went on the card that earns most there.
          </li>
        )}
      </ul>
      {total > 0 && (
        <p className="mt-auto pt-5 text-[13px] leading-5 text-ink-3">
          Worked out from what each card earns at its usual value. Points are
          counted at 1 to 1.25 cents each.
        </p>
      )}
    </Tile>
  );
}

/* ------------------------------------------------------- which card here */

/**
 * The centre of the app: say where you are, and your wallet sorts itself.
 * Every card is drawn in a fanned stack; the one that earns most here slides
 * to the front, and the list beside it ranks the rest.
 */
function PayHere() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("supermarket");
  const [allKinds, setAllKinds] = useState(false);
  const shownKinds = (() => {
    if (allKinds) return KIND_CHIPS;
    const first = KIND_CHIPS.slice(0, FIRST_TILES);
    const picked = KIND_CHIPS.find((k) => k.key === kind);
    return picked && !first.includes(picked)
      ? [...first.slice(0, -1), picked]
      : first;
  })();
  const [place, setPlace] = useState<string | null>(null);
  // "What are you paying for?", for stores where the answer changes the card.
  const [way, setWay] = useState<string | null>(null);
  const { mode } = useStore();
  // A store picked in the sidebar arrives in the address. Take it once each
  // time it changes, then let the search and chips take over again.
  const at = useSearchParams().get("at");
  const [seenAt, setSeenAt] = useState<string | null>(null);
  if (at !== seenAt) {
    setSeenAt(at);
    const p = at ? placeNamed(at) : undefined;
    if (p) {
      setPlace(p.name);
      setWay(null);
    }
  }
  const here = place ? placeNamed(place) : undefined;
  const fee = here?.fee ?? 0;
  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    // Names that start with what you typed first, then any that contain it.
    const starts: Place[] = [];
    const within: Place[] = [];
    for (const p of PLACES) {
      const n = p.name.toLowerCase();
      if (n.startsWith(q)) starts.push(p);
      else if (n.includes(q)) within.push(p);
      if (starts.length >= 5) break;
    }
    return [...starts, ...within].slice(0, 5);
  }, [query]);

  // Four cards and a handful of ways of paying: cheap to rank every render.
  const kindInfo = KIND_CHIPS.find((k) => k.key === kind)!;
  const cat: Cat = here?.cat ?? kindInfo.cat;
  const ctx = { values: valuesFor(mode) };
  const base = (place && placeFor(place)) || kindPlace(kind);
  const ways = place ? waysAt(base, ctx) : [];
  const narrowed =
    way && ways.some((w) => w.label === way) ? only(base, way) : base;
  const { pick, ranked } = pickAt(narrowed, ctx);
  const { card: best, rate } = ranked[0];
  const runnerUp = ranked[1]?.ok ? ranked[1] : undefined;
  // No card works here (Zelle), or the fee eats the reward (Venmo): say so plainly.
  const noCard = pick === "none";
  const losing = pick === "bank";
  const topNet = Math.max(
    0.01,
    ...ranked.filter((r) => r.ok).map((r) => r.net),
  );
  const usual = place ? [] : usualOf(kind);

  // Choices about what you're buying, or a note about the place, get a row
  // of their own between the answer and the ranking.
  const extra = ways.length > 0 || !!here?.note;

  const choose = (name: string) => {
    setPlace(name);
    setWay(null);
    setQuery("");
  };

  // Wide screens: the card stands as tall as the answer beside it, from
  // "At a supermarket, use" down to the bottom of the figures, whether the
  // name takes one line or two. Its width follows from that height.
  const answer = useRef<HTMLDivElement>(null);
  const [cardW, setCardW] = useState<number>();
  const answerKey = best.id + kind + (place ?? "") + (way ?? "");
  useEffect(() => {
    const el = answer.current;
    if (!el) return;
    const fit = () => {
      // At most 45% of the row, so the text keeps room to stay on its lines
      // and the two can't push each other wider and taller.
      // The nearest box with a width: the answer sits in a "contents" wrapper.
      let box = el.parentElement;
      while (box && box.clientWidth === 0) box = box.parentElement;
      const row = box?.clientWidth || Infinity;
      const w = Math.round(Math.min(el.offsetHeight * 1.586, row * 0.45));
      // Ignore a pixel or two, so a name on the edge of wrapping can't
      // set the card and the text nudging each other back and forth.
      setCardW((prev) => (prev && Math.abs(prev - w) < 3 ? prev : w));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [answerKey]);

  // Two figures under the answer, like the balance and due-date tiles under
  // a card in a wallet app.
  const figures = (className: string) =>
    noCard ? null : (
      <dl className={className}>
        {losing ? (
          <>
            <Stat label={`${best.short} earns`} value={pct(rate)} />
            <Stat
              label="But the fee is"
              value={pct(fee)}
              tone="miss"
              sub={`You'd lose ${money(fee - rate)} per $100`}
            />
          </>
        ) : (
          <>
            <Stat
              label="Back here"
              value={pct(rate - fee)}
              tone="sun"
              sub={
                fee > 0
                  ? `${pct(rate)} minus a ${pct(fee)} fee`
                  : `${money(rate)} per $100`
              }
            />
            <Stat
              label="Next best"
              value={runnerUp ? runnerUp.card.short : "None"}
              sub={
                !runnerUp
                  ? "The only card that works here"
                  : runnerUp.rate < rate - 0.005
                    ? `${pct(runnerUp.rate)}, ${money(rate - runnerUp.rate)} less`
                    : runnerUp.rate > rate + 0.005
                      ? `${pct(runnerUp.rate)}, but wins less often`
                      : `${pct(runnerUp.rate)}, a tie`
              }
            />
          </>
        )}
      </dl>
    );

  return (
    <Tile dark span={12} label="Pick your card" bodyClassName="gap-0">
      <div className="grid gap-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-x-8 md:gap-y-6 lg:gap-x-10">
        {/* Wider screens: search and kinds across the top; then the answer
            and its two figures beside the card, the card sized to their
            height so the two sides share a top and a bottom edge; then the
            ranking across the full width. Phones: one column in reading
            order. */}
        <div className="contents">
          <div className="order-1 flex min-w-0 flex-col gap-5 md:order-none md:col-span-2 md:row-start-1">
            <div className="relative">
              <label className="flex h-14 items-center gap-3 rounded-[16px] bg-frame-2 px-4 shadow-[inset_0_0_0_1px_rgb(var(--day-hair)/0.08)] focus-within:shadow-[inset_0_0_0_1.5px_var(--color-day)]">
                <MagnifyingGlass size={20} aria-hidden className="text-day-3" />
                <span className="sr-only">Search a store</span>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search ${PLACES.length.toLocaleString("en-US")} stores`}
                  className="h-full min-w-0 flex-1 bg-transparent text-[17px] text-day outline-none placeholder:text-day-3"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear"
                    onClick={() => setQuery("")}
                    className="press -mr-2 inline-flex size-11 items-center justify-center rounded-full text-day-3 hover:text-day"
                  >
                    <X size={16} aria-hidden />
                  </button>
                )}
              </label>
              {matches.length > 0 && (
                <ul className="absolute inset-x-0 top-[calc(100%+6px)] z-30 origin-top overflow-hidden rounded-[14px] bg-tile p-1 shadow-[var(--shadow-lift)] [animation:pop_160ms_var(--ease-out)]">
                  {matches.map((m) => (
                    <li key={m.name}>
                      <button
                        type="button"
                        onClick={() => choose(m.name)}
                        className="flex w-full items-center gap-3 rounded-[10px] px-2 py-2 text-left hover:bg-sunk"
                      >
                        <Logo name={m.name} cat={m.cat} size={28} />
                        <span className="flex-1 text-[14px] text-ink">
                          {m.name}
                        </span>
                        <span className="text-[12px] text-ink-3">
                          {CAT_LABEL[m.cat]}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Kinds of place as even tiles, icon over word: two rows of four on
                phones, one row of eight on wider screens, with More for the
                rest. A picked kind from the hidden ones takes the last spot, so
                the answer always has its tile showing. */}
            <div
              className="grid grid-cols-4 gap-1.5 sm:gap-2 md:grid-cols-8"
              role="radiogroup"
              aria-label="Kind of place"
            >
              {shownKinds.map((k) => {
                const t = KIND_TILE[k.key];
                const on = k.key === kind && !place;
                return (
                  <button
                    key={k.key}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    aria-label={k.label}
                    onClick={() => {
                      setKind(k.key);
                      setPlace(null);
                    }}
                    className={cx(
                      "press flex h-[68px] min-w-0 flex-col items-center justify-center gap-1.5 rounded-[14px] text-[11px] font-medium tracking-[-0.01em] sm:text-[12px] sm:tracking-normal transition-colors md:h-16",
                      on
                        ? "bg-day text-frame"
                        : "bg-frame-2 text-day-2 hover:bg-frame-3 hover:text-day",
                    )}
                  >
                    <t.icon
                      size={22}
                      weight={on ? "fill" : "regular"}
                      aria-hidden
                    />
                    {t.short}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setAllKinds(!allKinds)}
                aria-expanded={allKinds}
                className="press flex h-[68px] min-w-0 flex-col items-center justify-center gap-1.5 rounded-[14px] text-[11px] font-medium tracking-[-0.01em] sm:text-[12px] sm:tracking-normal text-day-2 shadow-[inset_0_0_0_1px_rgb(var(--day-hair)/0.1)] hover:text-day md:h-16"
              >
                {allKinds ? (
                  <CaretUp size={22} aria-hidden />
                ) : (
                  <DotsThree size={22} weight="bold" aria-hidden />
                )}
                {allKinds ? "Less" : "More"}
              </button>
            </div>
            {/* A kind of place often means one of your usual stores; one tap
                gets the exact answer for it. */}
            {usual.length > 0 && (
              <p className="-mt-1 flex flex-wrap items-center gap-x-1 text-[13px] text-day-3">
                <span className="mr-1 shrink-0">Usually</span>
                {usual.map((u) => (
                  <button
                    key={u.name}
                    type="button"
                    onClick={() => choose(u.name)}
                    className="press inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full pl-1 pr-3 text-day-2 hover:bg-frame-2 hover:text-day lg:h-8"
                  >
                    <Logo name={u.name} cat={u.cat} size={22} />
                    {u.name.replace(" Market", "")}
                  </button>
                ))}
              </p>
            )}
          </div>

          <div
            key={answerKey}
            ref={answer}
            className="order-2 flex w-full flex-col gap-4 [animation:rise_280ms_var(--ease-out)] md:order-none md:col-start-2 md:row-start-2 md:self-center"
            aria-live="polite"
            aria-atomic="true"
          >
            <div>
              <div className="flex items-start gap-2 text-[14px] text-day-2">
                <p className="flex min-h-7 min-w-0 items-center gap-2">
                  {place && <Logo name={place} cat={cat} size={22} />}
                  {place
                    ? `At ${place}${noCard || losing ? "" : ", use"}`
                    : `${kindInfo.phrase}, use`}
                </p>
                {/* What the purchase counts as, so a wrong pick shows at a
                    glance; a store picked by mistake clears from here. */}
                <span className="ml-auto inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full bg-frame-2 pl-2.5 pr-2.5 text-[12px] text-day-2 has-[button]:pr-1">
                  <span
                    aria-hidden
                    className="size-2 rounded-full"
                    style={{ background: CAT_COLOR[cat] }}
                  />
                  {CAT_LABEL[cat]}
                  {place && (
                    <button
                      type="button"
                      onClick={() => {
                        setPlace(null);
                        setWay(null);
                      }}
                      aria-label={`Clear ${place}`}
                      className="press -my-1 ml-0.5 inline-flex size-6 items-center justify-center rounded-full text-day-3 hover:bg-paper hover:text-day"
                    >
                      <X size={13} strokeWidth={1.75} />
                    </button>
                  )}
                </span>
              </div>
              <p className="mt-1 text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-day md:text-[28px] xl:text-[40px]">
                {noCard
                  ? "No card works here"
                  : losing
                    ? "Pay from your bank"
                    : best.short}
              </p>
            </div>
            {/* On a phone the card to use comes right under its name, full
                width; wider screens show it in the column beside. */}
            <div
              key={best.id}
              aria-hidden
              className={cx(
                "relative mx-auto w-full max-w-[400px] [animation:rise_360ms_var(--ease-out)] md:hidden",
                (noCard || losing) && "brightness-[0.55] saturate-[0.4]",
              )}
            >
              <CardArt
                card={best}
                priority
                className="absolute inset-0 translate-y-[8%] scale-[0.88] opacity-40 blur-2xl shadow-none"
              />
              <CardArt card={best} priority className="relative" />
            </div>
            {/* Phones: the two figures under the card. */}
            {figures("grid grid-cols-2 gap-2")}
          </div>
          {extra && (
            <div className="order-3 flex flex-col gap-3 md:order-none md:col-span-2 md:row-start-3">
              {ways.length > 0 && (
                <div>
                  <p className="text-[13px] text-day-3">
                    What are you paying for?
                  </p>
                  <div
                    className="mt-2 flex flex-wrap gap-1.5"
                    role="radiogroup"
                    aria-label="What are you paying for"
                  >
                    {ways.map((w) => (
                      <button
                        key={w.label}
                        type="button"
                        role="radio"
                        aria-checked={way === w.label}
                        onClick={() => setWay(way === w.label ? null : w.label)}
                        className={cx(
                          "press h-11 rounded-full px-3.5 text-[14px] font-medium transition-colors lg:h-8 lg:px-3 lg:text-[13px]",
                          way === w.label
                            ? "bg-day text-frame"
                            : "bg-frame-2 text-day-2 hover:text-day",
                        )}
                      >
                        {w.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {here?.note && (
                <p className="rounded-[12px] bg-frame-2 px-3.5 py-2.5 text-[13px] leading-5 text-day-2">
                  {here.note}
                </p>
              )}
            </div>
          )}
        </div>
        <div className="contents">
          <div
            className="order-4 hidden items-center justify-center md:order-none md:col-start-1 md:row-start-2 md:flex md:self-center"
            style={
              { "--card-w": cardW ? `${cardW}px` : undefined } as CSSProperties
            }
          >
            {" "}
            {/* Just the card to use, on its own. The ranked list under it
                shows the rest of the wallet. A blurred copy underneath stands in for the light the
                card throws on the table. */}
            <div
              className="relative w-full max-w-[300px] py-6 sm:max-w-[340px] sm:py-10 md:w-[var(--card-w,220px)] md:max-w-none md:py-0"
              aria-hidden
            >
              <div
                key={best.id}
                className={cx(
                  "relative [animation:rise_360ms_var(--ease-out)] transition-[filter] duration-300",
                  (noCard || losing) && "brightness-[0.55] saturate-[0.4]",
                )}
              >
                <CardArt
                  card={best}
                  priority
                  className="absolute inset-0 translate-y-[9%] scale-[0.86] opacity-45 blur-2xl shadow-none"
                />
                <CardArt card={best} priority className="relative" />
                <span className="pointer-events-none absolute inset-0 rounded-[6%/9.5%] shadow-[inset_0_1px_0_rgb(255_255_255/0.25),inset_0_0_0_1px_rgb(255_255_255/0.07)]" />
              </div>
            </div>
          </div>

          <ol
            className={cx(
              "order-5 flex flex-col md:order-none md:col-span-2",
              extra ? "md:row-start-4" : "md:row-start-3",
            )}
            aria-label={`Your cards ranked for ${place ?? kindInfo.label.toLowerCase()}${fee ? ", after the fee" : ""}`}
          >
            {ranked.map((r, i) => (
              <li
                key={r.card.id}
                className="grid grid-cols-[minmax(0,1fr)_5rem_3rem] items-center gap-3 border-t border-frame-3 py-2 md:grid-cols-[13rem_minmax(0,1fr)_3.5rem] md:gap-6"
              >
                <span
                  className={cx(
                    "truncate text-[13px]",
                    i === 0 && !noCard && !losing
                      ? "font-medium text-day"
                      : r.ok
                        ? "text-day-2"
                        : "text-day-3 line-through",
                  )}
                >
                  {r.card.short}
                  {!r.ok && (
                    <span className="sr-only"> is not accepted here</span>
                  )}
                </span>
                <span
                  className="h-1.5 overflow-hidden rounded-full bg-frame-3"
                  aria-hidden
                >
                  <span
                    className={cx(
                      "block h-full rounded-full transition-[width] duration-500 ease-[var(--ease-out)]",
                      i === 0 && !losing ? "bg-sol" : "bg-day-3",
                    )}
                    style={{
                      width: r.ok
                        ? `${Math.min(100, (Math.max(0, r.net) / topNet) * 100)}%`
                        : "0%",
                    }}
                  />
                </span>
                <span
                  className={cx(
                    "text-right tabular-nums text-[13px]",
                    i === 0 && !noCard && !losing
                      ? "text-sun-ink"
                      : r.ok && r.rate - fee < 0
                        ? "text-miss-on-dark"
                        : "text-day-2",
                  )}
                >
                  {r.ok
                    ? fee
                      ? `${r.rate - fee < 0 ? "−" : ""}${pct(Math.abs(r.rate - fee))}`
                      : pct(r.rate)
                    : "No"}
                </span>
              </li>
            ))}
          </ol>
        </div>
        {/* On a phone there's no sidebar, so your usual places sit here. */}
        <div
          className={cx(
            "order-6 md:order-none md:col-span-2 lg:hidden",
            extra ? "md:row-start-5" : "md:row-start-4",
          )}
        >
          <p className="mb-2 text-[13px] text-day-3">Your usual places</p>
          <ul className="grid grid-cols-4 gap-1">
            {USUAL.slice(0, 8).map((name) => {
              const p = placeNamed(name)!;
              const on = place === name;
              return (
                <li key={name}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => choose(p.name)}
                    className={cx(
                      "press flex w-full flex-col items-center gap-1.5 rounded-[14px] px-1 py-2",
                      on ? "bg-frame-3" : "hover:bg-frame-2",
                    )}
                  >
                    <Logo name={name} cat={p.cat} size={36} />
                    <span
                      className={cx(
                        "w-full truncate text-center text-[12px]",
                        on ? "text-day" : "text-day-2",
                      )}
                    >
                      {name.replace(" Market", "")}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Tile>
  );
}

/** One figure in a small tile: a label, the value, a line about it. */
function Stat({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub?: string;
  tone?: "sun" | "miss";
}) {
  return (
    <div className="flex flex-col gap-1 rounded-[14px] bg-frame-2 p-4">
      <dt className="truncate text-[12px] leading-4 text-day-3">{label}</dt>
      <dd
        className={cx(
          "text-balance text-[20px] font-medium leading-[1.15] tracking-[-0.02em] tabular-nums lg:text-[22px]",
          tone === "sun"
            ? "text-sun-ink"
            : tone === "miss"
              ? "text-miss-on-dark"
              : "text-day",
        )}
      >
        {value}
      </dd>
      {sub && <dd className="text-[12px] leading-4 text-day-2">{sub}</dd>}
    </div>
  );
}

/* ------------------------------------------------------- recent purchases */
