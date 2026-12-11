"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { CARD_BY_ID, type Card, type Category, type CreditBand } from "./catalog";
import type { Mode } from "./engine";

/**
 * Everything lives on the device until the person creates an account (PRD:
 * value before linking, no login for the cheat sheet).
 */
export interface State {
  walletIds: string[];
  mode: Mode;
  carriesBalance: boolean | null;
  plain: boolean;
  /** Sample bank link. Plaid replaces this; see src/lib/bank.ts. */
  linked: boolean;
  manualCredits: Record<string, boolean>;
  /** Point and cash-back balances the person typed in, by program key. */
  balances: Record<string, number>;
  /** Stores the person says we coded wrong: merchant id to the right kind of place. */
  fixes: Record<string, Category>;
  /** The name printed on the drawn cards. Stays on this device. */
  holderName: string;
  /** Self-reported credit band, used only to suggest cards someone can likely get. */
  creditBand: CreditBand | null;
  onboarded: boolean;
  /** Light, dark, or whatever the device is set to. */
  theme: Theme;
}

export type Theme = "light" | "dark" | "auto";

const DEFAULT: State = {
  walletIds: [],
  mode: "balanced",
  carriesBalance: null,
  plain: false,
  linked: false,
  manualCredits: {},
  balances: {},
  fixes: {},
  holderName: "",
  creditBand: null,
  onboarded: false,
  theme: "light",
};

const KEY = "sorelia:v1";

interface Ctx extends State {
  ready: boolean;
  wallet: Card[];
  set: (patch: Partial<State>) => void;
  toggleCard: (id: string) => void;
  reset: () => void;
}

const StoreContext = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(DEFAULT);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from device storage once
      if (raw) setState({ ...DEFAULT, ...JSON.parse(raw) });
    } catch {
      /* storage blocked: run in memory */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state, ready]);

  // Paint the chosen theme on <html>. The script in the layout already did
  // this before the first paint; this keeps it right after a change, and
  // follows the device when the choice is "auto".
  useEffect(() => {
    if (!ready) return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = state.theme === "dark" || (state.theme === "auto" && media.matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#000000" : "#e5e5e1");
    };
    apply();
    if (state.theme !== "auto") return;
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [state.theme, ready]);

  const set = useCallback((patch: Partial<State>) => setState((s) => ({ ...s, ...patch })), []);
  const toggleCard = useCallback(
    (id: string) =>
      setState((s) => ({
        ...s,
        walletIds: s.walletIds.includes(id) ? s.walletIds.filter((x) => x !== id) : [...s.walletIds, id],
      })),
    [],
  );
  const reset = useCallback(() => setState(DEFAULT), []);

  const wallet = useMemo(
    () => state.walletIds.map((id) => CARD_BY_ID[id]).filter(Boolean),
    [state.walletIds],
  );

  const value = useMemo(
    () => ({ ...state, ready, wallet, set, toggleCard, reset }),
    [state, ready, wallet, set, toggleCard, reset],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore outside StoreProvider");
  return ctx;
}
