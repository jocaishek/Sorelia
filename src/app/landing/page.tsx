import type { Metadata } from "next";
import { PLACES } from "@/lib/sample";
import { Landing } from "./landing";
import { feeChecks, kindAnswers, storeRules } from "./sections";

export const metadata: Metadata = {
  title: "Sorelia · The card that pays most, at every store",
  description: `Sorelia knows which of your cards pays most at ${PLACES.length.toLocaleString("en-US")} stores.`,
};

export default function LandingPage() {
  return <Landing stores={PLACES.length} answers={kindAnswers()} rules={storeRules()} fees={feeChecks()} />;
}
