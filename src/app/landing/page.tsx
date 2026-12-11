import type { Metadata } from "next";
import { storeFigure } from "./figure";
import { Landing } from "./landing";

export const metadata: Metadata = {
  title: "Sorelia · The card that pays most, at every store",
  description: "Sorelia knows which of your cards pays most at 547 stores.",
};

export default function LandingPage() {
  return <Landing figure={storeFigure()} />;
}
