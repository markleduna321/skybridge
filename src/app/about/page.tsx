import type { Metadata } from "next";
import { ContentSection, DraftBadge, PageHero, SectionHeading } from "../_components/page-components";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Draft company overview for SkyBridge Business Solutions, based in San Carlos City, Philippines.",
};

const values = ["Integrity", "Excellence", "Partnership", "Accountability"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SkyBridge"
        title="An integrated business solutions partner"
        description="The company positioning, story, and values on this page are a draft assembled from the project brief and require SkyBridge review."
      >
        <DraftBadge />
      </PageHero>
      <ContentSection>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <SectionHeading
              eyebrow="Company profile"
              title="Based in San Carlos City"
              description="The project brief identifies SkyBridge Business Solutions in San Carlos City, Negros Occidental, Philippines. An approved company history and leadership profile have not yet been supplied."
            />
          </div>
          <aside className="rounded-2xl border border-(--marketing-border) bg-(--marketing-surface) p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-(--marketing-brand-royal)">
              Assets pending
            </p>
            <p className="mt-3 text-sm leading-6">
              Authentic team, leadership, and office photography will be added
              after SkyBridge supplies and approves the assets.
            </p>
          </aside>
        </div>
      </ContentSection>
      <ContentSection className="bg-(--marketing-surface)">
        <SectionHeading
          eyebrow="Draft values"
          title="Values listed in the project brief"
          description="Confirm the final wording and meaning of each value before publication."
        />
        <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <li
              key={value}
              className="rounded-xl border border-(--marketing-border) bg-white p-5 text-sm font-semibold text-(--marketing-brand-navy)"
            >
              {value}
            </li>
          ))}
        </ul>
      </ContentSection>
    </>
  );
}
