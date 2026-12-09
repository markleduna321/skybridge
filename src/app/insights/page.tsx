import type { Metadata } from "next";
import { ArticleGrid, ClosingCtaBand } from "../_components/home-sections";
import { ContentSection, PageHero } from "../_components/page-components";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical guides on BPO teams, business technology, hiring via EOR, and business setup in the Philippines.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Practical Guides for Growing Businesses"
        description="One focused guide for each SkyBridge pillar — written for founders and operators planning their next step in the Philippines."
      />
      <ContentSection className="bg-(--marketing-dark) text-white">
        <ArticleGrid className="sm:grid-cols-2" />
      </ContentSection>
      <ClosingCtaBand title="Have a Question Before Then?" description="Book a discovery call and talk it through with our team directly." />
    </>
  );
}
