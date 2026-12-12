"use client";

import { useRef, type ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "@phosphor-icons/react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";
import type { Cat, WalletCard } from "@/lib/sample";
import { CAT_COLOR } from "@/lib/sample";

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/* ------------------------------------------------------------------ page */

/** A page: a large title, one quiet line under it, controls on the right. */
export function Page({
  title,
  sub,
  subOnPhone = true,
  side,
  children,
}: {
  title: ReactNode;
  sub?: ReactNode;
  /** Instructions can go on phones, where the screen itself shows what to do. */
  subOnPhone?: boolean;
  side?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-[1360px]">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 lg:mb-8" data-enter>
        <div className="min-w-0">
          <h1 className="text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-ink lg:text-[32px]">{title}</h1>
          {sub && <p className={cx("mt-1 text-[14px] text-ink-2", !subOnPhone && "hidden sm:block")}>{sub}</p>}
        </div>
        {side && <div className="flex flex-wrap items-center gap-2">{side}</div>}
      </header>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">{children}</div>
    </div>
  );
}

const SPAN = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  8: "lg:col-span-8",
  12: "lg:col-span-12",
} as const;

/** One block of the page. `dark` is the page's one ink tile. */
export function Tile({
  title,
  action,
  span = 12,
  dark = false,
  className,
  bodyClassName,
  children,
  label,
}: {
  title?: ReactNode;
  action?: ReactNode;
  span?: keyof typeof SPAN;
  dark?: boolean;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
  label?: string;
}) {
  return (
    <section
      data-enter
      aria-label={label ?? (typeof title === "string" ? title : undefined)}
      className={cx(
        "relative flex min-w-0 flex-col rounded-[var(--radius-tile)] p-4 sm:p-5 lg:p-6",
        dark ? "on-dark bg-frame text-day shadow-[var(--shadow-tile)]" : "bg-tile text-ink shadow-[var(--shadow-tile)]",
        SPAN[span],
        className,
      )}
    >
      {(title || action) && (
        <div className="mb-4 flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-2">
          {title && <h2 className={cx("text-[16px] font-medium leading-6", dark ? "text-day" : "text-ink")}>{title}</h2>}
          {action}
        </div>
      )}
      <div className={cx("flex min-h-0 flex-1 flex-col", bodyClassName)}>{children}</div>
    </section>
  );
}

/* --------------------------------------------------------------- controls */

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  dark = false,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  dark?: boolean;
  label: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cx("inline-flex rounded-full p-1", dark ? "bg-frame-2" : "bg-well")}
    >
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.value)}
            className={cx(
              "press h-11 rounded-full px-4 text-[14px] font-medium lg:h-8 lg:px-3.5 lg:text-[13px]",
              on
                ? dark
                  ? "bg-day text-frame"
                  : "bg-raised text-ink shadow-[0_1px_2px_rgb(var(--hair)/0.12)]"
                : dark
                  ? "text-day-2 hover:text-day"
                  : "text-ink-2 hover:text-ink",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/** A small text link with an arrow, for "see all". */
export function More({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <a
      href={href}
      className={cx(
        "press -mx-3 -my-2 inline-flex h-11 items-center gap-1 rounded-full px-3 text-[14px] font-medium lg:-my-1 lg:h-8 lg:text-[13px]",
        dark ? "text-day-2 hover:bg-frame-2 hover:text-day" : "text-ink-2 hover:bg-sunk hover:text-ink",
      )}
    >
      {children}
      <ArrowUpRight size={14} aria-hidden />
    </a>
  );
}

/* ---------------------------------------------------------------- numbers */

/**
 * A number that rolls to its value: from zero the first time, then from
 * wherever it was. Under reduced motion it just shows the value.
 */
/** "$23.63" with the cents a step quieter, so the dollars read first. */
function paint(el: HTMLElement, text: string, cents: boolean) {
  const m = cents ? /^(.*)(\.\d+)$/.exec(text) : null;
  if (!m) {
    el.textContent = text;
    return;
  }
  const small = document.createElement("span");
  small.className = "cents";
  small.textContent = m[2];
  el.replaceChildren(m[1], small);
}

export function Num({
  value,
  format,
  className,
  cents = false,
}: {
  value: number;
  format: (n: number) => string;
  className?: string;
  cents?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef({ v: 0 });
  const first = useRef(true);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.to(shown.current, {
          v: value,
          duration: first.current ? 0.8 : 0.45,
          ease: "power3.out",
          onUpdate: () => {
            paint(el, format(shown.current.v), cents);
          },
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        shown.current.v = value;
        paint(el, format(value), cents);
      });
      first.current = false;
      return () => mm.revert();
    },
    { dependencies: [value], revertOnUpdate: false },
  );

  // The real value is in the DOM from the start for screen readers and no-JS.
  const text = format(value);
  const m = cents ? /^(.*)(\.\d+)$/.exec(text) : null;
  return (
    <span ref={ref} className={className}>
      {m ? (
        <>
          {m[1]}
          <span className="cents">{m[2]}</span>
        </>
      ) : (
        text
      )}
    </span>
  );
}

/** A change and what it is compared to: "+$4.12 vs November". */
export function Delta({
  value,
  text,
  vs,
  good = value >= 0,
  dark = false,
}: {
  value: number;
  text: string;
  vs: string;
  good?: boolean;
  dark?: boolean;
}) {
  const Icon = value >= 0 ? ArrowUpRight : ArrowDownRight;
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]">
      <span
        className={cx(
          "inline-flex h-6 items-center gap-0.5 rounded-full pl-1.5 pr-2 font-medium",
          dark
            ? good
              ? "bg-[rgb(124_200_154/0.14)] text-gain-on-dark"
              : "bg-[rgb(240_138_110/0.14)] text-miss-on-dark"
            : good
              ? "bg-gain-soft text-gain"
              : "bg-miss-soft text-miss",
        )}
      >
        <Icon size={14} weight="bold" aria-hidden />
        {text}
      </span>
      <span className={dark ? "text-day-3" : "text-ink-3"}>{vs}</span>
    </span>
  );
}

/* ----------------------------------------------------------------- things */

/** The card itself, with the issuer's art and a soft shadow under it. */
export function CardArt({ card, className, priority = false }: { card: WalletCard; className?: string; priority?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- local art at fixed sizes, no optimisation needed
    <img
      src={card.art}
      alt={`${card.name} ending in ${card.last4}`}
      loading={priority ? "eager" : "lazy"}
      draggable={false}
      className={cx("aspect-[1.586] w-full select-none rounded-[6%/9.5%] object-cover shadow-[var(--shadow-card)]", className)}
    />
  );
}

/** A small dot in a category's colour, for legends. */
export function Dot({ cat, className }: { cat: Cat; className?: string }) {
  return <span aria-hidden className={cx("inline-block size-2.5 shrink-0 rounded-full", className)} style={{ background: CAT_COLOR[cat] }} />;
}
