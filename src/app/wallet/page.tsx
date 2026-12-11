"use client";

import Link from "next/link";
import { Plus } from "@phosphor-icons/react";
import { Shell } from "@/components/shell";
import { Logo } from "@/components/logo";
import { FeeMath, VerdictPill } from "@/components/fee-math";
import { CardArt, cx, Page, Tile } from "@/components/ui";
import {
  CARD,
  CREDITS,
  creditsLeft,
  FEE_CHECKS,
  money,
  money0,
  WALLET,
} from "@/lib/sample";

export default function WalletPage() {
  return (
    <Shell>
      <Wallet />
    </Shell>
  );
}

const FEES = WALLET.reduce((s, c) => s + c.fee, 0);

function Wallet() {
  return (
    <Page
      title="Cards"
      sub={`${WALLET.length} cards, ${money0(FEES)} a year in annual fees`}
      side={
        <Link href="/start" className="press inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-[14px] font-medium text-paper hover:bg-ink/85">
          <Plus size={16} weight="bold" aria-hidden />
          Add a card
        </Link>
      }
    >
      <Tile span={12} title="Your cards" action={<span className="pt-1 text-[13px] text-ink-3">Open one for its pros and cons</span>}>
        <ul className="grid grid-cols-1 gap-y-4 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-7 md:grid-cols-3 xl:grid-cols-5">
          {WALLET.map((c) => (
            <li key={c.id}>
              <Link href={`/card/${c.id}`} className="group flex w-full items-center gap-4 outline-none sm:block">
                <span className="block w-28 shrink-0 rounded-[14px] transition-transform duration-200 ease-[var(--ease-out)] group-active:scale-[0.98] group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-ink sm:w-full [@media(hover:hover)]:group-hover:-translate-y-1">
                  <CardArt card={c} priority />
                </span>
                <span className="min-w-0 flex-1 sm:mt-4 sm:block">
                  <span className="flex items-center gap-2">
                    <Logo name={c.issuer} size={22} />
                    <span className="truncate text-[15px] font-medium leading-5 text-ink group-hover:underline group-hover:underline-offset-4">{c.short}</span>
                  </span>
                  <span className="mt-1 block text-[12px] text-ink-3">
                    <span className="tabular-nums">•••• {c.last4}</span> · {c.fee ? `${money0(c.fee)} a year` : "No annual fee"}
                  </span>
                  <span className="mt-1 block text-[13px] text-ink-2">Best for {c.bestFor.toLowerCase()}</span>
                </span>
              </Link>
            </li>
          ))}
          <li className="hidden sm:block">
            <Link
              href="/start"
              className="press flex h-14 w-full items-center justify-center gap-2 rounded-[14px] border-[1.5px] border-dashed border-ink/20 text-[14px] font-medium text-ink-2 hover:border-ink/40 hover:text-ink sm:aspect-[1.586] sm:h-auto sm:flex-col"
            >
              <Plus size={20} aria-hidden />
              Add a card
            </Link>
          </li>
        </ul>
      </Tile>

      <Credits />

      <FeeChecks />

    </Page>
  );
}

/* ---------------------------------------------------------------- credits */

function Credits() {
  const left = creditsLeft();
  const total = CREDITS.reduce((s, c) => s + c.amount, 0);
  const used = total - left;
  return (
    <Tile span={7} title={`${money(left)} of ${money(total)} in credits still to use`}>
      <div className="mb-5 flex h-2 overflow-hidden rounded-full bg-well" aria-hidden>
        <div className="h-full rounded-full bg-ink" style={{ width: `${(used / total) * 100}%` }} />
      </div>
      <ul className="flex flex-col">
        {[...CREDITS]
          .sort((a, b) => a.daysLeft - b.daysLeft || b.amount - b.used - (a.amount - a.used))
          .map((c) => {
            const card = CARD[c.cardId];
            const done = c.used >= c.amount;
            return (
              <li key={c.id} className="flex items-center gap-3 border-t border-ink/5 py-3">
                <Logo name={c.name} size={36} />
                <span className="min-w-0 flex-1">
                  <span className={cx("block text-[14px] font-medium leading-5", done ? "text-ink-3" : "text-ink")}>{c.name}</span>
                  <span className="block line-clamp-2 text-[12px] text-ink-3">
                    {card.short} · {c.period}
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
                  <span className="block tabular-nums text-[12px] text-ink-3">{done ? `${money(c.amount)}` : `${c.daysLeft} days left`}</span>
                </span>
              </li>
            );
          })}
      </ul>
    </Tile>
  );
}

/* ----------------------------------------------------------- fee checks */

function FeeChecks() {
  const sorted = [...FEE_CHECKS].sort((a, b) => b.net - a.net);
  return (
    <Tile span={5} title="Is each annual fee worth it?">
      <ul className="flex flex-col gap-3">
        {sorted.map((f) => (
          <li key={f.card.id} className="rounded-[16px] bg-sunk p-4">
            <div className="flex items-center gap-3">
              <span className="w-[52px] shrink-0">
                <CardArt card={f.card} className="shadow-[0_1px_2px_rgb(var(--hair)/0.2)]" />
              </span>
              <Link href={`/card/${f.card.id}`} className="min-w-0 flex-1 text-[14px] font-medium text-ink hover:underline hover:underline-offset-4">{f.card.short}</Link>
              <VerdictPill verdict={f.verdict} />
            </div>
            <div className="mt-3">
              <FeeMath f={f} />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-auto pt-4 text-[12px] leading-5 text-ink-3">Twelve months to November 30, on what you spent with each card.</p>
    </Tile>
  );
}
