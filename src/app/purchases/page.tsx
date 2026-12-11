"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CaretDown } from "@phosphor-icons/react";
import { Shell } from "@/components/shell";
import { PurchaseList } from "@/components/purchase-list";
import { cx, Page, Tile } from "@/components/ui";
import { CARD, CAT_LABEL, CATS, DECEMBER_SCORED, money, totals, WALLET, type Cat } from "@/lib/sample";

export default function PurchasesPage() {
  return (
    <Shell>
      <Suspense>
        <Purchases />
      </Suspense>
    </Shell>
  );
}

type Kind = "all" | "missed" | Cat;

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cx(
        "press h-8 shrink-0 rounded-full px-3 text-[13px] font-medium transition-colors",
        on ? "bg-ink text-paper" : "bg-sunk text-ink-2 shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.07)] hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

/** A native select for phones, where a wall of chips would push the list down. */
function Pick({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <label className="relative min-w-0 flex-1">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full appearance-none truncate rounded-[10px] bg-sunk pl-3 pr-8 text-[14px] font-medium text-ink shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.08)] outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--color-ink)]"
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
      <CaretDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-3" aria-hidden />
    </label>
  );
}

function Purchases() {
  // A card page links here with ?card=<id> to open on that card's purchases.
  const start = useSearchParams().get("card");
  const [card, setCard] = useState<string | null>(start && CARD[start] ? start : null);
  const [kind, setKind] = useState<Kind>("all");

  const onCard = DECEMBER_SCORED.filter((r) => !card || r.cardId === card);
  const rows = onCard.filter((r) => (kind === "all" ? true : kind === "missed" ? r.missed >= 0.005 : r.cat === kind));
  const t = totals(rows);
  const cats = CATS.filter((c) => onCard.some((r) => r.cat === c));
  const misses = rows.filter((r) => r.missed >= 0.005).length;

  return (
    <Page title="Purchases" sub="December, every card. Sample data">
      <Tile
        span={12}
        title={
          rows.length === 0
            ? "No purchases match"
            : `${rows.length} ${rows.length === 1 ? "purchase" : "purchases"}, ${money(t.earned)} earned${misses ? `, ${money(t.missed)} missed on ${misses}` : ""}`
        }
      >
        <div className="mb-3 flex gap-2 sm:hidden">
          <Pick
            label="Card"
            value={card ?? ""}
            onChange={(v) => { setCard(v || null); setKind("all"); }}
            options={[["", "All cards"], ...WALLET.map((c): [string, string] => [c.id, c.short])]}
          />
          <Pick
            label="Kind of purchase"
            value={kind}
            onChange={(v) => setKind(v as Kind)}
            options={[["all", "Everything"], ["missed", "Missed"], ...cats.map((c): [string, string] => [c, CAT_LABEL[c]])]}
          />
        </div>
        <div className="mb-3 hidden flex-col gap-2 sm:flex">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Card">
            <Chip on={!card} onClick={() => setCard(null)}>
              All cards
            </Chip>
            {WALLET.map((c) => (
              <Chip key={c.id} on={card === c.id} onClick={() => setCard(c.id)}>
                {c.short}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Kind of purchase">
            <Chip on={kind === "all"} onClick={() => setKind("all")}>
              Everything
            </Chip>
            <Chip on={kind === "missed"} onClick={() => setKind("missed")}>
              Missed
            </Chip>
            {cats.map((c) => (
              <Chip key={c} on={kind === c} onClick={() => setKind(c)}>
                {CAT_LABEL[c]}
              </Chip>
            ))}
          </div>
        </div>
        {rows.length > 0 ? (
          <PurchaseList rows={rows} />
        ) : (
          <p className="rounded-[14px] bg-sunk p-5 text-center text-[14px] text-ink-2">Nothing here. Try another card or kind.</p>
        )}
      </Tile>
    </Page>
  );
}
