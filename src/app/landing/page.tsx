import type { Metadata } from "next";
import { Landing } from "./landing";
import { feeChecks, kindAnswers, storeRules } from "./sections";

export const metadata: Metadata = {
  title: "Sorelia · The card that pays most, at every store",
  description: "Sorelia knows which of your cards pays most at 547 stores.",
};

export default function LandingPage() {
  return <Landing answers={kindAnswers()} rules={storeRules()} fees={feeChecks()} />;
}
