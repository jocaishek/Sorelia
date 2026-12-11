"use client";

import { type CSSProperties, useEffect, useId, useRef, useState } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";
import { cx } from "./ui";

/* ----------------------------------------------------------------- helpers */

/** The width of a box, kept up to date, so charts draw in real pixels. */
export function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) =>
      setWidth(Math.round(e.contentRect.width)),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

/** Round a maximum up to a friendly axis top: 1, 2, 2.5 or 5 times a power of ten. */
export function niceMax(v: number) {
  if (v <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  for (const k of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10])
    if (k * p >= v) return k * p;
  return 10 * p;
}

/** Draw a stroke from its start, once, when it first appears. */
function useDrawOn(
  ref: React.RefObject<SVGPathElement | null>,
  deps: unknown[],
  delay = 0,
) {
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const len = el.getTotalLength();
        gsap.fromTo(
          el,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 1.2,
            delay,
            ease: "power2.inOut",
            clearProps: "strokeDasharray,strokeDashoffset",
          },
        );
      });
      return () => mm.revert();
    },
    { dependencies: deps },
  );
}

export interface BarDatum {
  key: string;
  label: string;
  value: number;
  miss?: number;
  partial?: boolean;
  aria: string;
}

/**
 * Twelve months as bars. The picked month is the sun colour and carries its
 * value in a pill; missed money sits on top as red hatching.
 */
export function MonthBars({
  data,
  selected,
  onSelect,
  format,
  formatAxis,
  height = 260,
  dark = false,
  avg,
}: {
  data: BarDatum[];
  selected: number;
  onSelect: (i: number) => void;
  format: (n: number) => string;
  formatAxis: (n: number) => string;
  height?: number;
  /** Drawn inside a dark tile. */
  dark?: boolean;
  /** A dashed line across the bars at this value, such as the usual month. */
  avg?: number;
}) {
  const root = useRef<HTMLDivElement>(null);
  const top = niceMax(
    Math.max(...data.map((d) => d.value + (d.miss ?? 0))) * 1.08,
  );
  const ticks = [0, top / 2, top];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-bar]", {
          scaleY: 0,
          transformOrigin: "50% 100%",
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.035,
          delay: 0.15,
          clearProps: "transform",
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="relative h-[220px] sm:h-[var(--h)]"
      style={{ "--h": `${height}px` } as CSSProperties}
    >
      {/* Grid and axis */}
      <div className="absolute inset-0 bottom-7 left-9 sm:left-12" aria-hidden>
        {ticks.map((t) => (
          <div
            key={t}
            className={cx(
              "absolute inset-x-0 border-t border-dashed",
              dark ? "border-day/10" : "border-ink/10",
            )}
            style={{ bottom: `${(t / top) * 100}%` }}
          >
            <span
              className={cx(
                "absolute -left-9 -translate-y-1/2 font-mono text-[11px] sm:-left-12",
                dark ? "text-day-3" : "text-ink-3",
              )}
            >
              {formatAxis(t)}
            </span>
          </div>
        ))}
      </div>
      <div className="absolute inset-0 left-9 flex items-stretch gap-1 sm:left-12 sm:gap-2.5">
        {data.map((d, i) => {
          const on = i === selected;
          const valueH = (d.value / top) * 100;
          const missH = ((d.miss ?? 0) / top) * 100;
          return (
            <button
              key={d.key}
              type="button"
              aria-pressed={on}
              aria-label={d.aria}
              onClick={() => onSelect(i)}
              className="group relative flex min-w-0 flex-1 flex-col items-center outline-none"
            >
              <span className="relative w-full flex-1">
                <span
                  data-bar
                  className="absolute inset-x-0 bottom-0 flex flex-col justify-end"
                  style={{ height: `${valueH + missH}%` }}
                >
                  {!!d.miss && (
                    <span
                      className={cx(
                        "hatch-miss w-full rounded-t-[6px] opacity-80 transition-opacity duration-200",
                      )}
                      style={{ height: `${(missH / (valueH + missH)) * 100}%` }}
                    />
                  )}
                  <span
                    className={cx(
                      "w-full flex-1 transition-colors duration-200",
                      d.miss ? "rounded-b-[6px]" : "rounded-[6px]",
                      on
                        ? "bg-sol"
                        : dark
                          ? d.partial
                            ? "bg-[repeating-linear-gradient(135deg,var(--color-frame-3)_0_3px,transparent_3px_7px)] shadow-[inset_0_0_0_1px_var(--color-frame-3)] group-hover:bg-day-3/40"
                            : "bg-frame-3 group-hover:bg-day-3/40"
                          : d.partial
                            ? "bg-[repeating-linear-gradient(135deg,var(--color-stone)_0_3px,var(--color-sunk)_3px_7px)] shadow-[inset_0_0_0_1px_var(--color-stone)] group-hover:bg-[var(--color-stone-2)]"
                            : "bg-[var(--color-stone)] group-hover:bg-[var(--color-stone-2)]",
                    )}
                  />
                </span>
                {on && (
                  <span
                    className={cx(
                      "pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 -translate-y-[calc(100%+8px)] whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-medium",
                      dark ? "bg-day text-frame" : "bg-ink text-paper",
                    )}
                    style={{ bottom: `${valueH + missH}%` }}
                  >
                    {format(d.value)}
                  </span>
                )}
              </span>
              <span
                className={cx(
                  "mt-2 h-5 font-mono text-[11px] leading-5 transition-colors group-focus-visible:rounded group-focus-visible:outline-2 group-focus-visible:outline-current",
                  on
                    ? dark
                      ? "font-medium text-day"
                      : "font-medium text-ink"
                    : dark
                      ? "text-day-3"
                      : "text-ink-3",
                )}
              >
                {/* Phones have room for every other name; the picked month is always named */}
                <span
                  className={cx(
                    i % 2 !== selected % 2 && "invisible sm:visible",
                  )}
                >
                  {d.label}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {avg !== undefined && (
        <div
          className="pointer-events-none absolute inset-0 bottom-7 left-9 sm:left-12"
          aria-hidden
        >
          <div
            className={cx(
              "absolute inset-x-0 border-t-[1.5px] border-dashed",
              dark ? "border-day/45" : "border-ink/40",
            )}
            style={{ bottom: `${(avg / top) * 100}%` }}
          />
        </div>
      )}
    </div>
  );
}

/** Centre the tip over its point, but pin it to the edge near either end so it never hangs outside the chart. */
function tipX(px: number, w: number) {
  if (px < 64) return `${px - 12}px`;
  if (px > w - 64) return `calc(${px + 12}px - 100%)`;
  return `calc(${px}px - 50%)`;
}

/**
 * One value a month as a smooth line with a soft fill. Hover or tap a month
 * to read it; the last full month is picked to start.
 */
export function MonthLine({
  values,
  labels,
  format,
  formatAxis,
  initial,
  height = 220,
}: {
  values: number[];
  labels: string[];
  format: (n: number) => string;
  formatAxis: (n: number) => string;
  initial: number;
  height?: number;
}) {
  const [box, width] = useWidth<HTMLDivElement>();
  const [pick, setPick] = useState(initial);
  const line = useRef<SVGPathElement>(null);
  const gid = useId();
  const left = 40;
  const right = 12;
  const topPad = 32;
  const bottom = 26;
  const w = Math.max(width, 240);
  const top = niceMax(Math.max(...values) * 1.1);
  const x = (i: number) =>
    left + (i / (values.length - 1)) * (w - left - right);
  const y = (v: number) => topPad + (1 - v / top) * (height - topPad - bottom);
  const pts = values.map((v, i) => [x(i), y(v)] as [number, number]);
  // Straight lines between real months: a smoothed curve invents peaks and dips between them.
  const d = pts.map(([px, py], i) => `${i ? "L" : "M"}${px},${py}`).join(" ");
  const step = (w - left - right) / Math.max(1, values.length - 1);
  const area = `${d} L${x(values.length - 1)},${y(0)} L${x(0)},${y(0)} Z`;
  useDrawOn(line, [width], 0.1);

  return (
    <div ref={box} className="relative w-full" style={{ height }}>
      {width > 0 && (
        <svg
          width={w}
          height={height}
          className="block overflow-visible"
          onPointerMove={(e) => {
            const r = (
              e.currentTarget as SVGSVGElement
            ).getBoundingClientRect();
            const i = Math.round(
              ((e.clientX - r.left - left) / (w - left - right)) *
                (values.length - 1),
            );
            setPick(Math.max(0, Math.min(values.length - 1, i)));
          }}
          onPointerLeave={() => setPick(initial)}
          role="img"
          aria-label={labels
            .map((l, i) => `${l} ${format(values[i])}`)
            .join(", ")}
        >
          <defs>
            <linearGradient id={`${gid}-a`} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="var(--color-sol)"
                stopOpacity="0.3"
              />
              <stop
                offset="100%"
                stopColor="var(--color-sol)"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          {[0, top / 2, top].map((t) => (
            <g key={t}>
              <line
                x1={left}
                x2={w - right}
                y1={y(t)}
                y2={y(t)}
                stroke="var(--color-ink)"
                strokeOpacity={0.08}
                strokeDasharray="3 4"
              />
              <text
                x={left - 8}
                y={y(t)}
                dy="0.32em"
                textAnchor="end"
                fontSize={11}
                className="font-mono"
                fill="var(--color-ink-3)"
              >
                {formatAxis(t)}
              </text>
            </g>
          ))}
          {labels.map((l, i) => (
            <text
              key={l}
              x={x(i)}
              y={height - 6}
              textAnchor="middle"
              fontSize={step < 28 ? 10 : 11}
              fontWeight={i === pick ? 500 : 400}
              fill={i === pick ? "var(--color-ink)" : "var(--color-ink-3)"}
            >
              {l}
            </text>
          ))}
          <path d={area} fill={`url(#${gid}-a)`} className="chart-fade" />
          <path
            ref={line}
            d={d}
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {pts.map(([px, py], i) => (
            <circle
              key={i}
              cx={px}
              cy={py}
              r={3}
              fill="var(--color-tile)"
              stroke="var(--color-ink)"
              strokeWidth={1.5}
            />
          ))}
          <line
            x1={x(pick)}
            x2={x(pick)}
            y1={y(values[pick])}
            y2={y(0)}
            stroke="var(--color-ink)"
            strokeOpacity={0.2}
            strokeDasharray="2 3"
          />
          <circle
            cx={x(pick)}
            cy={y(values[pick])}
            r={6}
            fill="var(--color-sol)"
            stroke="var(--color-ink)"
            strokeWidth={2}
          />
        </svg>
      )}
      {width > 0 && (
        <div
          className="pointer-events-none absolute whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[12px] font-medium text-paper transition-transform duration-150 ease-out"
          style={{
            left: 0,
            top: 0,
            transform: `translate(${tipX(x(pick), w)}, calc(${y(values[pick])}px - 100% - 14px))`,
          }}
        >
          {labels[pick]} · {format(values[pick])}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------ share bar */

/** Parts of a whole as one bar, split with hairline gaps. */
export function ShareBar({
  parts,
  height = 14,
}: {
  parts: { key: string; value: number; color: string; label: string }[];
  height?: number;
}) {
  const root = useRef<HTMLDivElement>(null);
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-part]", {
          scaleX: 0,
          transformOrigin: "0 50%",
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.04,
          delay: 0.2,
          clearProps: "transform",
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [parts.map((p) => p.value).join()] },
  );
  return (
    <div
      ref={root}
      className="flex w-full gap-[3px] overflow-hidden rounded-full"
      style={{ height }}
    >
      {parts
        .filter((p) => p.value > 0)
        .map((p) => (
          <span
            key={p.key}
            data-part
            title={p.label}
            className="h-full first:rounded-l-full last:rounded-r-full"
            style={{
              width: `${(p.value / total) * 100}%`,
              background: p.color,
            }}
          />
        ))}
    </div>
  );
}
