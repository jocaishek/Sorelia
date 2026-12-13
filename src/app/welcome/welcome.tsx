"use client";

/**
 * The welcome flow: five short steps, one idea each, like the onboarding in
 * the finance apps people already trust (a story-style progress bar, the
 * product shown working before it asks for anything, one big question per
 * screen, the main button where the thumb is).
 *
 *   1. Hello: what Sorelia does, with the cards fanned out.
 *   2. How: a live demo. A store types itself in and the cards re-rank.
 *   3. Cards: pick the ones you carry; they drop into a wallet stack.
 *   4. Points: how you use points, with what 10,000 points become.
 *   5. Ready: your own cheat sheet, worked out from the cards you picked.
 *
 * Every rate shown comes from the card catalog, never a made-up number.
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  AirplaneTakeoff,
  AirplaneTilt,
  ArrowLeft,
  Check,
  ForkKnife,
  GasPump,
  MagnifyingGlass,
  Money,
  Package,
  Scales,
  ShoppingCart,
  Storefront,
  Television,
  Train,
  type Icon,
} from "@phosphor-icons/react";
import { Wordmark } from "@/components/shell";
import { cx, Num } from "@/components/ui";
import { CARD_BY_ID, CARDS, cardName, type Card } from "@/lib/catalog";
import { cardArt } from "@/lib/card-art";
import { catalogRate, CENTS } from "@/lib/catalog-rate";
import { gsap, MOTION_OK, SETTLE, useGSAP } from "@/lib/motion";
import {
  CAT_LABEL,
  CATS,
  money0,
  pct,
  type Cat,
  type Mode,
} from "@/lib/sample";
import { useStore } from "@/lib/store";

const STEPS = 5;

/** Cards to show when someone hasn't picked any: the sample wallet. */
const SAMPLE = ["amex-gold", "bcp", "csp", "citi-dc"];

const CAT_ICON: Record<Cat, Icon> = {
  groceries: ShoppingCart,
  dining: ForkKnife,
  travel: AirplaneTilt,
  online: Package,
  gas: GasPump,
  streaming: Television,
  transit: Train,
  other: Storefront,
};

const COPY: { title: string; sub: string }[] = [
  {
    title: "The right card, every time you pay",
    sub: "Sorelia knows what each of your cards earns where, so you always reach for the one that pays you most.",
  },
  {
    title: "Say where you're paying",
    sub: "Search a store or tap a kind of place. Your cards line up by what they'd earn there.",
  },
  {
    title: "Which cards do you carry?",
    sub: "Tap each one you have. You can change this any time.",
  },
  {
    title: "How do you use your points?",
    sub: "It changes what a point is worth, and so which card wins.",
  },
  {
    title: "Your cheat sheet",
    sub: "The card to reach for at each kind of place.",
  },
];

const MODES: {
  value: Mode;
  label: string;
  short: string;
  detail: string;
  icon: Icon;
}[] = [
  {
    value: "cash",
    label: "As cash back",
    short: "Cash back",
    detail: "Money off your bill or into your bank",
    icon: Money,
  },
  {
    value: "balanced",
    label: "A bit of both",
    short: "A bit of both",
    detail: "Bookings through your card's travel site",
    icon: Scales,
  },
  {
    value: "travel",
    label: "On flights and hotels",
    short: "Flights and hotels",
    detail: "Moved to airline and hotel partners",
    icon: AirplaneTakeoff,
  },
];

/* ------------------------------------------------------------------ flow */

export function Welcome() {
  const store = useStore();
  const router = useRouter();
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  // Until someone changes them here, the picks and mode follow what's saved.
  const [pickedHere, setPicked] = useState<string[] | null>(null);
  const [modeHere, setMode] = useState<Mode | null>(null);
  const picked = pickedHere ?? store.walletIds.filter((id) => CARD_BY_ID[id]);
  const mode = modeHere ?? store.mode;

  const go = (to: number) => {
    if (to < 0 || to >= STEPS) return;
    setDir(to > step ? 1 : -1);
    setStep(to);
  };
  const finish = () => {
    store.set({ onboarded: true, walletIds: picked, mode });
    router.replace("/");
  };
  const skip = () => {
    store.set({ onboarded: true });
    router.replace("/");
  };
  const next = () => (step === STEPS - 1 ? finish() : go(step + 1));

  // Arrow keys step through, unless you're typing in the card search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input")) return;
      if (e.key === "ArrowRight") go(step + 1);
      if (e.key === "ArrowLeft") go(step - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Each step settles in: the words slide from the side you're moving
  // towards, softly out of focus, one after another; the picture behind
  // them eases up to size.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-in]",
          { opacity: 0, x: 28 * dir, filter: "blur(6px)" },
          {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
            duration: 0.6,
            ease: SETTLE,
            stagger: 0.045,
            clearProps: "filter,transform",
          },
        );
        gsap.fromTo(
          "[data-stage]",
          { opacity: 0, scale: 0.96, filter: "blur(10px)" },
          {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.8,
            ease: SETTLE,
            clearProps: "filter",
          },
        );
      });
    },
    { scope: root, dependencies: [step], revertOnUpdate: true },
  );

  const toggle = (id: string) =>
    setPicked(
      picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id],
    );

  return (
    <main ref={root} className="fixed inset-0 flex bg-paper text-ink">
      <div className="mx-auto flex w-full max-w-[1280px] gap-4 md:p-4 lg:gap-6 lg:p-6">
        {/* The picture for each step. Wide screens only; phones get it inline. */}
        <section
          aria-hidden={step !== 2}
          className="relative hidden min-w-0 flex-1 overflow-hidden rounded-[28px] bg-well md:block"
        >
          <Stage step={step} picked={picked} mode={mode} onToggle={toggle} />
        </section>

        <section className="flex w-full min-w-0 flex-col px-5 pb-[max(env(safe-area-inset-bottom),16px)] pt-[max(env(safe-area-inset-top),12px)] md:w-[420px] md:shrink-0 md:px-4 md:py-4 lg:w-[460px]">
          <TopBar step={step} onBack={() => go(step - 1)} onSkip={skip} />

          <div key={step} className="flex min-h-0 flex-1 flex-col">
            {(step === 0 || step === 1) && (
              <div
                aria-hidden
                className="relative -mx-1 my-4 min-h-[240px] flex-1 overflow-hidden rounded-[24px] bg-well md:hidden"
              >
                <Stage step={step} picked={picked} mode={mode} />
              </div>
            )}
            <div
              className={cx(
                "flex flex-col gap-3",
                step >= 2 ? "pt-4 md:pt-16" : "md:mt-auto",
              )}
            >
              {step === 0 && (
                <div data-in className="mb-4">
                  <Wordmark />
                </div>
              )}
              <h1
                data-in
                className="text-[32px] font-medium leading-[1.08] tracking-[-0.025em] md:text-[40px]"
              >
                {COPY[step].title}
              </h1>
              <p data-in className="text-[16px] leading-[1.45] text-ink-2">
                {COPY[step].sub}
              </p>
            </div>

            {step === 2 && <CardPicker picked={picked} onToggle={toggle} />}
            {step === 3 && <ModePicker mode={mode} onPick={setMode} />}
            {step === 4 && <CheatSheet picked={picked} mode={mode} />}
          </div>

          <div className="pt-5">
            <button
              type="button"
              onClick={next}
              className="press flex h-14 w-full items-center justify-center rounded-full bg-ink text-[16px] font-medium text-paper transition-colors hover:bg-ink/85"
            >
              {step === 0
                ? "Get started"
                : step === 2
                  ? picked.length
                    ? `Continue with ${picked.length} card${picked.length === 1 ? "" : "s"}`
                    : "Skip for now"
                  : step === STEPS - 1
                    ? "Start using Sorelia"
                    : "Continue"}
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

/* --------------------------------------------------------------- top bar */

function TopBar({
  step,
  onBack,
  onSkip,
}: {
  step: number;
  onBack: () => void;
  onSkip: () => void;
}) {
  return (
    <div className="flex h-11 items-center gap-3">
      <button
        type="button"
        onClick={onBack}
        aria-label="Back"
        className={cx(
          "press -ml-2 inline-flex size-10 shrink-0 items-center justify-center rounded-full text-ink-2 transition-opacity hover:bg-sunk hover:text-ink",
          step === 0 && "pointer-events-none opacity-0",
        )}
        tabIndex={step === 0 ? -1 : 0}
      >
        <ArrowLeft size={20} aria-hidden />
      </button>
      {/* Story-style progress: one segment per step, filled up to here. */}
      <div
        className="flex flex-1 gap-1.5"
        role="progressbar"
        aria-label="Welcome"
        aria-valuemin={1}
        aria-valuemax={STEPS}
        aria-valuenow={step + 1}
      >
        {Array.from({ length: STEPS }, (_, i) => (
          <span
            key={i}
            className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10"
          >
            <span
              className="block h-full origin-left rounded-full bg-ink transition-transform duration-500 ease-[var(--ease-out)]"
              style={{ transform: `scaleX(${i <= step ? 1 : 0})` }}
            />
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={onSkip}
        className={cx(
          "press -mr-2 h-10 shrink-0 rounded-full px-3 text-[14px] font-medium text-ink-2 hover:bg-sunk hover:text-ink",
          step === STEPS - 1 && "pointer-events-none opacity-0",
        )}
        tabIndex={step === STEPS - 1 ? -1 : 0}
      >
        Skip
      </button>
    </div>
  );
}

/* ----------------------------------------------------------------- stage */

function Stage({
  step,
  picked,
  mode,
  onToggle,
}: {
  step: number;
  picked: string[];
  mode: Mode;
  onToggle?: (id: string) => void;
}) {
  const ids = picked.length ? picked : SAMPLE;
  return (
    <div
      data-stage
      className="absolute inset-0 flex items-center justify-center"
    >
      {step === 0 && <Stack ids={["citi-dc", "csp", "bcp", "amex-gold"]} />}
      {step === 1 && <Demo />}
      {step === 2 && <WalletStack ids={picked} onToggle={onToggle} />}
      {step === 3 && <PointsWorth mode={mode} />}
      {step === 4 && <Stack ids={ids} />}
    </div>
  );
}

/** A card face: the issuer's art, or a plain plate in its colour. */
function Face({ card, className }: { card: Card; className?: string }) {
  const src = cardArt(card.id);
  const [failed, setFailed] = useState(false);
  if (src && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- issuer card art at a fixed size
      <img
        src={src}
        alt=""
        draggable={false}
        onError={() => setFailed(true)}
        className={cx(
          "aspect-[1.586] w-full select-none rounded-[6%/9.5%] object-cover",
          className,
        )}
      />
    );
  }
  return (
    <div
      className={cx(
        "flex aspect-[1.586] w-full flex-col justify-between rounded-[6%/9.5%] p-[7%]",
        className,
      )}
      style={{
        background: card.plate,
        color: card.ink === "light" ? "#fff" : "#141517",
      }}
    >
      <span className="text-[clamp(9px,2.4cqw,14px)] font-semibold">
        {card.issuer}
      </span>
      <span className="text-[clamp(10px,3cqw,16px)] font-medium">
        {card.name}
      </span>
    </div>
  );
}

/** Kinds of place the welcome cycles through, in a sensible order. */
const WIN_CATS: Cat[] = [
  "dining",
  "groceries",
  "travel",
  "gas",
  "streaming",
  "online",
  "transit",
  "other",
];

/**
 * Your cards as a wallet seen from above: an isometric stack, floating.
 * Every couple of seconds the card that wins somewhere slides out of the
 * stack, and a label says where and what it earns there. The rates are the
 * catalog's, at the balanced point value.
 */
function Stack({ ids }: { ids: string[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const cards = ids
    .map((id) => CARD_BY_ID[id])
    .filter(Boolean)
    .slice(0, 4);
  // Each kind of place with its winner; a card that never wins is skipped,
  // and a kind whose winner just showed is skipped so the stack keeps moving.
  const wins = useMemo(() => {
    const out: { cat: Cat; card: Card; rate: number }[] = [];
    for (const cat of WIN_CATS) {
      let best = cards[0];
      for (const c of cards)
        if (
          catalogRate(c, cat, "balanced") > catalogRate(best, cat, "balanced")
        )
          best = c;
      if (best && out[out.length - 1]?.card.id !== best.id)
        out.push({ cat, card: best, rate: catalogRate(best, cat, "balanced") });
    }
    return out;
  }, [cards]);
  const [at, setAt] = useState(0);

  useEffect(() => {
    if (wins.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setAt((n) => (n + 1) % wins.length), 2800);
    return () => clearInterval(t);
  }, [wins.length]);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !tilt.current || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tilt.current.style.transform = `rotateX(${-y * 8}deg) rotateY(${x * 10}deg)`;
  };
  const onLeave = () => {
    if (tilt.current) tilt.current.style.transform = "";
  };

  const win = wins[at % Math.max(wins.length, 1)];
  const lifted = win ? cards.findIndex((c) => c.id === win.card.id) : -1;
  const WinIcon = win ? CAT_ICON[win.cat] : null;

  return (
    <div
      ref={wrap}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="absolute inset-0 flex flex-col items-center justify-center [container-type:size] [perspective:1800px]"
    >
      {/* Where the card that just slid out wins, under the stack, so the
          card sliding out never runs over it. The stack is sized by the
          frame's height as well as its width, so in a short frame the card
          sliding out stays inside it. */}
      <div className="relative z-10 order-last mt-[min(14cqw,10cqh)] h-10">
        {win && WinIcon && (
          <p
            key={win.cat}
            className="flex items-center gap-2 whitespace-nowrap rounded-full bg-tile py-1.5 pl-1.5 pr-3.5 text-[13px] shadow-[var(--shadow-lift)] [animation:rise_460ms_var(--ease-out)_380ms_both]"
          >
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-sol text-[#141517]">
              <WinIcon size={15} weight="fill" aria-hidden />
            </span>
            <span className="text-ink-2">{CAT_LABEL[win.cat]}</span>
            <span className="font-medium text-ink">{win.card.name}</span>
            <span className="tabular-nums text-sol-deep">{pct(win.rate)}</span>
          </p>
        )}
      </div>
      <div
        ref={tilt}
        className="relative mt-[min(16cqh,100px)] w-[min(52cqw,56cqh,380px)] -translate-x-[22%] transition-transform duration-700 ease-[var(--ease-out)] [transform-style:preserve-3d] sm:w-[min(56cqw,56cqh,380px)]"
      >
        <div className="animate-[float_7s_ease-in-out_infinite] [transform-style:preserve-3d] motion-reduce:animate-none">
          <div className="relative [transform-style:preserve-3d] [transform:translateY(8%)_rotateX(56deg)_rotateZ(-34deg)]">
            {/* The stack's shadow on the table. */}
            <div
              aria-hidden
              className="absolute inset-[6%] rounded-[8%] bg-black/45 blur-2xl"
              style={{ transform: "translateZ(-2px)" }}
            />
            {/* Each card keeps its own height in the stack and only slides
                sideways in it, the way you pull a card from a wallet, so
                nothing ever passes through another card. The one going back
                moves first; the next one follows a beat later. */}
            {cards.map((c, i) => {
              const up = i === lifted;
              return (
                <div
                  key={c.id}
                  className={cx(
                    "w-full [container-type:inline-size] transition-transform duration-[650ms] ease-[var(--ease-in-out)] motion-reduce:transition-none",
                    i === 0 ? "relative" : "absolute inset-0",
                  )}
                  style={{
                    transform: `translateZ(${i * 34}px) translateX(${up ? 64 : 0}%)`,
                    transitionDelay: up ? "320ms" : "0ms",
                  }}
                >
                  <Face
                    card={c}
                    className={cx(
                      "transition-shadow duration-500",
                      up
                        ? "shadow-[0_0_0_2px_var(--color-sol),0_18px_30px_-16px_rgb(0_0_0/0.55)]"
                        : "shadow-[0_1px_0_rgb(255_255_255/0.2)_inset,0_8px_16px_-10px_rgb(0_0_0/0.6)]",
                    )}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ demo */

const DEMO: { place: string; cat: Cat; kind: string }[] = [
  { place: "Whole Foods", cat: "groceries", kind: "a supermarket" },
  { place: "Chipotle", cat: "dining", kind: "a restaurant" },
  { place: "Shell", cat: "gas", kind: "a gas station" },
  { place: "Netflix", cat: "streaming", kind: "streaming" },
  { place: "Delta", cat: "travel", kind: "an airline" },
];
const DEMO_CARDS = SAMPLE.map((id) => CARD_BY_ID[id]);
const ROW = 64;

/**
 * The app in miniature. A store name types itself into the search; once it's
 * in, the four sample cards slide into order by what they'd earn there.
 * Rates are the catalog's, at the balanced point value.
 */
function Demo() {
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState(0);
  const [shown, setShown] = useState(0);
  const word = DEMO[i].place;

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const done = typed >= word.length;
    const t = setTimeout(
      () => {
        if (reduce) {
          const to = (i + 1) % DEMO.length;
          setI(to);
          setShown(to);
          setTyped(DEMO[to].place.length);
        } else if (!done) {
          const n = typed + 1;
          setTyped(n);
          if (n >= word.length) setShown(i);
        } else {
          setI((i + 1) % DEMO.length);
          setTyped(0);
        }
      },
      reduce ? 3200 : done ? 2600 : typed === 0 ? 500 : 75,
    );
    return () => clearTimeout(t);
  }, [i, typed, word.length]);

  const cat = DEMO[shown].cat;
  const ranked = useMemo(
    () =>
      [...DEMO_CARDS].sort(
        (a, b) =>
          catalogRate(b, cat, "balanced") - catalogRate(a, cat, "balanced"),
      ),
    [cat],
  );
  const top = catalogRate(ranked[0], cat, "balanced");

  return (
    <div className="flex w-[84%] max-w-[460px] flex-col gap-3">
      <div className="flex h-14 items-center gap-3 rounded-[18px] bg-tile px-4 shadow-[var(--shadow-lift)]">
        <MagnifyingGlass size={20} className="text-ink-3" />
        <span className="text-[17px] text-ink">
          {word.slice(0, typed)}
          <span className="ml-px inline-block h-5 w-[2px] translate-y-[3px] animate-[blink_1s_steps(1)_infinite] bg-ink motion-reduce:hidden" />
        </span>
      </div>
      <p className="px-1 text-[13px] text-ink-3">At {DEMO[shown].kind}, use</p>
      <ol className="relative" style={{ height: ROW * DEMO_CARDS.length }}>
        {DEMO_CARDS.map((c) => {
          const rank = ranked.indexOf(c);
          const rate = catalogRate(c, cat, "balanced");
          const win = rank === 0;
          return (
            <li
              key={c.id}
              className={cx(
                "absolute inset-x-0 flex h-14 items-center gap-3 rounded-[16px] px-3 transition-[transform,background-color,box-shadow] duration-700 ease-[var(--ease-in-out)]",
                win ? "bg-tile shadow-[var(--shadow-lift)]" : "bg-transparent",
              )}
              style={{ transform: `translateY(${rank * ROW}px)` }}
            >
              <div className="w-12 shrink-0">
                <Face
                  card={c}
                  className="shadow-[0_1px_2px_rgb(20_21_23/0.2)]"
                />
              </div>
              <span
                className={cx(
                  "min-w-0 flex-1 truncate text-[14px]",
                  win ? "font-medium text-ink" : "text-ink-2",
                )}
              >
                {c.name}
              </span>
              <span className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-ink/10 sm:block">
                <span
                  className={cx(
                    "block h-full rounded-full transition-[width] duration-700 ease-[var(--ease-out)]",
                    win ? "bg-sol" : "bg-ink/30",
                  )}
                  style={{ width: `${(rate / top) * 100}%` }}
                />
              </span>
              <span
                className={cx(
                  "w-12 text-right text-[14px] tabular-nums",
                  win ? "font-medium text-sol-deep" : "text-ink-3",
                )}
              >
                {pct(rate)}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ---------------------------------------------------------------- wallet */

/** The cards you've picked, stacked like a wallet; each new one drops in front. */
/** The four best-known cards, offered as quick picks before any are chosen. */
const QUICK = CARDS.filter((c) => c.popular && cardArt(c.id)).slice(0, 4);

function WalletStack({
  ids,
  onToggle,
}: {
  ids: string[];
  onToggle?: (id: string) => void;
}) {
  const shown = ids.slice(-4).reverse();
  // Nothing picked yet: the most common cards, to tap straight in.
  if (shown.length === 0 && onToggle) {
    return (
      <div className="flex w-[72%] max-w-[520px] flex-col items-center gap-6">
        <p className="text-[14px] text-ink-2">Tap the ones you have</p>
        <ul className="grid w-full grid-cols-2 gap-4">
          {QUICK.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                aria-pressed={false}
                onClick={() => onToggle(c.id)}
                className="press group flex w-full flex-col gap-2 text-left [container-type:inline-size]"
              >
                <Face
                  card={c}
                  className="shadow-[var(--shadow-card)] transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-y-1"
                />
                <span className="text-[13px] text-ink-2">{cardName(c)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <div className="flex w-[62%] max-w-[380px] flex-col items-center gap-8">
      <div
        className="relative w-full"
        style={{ marginTop: (Math.max(shown.length, 1) - 1) * 22 }}
      >
        {shown.length === 0 ? (
          <div className="flex aspect-[1.586] w-full items-center justify-center rounded-[6%/9.5%] border-2 border-dashed border-ink/15 text-[14px] text-ink-3">
            Your cards land here
          </div>
        ) : (
          shown.map((id, i) => (
            <div
              key={id}
              className={cx(
                "w-full origin-top transition-[transform,filter] duration-500 ease-[var(--ease-out)] [container-type:inline-size]",
                i === 0
                  ? "relative [animation:drop_520ms_var(--ease-out)]"
                  : "absolute inset-0",
              )}
              style={{
                transform: `translateY(${-i * 18}px) scale(${1 - i * 0.06})`,
                zIndex: 10 - i,
                filter: i === 0 ? "none" : `brightness(${1 - i * 0.12})`,
              }}
            >
              <Face
                card={CARD_BY_ID[id]}
                className="shadow-[var(--shadow-card)]"
              />
            </div>
          ))
        )}
      </div>
      <p className="text-[14px] text-ink-2">
        {ids.length === 0
          ? "None picked yet"
          : `${ids.length} card${ids.length === 1 ? "" : "s"} in your wallet`}
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- points */

/** What 10,000 Chase points come to at each way of using them. */
function PointsWorth({ mode }: { mode: Mode }) {
  const worth = (m: Mode) => (10000 * CENTS["chase-ur"][m]) / 100;
  const max = worth("travel");
  return (
    <div className="flex w-[78%] max-w-[400px] flex-col gap-6">
      <div>
        <p className="text-[15px] text-ink-2">10,000 Chase points are about</p>
        <p className="mt-2 text-[64px] font-medium leading-none tracking-[-0.03em] text-ink">
          <Num value={worth(mode)} format={money0} className="figure" />
        </p>
      </div>
      <ul className="flex flex-col gap-3">
        {MODES.map((m) => {
          const on = m.value === mode;
          return (
            <li
              key={m.value}
              className="grid grid-cols-[7rem_minmax(0,1fr)_3.5rem] items-center gap-3 text-[13px]"
            >
              <span className={on ? "font-medium text-ink" : "text-ink-3"}>
                {m.short}
              </span>
              <span className="h-2 overflow-hidden rounded-full bg-ink/10">
                <span
                  className={cx(
                    "block h-full rounded-full transition-[width,background-color] duration-500 ease-[var(--ease-out)]",
                    on ? "bg-sol" : "bg-ink/25",
                  )}
                  style={{ width: `${(worth(m.value) / max) * 100}%` }}
                />
              </span>
              <span
                className={cx(
                  "text-right tabular-nums",
                  on ? "font-medium text-ink" : "text-ink-3",
                )}
              >
                {money0(worth(m.value))}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="text-[12px] leading-[1.5] text-ink-3">
        Typical values. Other programs differ, and cash back is always 1¢.
      </p>
    </div>
  );
}

/* ----------------------------------------------------------- step bodies */

function CardPicker({
  picked,
  onToggle,
}: {
  picked: string[];
  onToggle: (id: string) => void;
}) {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const n = q.trim().toLowerCase();
    return [...CARDS]
      .filter((c) => !n || cardName(c).toLowerCase().includes(n))
      .sort(
        (a, b) =>
          Number(!!b.popular) - Number(!!a.popular) ||
          Number(!!cardArt(b.id)) - Number(!!cardArt(a.id)),
      );
  }, [q]);
  return (
    <div className="mt-5 flex min-h-0 flex-1 flex-col gap-3">
      <label
        data-in
        className="flex h-12 shrink-0 items-center gap-3 rounded-[14px] bg-sunk px-4 shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.08)] focus-within:shadow-[inset_0_0_0_1.5px_var(--color-ink)]"
      >
        <MagnifyingGlass size={18} className="text-ink-3" aria-hidden />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`Search ${CARDS.length} cards`}
          className="min-w-0 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-3"
        />
      </label>
      <ul className="-mx-2 grid min-h-0 flex-1 grid-cols-2 content-start gap-x-3 gap-y-4 overflow-y-auto overflow-x-hidden px-2 pb-2 pt-2">
        {list.map((c) => {
          const on = picked.includes(c.id);
          return (
            <li key={c.id} data-in>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => onToggle(c.id)}
                className="press group flex w-full flex-col gap-2 text-left"
              >
                <span
                  className={cx(
                    "relative block w-full rounded-[7%/11%] transition-[transform,box-shadow] duration-200 ease-[var(--ease-out)] [container-type:inline-size]",
                    on
                      ? "shadow-[0_0_0_2.5px_var(--color-paper),0_0_0_5px_var(--color-ink)]"
                      : "group-hover:-translate-y-0.5",
                  )}
                >
                  <Face
                    card={c}
                    className="shadow-[0_1px_2px_rgb(20_21_23/0.15),0_8px_18px_-10px_rgb(20_21_23/0.4)]"
                  />
                  <span
                    className={cx(
                      "absolute -right-1.5 -top-1.5 inline-flex size-6 items-center justify-center rounded-full bg-ink text-paper transition-[transform,opacity] duration-200 ease-[var(--ease-out)]",
                      on ? "scale-100 opacity-100" : "scale-50 opacity-0",
                    )}
                  >
                    <Check size={14} weight="bold" aria-hidden />
                  </span>
                </span>
                <span className="text-[13px] leading-[1.3] text-ink">
                  {cardName(c)}
                </span>
              </button>
            </li>
          );
        })}
        {list.length === 0 && (
          <li className="col-span-2 py-6 text-center text-[14px] text-ink-3">
            No card by that name yet
          </li>
        )}
      </ul>
    </div>
  );
}

function ModePicker({
  mode,
  onPick,
}: {
  mode: Mode;
  onPick: (m: Mode) => void;
}) {
  return (
    <div className="mt-6 flex flex-col gap-3">
      <div
        role="radiogroup"
        aria-label="How you use points"
        className="flex flex-col gap-2.5"
      >
        {MODES.map((m) => {
          const on = m.value === mode;
          return (
            <button
              key={m.value}
              data-in
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onPick(m.value)}
              className={cx(
                "press flex items-center gap-4 rounded-[18px] p-4 text-left transition-[background-color,box-shadow] duration-200",
                on
                  ? "bg-tile shadow-[0_0_0_2px_var(--color-ink)]"
                  : "bg-sunk hover:bg-well",
              )}
            >
              <span
                className={cx(
                  "inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors",
                  on ? "bg-sol text-ink" : "bg-well text-ink-2",
                )}
              >
                <m.icon
                  size={22}
                  weight={on ? "fill" : "regular"}
                  aria-hidden
                />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-[16px] font-medium text-ink">
                  {m.label}
                </span>
                <span className="text-[13px] text-ink-2">{m.detail}</span>
              </span>
              <span className="text-[13px] tabular-nums text-ink-3">
                {CENTS["chase-ur"][m.value]}¢
              </span>
            </button>
          );
        })}
      </div>
      {/* Phones don't see the picture, so the payoff is spelled out here. */}
      <p data-in className="px-1 text-[13px] text-ink-3 md:hidden">
        10,000 Chase points are about {money0(100 * CENTS["chase-ur"][mode])}{" "}
        this way.
      </p>
    </div>
  );
}

function CheatSheet({ picked, mode }: { picked: string[]; mode: Mode }) {
  const sample = picked.length === 0;
  const cards = (sample ? SAMPLE : picked)
    .map((id) => CARD_BY_ID[id])
    .filter(Boolean);
  const rows = CATS.map((cat) => {
    let best = cards[0];
    for (const c of cards)
      if (catalogRate(c, cat, mode) > catalogRate(best, cat, mode)) best = c;
    return { cat, card: best, rate: catalogRate(best, cat, mode) };
  });
  return (
    <div className="mt-5 flex min-h-0 flex-1 flex-col">
      {/* One grid for every row, so the card pictures sit in one column and
          the names start on one line, however long each name is. */}
      <ul className="-mx-1 grid min-h-0 flex-1 auto-rows-min grid-cols-[auto_minmax(0,1fr)_auto_minmax(0,auto)] content-start overflow-y-auto overflow-x-hidden px-1">
        {rows.map((r) => {
          const I = CAT_ICON[r.cat];
          return (
            <li
              key={r.cat}
              data-in
              className="col-span-full grid min-h-[52px] grid-cols-subgrid items-center gap-x-3 border-b border-ink/[0.07] py-2 last:border-b-0"
            >
              <I size={20} className="shrink-0 text-ink-3" aria-hidden />
              <span className="min-w-0 text-[14px] text-ink-2">
                {CAT_LABEL[r.cat]}
              </span>
              <span className="block w-10 [container-type:inline-size]">
                <Face
                  card={r.card}
                  className="shadow-[0_1px_2px_rgb(20_21_23/0.2)]"
                />
              </span>
              {/* Name over rate, so a long card name never gets cut off. */}
              <span className="flex max-w-[9.5rem] flex-col items-start sm:max-w-none">
                <span className="text-[14px] font-medium leading-[1.25] text-ink">
                  {r.card.name}
                </span>
                <span className="text-[12px] tabular-nums text-sol-deep">
                  {pct(r.rate)} back
                </span>
              </span>
            </li>
          );
        })}
      </ul>
      <Note>
        {sample
          ? "From the sample wallet, since you didn't pick any. Add your own under Cards."
          : "Percent back at the point value you picked. Caps and fine print are on each card's page."}
      </Note>
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return (
    <p data-in className="pt-3 text-[12px] leading-[1.5] text-ink-3">
      {children}
    </p>
  );
}
