import type { Metadata } from "next";
import { getSolution, SolutionPage } from "../_components/solution-page";

export const metadata: Metadata = {
  title: "BPO Services",
  description:
    "Dedicated Philippine BPO teams for customer experience, virtual assistance, back-office operations, sales, and digital marketing.",
};

export default function BpoServicesPage() {
  return <SolutionPage solution={getSolution("bpo-services")} />;
}
