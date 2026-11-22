import type { Metadata } from "next";
import { getSolution, SolutionPage } from "../_components/solution-page";

export const metadata: Metadata = {
  title: "BPO Services",
  description: "Draft overview of SkyBridge BPO service categories.",
};

export default function BpoServicesPage() {
  return <SolutionPage solution={getSolution("bpo-services")} />;
}
