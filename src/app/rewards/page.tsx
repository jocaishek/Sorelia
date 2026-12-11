"use client";

import Image from "next/image";
import { Shell } from "@/components/shell";
import { Logo } from "@/components/logo";
import { ShareButton } from "@/components/share";
import { cx, Num, Page, Segmented, Tile } from "@/components/ui";
import { MonthLine } from "@/components/charts";
import { useStore } from "@/lib/store";
import {
  count,
  MODE_HINT,
  MODE_LABEL,
  money,
  money0,
  PROGRAM,
  PROGRAMS,
  programValue,
  YEAR,
  type Mode,
  type ProgramInfo,
} from "@/lib/sample";

export default function RewardsPage() {
  return (
    <Shell>
      <Rewards />
    </Shell>
  );
}

const ISSUER: Record<ProgramInfo["key"], string> = { ur: "Chase", mr: "American Express", cash: "American Express", ty: "Citi" };

function Rewards() {
  // One saved setting for point values, shared with Settings and Add a card.
  const { mode, set } = useStore();
  const setMode = (m: Mode) => set({ mode: m });
  const values = PROGRAMS.map((p) => ({ p, value: programValue(p, mode) }));
  const total = values.reduce((s, v) => s + v.value, 0);
  const cashTotal = PROGRAMS.reduce((s, p) => s + programValue(p, "cash"), 0);
  const max = Math.max(...values.map((v) => v.value));

  const full = YEAR.filter((m) => !m.partial);
  const avg = full.reduce((s, m) => s + m.earned, 0) / full.length;
  const best = full.reduce((a, b) => (a.earned >= b.earned ? a : b));

  return (
    <Page
      title="Rewards"
      sub="What your points are worth today, and what they could become"
      side={
        <Segmented
          label="Value points as"
          value={mode}
          onChange={setMode}
          options={(["cash", "balanced", "travel"] as Mode[]).map((m) => ({ value: m, label: MODE_LABEL[m] }))}
        />
      }
    >
      <Tile dark span={7} label="What your points are worth" bodyClassName="gap-7">
        <ShareButton
          dark
          className="absolute right-5 top-5 lg:right-6 lg:top-6"
          story={{
            label: "My card rewards are worth",
            value: money0(total),
            detail: `${count(PROGRAMS.reduce((n, p) => n + (p.unit === "pts" ? p.balance : 0), 0))} points and ${money0(PROGRAMS.reduce((n, p) => n + (p.unit === "$" ? p.balance : 0), 0))} cash back, at ${MODE_LABEL[mode].toLowerCase()} value`,
            rows: [
              { label: "Points", value: count(PROGRAMS.reduce((n, p) => n + (p.unit === "pts" ? p.balance : 0), 0)) },
              { label: "Cash back", value: money0(PROGRAMS.reduce((n, p) => n + (p.unit === "$" ? p.balance : 0), 0)) },
              { label: "Valued as", value: MODE_LABEL[mode], sun: true },
            ],
            text: `My card rewards are worth ${money0(total)} right now, valued at ${MODE_LABEL[mode].toLowerCase()} rates.`,
            file: "sorelia-rewards",
          }}
        />
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <p className="text-[14px] text-day-2">Your points are worth</p>
            <p className="mt-3 text-[56px] text-day lg:text-[64px]">
              <Num value={total} format={money0} className="figure" />
            </p>
          </div>
          <p className="max-w-[16rem] pb-2 text-[13px] leading-5 text-day-2">
            {MODE_HINT[mode]}.{" "}
            {mode !== "cash" && (
              <span className="text-day">
                {money0(total - cashTotal)} more than cashing out
              </span>
            )}
          </p>
        </div>

        <ul className="flex flex-col">
          {values.map(({ p, value }) => (
            <li key={p.key} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 border-t border-frame-3 py-3.5">
              <Logo name={ISSUER[p.key]} size={36} />
              <div className="min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                  <span className="text-[15px] font-medium leading-5 text-day">{p.name}</span>
                  <span className="text-[13px] tabular-nums text-day-2 sm:shrink-0">
                    {p.unit === "$" ? `${money(p.balance)} cash back` : `${count(p.balance)} pts`}
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-frame-3" aria-hidden>
                  <div
                    className="h-full rounded-full bg-sol transition-[width] duration-500 ease-[var(--ease-out)]"
                    style={{ width: `${(value / max) * 100}%` }}
                  />
                </div>
              </div>
              <span className="w-16 text-right text-[16px] font-medium text-day sm:w-24">
                <Num value={value} format={money0} />
              </span>
            </li>
          ))}
        </ul>
      </Tile>

      <Tile span={5} title={`About ${money0(avg)} earned a month. ${best.long} was the best`}>
        <MonthLine
          values={full.map((m) => m.earned)}
          labels={full.map((m) => m.label)}
          format={money}
          formatAxis={money0}
          initial={best.index}
          height={250}
        />
        <p className="mt-auto pt-4 text-[13px] text-ink-3">January to November, cash back and points at the balanced value.</p>
      </Tile>

      <PointsBuy />
    </Page>
  );
}

/* ----------------------------------------------------- what points buy */

/**
 * Real trips from New York (where the sample spending happens), priced at a
 * typical round-trip economy fare. Rough figures, not quotes; photos are from
 * Wikimedia Commons under the licenses listed in CREDITS.
 */
const TRIPS = [
  { city: "Miami", place: "A lifeguard stand on South Beach", fare: 260, img: "/places/miami.jpg", pos: "45% 50%" },
  { city: "San Juan", place: "Umbrellas over Calle Fortaleza, Old San Juan", fare: 320, img: "/places/sanjuan.jpg", pos: "50% 40%" },
  { city: "Los Angeles", place: "Downtown at sunset, Mount Baldy behind", fare: 380, img: "/places/la.jpg", pos: "50% 50%" },
  { city: "London", place: "Tower Bridge", fare: 750, img: "/places/london.jpg", pos: "50% 50%" },
  { city: "Tokyo", place: "Tokyo Tower", fare: 1250, img: "/places/tokyo.jpg", pos: "50% 50%" },
];

const CREDITS = [
  { who: "Radomianin", license: "CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Lifeguard_stand,_Miami_Beach.jpg" },
  { who: "Jorge Rodriguez", license: "CC BY 2.0", href: "https://commons.wikimedia.org/wiki/File:Calle_Fortaleza_with_umbrellas_in_Old_San_Juan,_Puerto_Rico.jpg" },
  { who: "Alek Leckszas", license: "CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Los_Angeles_with_Mount_Baldy.jpg" },
  { who: "Colin", license: "CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Tower_Bridge_from_Shad_Thames.jpg" },
  { who: "David Kernan", license: "CC BY 4.0", href: "https://commons.wikimedia.org/wiki/File:Tokyo_Tower,_Minato_City.jpg" },
];

/** What a Chase point is worth each way, best first. Since Chase's Points Boost
 *  change, newly earned points are 1¢ in Chase Travel, up to 1.5¢ on picks. */
const USES = [
  { name: "Move them to an airline", cents: 1.7, note: "Like United or Southwest. Most value, takes planning" },
  { name: "Chase Travel, Points Boost picks", cents: 1.5, note: "Selected flights and hotels only" },
  { name: "Chase Travel or cash back", cents: 1, note: "Any booking, or money off your bill" },
];

function PointsBuy() {
  const p = PROGRAM.ur;
  const have = p.balance;
  const topUse = USES[0].cents;
  const best = (have * topUse) / 100;
  const floor = have / 100;

  return (
    <Tile span={12} label="Where your Chase points could take you">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <div>
          <p className="text-[14px] text-ink-2">Your {count(have)} {p.name} points</p>
          <p className="mt-2 text-[40px] leading-none text-ink">
            <span className="figure">{money0(floor)} to {money0(best)}</span>
          </p>
          <p className="mt-2 text-[14px] text-ink-2">You add about {count(p.pace)} a month</p>
        </div>
        <p className="max-w-[22rem] text-[13px] leading-5 text-ink-3">
          Round trips from New York at typical economy fares, paid with points in Chase Travel at 1¢ each. Each trip on its own.
        </p>
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {TRIPS.map((t) => {
          const need = t.fare * 100;
          const short = need - have;
          const months = Math.ceil(short / p.pace);
          return (
            <li key={t.city} className="flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-sunk">
                <Image src={t.img} alt={`${t.city}: ${t.place}`} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" className="object-cover" style={{ objectPosition: t.pos }} />
              </div>
              <p className="mt-3 text-[15px] font-medium leading-5 text-ink">{t.city}</p>
              <p className="text-[13px] leading-5 text-ink-3">About {money0(t.fare)} · {count(need)} pts</p>
              {short <= 0 ? (
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
                  <span className="size-2 rounded-full bg-sol" aria-hidden />
                  You have enough
                </p>
              ) : (
                <p className="mt-1.5 text-[13px] text-ink-2">
                  {count(short)} more · about {months} {months === 1 ? "month" : "months"}
                </p>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-[12px] leading-5 text-ink-3">
        Fares are rough and change by date. Photos via Wikimedia Commons:{" "}
        {CREDITS.map((c, i) => (
          <span key={c.who}>
            <a href={c.href} target="_blank" rel="noreferrer" className="underline decoration-ink/20 underline-offset-2 hover:text-ink-2">
              {c.who}
            </a>{" "}
            ({c.license}){i < CREDITS.length - 1 ? ", " : ""}
          </span>
        ))}
      </p>

      <div className="mt-8 border-t border-ink/5 pt-6">
        <p className="mb-2 text-[13px] text-ink-2">Three ways to use them</p>
        <ul className="flex flex-col">
          {USES.map((u) => {
            const value = (have * u.cents) / 100;
            const top = u.cents === topUse;
            return (
              <li key={u.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-t border-ink/5 py-3 first:border-t-0 sm:grid-cols-[minmax(0,1fr)_10rem_5rem]">
                <span className="min-w-0">
                  <span className="block text-[14px] font-medium text-ink">{u.name}</span>
                  <span className="block text-[13px] text-ink-3">
                    {u.cents}¢ a point · {u.note}
                  </span>
                </span>
                <span className="order-last col-span-2 h-1.5 overflow-hidden rounded-full bg-sunk sm:order-none sm:col-span-1" aria-hidden>
                  <span className={cx("block h-full rounded-full", top ? "bg-sol" : "bg-ink/70")} style={{ width: `${(u.cents / topUse) * 100}%` }} />
                </span>
                <span className="text-right text-[14px] font-medium tabular-nums text-ink">{money0(value)}</span>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 text-[12px] text-ink-3">Each way has its own rate, so these don&apos;t move with the switch above. Airline values vary a lot by route.</p>
      </div>
    </Tile>
  );
}
