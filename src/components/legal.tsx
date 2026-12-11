import Link from "next/link";
import type { ReactNode } from "react";
import { Wordmark } from "@/components/shell";
import s from "./legal.module.css";

/** Privacy and terms: one plain page each, in the landing page's light. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <main className={s.page}>
      <nav className={s.nav}>
        <Link href="/landing" aria-label="Sorelia">
          <Wordmark />
        </Link>
        <Link href="/welcome" className={s.btn}>
          Get started
        </Link>
      </nav>
      <article className={s.doc}>
        <h1 className={s.h1}>{title}</h1>
        <p className={s.updated}>Updated {updated}</p>
        {children}
      </article>
      <footer className={s.foot}>
        <Link href="/landing">Home</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <span>© 2026 Sorelia</span>
      </footer>
    </main>
  );
}
