import type { Metadata } from "next";
import { getSolution, SolutionPage } from "../_components/solution-page";

export const metadata: Metadata = {
  title: "SaaS & Technology Solutions",
  description:
    "Draft overview of SkyBridge technology and automation categories.",
};

export default function SaasTechnologyPage() {
  return <SolutionPage solution={getSolution("saas-technology")} />;
}
