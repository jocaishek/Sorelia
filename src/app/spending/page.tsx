"use client";

import { useMemo, useState } from "react";
import { Shell } from "@/components/shell";
import { PurchaseList } from "@/components/purchase-list";
import { ShareButton } from "@/components/share";
import { Delta, Dot, More, Num, Page, Tile } from "@/components/ui";
import { MonthBars, ShareBar } from "@/components/charts";
import {
  CAT_COLOR,
  CAT_LABEL,
  CATS,
  cumulativeNovember,
  DECEMBER_SCORED,
  money,
  money0,
  moneyK,
  pct,
  TODAY,
  YEAR,
  type Cat,
  type MonthSummary,
} from "@/lib/sample";

export default function SpendingPage() {
  return (
    <Shell>
      <Spending />
    </Shell>
  );
}

const NOV_SAME_DAYS = cumulativeNovember()[TODAY.day - 1];

function Spending() {
  const [sel, setSel] = useState(10);
  const month = YEAR[sel];
  const prev = sel > 0 ? YEAR[sel - 1] : undefined;

  const bars = YEAR.map((m) => ({
    key: m.label,
    label: m.label,
    value: m.spent,
    partial: m.partial,
    aria: `${m.long}${m.partial ? " so far" : ""}: ${money(m.spent)}`,
  }));

  const yearSpent = YEAR.reduce((s, m) => s + m.spent, 0);
  const fullMonths = YEAR.filter((m) => !m.partial);
  const usualMonth =
    fullMonths.reduce((s, m) => s + m.spent, 0) / fullMonths.length;

  return (
    <Page title="Spending" sub="All four cards, January to today">
      <MonthHero
        month={month}
        prev={prev}
        chart={
          <>
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[14px] text-day-2">
                {money0(yearSpent)} spent this year
              </p>
              <p className="hidden text-[13px] text-day-3 sm:block">
                Tap a month
              </p>
            </div>
            <div className="mt-6">
              <MonthBars
                dark
                data={bars}
                selected={sel}
                onSelect={setSel}
                format={money0}
                formatAxis={moneyK}
                avg={usualMonth}
                height={240}
              />
            </div>
            <p className="mt-3 text-[12px] text-day-3">
              Dashed line: your average month, {money0(usualMonth)}. December is
              the first {TODAY.day} days.
            </p>
          </>
        }
      />

      <WhereItWent month={month} />

      <Purchases />
    </Page>
  );
}

/** The month by category: the six biggest, then the rest together, so at most seven colours. */
function shareRows(month: MonthSummary) {
  const sorted = CATS.filter((c) => c !== "other")
    .map((cat) => ({ cat, value: month.byCat[cat] }))
    .filter((r) => r.value > 0)
    .sort((a, b) => b.value - a.value);
  const keep = sorted.slice(0, 6);
  const others =
    sorted.slice(6).reduce((sum, r) => sum + r.value, 0) + month.byCat.other;
  return others > 0 ? [...keep, { cat: "other" as Cat, value: others }] : keep;
}

/* --------------------------------------------------------------- the hero */

/**
 * The month's number and the whole year's bars in one dark tile, the way
 * trading apps put a balance right above its chart: pick a bar and the
 * number changes with it.
 */
function MonthHero({
  month,
  prev,
  chart,
}: {
  month: MonthSummary;
  prev?: MonthSummary;
  chart: React.ReactNode;
}) {
  const value = month.spent;
  // December is compared with the same days of November, never a whole month.
  const against = month.partial ? NOV_SAME_DAYS : prev?.spent;
  const diff = against !== undefined ? value - against : 0;
  const share = against ? Math.abs(diff / against) * 100 : 0;
  const rows = shareRows(month);
  const back = (month.earned / month.spent) * 100;

  return (
    <Tile dark span={12} label={`${month.long} summary`}>
      <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
        <div className="flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between gap-4">
              <p className="text-[14px] text-day-2">
                Spent in {month.long}
                {month.partial ? " so far" : ""}
              </p>
              <ShareButton
                dark
                icon
                className="-my-2 -mr-2"
                story={{
                  label: `Earned back in ${month.long}${month.partial ? " so far" : ""}`,
                  value: `+${money(month.earned)}`,
                  detail: `${pct(back)} back on ${money(value)} spent`,
                  rows: [
                    { label: "Back", value: pct(back), sun: true },
                    { label: "Spent", value: money0(value) },
                    ...(rows[0]
                      ? [{ label: "Most on", value: CAT_LABEL[rows[0].cat] }]
                      : []),
                  ],
                  text: `My cards paid me back ${money(month.earned)} in ${month.long}, ${pct(back)} of what I spent.`,
                  file: `sorelia-${month.long.toLowerCase()}`,
                }}
              />
            </div>
            <p className="mt-2 text-[52px] leading-none text-day">
              <Num value={value} format={money} className="figure" cents />
            </p>
            {against !== undefined && (
              <div className="mt-4">
                <Delta
                  dark
                  value={diff}
                  good={diff <= 0}
                  text={pct(share, 0)}
                  vs={
                    month.partial
                      ? "vs the same days in November"
                      : `vs ${prev?.long}`
                  }
                />
              </div>
            )}
          </div>

          {/* What the cards paid back on it, the reason this app exists,
              set on a block of sun like a trader's result card. */}
          <div className="flex items-center gap-3">
            <span className="bg-sol px-2.5 py-1 text-[22px] font-medium leading-none tracking-[-0.02em] text-[#141517] tabular-nums">
              +{money(month.earned)}
            </span>
            <span className="flex flex-col text-[13px] leading-[1.3]">
              <span className="text-day">earned back</span>
              <span className="text-day-3 tabular-nums">{pct(back)} of spending</span>
            </span>
          </div>

          {/* Where it went, in the category colours, biggest first. */}
          <div>
            <ShareBar
              height={12}
              parts={rows.map((r) => ({
                key: r.cat,
                value: r.value,
                color: CAT_COLOR[r.cat],
                label: CAT_LABEL[r.cat],
              }))}
            />
            <ul className="mt-3 flex flex-col gap-2">
              {rows.slice(0, 3).map((r) => (
                <li
                  key={r.cat}
                  className="flex items-center gap-2.5 text-[13px]"
                >
                  <Dot cat={r.cat} />
                  <span className="min-w-0 flex-1 truncate text-day-2">
                    {CAT_LABEL[r.cat]}
                  </span>
                  <span className="font-medium text-day tabular-nums">
                    {money0(r.value)}
                  </span>
                  <span className="w-9 text-right text-[12px] text-day-3 tabular-nums">
                    {pct((r.value / month.spent) * 100, 0)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="min-w-0 border-t border-frame-3 pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0 lg:pl-12">
          {chart}
        </div>
      </div>
    </Tile>
  );
}

/* ---------------------------------------------------------- where it went */

function WhereItWent({ month }: { month: MonthSummary }) {
  const rows = useMemo(() => shareRows(month), [month]);
  const max = rows[0]?.value ?? 1;
  const lead = rows[0];
  return (
    <Tile
      span={7}
      title={
        lead
          ? `${CAT_LABEL[lead.cat]} took ${pct((lead.value / month.spent) * 100, 0)} of ${month.long}`
          : "Where it went"
      }
    >
      {/* Beside the purchases on wide screens, the rows spread to the
          same height, so neither tile ends in an empty band. */}
      <ul className="flex flex-1 flex-col justify-between">
        {rows.map((r) => (
          <li
            key={r.cat}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-2 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)_auto]"
          >
            <span className="flex min-w-0 items-center gap-2.5 text-[14px] text-ink">
              <Dot cat={r.cat} />
              <span className="truncate">{CAT_LABEL[r.cat]}</span>
            </span>
            <span
              className="order-last col-span-2 h-1.5 overflow-hidden rounded-full bg-sunk sm:order-none sm:col-span-1"
              aria-hidden
            >
              <span
                className="block h-full rounded-full bg-ink/80 transition-[width] duration-500 ease-[var(--ease-out)]"
                style={{ width: `${(r.value / max) * 100}%` }}
              />
            </span>
            <span className="w-28 text-right text-[14px]">
              <span className="font-medium text-ink">{money0(r.value)}</span>
              <span className="ml-2 tabular-nums text-[12px] text-ink-3">
                {pct((r.value / month.spent) * 100, 0)}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </Tile>
  );
}

/* -------------------------------------------------------------- purchases */

function Purchases() {
  const latest = DECEMBER_SCORED.slice(0, 5);
  return (
    <Tile
      span={5}
      title="Latest purchases"
      action={<More href="/purchases">All {DECEMBER_SCORED.length}</More>}
    >
      <PurchaseList rows={latest} />
    </Tile>
  );
}
