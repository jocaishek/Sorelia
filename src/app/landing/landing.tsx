"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Wordmark } from "@/components/shell";
import { useStore } from "@/lib/store";
import s from "./landing.module.css";

/**
 * What the band asks and answers: a kind of place, and which of four plain
 * cards pays most there. No store or card brand names in the hero, so the
 * page reads as Sorelia's own. The rates are the app's picks for its sample
 * wallet of four cards (kindPlace and pickAt in lib/where.ts, balanced
 * point values), and the page says it's a sample.
 */
const ASKS = [
  { place: "the supermarket", win: 1, pct: "5.5%" },
  { place: "a restaurant", win: 0, pct: "4.6%" },
  { place: "the gas station", win: 2, pct: "3.7%" },
  { place: "a bakery", win: 3, pct: "2%" },
];

/** How many stores the search knows (PLACES in lib/sample.ts). */
const STORES = 547;

const PHASE = 4; // seconds per question
const CYCLE = PHASE * ASKS.length;
const TYPE_START = 0.3;
const PER_LETTER = 0.06;

const delay = (t: number): CSSProperties => ({ animationDelay: `${t.toFixed(3)}s` });

export function Landing() {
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

        <div className={s.sun} aria-hidden />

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

        <div className={s.band} aria-label="Example: name a kind of place, see which of four cards pays most there">
          {ASKS.map((a, i) => {
            // A negative delay puts each question at its own place in the loop.
            const base = i === 0 ? 0 : PHASE * i - CYCLE;
            const answerAt = base + TYPE_START + PER_LETTER * a.place.length + 0.35;
            return (
              <div key={a.place} className={s.ask} style={delay(base)} aria-hidden={i > 0 || undefined}>
                <div className={s.q}>
                  <span className={s.at}>At</span>
                  <span className={s.store} aria-label={a.place}>
                    {[...a.place].map((ch, j) => (
                      <span key={j} aria-hidden style={delay(base + TYPE_START + PER_LETTER * j)}>
                        {ch === " " ? "\u00a0" : ch}
                      </span>
                    ))}
                  </span>
                </div>
                <span className={s.rule} />
                <div className={s.a} style={delay(answerAt)}>
                  <span className={s.cards} aria-label={`card ${a.win + 1} of 4`}>
                    {[0, 1, 2, 3].map((j) => (
                      <b key={j} className={j === a.win ? `${s.plain} ${s.win}` : s.plain} />
                    ))}
                  </span>
                  <span className={s.pct}>{a.pct}</span>
                  <span className={s.back}>back</span>
                </div>
              </div>
            );
          })}
        </div>

        <p className={s.note}>Best of four cards in a sample wallet, at each kind of place</p>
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
