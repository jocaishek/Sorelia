"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Wordmark } from "@/components/shell";
import { useStore } from "@/lib/store";
import type { StoreFigure } from "./figure";
import { SunPrint } from "./sun-print";
import s from "./landing.module.css";

/** How many stores the search knows (PLACES in lib/sample.ts). */
const STORES = 547;

/** Seconds each card's stores stay lit; the four take turns in one loop. */
const PHASE = 4;

const at = (t: number): CSSProperties => ({ animationDelay: `${t.toFixed(3)}s` });
/** Where phase i starts in the loop, as a delay that never makes it wait. */
const phaseAt = (i: number, cycle: number) => (i === 0 ? 0 : PHASE * i - cycle);

export function Landing({ figure }: { figure: StoreFigure }) {
  const cycle = PHASE * figure.cards.length;
  const store = useStore();
  const router = useRouter();

  // Straight to the store search with the sample wallet, setup skipped.
  const tryIt = () => {
    store.set({ onboarded: true });
    router.push("/");
  };

  return (
    <main className={s.page}>
      <section className={s.hero}>
        <nav className={s.nav}>
          <Link href="/landing" aria-label="Sorelia">
            <Wordmark />
          </Link>
          <div className={s.links}>
            <a href="#how">How it works</a>
          </div>
          <div className={s.right}>
            <Link href="/welcome" className={`${s.btn} ${s.primary}`}>
              Get started
            </Link>
          </div>
        </nav>

        <div className={s.copy}>
          <h1 className={s.h1}>Every store has a card that pays&nbsp;most</h1>
        </div>

        <div className={s.plate} aria-hidden>
          <div className={s.frame}>
            <span className={`${s.mark} ${s.markL}`} />
            <span className={`${s.mark} ${s.markR}`} />
            <span className={s.plateL}>Fig. 1</span>
            <span className={s.plateR}>
              {figure.ticks.length} stores · {figure.cards.length} cards
            </span>
          </div>
        </div>

        <div className={s.sun} aria-hidden />
        <SunPrint className={s.print} />

        <div className={s.onSun}>
          <p className={s.lede}>
            Sorelia knows which one it is for {STORES} stores, from the cards already in your wallet.
          </p>
          <div className={s.ctas}>
            <Link href="/welcome" className={`${s.btn} ${s.primary} ${s.lg}`}>
              Add your cards
            </Link>
            <button type="button" onClick={tryIt} className={`${s.btn} ${s.ghost} ${s.lg}`}>
              Try a store
            </button>
          </div>
        </div>

        <figure className={s.band} aria-label={`Figure: the ${figure.ticks.length} stores Sorelia knows, each marked by which of four sample cards pays most there`}>
          <div className={s.fig}>
            <svg className={s.bars} viewBox={`0 0 ${figure.ticks.length} 1`} preserveAspectRatio="none" aria-hidden>
              {figure.ticks.map((card, i) => (
                <rect
                  key={i}
                  x={i}
                  y={0}
                  width={0.62}
                  height={1}
                  className={card < 0 ? s.none : card === 0 ? `${s.tick} ${s.first}` : s.tick}
                  style={card < 0 ? undefined : at(phaseAt(card, cycle) + i / 1000)}
                />
              ))}
            </svg>
            <div className={s.kinds} aria-hidden>
              {figure.kinds.map((k) => {
                const lit = figure.cards.map((c, i) => (c.kinds.includes(k.cat) ? i : -1)).filter((i) => i >= 0);
                return (
                  <span key={k.cat} style={{ flex: k.count }}>
                    {k.label}
                    {lit.map((i) => (
                      <b key={i} className={i === 0 ? `${s.kindLit} ${s.first}` : s.kindLit} style={at(phaseAt(i, cycle))}>
                        {k.label}
                      </b>
                    ))}
                  </span>
                );
              })}
            </div>
          </div>
        </figure>

        <div className={s.caps}>
          {figure.cards.map((c, i) => (
            <p key={i} className={s.cap} style={at(phaseAt(i, cycle))} aria-hidden={i > 0 || undefined}>
              <span className={s.big}>{c.wins}</span>
              <span>stores where Card {i + 1} pays most</span>
              <span className={s.why}>{c.mostly}</span>
            </p>
          ))}
        </div>

        <p className={s.note}>
          Fig. 1. Each line is one of the {figure.ticks.length} stores Sorelia knows
          <span className={s.noteMore}>. Sample wallet of four cards</span>
        </p>
      </section>

      <section id="how" className={s.how}>
        <div className={s.howIn}>
          <div>
            <h2 className={s.h2}>Ask it at the register</h2>
            <p className={s.howLede}>Type the store, or tap the kind of place. You get one card back, and why.</p>
            <ol className={s.steps}>
              <li>
                <span className={s.n}>01</span>
                <span>
                  <b>Add the cards you carry</b>Pick them from a list. No bank login.
                </span>
              </li>
              <li>
                <span className={s.n}>02</span>
                <span>
                  <b>Name the store</b>Sorelia knows {STORES} stores and their quirks, like Costco taking only Visa.
                </span>
              </li>
              <li>
                <span className={s.n}>03</span>
                <span>
                  <b>Pay with the card it names</b>With the next best card beside it, so you see the gap.
                </span>
              </li>
            </ol>
          </div>
          <div className={s.shot}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={s.shotD}
              src="/landing/app-d.webp"
              width={1180}
              height={737}
              alt="Sorelia answering at Whole Foods Market: use Blue Cash Preferred, 5.1% back, with Amex Gold next at 4.2%"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={s.shotM} src="/landing/app-m.webp" width={300} height={649} alt="" />
          </div>
        </div>
      </section>
    </main>
  );
}
