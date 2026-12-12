"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Suspense,
  useState,
  useSyncExternalStore,
  type ComponentType,
} from "react";
import { GearSix, Plus, SidebarSimple } from "@phosphor-icons/react";
import type { IconProps } from "@phosphor-icons/react";
import {
  bestCard,
  CAT_LABEL,
  CATS,
  pct,
  placeNamed,
  USUAL,
  WALLET,
  type Cat,
} from "@/lib/sample";
import { useStore } from "@/lib/store";
import { pickAt, placeFor, valuesFor } from "@/lib/where";
import { Logo } from "./logo";
import { Mark, Wordmark } from "./shell";
import { cx } from "./ui";

/* The rail remembers whether you folded it, on this device only. */
const RAIL_KEY = "sorelia:rail";
const listeners = new Set<() => void>();
function subscribe(fn: () => void) {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", fn);
  };
}
const folded = () => localStorage.getItem(RAIL_KEY) === "1";

/* Tablets and small laptop windows (768 to 1023px) get the sidebar too, but
   always as the rail, so the page keeps its width. */
const NARROW = "(max-width: 1023px)";
function subscribeNarrow(fn: () => void) {
  const media = window.matchMedia(NARROW);
  media.addEventListener("change", fn);
  return () => media.removeEventListener("change", fn);
}
const isNarrow = () => window.matchMedia(NARROW).matches;
/* Phones get the rail too, in place of a bottom bar (that waits for a
   phone app). It tucks away completely, and stays as you left it. */
const PHONE_KEY = "sorelia:phone-rail";
const PHONE = "(max-width: 767px)";
function subscribePhone(fn: () => void) {
  const media = window.matchMedia(PHONE);
  media.addEventListener("change", fn);
  const off = subscribe(fn);
  return () => {
    media.removeEventListener("change", fn);
    off();
  };
}
const isPhone = () => window.matchMedia(PHONE).matches;
const phoneOpen = () => localStorage.getItem(PHONE_KEY) !== "0";
export function setPhoneRail(open: boolean) {
  localStorage.setItem(PHONE_KEY, open ? "1" : "0");
  listeners.forEach((fn) => fn());
}
/** Whether the rail shows on a phone; always true on wider screens. */
export function usePhoneRail() {
  const phone = useSyncExternalStore(subscribePhone, isPhone, () => false);
  const open = useSyncExternalStore(subscribePhone, phoneOpen, () => true);
  return { phone, open: !phone || open };
}

function setFolded(on: boolean) {
  localStorage.setItem(RAIL_KEY, on ? "1" : "0");
  listeners.forEach((fn) => fn());
}

/** Where each card is your best one, with what it earns there. */
const WINS = Object.fromEntries(
  WALLET.map((c) => {
    const cats = CATS.filter((cat: Cat) => bestCard(cat).id === c.id);
    return [c.id, cats];
  }),
) as Record<string, Cat[]>;

interface NavItem {
  href: string;
  label: string;
  icon: ComponentType<IconProps>;
}

/**
 * Desktop sidebar, like a music player's library: the pages on top, then a
 * library of your places and cards. Each place shows the card to use there,
 * so the sidebar alone answers "which card?" for the stores you go to most.
 * Folds to a rail of icons and logos.
 */
export function Sidebar({
  nav,
  path,
  isActive,
  name,
  initials,
}: {
  nav: NavItem[];
  path: string;
  isActive: (path: string, href: string) => boolean;
  name: string;
  initials: string;
}) {
  const narrow = useSyncExternalStore(subscribeNarrow, isNarrow, () => false);
  const rail = useSyncExternalStore(subscribe, folded, () => false) || narrow;
  const { phone, open } = usePhoneRail();
  const [tab, setTab] = useState<"cards" | "places">("cards");
  const onSettings = path.startsWith("/settings");

  return (
    <aside
      className={cx(
        "on-dark sticky top-0 h-dvh shrink-0 flex-col gap-2 p-2 pr-0 text-day transition-[width] duration-300 ease-[var(--ease-out)] md:flex md:gap-3 md:p-3 md:pr-0",
        open ? "flex" : "hidden",
        rail ? "w-[72px] md:w-[88px]" : "w-[288px]",
      )}
    >
      <div
        className={cx(
          "rounded-[22px] bg-frame-2 pb-3 pt-5",
          rail ? "px-1.5 md:px-2" : "px-3",
          phone && "pt-3",
        )}
      >
        {phone ? (
          <button
            type="button"
            onClick={() => setPhoneRail(false)}
            aria-label="Hide the menu"
            title="Hide the menu"
            aria-expanded
            className="press mb-3 flex h-10 w-full items-center justify-center rounded-[12px] text-day-3 hover:bg-frame-3 hover:text-day"
          >
            <SidebarSimple size={20} aria-hidden />
          </button>
        ) : (
          <Link
            href="/"
            aria-label="Sorelia home"
            className={cx(
              "press mb-5 inline-flex w-fit rounded-lg",
              rail ? "ml-[18px]" : "ml-2",
            )}
          >
            {rail ? <Mark size={28} /> : <Wordmark tone="light" />}
          </Link>
        )}
        <nav aria-label="Main" className="flex flex-col gap-1">
          {nav.map((n) => {
            const Icon = n.icon;
            const on = isActive(path, n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={on ? "page" : undefined}
                aria-label={rail ? n.label : undefined}
                title={rail ? n.label : undefined}
                className={cx(
                  "press group flex h-10 items-center gap-3 rounded-[12px] text-[15px] font-medium",
                  rail ? "justify-center" : "px-3",
                  on
                    ? "bg-day text-frame"
                    : "text-day-2 hover:bg-frame-3 hover:text-day",
                )}
              >
                <Icon
                  size={18}
                  weight={on ? "fill" : "regular"}
                  aria-hidden
                  className={
                    on ? undefined : "text-day-3 group-hover:text-day-2"
                  }
                />
                {!rail && n.label}
                {!rail && on && (
                  <span
                    aria-hidden
                    className="ml-auto size-1.5 rounded-full bg-sol"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div
        className={cx(
          "flex min-h-0 flex-1 flex-col rounded-[22px] bg-frame-2",
          rail ? "p-1.5 md:p-2" : "p-3",
        )}
      >
        <div
          className={cx(
            "mb-2 flex items-center",
            rail ? "flex-col gap-1" : "justify-between",
          )}
        >
          {!narrow && (
            <button
              type="button"
              onClick={() => setFolded(!rail)}
              aria-label={rail ? "Open the library" : "Fold the library"}
              title={rail ? "Open the library" : "Fold the library"}
              aria-expanded={!rail}
              className={cx(
                "press group flex h-9 items-center gap-2.5 rounded-[10px] text-[15px] font-medium text-day-2 hover:text-day",
                rail ? "w-full justify-center hover:bg-frame-3" : "pl-2 pr-2",
              )}
            >
              <SidebarSimple
                size={18}
                aria-hidden
                className="text-day-3 group-hover:text-day-2"
              />
              {!rail && "Your library"}
            </button>
          )}
          <Link
            href="/start"
            aria-label="Add a card"
            title="Add a card"
            className="press inline-flex size-8 items-center justify-center rounded-full text-day-2 hover:bg-frame-3 hover:text-day"
          >
            <Plus size={18} aria-hidden />
          </Link>
        </div>

        {!rail && (
          <div
            className="mb-2 flex gap-1.5 pl-1"
            role="tablist"
            aria-label="Library"
          >
            {(["cards", "places"] as const).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={cx(
                  "press h-8 rounded-full px-3 text-[13px] font-medium transition-colors",
                  tab === t
                    ? "bg-day text-frame"
                    : "bg-frame-3 text-day-2 hover:text-day",
                )}
              >
                {t === "places" ? "Your places" : "Your cards"}
              </button>
            ))}
          </div>
        )}

        <div className="no-scrollbar -mx-1 min-h-0 flex-1 overflow-y-auto">
          {tab === "cards" || rail ? (
            <Cards rail={rail} small={phone} path={path} />
          ) : null}
          {rail && <div aria-hidden className="mx-3 my-2 h-px bg-frame-3" />}
          {tab === "places" || rail ? (
            <Suspense fallback={null}>
              <Places rail={rail} small={phone} path={path} />
            </Suspense>
          ) : null}
        </div>

        <div className="flex flex-col gap-2 pt-3">
          {!rail && (
            <p className="flex items-start gap-2 rounded-[14px] bg-frame-3 px-3 py-2.5 text-[12px] leading-[18px] text-day-2">
              <span
                aria-hidden
                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-sol"
              />
              Every number here is sample data. Nothing leaves this device.
            </p>
          )}
          <Link
            href="/settings"
            aria-current={onSettings ? "page" : undefined}
            aria-label={rail ? `${name}, settings` : undefined}
            title={rail ? "Settings" : undefined}
            className={cx(
              "press flex items-center gap-3 rounded-[14px] p-2",
              rail ? "justify-center" : "pr-3",
              onSettings ? "bg-day text-frame" : "hover:bg-frame-3",
            )}
          >
            <span
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-sol text-[13px] font-semibold text-ink"
              aria-hidden
            >
              {initials}
            </span>
            {!rail && (
              <>
                <span className="min-w-0 flex-1">
                  <span
                    className={cx(
                      "block truncate text-[14px] font-medium",
                      onSettings ? "text-frame" : "text-day",
                    )}
                  >
                    {name}
                  </span>
                  <span
                    className={cx(
                      "block text-[12px]",
                      onSettings ? "text-frame/70" : "text-day-3",
                    )}
                  >
                    Settings
                  </span>
                </span>
                <GearSix
                  size={16}
                  aria-hidden
                  className={onSettings ? "text-frame/70" : "text-day-3"}
                />
              </>
            )}
          </Link>
        </div>
      </div>
    </aside>
  );
}

/** The stores you go to most, each with the card that wins there. */
function Places({
  rail,
  small,
  path,
}: {
  rail: boolean;
  small: boolean;
  path: string;
}) {
  const at = useSearchParams().get("at");
  const { mode } = useStore();
  return (
    <ul className="flex flex-col">
      {USUAL.map((name) => {
        const place = placeNamed(name)!;
        const { pick, ranked } = pickAt(placeFor(name)!, {
          values: valuesFor(mode),
        });
        const top = ranked[0];
        const net = top.net;
        const verdict =
          pick === "none"
            ? "No card works"
            : pick === "bank"
              ? "Pay from bank"
              : `${top.card.short} · ${pct(net)}`;
        const on = path === "/" && at === name;
        return (
          <li key={name}>
            <Link
              href={`/?at=${encodeURIComponent(name)}`}
              aria-current={on ? "true" : undefined}
              aria-label={rail ? `${name}: ${verdict}` : undefined}
              title={rail ? `${name}: ${verdict}` : undefined}
              className={cx(
                "press flex items-center gap-3 rounded-[12px] p-2",
                rail && "justify-center",
                on ? "bg-frame-3" : "hover:bg-frame-3",
              )}
            >
              <Logo
                name={name}
                cat={place.cat}
                size={rail && !small ? 40 : 36}
              />
              {!rail && (
                <>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-medium text-day">
                      {name}
                    </span>
                    <span className="block line-clamp-2 text-[12px] text-day-3">
                      {pick !== "none" && pick !== "bank" ? (
                        <>
                          {top.card.short} ·{" "}
                          <span className="tabular-nums text-sun-ink">
                            {pct(net)}
                          </span>
                        </>
                      ) : (
                        verdict
                      )}
                    </span>
                  </span>
                  {pick !== "none" && pick !== "bank" && (
                    // eslint-disable-next-line @next/next/no-img-element -- small local card art
                    <img
                      src={top.card.art}
                      alt=""
                      className="aspect-[1.586] w-9 shrink-0 rounded-[3px] object-cover"
                    />
                  )}
                </>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Your cards, each with the kinds of place where it's your best one. */
function Cards({
  rail,
  small,
  path,
}: {
  rail: boolean;
  small: boolean;
  path: string;
}) {
  return (
    <ul className="flex flex-col">
      {WALLET.map((c) => {
        const wins = WINS[c.id];
        const on = path === `/card/${c.id}`;
        const where = wins.length
          ? wins.map((w) => CAT_LABEL[w].toLowerCase()).join(", ")
          : "Never your top card";
        return (
          <li key={c.id}>
            <Link
              href={`/card/${c.id}`}
              aria-current={on ? "page" : undefined}
              aria-label={rail ? `${c.short}, best for ${where}` : undefined}
              title={rail ? c.short : undefined}
              className={cx(
                "press flex items-center gap-3 rounded-[12px] p-2",
                rail && "justify-center",
                on ? "bg-frame-3" : "hover:bg-frame-3",
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- small local card art */}
              <img
                src={c.art}
                alt=""
                className={cx(
                  "aspect-[1.586] shrink-0 rounded-[4px] object-cover",
                  small ? "w-11" : "w-14",
                )}
              />
              {!rail && (
                <span className="min-w-0">
                  <span className="block truncate text-[14px] font-medium text-day">
                    {c.short}
                  </span>
                  <span className="block line-clamp-2 text-[12px] text-day-3">
                    {wins.length ? `Best for ${where}` : where}
                  </span>
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
