import type { Metadata } from "next";
import { getSolution, SolutionPage } from "../_components/solution-page";

export const metadata: Metadata = {
  title: "EOR & Workforce Solutions",
  description:
    "Draft overview of Philippine Employer of Record and workforce solution categories.",
};

export default function EorWorkforcePage() {
  return <SolutionPage solution={getSolution("eor-workforce")} />;
}
