"use client";

import Link from "next/link";
import { useId } from "react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import {
  ChartBar,
  CreditCard,
  Gift,
  House,
  WarningCircle,
} from "@phosphor-icons/react";
import { useStore } from "@/lib/store";
import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";
import { WALLET } from "@/lib/sample";
import { Sidebar } from "./sidebar";
import { cx } from "./ui";

const NAV = [
  { href: "/", label: "Home", icon: House },
  { href: "/spending", label: "Spending", icon: ChartBar },
  { href: "/rewards", label: "Rewards", icon: Gift },
  { href: "/wallet", label: "Cards", icon: CreditCard },
];

/**
 * The mark: the sun just above the horizon, one flat disc of sun yellow
 * with a thin band cut out near the bottom. The band reads as the horizon
 * and as the stripe on a card. On the page it stands alone; the favicon
 * puts it on a dark tile. `markSvg` is the one drawing; the favicon and the
 * share picture use it too.
 */
export const MARK_SUN = "#ffc02e";

export function markSvg(id: string, tile = false) {
  const disc = tile ? 19 : 26;
  return `${tile ? '<rect width="64" height="64" rx="15" fill="#141517"/>' : ""}<defs><mask id="${id}"><rect width="64" height="64" fill="#fff"/><rect y="${tile ? 39 : 41}" width="64" height="${tile ? 4 : 5}" fill="#000"/></mask></defs><circle cx="32" cy="32" r="${disc}" fill="${MARK_SUN}" mask="url(#${id})"/>`;
}

export function Mark({
  size = 26,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const id = "m" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden
      className={className}
      dangerouslySetInnerHTML={{ __html: markSvg(id) }}
    />
  );
}

export function Wordmark({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2.5",
        tone === "light" ? "text-day" : "text-ink",
      )}
    >
      <Mark size={28} />
      <span
        className="font-brand text-[22px] font-extrabold leading-none tracking-[-0.035em]"
        style={{ fontStretch: "112%" }}
      >
        sorelia
      </span>
    </span>
  );
}

function active(path: string, href: string) {
  if (href === "/") return path === "/";
  if (
    href === "/wallet" &&
    (path.startsWith("/card/") || path.startsWith("/start"))
  )
    return true;
  if (href === "/spending" && path.startsWith("/purchases")) return true;
  return path.startsWith(href);
}

function titleFor(path: string, notFound: boolean) {
  if (notFound) return "Page not found · Sorelia";
  if (path.startsWith("/settings")) return "Settings · Sorelia";
  if (path.startsWith("/purchases")) return "Purchases · Sorelia";
  if (path.startsWith("/start")) return "Add a card · Sorelia";
  if (path.startsWith("/card/")) {
    const card = WALLET.find((c) => path === `/card/${c.id}`);
    return `${card ? card.short : "Card"} · Sorelia`;
  }
  const nav = NAV.find((n) => active(path, n.href));
  return nav ? `${nav.label} · Sorelia` : "Sorelia";
}

export function Shell({
  children,
  notFound = false,
}: {
  children: ReactNode;
  notFound?: boolean;
}) {
  const { ready, carriesBalance, holderName } = useStore();
  const path = usePathname();

  useEffect(() => {
    // Next writes the layout's title after navigation, so keep putting the
    // page's own title back whenever the head changes.
    const want = titleFor(path, notFound);
    const apply = () => {
      if (document.title !== want) document.title = want;
    };
    apply();
    const watch = new MutationObserver(apply);
    watch.observe(document.head, {
      subtree: true,
      childList: true,
      characterData: true,
    });
    return () => watch.disconnect();
  }, [path, notFound]);

  const name = holderName.trim() || "Alex Rivera";
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="flex min-h-dvh bg-frame">
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-sol px-4 py-2 font-medium text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <Sidebar
        nav={NAV}
        path={path}
        isActive={active}
        name={name}
        initials={initials}
      />

      <div className="flex min-w-0 flex-1 flex-col md:p-3">
        {/* Phones and tablets: the brand and you on the frame. */}
        <header className="on-dark flex h-16 items-center justify-between px-5 text-day md:hidden">
          <Link href="/" aria-label="Sorelia home" className="press rounded-lg">
            <Wordmark tone="light" />
          </Link>
          <Link
            href="/settings"
            aria-label="Settings"
            className="press inline-flex size-9 items-center justify-center rounded-full bg-sol text-[13px] font-semibold text-ink"
          >
            {initials}
          </Link>
        </header>

        <div className="flex-1 rounded-t-[28px] bg-paper pb-[calc(7.5rem+env(safe-area-inset-bottom))] md:rounded-[22px] md:pb-0">
          {carriesBalance && (
            <aside
              role="note"
              className="mx-5 mt-5 flex items-start gap-3 rounded-[16px] bg-sol-soft px-4 py-3 text-[14px] text-ink lg:mx-10 lg:mt-8"
            >
              <WarningCircle
                size={18}
                aria-hidden
                className="mt-0.5 shrink-0 text-sol-deep"
              />
              <span>
                <strong className="font-medium">Paying interest?</strong> Card
                interest costs more than any card earns. Pay the balance first.
              </span>
            </aside>
          )}
          {ready ? (
            <Main path={path}>{children}</Main>
          ) : (
            <div className="min-h-[60vh]" aria-busy="true" />
          )}
        </div>
      </div>

      {/* Phones: the four pages along the bottom, on the frame. The page
          fades out under the bar, so no text shows in the gap below it. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[calc(56px+max(12px,env(safe-area-inset-bottom)))] bg-linear-to-t from-paper from-60% to-transparent md:hidden"
      />
      <nav
        aria-label="Main"
        className="on-dark fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 grid grid-cols-4 rounded-[20px] bg-frame p-1 shadow-[0_10px_30px_-10px_rgb(0_0_0/0.5)] md:hidden [[data-theme=light]_&]:bg-tile [[data-theme=light]_&]:shadow-[0_0_0_1px_rgb(20_21_23/0.06),0_10px_28px_-10px_rgb(20_21_23/0.3)]"
      >
        {NAV.map((n) => {
          const Icon = n.icon;
          const on = active(path, n.href);
          return (
            <Link
              key={n.href}
              href={n.href}
              aria-current={on ? "page" : undefined}
              className={cx(
                "press flex h-[52px] flex-col items-center justify-center gap-0.5 rounded-[16px] text-[12px] font-medium",
                on ? "bg-day text-frame" : "text-day-2",
              )}
            >
              <Icon size={20} weight={on ? "fill" : "regular"} aria-hidden />
              {n.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

/**
 * When you arrive on a page its blocks rise into place one after another, so
 * the eye reads it in order: title, the main tile, then the rest. Once.
 */
function Main({ path, children }: { path: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-enter]", {
          y: 14,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.05,
          clearProps: "transform,opacity,visibility",
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [path] },
  );
  return (
    <main
      key={path}
      ref={ref}
      id="main"
      tabIndex={-1}
      className="px-4 py-6 outline-none sm:px-6 lg:px-10 lg:py-9"
    >
      {children}
    </main>
  );
}
