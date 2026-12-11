"use client";

import { useEffect, useRef } from "react";

/**
 * The sun, printed, and setting into the band. A canvas that paints the sun
 * as a print run would: flat yellow, a halftone edge that spills evenly past
 * the rim, and inside, a dot screen in deep amber that grows toward the band.
 *
 * It moves the way the mark is drawn: the mark is a sun with a stripe cut
 * out of it, and here stripes are cut out of the sun. They open at the band
 * and rise slowly, thinning to nothing before the copy, one after another,
 * like a sunset. The glow breathes, growing and shrinking as one ring. It
 * pauses off screen and in a background tab, and under reduced motion holds
 * still with its stripes in place. Without script the flat CSS sun shows;
 * once this has painted it takes the sun over, so the stripes cut through.
 *
 * The geometry mirrors .sun, .band and the copy in landing.module.css.
 */
const SOL = "#ffc02e";
const AMBER = "rgba(206, 132, 0, 0.5)";
/** Frames a second; the motion is slow, so 30 is plenty. */
const FPS = 30;
/** Seconds for one breath of the glow. */
const BREATH = 7;
/** Seconds for a stripe to rise from the band to nothing, and between stripes. */
const RISE = 7;
const EVERY = 1.4;

type Zone = [x: number, y: number, rx: number, ry: number];

interface Plan {
  W: number;
  H: number;
  dpr: number;
  phone: boolean;
  R: number;
  cx: number;
  cy: number;
  band: number;
  zones: Zone[];
  /** Edge dots, on a fixed grid: x, y, distance past the rim (negative inside). */
  edge: Float32Array;
  s: number;
  glow: number;
}

function plan(W: number, H: number): Plan {
  const phone = W <= 900;
  const R = phone ? 450 : 820;
  const cx = W / 2;
  const cy = (phone ? 300 : 372) + R;
  const s = phone ? 6 : 7;
  // Even all the way round, and short enough at the top to stay off the
  // headline even at the top of a breath.
  const glow = phone ? 30 : 40;
  const lap = s * 3;
  const edge: number[] = [];
  for (let y = Math.max(0, cy - R - glow * 1.3); y < H; y += s) {
    const off = Math.round(y / s) % 2 ? s / 2 : 0;
    for (let x = off; x < W + s; x += s) {
      const d = Math.hypot(x - cx, y - cy);
      if (d < R - lap || d > R + glow * 1.3) continue;
      edge.push(x, y, d - R);
    }
  }
  return {
    W,
    H,
    dpr: window.devicePixelRatio || 1,
    phone,
    R,
    cx,
    cy,
    band: phone ? 540 : 668,
    zones: phone
      ? [[cx, 442, 190, 140], [cx, 680, 200, 40]]
      : [[cx, 522, 340, 110], [cx, 806, 440, 40], [cx, 872, 300, 16]],
    edge: new Float32Array(edge),
    s,
    glow,
  };
}

/** One frame at time t, in seconds. With still set, the resting frame. */
function paint(g: CanvasRenderingContext2D, k: Plan, t: number, still: boolean) {
  g.setTransform(k.dpr, 0, 0, k.dpr, 0, 0);
  g.clearRect(0, 0, k.W, k.H);
  const TAU = Math.PI * 2;
  const { R, cx, cy, W, H } = k;

  // The disc, flat.
  g.fillStyle = SOL;
  g.beginPath();
  g.arc(cx, cy, R, 0, TAU);
  g.fill();

  // The edge: dots past the rim, shrinking to nothing as far out as the
  // glow reaches in this breath. Dots a row or so inside the rim stay full
  // size, so the first row past it overlaps the disc and no paper shows.
  const breath = still ? 1 : 1 + 0.2 * Math.sin((t / BREATH) * TAU);
  const reach = k.glow * breath;
  const full = k.s * 0.72;
  const sun = new Path2D();
  for (let i = 0; i < k.edge.length; i += 3) {
    const past = k.edge[i + 2];
    if (past < -k.s * 1.5) continue;
    const f = Math.min(1, 1 - past / reach);
    if (f <= 0) continue;
    const r = full * Math.sqrt(f * f * (3 - 2 * f));
    if (r < 0.4) continue;
    sun.moveTo(k.edge[i] + r, k.edge[i + 1]);
    sun.arc(k.edge[i], k.edge[i + 1], r, 0, TAU);
  }
  g.fill(sun);

  // The screen: a square grid of dots at 45 degrees about the sun's
  // centre. Only the part on the page is walked.
  const p = k.phone ? 6 : 7;
  const top = cy - R + (k.phone ? 40 : 60);
  const angle = Math.PI / 4;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const n = Math.ceil(R / p);
  const screen = new Path2D();
  for (let i = -n; i <= n; i++) {
    for (let j = -n; j <= n; j++) {
      const a = i * p;
      const b = j * p;
      const x = cx + a * cos - b * sin;
      const y = cy + a * sin + b * cos;
      if (y < top || y > H + p || x < -p || x > W + p) continue;
      const d = Math.hypot(x - cx, y - cy);
      if (d > R - 4) continue;
      const shade = Math.pow(Math.min(1, (y - top) / (k.band - top)), 1.6);
      let clear = 1;
      for (const [zx, zy, zrx, zry] of k.zones) {
        clear = Math.min(clear, Math.max(0, (Math.hypot((x - zx) / zrx, (y - zy) / zry) - 1) / 0.6));
      }
      const r = p * 0.46 * shade * clear * clear * (3 - 2 * clear) * Math.min(1, (R - d) / 40);
      if (r < 0.35) continue;
      screen.moveTo(x + r, y);
      screen.arc(x, y, r, 0, TAU);
    }
  }
  g.fillStyle = AMBER;
  g.fill(screen);

  // The stripes, cut through everything above, as in the mark. Each opens
  // at the band, rises and thins to nothing; a new one follows every
  // EVERY seconds. Still, they rest where a few would be mid-rise.
  const low = k.band;
  const high = k.phone ? 504 : 548;
  const thick = k.phone ? 9 : 14;
  const g0 = g.globalCompositeOperation;
  g.globalCompositeOperation = "destination-out";
  g.fillStyle = "#000";
  const count = Math.ceil(RISE / EVERY);
  for (let n = 0; n < count; n++) {
    const u = still ? (n + 0.35) / count : ((t + n * EVERY) % RISE) / RISE;
    const h = thick * Math.pow(1 - u, 1.6);
    if (h < 0.5) continue;
    const y = low + thick / 2 - u * (low + thick / 2 - high);
    g.fillRect(0, y - h / 2, W, h);
  }
  g.globalCompositeOperation = g0;
}

export function SunPrint({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const g = canvas?.getContext("2d");
    if (!canvas || !host || !g) return;

    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let k: Plan | null = null;
    let frame = 0;
    let last = 0;
    let seen = true;
    const start = performance.now();
    const now = () => (performance.now() - start) / 1000;

    const size = () => {
      k = plan(host.clientWidth, host.clientHeight);
      canvas.width = Math.round(k.W * k.dpr);
      canvas.height = Math.round(k.H * k.dpr);
      paint(g, k, now(), calm.matches);
      canvas.dataset.live = "";
    };

    const tick = (ms: number) => {
      frame = requestAnimationFrame(tick);
      if (!k || ms - last < 1000 / FPS) return;
      last = ms;
      paint(g, k, now(), false);
    };

    const run = () => {
      cancelAnimationFrame(frame);
      if (seen && !document.hidden && !calm.matches) frame = requestAnimationFrame(tick);
      else if (k) paint(g, k, now(), calm.matches);
    };

    size();
    run();

    const resize = new ResizeObserver(() => {
      size();
      run();
    });
    resize.observe(host);
    const view = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      run();
    });
    view.observe(canvas);
    document.addEventListener("visibilitychange", run);
    calm.addEventListener("change", run);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      document.removeEventListener("visibilitychange", run);
      calm.removeEventListener("change", run);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
