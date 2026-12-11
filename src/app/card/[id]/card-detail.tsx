"use client";

import Link from "next/link";
import { ArrowLeft, Check, Warning } from "@phosphor-icons/react";
import { Logo } from "@/components/logo";
import { PurchaseList } from "@/components/purchase-list";
import { FeeMath, VerdictPill } from "@/components/fee-math";
import { CardArt, cx, Delta, More, Num, Page, Tile } from "@/components/ui";
import {
  bestCard,
  CARD,
  CAT_LABEL,
  CATS,
  CREDITS,
  cardYear,
  DECEMBER_SCORED,
  feeCheck,
  money,
  money0,
  pct,
  rateFor,
  TERMS,
  WALLET,
  type WalletCard,
} from "@/lib/sample";

/** "dining", "dining and groceries", "dining, groceries and gas" */
function list(words: string[]) {
  if (words.length < 2) return words.join("");
  return `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`;
}

/** Every category, this card's rate in it, and the wallet's best card there. */
function ratesOf(card: WalletCard) {
  return CATS.map((cat) => {
    const rate = rateFor(card, cat);
    const best = bestCard(cat);
    const bestRate = rateFor(best, cat);
    return { cat, rate, best, bestRate, isBest: rate >= bestRate - 1e-9 };
  }).sort((a, b) => b.rate - a.rate || CATS.indexOf(a.cat) - CATS.indexOf(b.cat));
}

/** The highest rate any card in the wallet earns anywhere, so bars share one scale. */
const TOP_RATE = Math.max(...WALLET.flatMap((c) => CATS.map((cat) => rateFor(c, cat))));

export function CardDetail({ id }: { id: string }) {
  const card = CARD[id];
  const credits = CREDITS.filter((c) => c.cardId === id);
  const hasFee = card.fee > 0;

  return (
    <Page
      title={card.name}
      sub={
        <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
          <Logo name={card.issuer} size={20} />
          {card.issuer}
          {card.network !== card.issuer && (
            <>
              {" · "}
              <Logo name={card.network} size={20} />
              {card.network}
            </>
          )}{" "}
          · <span className="tabular-nums text-[14px]">•••• {card.last4}</span> ·{" "}
          {hasFee ? `${money0(card.fee)} a year` : "No annual fee"}
        </span>
      }
      side={
        <Link
          href="/wallet"
          className="press inline-flex h-9 items-center gap-1.5 rounded-full bg-tile px-3.5 text-[14px] text-ink shadow-[var(--shadow-tile)] hover:bg-sunk"
        >
          <ArrowLeft size={16} aria-hidden />
          All cards
        </Link>
      }
    >
      {/* The card and its pros and cons come first; the numbers follow. */}
      <Year card={card} />
      <Terms card={card} />
      <WhereItEarns card={card} />
      <Purchases card={card} />
      {credits.length > 0 && <Credits card={card} span={hasFee ? 7 : 12} />}
      {hasFee && <Fee card={card} span={credits.length > 0 ? 5 : 12} />}
    </Page>
  );
}

/* ------------------------------------------------------- the year, dark */

function Year({ card }: { card: WalletCard }) {
  const y = cardYear(card);
  const overPlain = y.earned - y.spent * 0.02;
  return (
    <Tile
      dark
      span={4}
      label={`${card.short}: the last 12 months`}
      bodyClassName="gap-6 sm:grid sm:grid-cols-2 sm:items-center sm:gap-8 lg:flex lg:items-stretch lg:gap-6"
    >
      <CardArt card={card} priority className="max-w-[340px]" />
      {/* One block: label, figure, then what it's out of. On wide screens the
          tile sits beside the pros and cons, so the block drops to the bottom
          and lines up with the end of that table. */}
      <div className="lg:mt-auto">
        <p className="text-[14px] text-day-2">Earned you in the last 12 months</p>
        <p className="mt-2 text-[48px] leading-none text-day sm:text-[56px]">
          <Num value={y.earned} format={money0} className="figure" />
        </p>
        <p className="mt-3 text-[14px] text-day-2">
          On {money0(y.spent)} spent · {pct((y.earned / y.spent) * 100)} back
        </p>
        <div className="mt-4 border-t border-day/10 pt-4">
          {Math.abs(overPlain) < 1 ? (
            <span className="text-[13px] text-day-3">The same as any no-fee 2% card on that spending</span>
          ) : (
            <Delta dark value={overPlain} text={money0(Math.abs(overPlain))} vs="vs a no-fee 2% card on the same spending" />
          )}
        </div>
      </div>
    </Tile>
  );
}

/* -------------------------------------------------------- where it earns */

function WhereItEarns({ card }: { card: WalletCard }) {
  const rows = ratesOf(card);
  const wins = rows.filter((r) => r.isBest).map((r) => CAT_LABEL[r.cat].toLowerCase());
  const title = wins.length ? `Use it for ${list(wins)}` : "Another card in your wallet earns more everywhere";
  return (
    <Tile span={7} title={title}>
      <ul className="flex flex-col">
        {rows.map((r) => (
          <li key={r.cat} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 border-t border-ink/5 py-2.5 sm:grid-cols-[8.5rem_minmax(0,1fr)_3.5rem_11rem] sm:gap-3">
            <span className="truncate text-[14px] text-ink">{CAT_LABEL[r.cat]}</span>
            <span className="hidden h-2 overflow-hidden rounded-full bg-well sm:block" aria-hidden>
              <span
                className="block h-full rounded-full"
                style={{ width: `${(r.rate / TOP_RATE) * 100}%`, background: r.isBest ? "var(--color-sol)" : "var(--color-stone)" }}
              />
            </span>
            <span className="col-start-2 row-span-2 row-start-1 text-right tabular-nums text-[13px] text-ink sm:col-start-auto sm:row-span-1 sm:row-start-auto">{pct(r.rate)}</span>
            <span className="text-[12px] sm:text-right">
              {r.isBest ? (
                <span className="inline-flex h-5 items-center rounded-full bg-sol-soft px-2 font-medium text-sol-deep sm:h-6 sm:px-2.5">Use this card</span>
              ) : (
                <Link href={`/card/${r.best.id}`} className="text-ink-3 hover:text-ink hover:underline hover:underline-offset-4">
                  Use {r.best.short}, {pct(r.bestRate)}
                </Link>
              )}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-auto pt-4 text-[12px] text-ink-3">Percent back at a middle point value, compared across the cards in your wallet. Points are worth more when you book travel with them.</p>
    </Tile>
  );
}

/* ------------------------------------------------------- good and watch */

function Terms({ card }: { card: WalletCard }) {
  const t = TERMS[card.id];
  const rows = Math.max(t.good.length, t.watch.length);
  const good = (g: string) => (
    <span className="flex gap-3 text-[14px] leading-5 text-ink">
      <span className="mt-px inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-gain-soft text-gain" aria-hidden>
        <Check size={12} weight="bold" />
      </span>
      {g}
    </span>
  );
  const watch = (w: string) => (
    <span className="flex gap-3 text-[14px] leading-5 text-ink">
      <span className="mt-px inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-sol-soft text-sol-deep" aria-hidden>
        <Warning size={11} weight="bold" />
      </span>
      {w}
    </span>
  );
  return (
    <Tile span={8} label="Good and watch out">
      {/* Wider screens: one table, the good on the left and the catches on the right. */}
      <table className="hidden w-full table-fixed border-collapse sm:table">
        <thead>
          <tr>
            <th scope="col" className="pb-3 pr-6 text-left text-[16px] font-medium text-ink">What it&apos;s good at</th>
            <th scope="col" className="border-l border-ink/10 pb-3 pl-6 text-left text-[16px] font-medium text-ink">What to watch out for</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }, (_, i) => (
            <tr key={i} className="border-t border-ink/10">
              <td className="py-3 pr-6 align-top">{t.good[i] && good(t.good[i])}</td>
              <td className="border-l border-ink/10 py-3 pl-6 align-top">{t.watch[i] && watch(t.watch[i])}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Phones: the same two lists, one under the other in the same box. */}
      <div className="flex flex-col gap-6 sm:hidden">
        {[
          { title: "What it's good at", items: t.good, row: good },
          { title: "What to watch out for", items: t.watch, row: watch },
        ].map((part) => (
          <div key={part.title}>
            <h2 className="text-[16px] font-medium text-ink">{part.title}</h2>
            <ul className="mt-2 flex flex-col">
              {part.items.map((x) => (
                <li key={x} className="border-t border-ink/10 py-3">
                  {part.row(x)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-auto pt-5 text-[12px] text-ink-3">
        From {card.issuer}&apos;s published terms, checked {t.checked}. Terms change, so confirm with {card.issuer} before you rely on them.
      </p>
    </Tile>
  );
}

/* ---------------------------------------------------------------- credits */

function Credits({ card, span }: { card: WalletCard; span: 7 | 12 }) {
  const list = CREDITS.filter((c) => c.cardId === card.id).sort((a, b) => a.daysLeft - b.daysLeft || b.amount - b.used - (a.amount - a.used));
  const total = list.reduce((s, c) => s + c.amount, 0);
  const left = list.reduce((s, c) => s + c.amount - c.used, 0);
  return (
    <Tile span={span} title={left > 0 ? `${money(left)} of ${money(total)} in credits still to use` : "Every credit used this period"}>
      <ul className="flex flex-col">
        {list.map((c) => {
          const done = c.used >= c.amount;
          return (
            <li key={c.id} className="flex items-center gap-3 border-t border-ink/5 py-3">
              <Logo name={c.name} size={36} />
              <span className="min-w-0 flex-1">
                <span className={cx("block text-[14px] font-medium leading-5", done ? "text-ink-3" : "text-ink")}>{c.name}</span>
                <span className="block truncate text-[12px] text-ink-3">
                  {money(c.amount)} · {c.period}
                </span>
              </span>
              <span className="hidden w-24 sm:block" aria-hidden>
                <span className="block h-1.5 overflow-hidden rounded-full bg-well">
                  <span className="block h-full rounded-full bg-ink" style={{ width: `${(c.used / c.amount) * 100}%` }} />
                </span>
              </span>
              <span className="w-28 shrink-0 text-right">
                {done ? (
                  <span className="block text-[14px] font-medium text-gain">Used</span>
                ) : (
                  <span className="block text-[14px] font-medium text-ink">{money(c.amount - c.used)} left</span>
                )}
                <span className="block tabular-nums text-[12px] text-ink-3">{done ? money(c.amount) : `${c.daysLeft} days left`}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </Tile>
  );
}

/* -------------------------------------------------------------------- fee */

function Fee({ card, span }: { card: WalletCard; span: 5 | 12 }) {
  const f = feeCheck(card);
  const title =
    f.net >= 0 ? `The ${money0(card.fee)} fee paid for itself, ${money0(f.net)} to spare` : `The fee cost ${money0(-f.net)} more than it gave back`;
  return (
    <Tile span={span} title={title} action={<VerdictPill verdict={f.verdict} />}>
      <FeeMath f={f} />
      <p className="mt-auto pt-5 text-[12px] text-ink-3">
        Twelve months to November 30, against a no-fee card earning 2% on the same {money0(f.spentOnIt)}.
      </p>
    </Tile>
  );
}

/* -------------------------------------------------------------- purchases */

function Purchases({ card }: { card: WalletCard }) {
  const rows = DECEMBER_SCORED.filter((p) => p.cardId === card.id);
  const missed = rows.reduce((s, p) => s + p.missed, 0);
  const misses = rows.filter((p) => p.missed >= 0.005).length;
  const title = !rows.length
    ? "Nothing on this card yet in December"
    : misses
      ? `${money(missed)} missed on ${misses} of ${rows.length} December purchases`
      : `All ${rows.length} December purchases were on the right card`;
  return (
    <Tile span={5} title={title} action={<More href={`/purchases?card=${card.id}`}>All on this card</More>}>
      {rows.length > 0 && <PurchaseList rows={rows.slice(0, 4)} showCard={false} />}
    </Tile>
  );
}
