"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { Check, Copy, DownloadSimple, Export } from "@phosphor-icons/react";
import { markSvg } from "./shell";
import { cx } from "./ui";

/**
 * A share button for a number worth showing off: what you earned, what your
 * points are worth, how close a goal is. It draws a picture of that one
 * number in Sorelia's look, then lets you share it, save it or copy a line of
 * text. The picture holds amounts only, never card numbers or purchases.
 */
export interface ShareStory {
  /** Small line above the number: "Earned in rewards this December". */
  label: string;
  /** The number itself: "+$23.64". It sits on a block of sun. */
  value: string;
  /** One line about it, for the picture's alt text: "3.1% back on $755 spent". */
  detail: string;
  /** A few figures under the number, label on the left and value lined up on the right. */
  rows?: { label: string; value: string; sun?: boolean }[];
  /** What gets copied or sent along with the picture. */
  text: string;
  /** File name without extension. */
  file: string;
  /** Optional progress, 0 to 1, drawn as a bar under the rows. */
  progress?: number;
}

const noop = () => () => {};

const W = 1200;
const H = 630;
const SUN = "#ffc02e";
const INK = "#141517";

function fontVar(name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  return v || fallback;
}

/** The same random numbers every time, so the landscape never changes. */
function seeded(seed: number) {
  let t = seed;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * A ridge of mesas: flat tops broken by steep cliffs, the way desert
 * buttes look against a low sun. Returns heights across the width.
 */
function ridge(rand: () => number, base: number, rise: number, cliffs: number) {
  const pts: [number, number][] = [[0, base - rand() * rise]];
  let x = 0;
  while (x < W) {
    const flat = 60 + rand() * (W / cliffs);
    const y = pts[pts.length - 1][1];
    x += flat;
    // a flat top with a little grit along it
    for (let i = 1; i <= 4; i++)
      pts.push([x - flat + (flat * i) / 4, y + (rand() - 0.5) * 6]);
    // then a cliff, up or down
    const ny = Math.min(
      base + rise * 0.2,
      Math.max(base - rise, y + (rand() - 0.5) * rise * 1.3),
    );
    x += 8 + rand() * 22;
    pts.push([x, ny]);
  }
  return pts;
}

/**
 * The scene behind the number: a desert at the hour the sun sits low,
 * layered buttes fading into haze, and the sun low over them.
 */
function scene(ctx: CanvasRenderingContext2D) {
  const rand = seeded(11);
  const horizon = H * 0.64;

  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, "#1c1f33");
  sky.addColorStop(0.45, "#4b3446");
  sky.addColorStop(0.8, "#c46a3c");
  sky.addColorStop(1, "#f0a24a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // The sun, low on the right, with warm light around it.
  const sx = W * 0.76;
  const sy = horizon - 104;
  const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 420);
  glow.addColorStop(0, "rgba(255,200,90,0.55)");
  glow.addColorStop(0.35, "rgba(255,160,70,0.18)");
  glow.addColorStop(1, "rgba(255,160,70,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.translate(sx - 88, sy - 88);
  ctx.scale(176 / 64, 176 / 64);
  ctx.fillStyle = "#ffd36b";
  ctx.beginPath();
  ctx.arc(32, 32, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Buttes, back to front: each layer nearer, darker and sharper.
  const layers = [
    {
      base: horizon - 4,
      rise: 64,
      cliffs: 3,
      top: "#cf7d52",
      bottom: "#b0623f",
    },
    {
      base: horizon + 40,
      rise: 92,
      cliffs: 2.4,
      top: "#8a4632",
      bottom: "#62342b",
    },
    {
      base: horizon + 104,
      rise: 78,
      cliffs: 3.2,
      top: "#3e2422",
      bottom: "#271a1b",
    },
    { base: H - 24, rise: 60, cliffs: 4, top: "#1c1416", bottom: "#120e10" },
  ];
  for (const l of layers) {
    const pts = ridge(rand, l.base, l.rise, l.cliffs);
    const fill = ctx.createLinearGradient(0, l.base - l.rise, 0, H);
    fill.addColorStop(0, l.top);
    fill.addColorStop(1, l.bottom);
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (const [x, y] of pts) ctx.lineTo(x, y);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();
    // the low sun catches the rim of every ridge
    ctx.strokeStyle = "rgba(255,196,120,0.28)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    // haze settles between the layers
    const haze = ctx.createLinearGradient(0, l.base - l.rise, 0, l.base + 60);
    haze.addColorStop(0, "rgba(240,162,74,0)");
    haze.addColorStop(1, "rgba(240,162,74,0.10)");
    ctx.fillStyle = haze;
    ctx.fillRect(0, l.base - l.rise, W, 60 + l.rise);
  }

  // Shade the left, where the words go, so they read on any part of it.
  const shade = ctx.createLinearGradient(0, 0, W * 0.66, 0);
  shade.addColorStop(0, "rgba(14,12,14,0.78)");
  shade.addColorStop(0.6, "rgba(14,12,14,0.42)");
  shade.addColorStop(1, "rgba(14,12,14,0)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, W, H);
}

/**
 * Draw the picture. Laid out like the result cards traders post: the brand
 * in two corners, a name line, the figure on a solid block of colour, and a
 * short ledger of the numbers behind it.
 */
async function draw(canvas: HTMLCanvasElement, s: ShareStory) {
  await document.fonts.ready;
  const sans = fontVar("--font-geist", "system-ui, sans-serif");
  const brand = fontVar("--font-archivo", sans);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const stretch = (v: CanvasFontStretch) => {
    if ("fontStretch" in ctx) ctx.fontStretch = v;
  };

  scene(ctx);

  // The mark top left, the name top right.
  const mark = new Image();
  mark.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${markSvg("s")}</svg>`,
  )}`;
  await mark.decode().catch(() => {});
  if (mark.complete && mark.naturalWidth) ctx.drawImage(mark, 64, 50, 56, 56);
  ctx.fillStyle = "#f3f0ea";
  ctx.font = `800 38px ${brand}`;
  stretch("semi-expanded");
  ctx.letterSpacing = "-1px";
  ctx.textBaseline = "middle";
  ctx.textAlign = "right";
  ctx.fillText("sorelia", W - 64, 76);
  stretch("normal");
  ctx.letterSpacing = "0px";
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  const x = 72;
  ctx.fillStyle = "#ece6de";
  ctx.font = `400 32px ${sans}`;
  ctx.fillText(s.label, x, 196);

  // The figure on its block of sun.
  ctx.font = `500 104px ${sans}`;
  ctx.letterSpacing = "-3px";
  const fw = ctx.measureText(s.value).width;
  const bw = Math.max(fw + 64, 380);
  ctx.fillStyle = SUN;
  ctx.fillRect(x - 12, 218, bw, 124);
  ctx.fillStyle = INK;
  ctx.fillText(s.value, x + 16, 318);
  ctx.letterSpacing = "0px";

  // The ledger: labels in one column, values lined up in the next.
  const rows = s.rows ?? [];
  let y = 404;
  ctx.font = `400 28px ${sans}`;
  const col =
    x +
    12 +
    Math.max(200, ...rows.map((r) => ctx.measureText(r.label).width + 48));
  for (const r of rows) {
    ctx.fillStyle = "#d9d1c6";
    ctx.font = `400 28px ${sans}`;
    ctx.fillText(r.label, x + 12, y);
    ctx.fillStyle = r.sun ? SUN : "#f6f2ec";
    ctx.font = `500 28px ${sans}`;
    ctx.fillText(r.value, col, y);
    y += 44;
  }

  if (s.progress !== undefined) {
    const w = 440;
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.fillRect(x + 12, y - 8, w, 10);
    ctx.fillStyle = SUN;
    ctx.fillRect(x + 12, y - 8, Math.max(10, w * Math.min(1, s.progress)), 10);
  }

  ctx.fillStyle = "rgba(236,230,222,0.72)";
  ctx.font = `400 22px ${sans}`;
  ctx.fillText("Which card to use, with the math shown", x, H - 48);
}

export function ShareButton({
  story,
  dark = false,
  icon = false,
  className,
}: {
  story: ShareStory;
  dark?: boolean;
  /** Just the icon, for a tight spot next to a label. */
  icon?: boolean;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [png, setPng] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  // The system share sheet exists on phones and some desktops; elsewhere Save and Copy carry it.
  const canShare = useSyncExternalStore(
    noop,
    () => "share" in navigator,
    () => false,
  );

  async function open() {
    dialog.current?.showModal();
    setCopied(false);
    if (canvas.current) {
      await draw(canvas.current, story);
      setPng(canvas.current.toDataURL("image/png"));
    }
  }

  async function file() {
    const blob = await new Promise<Blob | null>((r) =>
      canvas.current?.toBlob(r, "image/png"),
    );
    return blob
      ? new File([blob], `${story.file}.png`, { type: "image/png" })
      : null;
  }

  async function share() {
    const f = await file();
    try {
      if (f && navigator.canShare?.({ files: [f] }))
        await navigator.share({ files: [f], text: story.text });
      else await navigator.share({ text: story.text });
    } catch {
      // Closing the share sheet is not an error worth showing.
    }
  }

  async function copy() {
    await navigator.clipboard.writeText(story.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={icon ? "Share" : undefined}
        title={icon ? "Share" : undefined}
        className={cx(
          "press inline-flex items-center justify-center gap-1.5 rounded-full text-[13px] font-medium transition-colors",
          icon ? "size-10 lg:size-8" : "h-11 px-3.5 lg:h-9",
          icon && dark
            ? "text-day-2 hover:bg-frame-3 hover:text-day"
            : dark
              ? "bg-frame-3 text-day hover:bg-[rgb(var(--day-hair)/0.16)]"
              : "bg-sunk text-ink shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.08)] hover:bg-well",
          className,
        )}
      >
        <Export size={icon ? 17 : 15} aria-hidden />
        {!icon && "Share"}
      </button>

      <dialog
        ref={dialog}
        aria-label={`Share: ${story.label}`}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto w-[min(92vw,560px)] rounded-[22px] bg-tile p-0 text-ink shadow-[var(--shadow-lift)] transition-[opacity,transform] duration-200 ease-[var(--ease-out)] backdrop:bg-frame/60 starting:scale-[0.97] starting:opacity-0"
      >
        <div className="p-5">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-[16px] font-medium">Share a picture</h2>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="press rounded-full px-3 py-1.5 text-[13px] text-ink-2 hover:bg-sunk"
            >
              Close
            </button>
          </div>

          <canvas ref={canvas} className="hidden" />
          <div className="aspect-[1200/630] overflow-hidden rounded-[14px] bg-frame">
            {png && (
              // eslint-disable-next-line @next/next/no-img-element -- a picture drawn on this page
              <img
                src={png}
                alt={`${story.label}: ${story.value}. ${story.detail}`}
                className="size-full"
              />
            )}
          </div>
          <p className="mt-3 text-[12px] text-ink-3">
            Only the amount goes in the picture. No card numbers, no purchases.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {canShare && (
              <button
                type="button"
                onClick={share}
                className="press inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-[14px] font-medium text-paper hover:bg-ink/85"
              >
                <Export size={16} aria-hidden />
                Share
              </button>
            )}
            <a
              href={png ?? undefined}
              download={`${story.file}.png`}
              className={cx(
                "press inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-medium",
                canShare
                  ? "bg-sunk text-ink shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.08)] hover:bg-well"
                  : "bg-ink text-paper hover:bg-ink/85",
              )}
            >
              <DownloadSimple size={16} aria-hidden />
              Save image
            </a>
            <button
              type="button"
              onClick={copy}
              className="press inline-flex h-10 items-center gap-2 rounded-full bg-sunk px-4 text-[14px] font-medium text-ink shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.08)] hover:bg-well"
            >
              {copied ? (
                <Check size={16} weight="bold" aria-hidden />
              ) : (
                <Copy size={16} aria-hidden />
              )}
              {copied ? "Copied" : "Copy text"}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
