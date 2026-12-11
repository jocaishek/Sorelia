"use client";

import Link from "next/link";
import { CreditCard, House } from "@phosphor-icons/react";
import { Shell } from "@/components/shell";
import { Page, Tile } from "@/components/ui";

/** Unknown addresses keep the sidebar and offer the two main places to go. */
export default function NotFound() {
  return (
    <Shell notFound>
      <Page title="Page not found" sub="The link may be old or mistyped">
        <Tile span={12}>
          <div className="flex flex-wrap gap-2">
            <Link href="/" className="press inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-[14px] font-medium text-paper hover:bg-ink/85">
              <House size={16} weight="fill" aria-hidden />
              Go home
            </Link>
            <Link
              href="/wallet"
              className="press inline-flex h-10 items-center gap-2 rounded-full bg-sunk px-4 text-[14px] font-medium text-ink shadow-[inset_0_0_0_1px_rgb(var(--hair)/0.08)] hover:bg-well"
            >
              <CreditCard size={16} aria-hidden />
              See your cards
            </Link>
          </div>
        </Tile>
      </Page>
    </Shell>
  );
}
