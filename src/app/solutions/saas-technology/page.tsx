import type { Metadata } from "next";
import { getSolution, SolutionPage } from "../_components/solution-page";

export const metadata: Metadata = {
  title: "SaaS & Technology Solutions",
  description:
    "HRIS, lead generation, web hosting, Zoho CRM, custom applications, and practical AI automation built around your team.",
};

export default function SaasTechnologyPage() {
  return <SolutionPage solution={getSolution("saas-technology")} />;
}
