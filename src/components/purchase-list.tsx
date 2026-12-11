"use client";

import Link from "next/link";
import { Logo } from "./logo";
import { CAT_LABEL, money, type Scored } from "@/lib/sample";

/**
 * Purchases as a list that works at any width: the place and when on the
 * left, the amount and what it earned or missed on the right. Missed rows
 * name the card that would have earned more.
 */
export function PurchaseList({ rows, showCard = true }: { rows: Scored[]; showCard?: boolean }) {
  return (
    <ul className="-mx-2 flex flex-col">
      {rows.map((r) => (
        <li key={r.id} className="flex items-start gap-3 rounded-[12px] px-2 py-2.5 [animation:rise_240ms_var(--ease-out)] hover:bg-sunk">
          <Logo name={r.merchant} cat={r.cat} size={36} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[14px] font-medium text-ink">{r.merchant}</span>
            <span className="block truncate text-[12px] text-ink-3">
              <span className="tabular-nums">Dec {r.day}</span> · {showCard ? r.card.short : CAT_LABEL[r.cat]}
            </span>
            {r.missed >= 0.005 && (
              <span className="block text-[12px] text-miss">
                {money(r.missed)} more on{" "}
                <Link href={`/card/${r.best.id}`} className="underline underline-offset-2 hover:text-ink">
                  {r.best.short}
                </Link>
              </span>
            )}
          </span>
          <span className="shrink-0 self-start text-right">
            <span className="block text-[14px] font-medium text-ink">{money(r.amount)}</span>
            <span className="block tabular-nums text-[12px] text-gain">+{money(r.earned)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
