"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { Check, Copy, DownloadSimple, Export } from "@phosphor-icons/react";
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
  /** The number itself: "$23.64". */
  value: string;
  /** One line under it: "3.1% back on $755 spent". */
  detail: string;
  /** What gets copied or sent along with the picture. */
  text: string;
  /** File name without extension. */
  file: string;
  /** Optional progress, 0 to 1, drawn as a bar under the number. */
  progress?: number;
}

const noop = () => () => {};

const W = 1200;
const H = 630;
const SUN = "#ffc02e";

function fontVar(name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

/** Draw the picture. Same tokens as the app: graphite, near-white, one sun. */
async function draw(canvas: HTMLCanvasElement, s: ShareStory) {
  await document.fonts.ready;
  const sans = fontVar("--font-geist", "system-ui, sans-serif");
  const brand = fontVar("--font-archivo", sans);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "#121315";
  ctx.fillRect(0, 0, W, H);

  // A soft lift of the same grey in the corner, so the plate isn't flat black.
  const lift = ctx.createRadialGradient(W, 0, 0, W, 0, 700);
  lift.addColorStop(0, "rgba(255,255,255,0.06)");
  lift.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = lift;
  ctx.fillRect(0, 0, W, H);

  // The mark: a sun cut by one slanted band, from the app's logo.
  ctx.save();
  ctx.translate(72, 64);
  ctx.scale(44 / 64, 44 / 64);
  ctx.fillStyle = SUN;
  ctx.fill(new Path2D("M10.1 34.1 52.86 25.01A22 22 0 0 0 10.1 34.1z"));
  ctx.fill(new Path2D("M53.9 29.9 11.14 38.99A22 22 0 0 0 53.9 29.9z"));
  ctx.restore();

  ctx.fillStyle = "#f3f3f1";
  ctx.font = `900 26px ${brand}`;
  if ("fontStretch" in ctx) (ctx as CanvasRenderingContext2D & { fontStretch: string }).fontStretch = "expanded";
  ctx.letterSpacing = "3px";
  ctx.textBaseline = "middle";
  ctx.fillText("SORELIA", 130, 86);
  if ("fontStretch" in ctx) (ctx as CanvasRenderingContext2D & { fontStretch: string }).fontStretch = "normal";
  ctx.letterSpacing = "0px";

  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#b3b5ba";
  ctx.font = `400 34px ${sans}`;
  ctx.fillText(s.label, 72, 268);

  ctx.fillStyle = "#f3f3f1";
  ctx.font = `500 168px ${sans}`;
  ctx.letterSpacing = "-6px";
  ctx.fillText(s.value, 64, 430);
  ctx.letterSpacing = "0px";

  ctx.fillStyle = "#b3b5ba";
  ctx.font = `400 32px ${sans}`;
  ctx.fillText(s.detail, 72, 494);

  if (s.progress !== undefined) {
    const x = 72;
    const y = 536;
    const w = W - 144;
    ctx.fillStyle = "#27292d";
    ctx.beginPath();
    ctx.roundRect(x, y, w, 14, 7);
    ctx.fill();
    ctx.fillStyle = SUN;
    ctx.beginPath();
    ctx.roundRect(x, y, Math.max(14, w * Math.min(1, s.progress)), 14, 7);
    ctx.fill();
  } else {
    ctx.fillStyle = SUN;
    ctx.fillRect(72, 548, 96, 6);
  }

  ctx.fillStyle = "#8a8d93";
  ctx.font = `400 24px ${sans}`;
  ctx.textAlign = "right";
  ctx.fillText("Which card to use, with the math shown", W - 72, 86 + 8);
  ctx.textAlign = "left";
}

export function ShareButton({ story, dark = false, className }: { story: ShareStory; dark?: boolean; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [png, setPng] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  // The system share sheet exists on phones and some desktops; elsewhere Save and Copy carry it.
  const canShare = useSyncExternalStore(noop, () => "share" in navigator, () => false);

  async function open() {
    dialog.current?.showModal();
    setCopied(false);
    if (canvas.current) {
      await draw(canvas.current, story);
      setPng(canvas.current.toDataURL("image/png"));
    }
  }

  async function file() {
    const blob = await new Promise<Blob | null>((r) => canvas.current?.toBlob(r, "image/png"));
    return blob ? new File([blob], `${story.file}.png`, { type: "image/png" }) : null;
  }

  async function share() {
    const f = await file();
    try {
      if (f && navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f], text: story.text });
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
        className={cx(
          "press inline-flex h-11 lg:h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-colors",
          dark ? "bg-frame-3 text-day hover:bg-[#33363b]" : "bg-sunk text-ink shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.08)] hover:bg-well",
          className,
        )}
      >
        <Export size={15} aria-hidden />
        Share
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
            <button type="button" onClick={() => dialog.current?.close()} className="press rounded-full px-3 py-1.5 text-[13px] text-ink-2 hover:bg-sunk">
              Close
            </button>
          </div>

          <canvas ref={canvas} className="hidden" />
          <div className="aspect-[1200/630] overflow-hidden rounded-[14px] bg-frame">
            {png && (
              // eslint-disable-next-line @next/next/no-img-element -- a picture drawn on this page
              <img src={png} alt={`${story.label}: ${story.value}. ${story.detail}`} className="size-full" />
            )}
          </div>
          <p className="mt-3 text-[12px] text-ink-3">Only the amount goes in the picture. No card numbers, no purchases.</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {canShare && (
              <button type="button" onClick={share} className="press inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-[14px] font-medium text-paper hover:bg-ink/85">
                <Export size={16} aria-hidden />
                Share
              </button>
            )}
            <a
              href={png ?? undefined}
              download={`${story.file}.png`}
              className={cx(
                "press inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-medium",
                canShare ? "bg-sunk text-ink shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.08)] hover:bg-well" : "bg-ink text-paper hover:bg-ink/85",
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
              {copied ? <Check size={16} weight="bold" aria-hidden /> : <Copy size={16} aria-hidden />}
              {copied ? "Copied" : "Copy text"}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
