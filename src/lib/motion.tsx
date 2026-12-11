"use client";

/**
 * Motion for Sorelia, all on GSAP. Motion only where it explains something:
 * a page settling in once, a number rolling to its value, a card coming out of
 * the wallet, a chart line drawing itself.
 */
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/** Motion only runs for people who have not asked for less of it. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** One settle curve for everything that arrives: fast out, soft landing. */
export const SETTLE = "expo.out";

export { gsap, useGSAP };

// Development only: lets a debugging session jump every animation to its end.
if (process.env.NODE_ENV === "development" && typeof window !== "undefined") {
  (window as unknown as { __gsap: typeof gsap }).__gsap = gsap;
}
