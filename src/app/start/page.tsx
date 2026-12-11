"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, MagnifyingGlass, Plus, X } from "@phosphor-icons/react";
import { Shell } from "@/components/shell";
import { Logo } from "@/components/logo";
import { cx, Page, Tile } from "@/components/ui";
import { CARDS, cardName, CREDIT_LABEL, creditNeeded, fitsCredit, type Card, type Category } from "@/lib/catalog";
import { cardArt } from "@/lib/card-art";
import { useStore } from "@/lib/store";
import { bestCard, CAT_LABEL, CATS, money0, MODE_LABEL, pct, rateFor, WALLET, YEAR, type Cat, type Mode } from "@/lib/sample";

export default function AddCardPage() {
  return (
    <Shell>
      <AddCard />
    </Shell>
  );
}

/* ------------------------------------------------------------- the math */

/** Cents a point is worth, by program, at each way of using points. Cash back is always 1. */
const CENTS: Record<Card["currency"], Record<Mode, number>> = {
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

/** A year of your spending by category: January to November, scaled to twelve months. */
const YEAR_SPEND = (() => {
  const full = YEAR.filter((m) => !m.partial);
  return Object.fromEntries(CATS.map((c) => [c, (full.reduce((s, m) => s + m.byCat[c], 0) / full.length) * 12])) as Record<Cat, number>;
})();

/** Percent back a catalog card earns in one of the app's categories. */
function catalogRate(card: Card, cat: Cat, mode: Mode) {
  const x = Math.max(...FROM[cat].map((k) => card.rates[k] ?? card.base));
  return x * CENTS[card.currency][mode];
}

interface Fit {
  card: Card;
  /** Extra rewards a year, on the categories where it beats your cards. */
  extra: number;
  /** Extra minus the annual fee. */
  net: number;
  wins: { cat: Cat; rate: number; was: number }[];
}

function fitOf(card: Card, mode: Mode): Fit {
  const wins: Fit["wins"] = [];
  let extra = 0;
  for (const cat of CATS) {
    const rate = catalogRate(card, cat, mode);
    const was = rateFor(bestCard(cat, mode), cat, mode);
    if (rate > was + 0.01) {
      wins.push({ cat, rate, was });
      extra += (YEAR_SPEND[cat] * (rate - was)) / 100;
    }
  }
  wins.sort((a, b) => YEAR_SPEND[b.cat] * (b.rate - b.was) - YEAR_SPEND[a.cat] * (a.rate - a.was));
  return { card, extra, net: extra - card.annualFee, wins };
}

/* ---------------------------------------------------------------- the page */

type Filter = "all" | "nofee" | "cash" | "points";
const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All cards" },
  { value: "nofee", label: "No annual fee" },
  { value: "cash", label: "Cash back" },
  { value: "points", label: "Points and miles" },
];
const PAGE = 6;
const IN_WALLET = new Set(WALLET.map((c) => c.id));

function AddCard() {
  const { walletIds, toggleCard, mode, creditBand } = useStore();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [shown, setShown] = useState(PAGE);

  const fits = useMemo(() => {
    const n = q.trim().toLowerCase();
    return CARDS.filter((c) => !IN_WALLET.has(c.id))
      .filter((c) => !n || cardName(c).toLowerCase().includes(n))
      .filter((c) =>
        filter === "nofee" ? c.annualFee === 0 : filter === "cash" ? c.currency === "cash" : filter === "points" ? c.currency !== "cash" : true,
      )
      .map((c) => fitOf(c, mode))
      .sort((a, b) => b.net - a.net);
  }, [q, filter, mode]);

  const top = fits[0];
  const added = walletIds.filter((id) => !IN_WALLET.has(id)).length;

  return (
    <Page
      title="Add a card"
      sub={`Ranked by what each card would add to your rewards in a year, after its fee, at ${MODE_LABEL[mode].toLowerCase()} point values`}
      side={
        <Link
          href="/wallet"
          className="press inline-flex h-11 items-center gap-1.5 rounded-full bg-tile px-3.5 lg:h-9 text-[14px] text-ink shadow-[var(--shadow-tile)] hover:bg-sunk"
        >
          <ArrowLeft size={16} aria-hidden />
          Your cards
        </Link>
      }
    >
      <Tile span={12} bodyClassName="gap-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <label className="flex h-11 w-full items-center gap-2 rounded-[12px] bg-sunk px-3.5 shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.08)] focus-within:shadow-[inset_0_0_0_2px_var(--color-ink)] lg:max-w-sm">
            <MagnifyingGlass size={18} aria-hidden className="shrink-0 text-ink-3" />
            <span className="sr-only">Search cards</span>
            <input
              type="search"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setShown(PAGE);
              }}
              placeholder={`Search ${CARDS.length - IN_WALLET.size} cards`}
              className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-3"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="press -mr-2 inline-flex size-11 items-center justify-center rounded-full text-ink-3 hover:text-ink">
                <X size={14} aria-hidden />
              </button>
            )}
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter cards">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={filter === f.value}
                onClick={() => {
                  setFilter(f.value);
                  setShown(PAGE);
                }}
                className={cx(
                  "press h-11 shrink-0 rounded-full px-3.5 text-[14px] font-medium transition-colors lg:h-9 lg:text-[13px]",
                  filter === f.value ? "bg-ink text-paper" : "bg-sunk text-ink-2 shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.08)] hover:text-ink",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {top && top.net > 0 && !q && (
          <p className="text-[15px] text-ink">
            <span className="font-medium">{cardName(top.card)}</span> would add the most: about{" "}
            <span className="font-medium text-gain">{money0(top.net)} a year</span> after its fee, mostly on{" "}
            {top.wins
              .slice(0, 2)
              .map((w) => CAT_LABEL[w.cat].toLowerCase())
              .join(" and ")}
            .
          </p>
        )}
        {added > 0 && (
          <p className="text-[13px] text-ink-3">
            {added} {added === 1 ? "card" : "cards"} added and saved on this device. Home, Spending and Rewards keep showing the sample wallet until
            your own cards and purchases are connected.
          </p>
        )}

        {fits.length === 0 ? (
          <div className="rounded-[14px] bg-sunk p-6 text-center">
            <p className="text-[15px] text-ink">No card matches &ldquo;{q.trim()}&rdquo;</p>
            <button type="button" onClick={() => setQ("")} className="mt-2 text-[14px] font-medium text-ink underline underline-offset-4">
              Clear search
            </button>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {fits.slice(0, shown).map((f) => (
              <CardOption key={f.card.id} fit={f} on={walletIds.includes(f.card.id)} onToggle={() => toggleCard(f.card.id)} band={creditBand} mode={mode} />
            ))}
          </ul>
        )}

        {fits.length > shown && (
          <button
            type="button"
            onClick={() => setShown((n) => n + PAGE)}
            className="press mx-auto h-10 rounded-full bg-sunk px-5 text-[14px] font-medium text-ink shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.08)] hover:bg-well"
          >
            Show {Math.min(PAGE, fits.length - shown)} more of {fits.length - shown}
          </button>
        )}

        <p className="text-[12px] text-ink-3">
          Worked out from your last eleven months of spending against the best card you already have in each category. Bonus caps and sign-up
          offers aren&apos;t counted. Rates are from each issuer&apos;s published terms; check them before you apply.
        </p>
        <p className="-mt-3 text-[12px] text-ink-3">
          Each application can lower your credit score a little for a while, and rewards only pay off if you pay the full balance every month.
          Interest costs more than any card here earns.
        </p>
      </Tile>
    </Page>
  );
}

/* ------------------------------------------------------------- one card */

function CatalogArt({ card }: { card: Card }) {
  const src = cardArt(card.id);
  const [failed, setFailed] = useState(false);
  if (src && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- issuer card art at a fixed size
      <img
        src={src}
        alt={cardName(card)}
        loading="lazy"
        onError={() => setFailed(true)}
        className="aspect-[1.586] w-full rounded-[6%/9.5%] object-cover shadow-[var(--shadow-card)]"
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={cardName(card)}
      className={cx(
        "flex aspect-[1.586] w-full flex-col justify-between rounded-[6%/9.5%] p-4 shadow-[var(--shadow-card)]",
        card.ink === "light" ? "text-white" : "text-ink",
      )}
      style={{ background: card.plate }}
    >
      <span className="text-[13px] font-semibold">{card.issuer}</span>
      <span className="text-[15px] font-medium">{card.name}</span>
    </div>
  );
}

function CardOption({ fit, on, onToggle, band, mode }: { fit: Fit; on: boolean; onToggle: () => void; band: Parameters<typeof fitsCredit>[1]; mode: Mode }) {
  const { card } = fit;
  const reach = fitsCredit(card, band);
  return (
    <li className="flex flex-col gap-3 rounded-[18px] bg-sunk p-4 shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.06)] sm:gap-4">
      <div className="flex items-center gap-3 sm:flex-col sm:items-stretch sm:gap-4">
        <div className="w-24 shrink-0 sm:w-full">
          <CatalogArt card={card} />
        </div>
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <span className="hidden sm:block">
            <Logo name={card.issuer} size={28} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-medium leading-5 text-ink">{cardName(card)}</p>
            <p className="text-[12px] text-ink-3">{card.annualFee ? `${money0(card.annualFee)} a year` : "No annual fee"}</p>
          </div>
        </div>
      </div>

      <div>
        {fit.net > 0 ? (
          <p className="text-[15px] font-medium text-gain">Adds about {money0(fit.net)} a year</p>
        ) : fit.extra > 0 ? (
          <p className="text-[15px] font-medium text-ink-2">
            Earns {money0(fit.extra)} more, but the fee costs {money0(card.annualFee)}
          </p>
        ) : (
          <p className="text-[15px] font-medium text-ink-2">Your cards already beat it everywhere</p>
        )}
        {fit.wins.length > 0 && (
          <ul className="mt-2 flex flex-col gap-1">
            {fit.wins.slice(0, 3).map((w) => (
              <li key={w.cat} className="flex justify-between gap-3 text-[13px]">
                <span className="text-ink-2">{CAT_LABEL[w.cat]}</span>
                <span className="tabular-nums text-ink">
                  {pct(w.rate)} <span className="text-ink-3">vs {pct(w.was)} now</span>
                </span>
              </li>
            ))}
          </ul>
        )}
        {!reach && <p className="mt-2 text-[12px] text-ink-3">Usually needs {CREDIT_LABEL[creditNeeded(card)].toLowerCase()} credit</p>}
        <p className="sr-only">At {MODE_LABEL[mode].toLowerCase()} point values</p>
      </div>

      <button
        type="button"
        aria-pressed={on}
        onClick={onToggle}
        className={cx(
          "press mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-full text-[14px] font-medium transition-colors lg:h-10",
          on ? "bg-gain-soft text-gain" : "bg-tile text-ink shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.1)] hover:bg-well",
        )}
      >
        {on ? <Check size={16} weight="bold" aria-hidden /> : <Plus size={16} weight="bold" aria-hidden />}
        {on ? "In your cards" : "I have this card"}
      </button>
    </li>
  );
}
