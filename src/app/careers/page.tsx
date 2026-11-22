import type { Metadata } from "next";
import { ContentSection, DraftBadge, PageHero } from "../_components/page-components";

export const metadata: Metadata = {
  title: "Careers",
  description: "Career opportunities at SkyBridge Business Solutions.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build your career with SkyBridge"
        description="This page will show confirmed vacancies when the TimeSync recruitment integration and approved role details are available."
      >
        <DraftBadge />
      </PageHero>
      <ContentSection>
        <section
          aria-labelledby="open-roles-heading"
          className="rounded-2xl border border-(--marketing-border) bg-(--marketing-surface) p-6 sm:p-8"
        >
          <p className="text-xs font-bold uppercase tracking-wide text-(--marketing-brand-royal)">
            Open positions
          </p>
          <h2
            id="open-roles-heading"
            className="mt-3 text-2xl font-semibold text-(--marketing-brand-navy)"
          >
            No vacancies are listed at this time
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-(--marketing-text-body)">
            Roles will be displayed here after SkyBridge confirms the openings
            and the TimeSync API is configured. Applications are not being
            accepted through this site.
          </p>
        </section>
      </ContentSection>
    </>
  );
}
