import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";

export const metadata: Metadata = { title: "Terms · Sorelia" };

export default function Terms() {
  return (
    <LegalPage title="Terms" updated="December 11, 2026">
      <h2>What Sorelia is</h2>
      <p>
        Sorelia suggests which of your cards to use at a store, from the cards&rsquo; published reward terms. It is a
        guide, not financial advice. It doesn&rsquo;t apply for, manage or pay with any card. Sorelia is free to use.
      </p>

      <h2>Answers can be wrong</h2>
      <p>
        Issuers change their terms, and how a purchase is coded is up to the store and the card network, so a rate
        Sorelia shows can be out of date or not match what you earn. Check your card&rsquo;s terms before you rely on an
        answer.
      </p>

      <h2>Sample data</h2>
      <p>The example wallet, rates, spending and credits on the landing page and in the demo are sample data.</p>

      <h2>Names and marks</h2>
      <p>
        Card names, card images and store names belong to their owners. Sorelia isn&rsquo;t affiliated with or endorsed
        by any issuer or store.
      </p>

      <h2>No warranty</h2>
      <p>
        Sorelia is provided as is, without warranties of any kind. As far as the law allows, Sorelia isn&rsquo;t liable
        for rewards missed or fees paid because of a suggestion it made.
      </p>

      <h2>Changes</h2>
      <p>If these terms change, this page will say what changed and when.</p>
    </LegalPage>
  );
}
