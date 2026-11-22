import Link from "next/link";
import type { SolutionPillar, SolutionPillarId } from "@/features/site-content/types";
import { solutions } from "@/features/site-content/solutions";
import {
  BookingNotice,
  ConceptualLabel,
  ContentSection,
  DraftBadge,
  PageHero,
  SectionHeading,
} from "../../_components/page-components";

export function getSolution(id: SolutionPillarId): SolutionPillar {
  const solution = solutions.find((item) => item.id === id);
  if (!solution) {
    throw new Error(`Missing required solution pillar: ${id}`);
  }
  return solution;
}

export function SolutionPage({ solution }: { solution: SolutionPillar }) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.title,
    description: solution.summary,
    serviceType: solution.categories.map((category) => category.title),
    provider: {
      "@type": "Organization",
      name: "SkyBridge Business Solutions",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        eyebrow={`Solution pillar · ${solution.categories.length} documented categories`}
        title={solution.title}
        description={solution.summary}
      >
        <DraftBadge />
      </PageHero>

      <ContentSection>
        <SectionHeading
          eyebrow="Proposed scope"
          title="Service categories from the project brief"
          description="The list reflects the supplied requirements. SkyBridge must confirm availability, delivery scope, and public wording before launch."
        />
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {solution.categories.map((category, index) => (
            <li
              key={category.id}
              className="rounded-2xl border border-(--marketing-border) bg-white p-6 sm:p-7"
            >
              <span className="font-mono text-xs font-semibold tabular-nums text-(--marketing-brand-royal)">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-(--marketing-brand-navy)">
                {category.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-(--marketing-surface) px-3 py-1.5 text-xs leading-5 text-(--marketing-text-body)"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </ContentSection>

      {solution.products && (
        <ContentSection className="bg-(--marketing-surface)">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Technology portfolio"
              title="Conceptual product previews"
              description="Names and descriptions are draft content. These cards are not representations of functioning or currently available products."
            />
            <ConceptualLabel />
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {solution.products.map((product) => (
              <li
                key={product.name}
                className="flex min-h-52 flex-col rounded-2xl border border-(--marketing-border) bg-white p-6"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-(--marketing-brand-royal)">
                  Conceptual interface
                </span>
                <h3 className="mt-4 text-lg font-semibold text-(--marketing-brand-navy)">
                  {product.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-(--marketing-text-body)">
                  Product details and availability pending client confirmation.
                </p>
                <button
                  type="button"
                  disabled
                  title="Demo scheduling is not configured."
                  className="mt-5 min-h-10 cursor-not-allowed self-start rounded-full border border-(--marketing-border) px-4 text-sm font-semibold text-slate-600 opacity-70"
                >
                  {product.ctaLabel} — unavailable
                </button>
              </li>
            ))}
          </ul>
        </ContentSection>
      )}

      {solution.id === "bpo-services" && (
        <ContentSection className="bg-(--marketing-surface)">
          <SectionHeading
            eyebrow="Engagement models · draft"
            title="Potential ways to structure support"
            description="Confirm which models SkyBridge currently offers before publishing."
          />
          <ul className="mt-7 grid gap-3 sm:grid-cols-3">
            {["Dedicated Specialist", "Managed Team", "Flexible Scaling"].map(
              (model) => (
                <li
                  key={model}
                  className="rounded-xl border border-(--marketing-border) bg-white p-5 text-sm font-semibold text-(--marketing-brand-navy)"
                >
                  {model}
                </li>
              ),
            )}
          </ul>
        </ContentSection>
      )}

      {solution.regulatoryDisclaimer && (
        <ContentSection>
          <aside className="rounded-2xl border border-amber-300 border-l-4 bg-amber-50 p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
              Required EOR disclaimer · legal review required
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-800">
              {solution.regulatoryDisclaimer}
            </p>
          </aside>
        </ContentSection>
      )}

      <ContentSection className="bg-(--marketing-surface)">
        <div className="grid gap-8 rounded-3xl border border-(--marketing-border) bg-white p-6 sm:p-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Next steps"
              title="Discuss a potential fit"
              description="Booking is not available yet. Contact details are available while scheduling and online inquiry tools are prepared."
            />
          </div>
          <div className="lg:justify-self-end">
            <BookingNotice />
            <Link
              href="/contact"
              className="mt-4 inline-flex min-h-11 items-center rounded-full bg-(--marketing-brand-royal) px-5 text-sm font-semibold text-white hover:bg-(--marketing-brand-royal-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal)"
            >
              View contact details
            </Link>
          </div>
        </div>
      </ContentSection>
    </>
  );
}
