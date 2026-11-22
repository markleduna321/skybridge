import type { Metadata } from "next";
import { getSolution, SolutionPage } from "../_components/solution-page";

export const metadata: Metadata = {
  title: "Business Setup & Operational Development",
  description:
    "Draft overview of business setup and operational development categories.",
};

export default function BusinessSetupPage() {
  return <SolutionPage solution={getSolution("business-setup")} />;
}
