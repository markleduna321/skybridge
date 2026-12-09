import type { ComponentType } from "react";
import Link from "next/link";
import type { SolutionPillar, SolutionPillarId } from "@/features/site-content/types";
import { solutions } from "@/features/site-content/solutions";
import { BookingButton } from "../../_components/booking-button";
import { ClosingCtaBand } from "../../_components/home-sections";
import {
  buttonStyles,
  ContentSection,
  faqSchema,
  FaqList,
  IllustrativeLabel,
  JsonLd,
  PageHero,
  SectionHeading,
} from "../../_components/page-components";
import { pillarIcons } from "../../_components/pillar-icons";
import {
  ComplianceDisclaimer,
  ComplianceLedgerCard,
  EngagementModels,
  EorResponsibilitySplit,
  FrictionCollapseCard,
  LaunchCard,
  LaunchMilestoneRail,
  ValueStrip,
} from "./pillar-features";
import { ProductMock } from "./product-mocks";
import { ShiftCoverageCard } from "./shift-coverage-card";
import { SolutionCategories } from "./solution-categories";

export function getSolution(id: SolutionPillarId): SolutionPillar {
  const solution = solutions.find((item) => item.id === id);
  if (!solution) {
    throw new Error(`Missing required solution pillar: ${id}`);
  }
  return solution;
}

const heroVisuals: Record<SolutionPillarId, ComponentType> = {
  "bpo-services": ShiftCoverageCard,
  "saas-technology": FrictionCollapseCard,
  "eor-workforce": ComplianceLedgerCard,
  "business-setup": LaunchCard,
};

export function SolutionPage({ solution }: { solution: SolutionPillar }) {
  const HeroVisual = heroVisuals[solution.id];
  const Icon = pillarIcons[solution.id];
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.title,
    description: solution.subheadline,
    serviceType: solution.categories.map((category) => category.title),
    areaServed: ["PH", "US", "EU"],
    provider: {
      "@type": "Organization",
      name: "SkyBridge Business Solutions",
    },
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema(solution.faqs)} />
      <PageHero
        eyebrow={`Pillar ${solution.number} · ${solution.shortTitle}`}
        title={solution.headline}
        description={solution.subheadline}
        aside={<HeroVisual />}
      >
        <BookingButton />
        <Link href="#services" className={buttonStyles.onDark}>
          View services
        </Link>
      </PageHero>

      <ContentSection id="services" labelledBy="services-heading">
        {solution.id === "bpo-services" || solution.id === "saas-technology" ? (
          <SolutionCategories solution={solution} />
        ) : (
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="grid size-12 place-items-center rounded-2xl bg-blue-50 text-(--marketing-brand-royal)">
              <Icon aria-hidden="true" className="size-6" />
            </span>
            <div className="mt-5">
              <SectionHeading
                id="services-heading"
                eyebrow={`${solution.categories.length} service categories`}
                title={`What ${solution.shortTitle} Covers`}
              />
            </div>
            <nav aria-label={`${solution.shortTitle} categories`} className="mt-6 hidden lg:block">
              <ul className="space-y-1 border-l border-(--marketing-border)">
                {solution.categories.map((category, index) => (
                  <li key={category.id}>
                    <a
                      href={`#${category.id}`}
                      className="-ml-px flex gap-3 border-l-2 border-transparent py-1.5 pl-4 text-sm text-slate-600 hover:border-(--marketing-brand-royal) hover:text-(--marketing-brand-navy) focus-visible:outline-2 focus-visible:outline-(--marketing-brand-royal)"
                    >
                      <span className="font-mono text-xs text-slate-500">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {category.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {solution.categories.map((category, index) => (
              <li
                key={category.id}
                id={category.id}
                className="scroll-mt-28 rounded-2xl border border-(--marketing-border) bg-white p-6 transition-colors hover:border-blue-200 motion-reduce:transition-none sm:p-7"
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
                      className="rounded-full bg-(--marketing-surface) px-3 py-1.5 text-xs font-medium leading-5 text-(--marketing-text-body) ring-1 ring-inset ring-(--marketing-border)"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
        )}
      </ContentSection>

      {solution.id === "bpo-services" && (
        <ContentSection className="bg-(--marketing-dark) text-white">
          <EngagementModels />
        </ContentSection>
      )}

      {solution.products && (
        <ContentSection className="bg-(--marketing-dark) text-white" labelledBy="products-heading">
          <SectionHeading
            id="products-heading"
            tone="dark"
            eyebrow="Technology portfolio"
            title="Systems Ready to Deploy for Your Team"
            description="Explore the platforms we implement and support, then book a demo to see one configured for your workflow."
          />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {solution.products.map((product, index) => (
              <li
                key={product.name}
                className={`flex flex-col rounded-3xl border border-(--marketing-border) bg-white p-6 text-(--marketing-text-body) ${index === 0 ? "xl:col-span-2" : ""}`}
              >
                <div className="relative rounded-2xl bg-gradient-to-br from-blue-50 to-white p-4">
                  <IllustrativeLabel className="absolute right-3 top-3 z-10" />
                  <div className="pt-7">
                    <ProductMock kind={product.kind} />
                  </div>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-(--marketing-brand-navy)">
                  {product.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6">{product.description}</p>
                <BookingButton
                  topic={product.name}
                  variant="secondary"
                  className="mt-6 min-h-11! self-start"
                >
                  {product.ctaLabel}
                </BookingButton>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <ValueStrip />
          </div>
        </ContentSection>
      )}

      {solution.id === "eor-workforce" && (
        <ContentSection className="bg-(--marketing-dark) text-white">
          <EorResponsibilitySplit />
        </ContentSection>
      )}

      {solution.id === "business-setup" && (
        <ContentSection className="bg-(--marketing-dark) text-white">
          <SectionHeading
            tone="dark"
            eyebrow="Launch milestones"
            title="From Registration to a Running Operation"
            description="Each milestone builds on the last, so your business is established correctly and ready to operate."
          />
          <div className="mt-10">
            <LaunchMilestoneRail />
          </div>
        </ContentSection>
      )}

      <ContentSection labelledBy="faq-heading">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQs"
            title="Common Questions"
            description="Have a question that isn't covered here? Book a discovery call and we'll walk through it with you."
          />
          <div className="space-y-6">
            <FaqList faqs={solution.faqs} />
            {solution.regulatoryDisclaimer && (
              <ComplianceDisclaimer text={solution.regulatoryDisclaimer} />
            )}
          </div>
        </div>
      </ContentSection>

      <ClosingCtaBand />
    </>
  );
}
