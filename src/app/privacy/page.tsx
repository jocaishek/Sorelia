import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";

export const metadata: Metadata = { title: "Privacy · Sorelia" };

export default function Privacy() {
  return (
    <LegalPage title="Privacy" updated="December 11, 2026">
      <p>
        Sorelia has no accounts and no bank login. You pick your cards from a list, and you never type a card number.
      </p>

      <h2>What you add stays in this browser</h2>
      <p>
        The cards you add, your settings and anything else you enter are saved in this browser&rsquo;s local storage, on
        this device. Sorelia doesn&rsquo;t send them anywhere, and there is no server copy.
      </p>

      <h2>No analytics, ads or trackers</h2>
      <p>
        Sorelia loads no third-party scripts, and its fonts are served with the site. Some card pictures load from the
        card issuers&rsquo; and other public sites, which see an ordinary image request from your browser, the same as
        any web page.
      </p>

      <h2>Hosting</h2>
      <p>
        The site is served by Vercel, which keeps standard request logs, such as the IP address and the page asked for,
        to run and protect the service.
      </p>

      <h2>Deleting your data</h2>
      <p>Clear this site&rsquo;s data in your browser&rsquo;s settings and everything Sorelia saved is gone.</p>

      <h2>Changes</h2>
      <p>If any of this changes, this page will say what changed and when.</p>
    </LegalPage>
  );
}
