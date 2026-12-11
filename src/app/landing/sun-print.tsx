"use client";

import { useEffect, useRef } from "react";

/**
 * The sun, printed, and alive. A canvas over the flat sun that adds what a
 * print run would: a halftone edge that spills past the rim as glow, and
 * inside, a 45-degree dot screen in deep amber that grows toward the band.
 *
 * It moves slowly, like light: swells run around the rim, and the dot
 * screen shimmers in bands that rise off the horizon, like heat. The dots
 * stay clear of the copy and the example wallet. It pauses off screen and
 * in a background tab, and holds still under reduced motion. Without
 * script the flat sun shows.
 *
 * The geometry mirrors .sun, .band and the copy in landing.module.css.
 */
const SOL = "#ffc02e";
const AMBER = "rgba(206, 132, 0, 0.5)";
/** Frames a second; the motion is slow, so 30 is plenty. */
const FPS = 30;

type Zone = [x: number, y: number, rx: number, ry: number];

interface Plan {
  W: number;
  H: number;
  dpr: number;
  R: number;
  /** Rim dots: x, y, distance past the rim, angle, how far the glow reaches there, 0 at the top to 1 at the sides. */
  rim: Float32Array;
  /** Rim dots inside the disc, always full size: x, y. */
  solid: Float32Array;
  /** Screen dots: x, y, full radius. */
  screen: Float32Array;
  s: number;
}

/** Where every dot goes, worked out once per size. */
function plan(W: number, H: number): Plan {
  const phone = W <= 900;
  const R = phone ? 450 : 820;
  const cx = W / 2;
  const cy = (phone ? 300 : 372) + R;
  const band = phone ? 540 : 668;
  const zones: Zone[] = phone
    ? [[cx, 442, 190, 140], [cx, 680, 200, 40]]
    : [[cx, 522, 340, 110], [cx, 806, 440, 40], [cx, 872, 300, 16]];

  // The halftone edge: dots overlap into the disc so no seam shows, then
  // shrink to nothing past the rim. The spill is short at the top, under
  // the headline, and grows toward the sides where there is room for it.
  const s = phone ? 6 : 7;
  const glow = phone ? 44 : 72;
  const lap = s * 3;
  const rim: number[] = [];
  const solid: number[] = [];
  for (let y = Math.max(0, cy - R - glow * 1.4); y < H; y += s) {
    const off = Math.round(y / s) % 2 ? s / 2 : 0;
    for (let x = off; x < W + s; x += s) {
      const d = Math.hypot(x - cx, y - cy);
      const side = Math.min(1, Math.abs(x - cx) / (R * 0.6));
      const reach = glow * (0.35 + 0.65 * side);
      if (d < R - lap || d > R + reach * (1 + 0.1 + 0.3 * side)) continue;
      if (d <= R) solid.push(x, y);
      else rim.push(x, y, d - R, Math.atan2(y - cy, x - cx), reach, side);
    }
  }

  // The dot screen inside, on a 45-degree grid.
  const p = phone ? 6 : 7;
  const top = cy - R + (phone ? 40 : 60);
  const c45 = Math.SQRT1_2;
  const screen: number[] = [];
  for (let v = -W - H; v < W + H; v += p) {
    for (let u = 0; u < W + H; u += p) {
      const x = (u - v) * c45;
      const y = (u + v) * c45;
      if (x < -p || x > W + p || y < top || y > H + p) continue;
      const d = Math.hypot(x - cx, y - cy);
      if (d > R - 4) continue;
      const t = Math.pow(Math.min(1, Math.max(0, (y - top) / (band - top))), 1.6);
      let clear = 1;
      for (const [zx, zy, zrx, zry] of zones) {
        clear = Math.min(clear, Math.max(0, (Math.hypot((x - zx) / zrx, (y - zy) / zry) - 1) / 0.6));
      }
      const edge = Math.min(1, (R - d) / 40);
      const r = p * 0.5 * t * clear * clear * (3 - 2 * clear) * edge;
      if (r >= 0.35) screen.push(x, y, r);
    }
  }

  return {
    W,
    H,
    dpr: window.devicePixelRatio || 1,
    R,
    rim: new Float32Array(rim),
    solid: new Float32Array(solid),
    screen: new Float32Array(screen),
    s,
  };
}

/** One frame at time t, in seconds. With still set, the resting frame. */
function paint(g: CanvasRenderingContext2D, k: Plan, t: number, still: boolean) {
  g.setTransform(k.dpr, 0, 0, k.dpr, 0, 0);
  g.clearRect(0, 0, k.W, k.H);
  const TAU = Math.PI * 2;

  const sun = new Path2D();
  const full = k.s * 0.72;
  for (let i = 0; i < k.solid.length; i += 2) {
    sun.moveTo(k.solid[i] + full, k.solid[i + 1]);
    sun.arc(k.solid[i], k.solid[i + 1], full, 0, TAU);
  }
  for (let i = 0; i < k.rim.length; i += 6) {
    const x = k.rim[i];
    const y = k.rim[i + 1];
    // Swells that run slowly around the rim, like a corona. Small at the
    // top, a few pixels at most, to stay off the headline; full at the sides.
    const amp = 0.1 + 0.3 * k.rim[i + 5];
    const swell = still ? 1 : 1 + amp * Math.sin(k.rim[i + 3] * 10 - t * 0.9);
    const reach = k.rim[i + 4] * swell;
    const f = 1 - k.rim[i + 2] / reach;
    if (f <= 0) continue;
    const r = full * Math.sqrt(f * f * (3 - 2 * f));
    if (r < 0.4) continue;
    sun.moveTo(x + r, y);
    sun.arc(x, y, r, 0, TAU);
  }
  g.fillStyle = SOL;
  g.fill(sun);

  const screen = new Path2D();
  for (let i = 0; i < k.screen.length; i += 3) {
    const x = k.screen[i];
    const y = k.screen[i + 1];
    // Bands of light rising off the horizon, a little slanted.
    const heat = still ? 0.8 : 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(y / 34 + x / 160 + t * 1.3));
    const r = k.screen[i + 2] * heat;
    if (r < 0.35) continue;
    screen.moveTo(x + r, y);
    screen.arc(x, y, r, 0, TAU);
  }
  g.fillStyle = AMBER;
  g.fill(screen);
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

    const size = () => {
      k = plan(host.clientWidth, host.clientHeight);
      canvas.width = Math.round(k.W * k.dpr);
      canvas.height = Math.round(k.H * k.dpr);
      paint(g, k, (performance.now() - start) / 1000, calm.matches);
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (!k || now - last < 1000 / FPS) return;
      last = now;
      paint(g, k, (now - start) / 1000, false);
    };

    const run = () => {
      cancelAnimationFrame(frame);
      if (seen && !document.hidden && !calm.matches) frame = requestAnimationFrame(tick);
      else if (k) paint(g, k, (performance.now() - start) / 1000, calm.matches);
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
