"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { CaretDown } from "@phosphor-icons/react";
import { Shell } from "@/components/shell";
import { Logo } from "@/components/logo";
import { cx, Page, Segmented, Tile } from "@/components/ui";
import { CREDIT_BANDS, CREDIT_LABEL, CREDIT_RANGE, type CreditBand } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import { count, money0, MODE_HINT, MODE_LABEL, PROGRAM, programValue, type Mode } from "@/lib/sample";

export default function SettingsPage() {
  return (
    <Shell>
      <Settings />
    </Shell>
  );
}

const MODES: Mode[] = ["cash", "balanced", "travel"];

function bandLabel(b: CreditBand) {
  return b === "building" ? "New to credit, or under 580" : `${CREDIT_LABEL[b]} (${CREDIT_RANGE[b]})`;
}

/** A label and its hint on the left, the control on the right; stacked on phones. */
function Row({ label, hint, htmlFor, children }: { label: string; hint: string; htmlFor?: string; children: ReactNode }) {
  const Label = htmlFor ? "label" : "span";
  return (
    <div className="flex flex-col gap-3 border-t border-ink/5 py-4 first:border-t-0 first:pt-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="min-w-0">
        <Label {...(htmlFor ? { htmlFor } : {})} className="block text-[14px] font-medium text-ink">
          {label}
        </Label>
        <span className="mt-0.5 block text-[13px] text-ink-3">{hint}</span>
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

const FIELD =
  "h-10 w-full rounded-[10px] bg-sunk px-3 text-[14px] text-ink shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.1)] outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--color-ink)] sm:w-60";

function Settings() {
  const store = useStore();
  const { mode, set } = store;
  const [confirming, setConfirming] = useState(false);
  const ur = PROGRAM.ur;

  return (
    <Page title="Settings" sub="Saved on this device only. Nothing is sent anywhere">
      <Tile span={7} title="How you use points">
        <Segmented label="Point values" value={mode} onChange={(m) => set({ mode: m })} options={MODES.map((m) => ({ value: m, label: MODE_LABEL[m] }))} />
        <p className="mt-3 text-[14px] text-ink-2">{MODE_HINT[mode]}. Every rate, total and suggestion in Sorelia uses this.</p>

        <div className="mt-5 rounded-[14px] bg-sunk p-4">
          <div className="flex items-center gap-3">
            <Logo name="Chase" size={28} />
            <p className="text-[13px] text-ink-2">Your {count(ur.balance)} Chase points are worth</p>
          </div>
          <ul className="mt-3 grid grid-cols-3 gap-2">
            {MODES.map((m) => (
              <li
                key={m}
                className={cx("rounded-[10px] px-3 py-2.5 transition-colors", m === mode ? "bg-raised shadow-[0_0_0_1px_rgb(var(--hair)/0.1)]" : "")}
              >
                <span className="block text-[12px] text-ink-3">{MODE_LABEL[m]}</span>
                <span className={cx("block text-[17px] font-medium", m === mode ? "text-ink" : "text-ink-2")}>{money0(programValue(ur, m))}</span>
              </li>
            ))}
          </ul>
        </div>
      </Tile>

      <Tile span={5} title="About you">
        <Row label="Your name" hint="Shown on your profile button" htmlFor="holder-name">
          <input
            id="holder-name"
            className={FIELD}
            type="text"
            placeholder="Alex Rivera (sample)"
            value={store.holderName}
            onChange={(e) => set({ holderName: e.target.value.slice(0, 26) })}
            autoComplete="name"
            maxLength={26}
          />
        </Row>
        <Row label="Credit score" hint="Helps Add a card skip cards you're unlikely to get" htmlFor="credit-band">
          <span className="relative block">
            <select
              id="credit-band"
              className={cx(FIELD, "appearance-none pr-9")}
              value={store.creditBand ?? ""}
              onChange={(e) => set({ creditBand: (e.target.value || null) as CreditBand | null })}
            >
              <option value="">Not sure</option>
              {[...CREDIT_BANDS].reverse().map((b) => (
                <option key={b} value={b}>
                  {bandLabel(b)}
                </option>
              ))}
            </select>
            <CaretDown size={14} aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-3" />
          </span>
        </Row>
        <Row label="Carry a balance?" hint="Interest costs more than any card earns">
          <Segmented
            label="Carry a balance"
            value={store.carriesBalance === null ? "skip" : store.carriesBalance ? "yes" : "no"}
            onChange={(v) => set({ carriesBalance: v === "skip" ? null : v === "yes" })}
            options={[
              { value: "no", label: "No" },
              { value: "yes", label: "Yes" },
              { value: "skip", label: "Skip" },
            ]}
          />
        </Row>
      </Tile>

      <Tile span={5} title="Appearance">
        <Segmented
          label="Theme"
          value={store.theme}
          onChange={(t) => set({ theme: t })}
          options={[
            { value: "light", label: "Light" },
            { value: "dark", label: "Dark" },
            { value: "auto", label: "Auto" },
          ]}
        />
        <p className="mt-3 text-[14px] text-ink-2">
          {store.theme === "auto" ? "Matches your phone or computer" : store.theme === "dark" ? "Easier on the eyes at night" : "Clear in daylight"}
        </p>
      </Tile>

      <Tile span={7} title="Your data">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[14px] text-ink-2">
            Your settings and any cards you add live in this browser. The purchases and balances you see are sample data until a bank is
            connected.
          </p>
          {confirming ? (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  store.reset();
                  setConfirming(false);
                }}
                className="press h-10 rounded-full bg-miss px-4 text-[14px] font-medium text-paper hover:bg-miss/90"
              >
                Yes, clear everything
              </button>
              <button type="button" onClick={() => setConfirming(false)} className="press h-10 rounded-full px-4 text-[14px] font-medium text-ink-2 hover:bg-sunk">
                Cancel
              </button>
            </div>
          ) : (
            <div className="flex shrink-0 items-center gap-2">
              <Link
                href="/welcome"
                className="press inline-flex h-10 items-center rounded-full px-4 text-[14px] font-medium text-ink-2 hover:bg-sunk hover:text-ink"
              >
                Replay the welcome
              </Link>
              <button
                type="button"
                onClick={() => setConfirming(true)}
                className="press h-10 shrink-0 rounded-full bg-sunk px-4 text-[14px] font-medium text-ink shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.08)] hover:bg-well"
              >
                Start over
              </button>
            </div>
          )}
        </div>
      </Tile>
    </Page>
  );
}
