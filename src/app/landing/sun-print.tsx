"use client";

import { useEffect, useRef } from "react";

/**
 * The sun, printed. A canvas over the flat sun that adds what a print run
 * would: a halftone edge that spills past the rim as glow, and inside, a
 * 45-degree dot screen in deep amber that grows toward the horizon band.
 * The dots stay clear of the copy and the example wallet. Still, so the
 * answer in the band is the one thing that moves. Without script the flat sun shows.
 *
 * The geometry mirrors .sun, .band and the copy in landing.module.css.
 */
const SOL = "#ffc02e";
const AMBER = "rgba(206, 132, 0, 0.5)";

type Zone = [x: number, y: number, rx: number, ry: number];

function draw(canvas: HTMLCanvasElement) {
  const host = canvas.parentElement;
  if (!host) return;
  const W = host.clientWidth;
  const H = host.clientHeight;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  const g = canvas.getContext("2d");
  if (!g) return;
  g.scale(dpr, dpr);

  const phone = W <= 900;
  const R = phone ? 450 : 820;
  const cx = W / 2;
  const cy = (phone ? 300 : 372) + R;
  const band = phone ? 540 : 668;
  const zones: Zone[] = phone
    ? [[cx, 442, 190, 140], [cx, 680, 200, 40]]
    : [[cx, 522, 340, 110], [cx, 806, 440, 40], [cx, 872, 300, 16]];

  const dot = (x: number, y: number, r: number) => {
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  };

  // The halftone edge: dots overlap into the disc so no seam shows, then
  // shrink to nothing past the rim. The spill is short at the top, under
  // the headline, and grows toward the sides where there is room for it.
  g.fillStyle = SOL;
  const s = phone ? 6 : 7;
  const glow = phone ? 44 : 72;
  const lap = s * 3;
  for (let y = Math.max(0, cy - R - glow); y < H; y += s) {
    const off = Math.round(y / s) % 2 ? s / 2 : 0;
    for (let x = off; x < W + s; x += s) {
      const d = Math.hypot(x - cx, y - cy);
      const reach = glow * (0.35 + 0.65 * Math.min(1, Math.abs(x - cx) / (R * 0.6)));
      if (d < R - lap || d > R + reach) continue;
      const t = Math.min(1, 1 - (d - R) / reach);
      const r = s * 0.72 * Math.sqrt(t * t * (3 - 2 * t));
      if (r >= 0.4) dot(x, y, r);
    }
  }

  // The dot screen inside, on a 45-degree grid.
  g.fillStyle = AMBER;
  const p = phone ? 6 : 7;
  const top = cy - R + (phone ? 40 : 60);
  const c45 = Math.SQRT1_2;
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
      const r = p * 0.46 * t * clear * clear * (3 - 2 * clear) * edge;
      if (r >= 0.35) dot(x, y, r);
    }
  }
}

export function SunPrint({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let frame = 0;
    const redraw = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => draw(canvas));
    };
    redraw();
    const observer = new ResizeObserver(redraw);
    if (canvas.parentElement) observer.observe(canvas.parentElement);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
