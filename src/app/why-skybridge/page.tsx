import type { Metadata } from "next";
import { OnboardingTimeline } from "../_components/onboarding-timeline";
import { ContentSection, DraftBadge, PageHero, SectionHeading } from "../_components/page-components";

export const metadata: Metadata = {
  title: "Why SkyBridge",
  description:
    "Draft overview of the integrated partner positioning for SkyBridge.",
};

export default function WhySkyBridgePage() {
  return (
    <>
      <PageHero
        eyebrow="Why SkyBridge"
        title="People, technology, and operations in one conversation"
        description="This is a draft framing based on the supplied requirements. Comparative claims and delivery capabilities require client confirmation."
      >
        <DraftBadge />
      </PageHero>
      <ContentSection>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["People", "Workforce and BPO service scope pending confirmation."],
            ["Technology", "Platforms and integration capabilities pending confirmation."],
            ["Operations", "Business setup and operational support scope pending confirmation."],
          ].map(([title, description]) => (
            <article
              key={title}
              className="rounded-2xl border border-(--marketing-border) bg-white p-6"
            >
              <h2 className="text-xl font-semibold text-(--marketing-brand-navy)">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-(--marketing-text-body)">
                {description}
              </p>
            </article>
          ))}
        </div>
      </ContentSection>
      <ContentSection className="bg-(--marketing-surface)">
        <SectionHeading
          eyebrow="Delivery context"
          title="Philippines-focused information needs validation"
          description="Any claims about talent availability, language, cost, compliance, or delivery standards will be added only after SkyBridge confirms the wording and evidence."
        />
      </ContentSection>
      <OnboardingTimeline />
    </>
  );
}
