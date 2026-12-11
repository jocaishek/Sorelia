import { money0, type FeeCheck } from "@/lib/sample";
import { cx } from "./ui";

export const VERDICT: Record<FeeCheck["verdict"], { label: string; cls: string }> = {
  keep: { label: "Worth it", cls: "bg-gain-soft text-gain" },
  close: { label: "Close call", cls: "bg-sol-soft text-sol-deep" },
  review: { label: "Costs you", cls: "bg-miss-soft text-miss" },
};

export function VerdictPill({ verdict }: { verdict: FeeCheck["verdict"] }) {
  return <span className={cx("shrink-0 rounded-full px-2.5 py-1 text-[12px] font-medium", VERDICT[verdict].cls)}>{VERDICT[verdict].label}</span>;
}

/** The fee math, one line each with its operator, so the verdict can be checked. */
export function FeeMath({ f }: { f: FeeCheck }) {
  return (
    <dl className="grid grid-cols-[1rem_minmax(0,1fr)_auto] gap-x-2 gap-y-1 text-[13px]">
      <dt className="font-mono text-ink-3">+</dt>
      <dd className="text-ink-2">More than a 2% card would earn</dd>
      <dd className="text-right text-ink">{money0(f.extraRewards)}</dd>
      <dt className="font-mono text-ink-3">+</dt>
      <dd className="text-ink-2">Credits you used</dd>
      <dd className="text-right text-ink">{money0(f.creditsUsed)}</dd>
      <dt className="font-mono text-ink-3">−</dt>
      <dd className="text-ink-2">Annual fee</dd>
      <dd className="text-right text-ink">{money0(f.card.fee)}</dd>
      <dt className="mt-1 border-t border-ink/10 pt-1 font-mono text-ink-3">=</dt>
      <dd className="mt-1 border-t border-ink/10 pt-1 font-medium text-ink">Left over in a year</dd>
      <dd className={cx("mt-1 border-t border-ink/10 pt-1 text-right font-medium", f.net >= 0 ? "text-gain" : "text-miss")}>
        {f.net >= 0 ? "+" : "−"}
        {money0(Math.abs(f.net))}
      </dd>
    </dl>
  );
}
