"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Wordmark } from "@/components/shell";
import { money, money0 } from "@/lib/sample";
import { useStore } from "@/lib/store";
import {
  CARD_NAMES,
  type FeeChecks,
  type KindAnswer,
  type StoreRules,
} from "./sections";
import { SunPrint } from "./sun-print";
import s from "./landing.module.css";

/** Milliseconds each kind of place stays up while the hero runs by itself. */
const STEP = 3200;

const rate = (n: number) => `${n.toFixed(1)}%`;
const signed = (n: number) => `${n < 0 ? "−" : "+"}${money0(Math.abs(n))}`;

const VERDICT = {
  keep: "Worth the fee",
  close: "Close call",
  review: "Worth a look",
} as const;

interface Props {
  /** How many stores the search knows (PLACES in lib/sample.ts). */
  stores: number;
  answers: KindAnswer[];
  rules: StoreRules;
  fees: FeeChecks;
}

export function Landing({ stores, answers, rules, fees }: Props) {
  const store = useStore();
  const router = useRouter();

  // Straight to the store search with the sample wallet, setup skipped.
  const tryIt = () => {
    store.set({ onboarded: true });
    router.push("/");
  };

  return (
    <main className={s.page}>
      <Hero stores={stores} answers={answers} tryIt={tryIt} />
      <How stores={stores} />
      <Rules rules={rules} />
      <Fees fees={fees} />
      <End tryIt={tryIt} />
    </main>
  );
}

/* ------------------------------------------------------------------ hero */

function Hero({
  stores,
  answers,
  tryIt,
}: {
  stores: number;
  answers: KindAnswer[];
  tryIt: () => void;
}) {
  const [at, setAt] = useState(0);
  const [touched, setTouched] = useState(false);

  // Runs through the kinds of place by itself until the visitor taps one.
  useEffect(() => {
    if (touched || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const id = setInterval(() => setAt((i) => (i + 1) % answers.length), STEP);
    return () => clearInterval(id);
  }, [touched, answers.length]);

  // On a phone the kinds scroll sideways. The row then holds three copies
  // of the kinds and moves on around them like a ring: after the last kind
  // it carries on to the first one's next copy, then quietly jumps back to
  // the middle copy, so it never runs back across the whole row.
  const row = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  const slot = useRef(-1);
  const n = answers.length;

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const measure = () => {
      const kids = el.children;
      const first = kids[0] as HTMLElement | undefined;
      const last = kids[n - 1] as HTMLElement | undefined;
      if (!first || !last) return;
      const pad = parseFloat(getComputedStyle(el).paddingLeft) * 2;
      setScrolls(
        last.offsetLeft + last.offsetWidth - first.offsetLeft + pad >
          el.clientWidth + 1,
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [n]);

  useEffect(() => {
    const el = row.current;
    if (!el || !scrolls) {
      slot.current = -1;
      return;
    }
    const centre = (i: number, behavior: ScrollBehavior) => {
      const chip = el.children[i] as HTMLElement | undefined;
      if (chip)
        el.scrollTo({
          left: chip.offsetLeft - (el.clientWidth - chip.offsetWidth) / 2,
          behavior,
        });
    };
    // First time in, or back from a wide window: sit in the middle copy.
    if (slot.current < 0) {
      slot.current = n + at;
      centre(slot.current, "instant");
      return;
    }
    // Go to the nearest copy of the kind, forward when it's a tie.
    const from = slot.current;
    const options = [at, at + n, at + 2 * n];
    const to = options.reduce((best, o) =>
      Math.abs(o - from) < Math.abs(best - from) ||
      (Math.abs(o - from) === Math.abs(best - from) && o > best)
        ? o
        : best,
    );
    slot.current = to;
    centre(to, "smooth");
    if (to >= n && to < 2 * n) return;
    // Once there, swap to the same kind in the middle copy, which looks the same.
    const home = () => {
      slot.current = n + at;
      centre(slot.current, "instant");
    };
    const t = setTimeout(home, 700);
    return () => clearTimeout(t);
  }, [at, scrolls, n]);

  const a = answers[at];
  const name = CARD_NAMES[a.pick - 1];

  return (
    <section className={s.hero}>
      <nav className={s.nav}>
        <Link href="/landing" aria-label="Sorelia">
          <Wordmark />
        </Link>
        <div className={s.links}>
          <a href="#how">How it works</a>
          <a href="#rules">Store rules</a>
          <a href="#fees">Fees</a>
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
        </div>
      </div>

      <div className={s.sun} aria-hidden />
      <SunPrint className={s.print} />

      <div className={s.onSun}>
        <p className={s.lede}>
          Sorelia knows which one it is for {stores.toLocaleString("en-US")}{" "}
          stores, from the cards already in your wallet.
        </p>
        <div className={s.ctas}>
          <Link href="/welcome" className={`${s.btn} ${s.primary} ${s.lg}`}>
            Add your cards
          </Link>
          <button
            type="button"
            onClick={tryIt}
            className={`${s.btn} ${s.ghost} ${s.lg}`}
          >
            Try a store
          </button>
        </div>
      </div>

      <div className={s.band}>
        <div className={s.bandIn}>
          <span className={s.where}>Where are you?</span>
          <div
            ref={row}
            className={s.kinds}
            data-scrolls={scrolls || undefined}
            role="group"
            aria-label="Kind of place"
          >
            {(scrolls ? [0, 1, 2] : [1]).flatMap((copy) =>
              answers.map((k, i) => (
                <button
                  key={`${copy}-${k.key}`}
                  type="button"
                  className={s.kind}
                  aria-pressed={i === at}
                  aria-hidden={copy !== 1 || undefined}
                  tabIndex={copy !== 1 ? -1 : undefined}
                  onClick={() => {
                    setTouched(true);
                    setAt(i);
                  }}
                >
                  {k.label}
                </button>
              )),
            )}
          </div>
          <p className={s.answer} aria-live="polite">
            <span className={s.use}>
              Use the <b key={name}>{name.toLowerCase()}</b>
            </span>
            <span key={a.key} className={s.pct}>
              {rate(a.rates[a.pick - 1])}
            </span>
          </p>
        </div>
      </div>

      <ul className={s.wallet} aria-label="Example wallet">
        {CARD_NAMES.map((n, i) => (
          <li
            key={n}
            className={s.card}
            data-on={i === a.pick - 1 || undefined}
          >
            <span className={s.plain} aria-hidden />
            <span className={s.cardName}>{n}</span>
            <span className={s.cardRate}>{rate(a.rates[i])}</span>
          </li>
        ))}
      </ul>

      <p className={s.note}>
        An example wallet of four cards. Add yours and it answers for them.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------ how it works */

function How({ stores }: { stores: number }) {
  return (
    <section id="how" className={s.how}>
      <div className={s.howIn}>
        <div>
          <h2 className={s.h2}>Ask it at the register</h2>
          <p className={s.howLede}>
            Type the store, or tap the kind of place. You get one card back, and
            why.
          </p>
          <ol className={s.steps}>
            <li>
              <span className={s.n}>01</span>
              <span>
                <b>Add the cards you carry</b>Pick them from a list. No bank
                login.
              </span>
            </li>
            <li>
              <span className={s.n}>02</span>
              <span>
                <b>Name the store</b>Sorelia knows{" "}
                {stores.toLocaleString("en-US")} stores and their quirks, like
                Costco taking only Visa.
              </span>
            </li>
            <li>
              <span className={s.n}>03</span>
              <span>
                <b>Pay with the card it names</b>With the next best card beside
                it, so you see the gap.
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
          <img
            className={s.shotM}
            src="/landing/app-m.webp"
            width={300}
            height={649}
            alt=""
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- store rules */

function Rules({ rules }: { rules: StoreRules }) {
  return (
    <section id="rules" className={s.rules}>
      <div className={s.secIn}>
        <div className={s.head}>
          <h2 className={s.h2}>It knows where the rules bend</h2>
          <p className={s.secLede}>
            The fine print in card terms changes the answer more often than
            you&rsquo;d think. Sorelia carries it, store by store.
          </p>
        </div>

        <dl className={s.stats}>
          <div>
            <dt>Stores with a rule that changes the answer</dt>
            <dd>{rules.noted}</dd>
          </div>
          <div>
            <dt>Stores that take only some card networks</dt>
            <dd>{rules.only}</dd>
          </div>
          <div>
            <dt>Stores that charge to pay by card</dt>
            <dd>{rules.fee}</dd>
          </div>
        </dl>

        <ul className={s.ledger}>
          {rules.rows.map((r) => (
            <li key={r.rule}>
              <span className={s.lKind}>{r.kind}</span>
              <span className={s.lRule}>{r.rule}</span>
              <span className={s.lCount}>
                {r.stores} {r.stores === 1 ? "store" : "stores"}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- fee check */

function Fees({ fees }: { fees: FeeChecks }) {
  return (
    <section id="fees" className={s.fees}>
      <div className={s.secIn}>
        <div className={s.head}>
          <h2 className={s.h2}>And whether each fee pays for itself</h2>
          <p className={s.secLede}>
            Every year it sets what a card earned against a no-fee 2% card on
            the same spending, adds the credits you used, and takes off the fee.
          </p>
        </div>

        <div className={s.feeGrid}>
          {/* One row per card, read across: what it earned over a 2% card,
              the credits used, the fee, and where that leaves it. */}
          <table className={s.feeTable}>
            <thead>
              <tr>
                <th scope="col">Card</th>
                <th scope="col" className={s.spent}>
                  Spent on it
                </th>
                <th scope="col">Extra vs 2%</th>
                <th scope="col">Credits</th>
                <th scope="col">Fee</th>
                <th scope="col">Net</th>
              </tr>
            </thead>
            <tbody>
              {fees.rows.map((r) => (
                <tr key={r.no}>
                  <th scope="row">
                    <span className={s.feeName}>{CARD_NAMES[r.no - 1]}</span>
                    <span className={s.verdict} data-v={r.verdict}>
                      {VERDICT[r.verdict]}
                    </span>
                  </th>
                  <td className={s.spent}>{money0(r.spent)}</td>
                  <td>{signed(r.extra)}</td>
                  <td>{signed(r.credits)}</td>
                  <td>{signed(-r.fee)}</td>
                  <td className={s.net} data-v={r.verdict}>
                    {signed(r.net)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <aside className={s.credits}>
            <span className={s.creditsNum}>{money(fees.creditsLeft)}</span>
            <span className={s.creditsLabel}>in card credits not used yet</span>
            <span className={s.creditsSoon}>
              {fees.creditsSoon} of them reset in {fees.soonDays} days. Sorelia
              shows what&rsquo;s left on each one, and when it goes.
            </span>
          </aside>
        </div>

        <p className={s.secNote}>
          Twelve months of spending on the example wallet, to the end of
          November
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- end */

/**
 * The mark in ink, for standing on the sun, where the yellow one vanishes:
 * the disc above the horizon band and the sliver below it, drawn as two
 * shapes rather than a mask, which some phone browsers skip.
 */
function InkMark() {
  return (
    <svg width={28} height={28} viewBox="0 0 64 64" aria-hidden>
      <path d="M7.61 41A26 26 0 1 1 56.39 41Z" fill="currentColor" />
      <path d="M10.09 46H53.91A26 26 0 0 1 10.09 46Z" fill="currentColor" />
    </svg>
  );
}

function End({ tryIt }: { tryIt: () => void }) {
  return (
    <section className={s.end}>
      <div className={s.endCopy}>
        <h2 className={s.endH}>Know the card before you&nbsp;pay</h2>
        <p className={s.endLede}>
          Add the cards you carry. No bank login, nothing to connect.
        </p>
        <div className={s.ctas}>
          <Link href="/welcome" className={`${s.btn} ${s.sol} ${s.lg}`}>
            Add your cards
          </Link>
          <button
            type="button"
            onClick={tryIt}
            className={`${s.btn} ${s.ghostDark} ${s.lg}`}
          >
            Try a store
          </button>
        </div>
      </div>
      <div className={s.endSun} aria-hidden />
      <SunPrint kind="end" className={s.endPrint} />
      <footer className={s.foot}>
        <div className={s.footTop}>
          <div className={s.footBrand}>
            <Link href="/landing" className={s.footLogo} aria-label="Sorelia">
              <InkMark />
              <span>sorelia</span>
            </Link>
            <p>The card that pays most, wherever you pay</p>
          </div>
          <nav className={s.footCol} aria-label="Product">
            <span>Product</span>
            <a href="#how">How it works</a>
            <a href="#rules">Store rules</a>
            <a href="#fees">Fees</a>
            <Link href="/welcome">Get started</Link>
          </nav>
          <nav className={s.footCol} aria-label="Legal">
            <span>Legal</span>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
        <div className={s.footBase}>
          <span>
            The example wallet, rates and credits are sample data. Check each
            card&rsquo;s terms.
          </span>
          <span>© 2026 Sorelia</span>
        </div>
      </footer>
    </section>
  );
}
