import type { Metadata } from "next";
import { getSolution, SolutionPage } from "../_components/solution-page";

export const metadata: Metadata = {
  title: "Business Setup & Operational Development",
  description:
    "Philippine business registration (SEC, BIR, LGU permits), SOP design, HR policies, and operational consulting.",
};

export default function BusinessSetupPage() {
  return <SolutionPage solution={getSolution("business-setup")} />;
}
