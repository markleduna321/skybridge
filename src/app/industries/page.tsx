import type { Metadata } from "next";
import { industries } from "@/features/site-content/industries";
import {
  ContentSection,
  DraftBadge,
  PageHero,
} from "../_components/page-components";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Industry areas identified for review in the SkyBridge website requirements.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Priority industries identified for the new site"
        description="The seven verticals below come from the supplied requirements. Service examples and sector-specific claims are not published until SkyBridge confirms them."
      >
        <DraftBadge />
      </PageHero>
      <ContentSection>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => (
            <li
              key={industry.id}
              className="rounded-2xl border border-(--marketing-border) bg-white p-6"
            >
              <span className="font-mono text-xs font-semibold tabular-nums text-(--marketing-brand-royal)">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-4 text-xl font-semibold text-(--marketing-brand-navy)">
                {industry.name}
              </h2>
              <p className="mt-3 text-sm leading-6 text-(--marketing-text-body)">
                Detailed service information pending client review.
              </p>
            </li>
          ))}
        </ul>
      </ContentSection>
    </>
  );
}
