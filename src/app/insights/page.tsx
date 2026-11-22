import type { Metadata } from "next";
import { ContentSection, DraftBadge, PageHero } from "../_components/page-components";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Four planned pillar-focused articles for SkyBridge Business Solutions.",
};

const pillars = [
  "BPO Services",
  "SaaS & Technology",
  "EOR & Workforce",
  "Business Setup",
];

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Practical resources are in preparation"
        description="The four new pillar-focused articles will be published after SkyBridge supplies and approves their content. Legacy WordPress articles are not being migrated."
      >
        <DraftBadge />
      </PageHero>
      <ContentSection>
        <ul className="grid gap-4 sm:grid-cols-2">
          {pillars.map((pillar) => (
            <li
              key={pillar}
              className="min-h-44 rounded-2xl border border-(--marketing-border) bg-white p-6"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-(--marketing-brand-royal)">
                {pillar}
              </p>
              <h2 className="mt-4 text-xl font-semibold text-(--marketing-brand-navy)">
                Article content pending
              </h2>
              <p className="mt-3 text-sm leading-6 text-(--marketing-text-body)">
                No article title or copy has been supplied for publication.
              </p>
            </li>
          ))}
        </ul>
      </ContentSection>
    </>
  );
}
