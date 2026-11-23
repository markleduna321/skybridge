import type { Metadata } from "next";
import { getSolution, SolutionPage } from "../_components/solution-page";

export const metadata: Metadata = {
  title: "EOR & Workforce Solutions",
  description:
    "Hire via EOR in the Philippines without a local entity — contracts, payroll, statutory compliance, and HR administration managed.",
};

export default function EorWorkforcePage() {
  return <SolutionPage solution={getSolution("eor-workforce")} />;
}
