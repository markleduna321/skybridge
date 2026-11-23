import { BookOpen } from "lucide-react";
import Link from "next/link";
import { plannedArticles } from "@/features/site-content/insights";
import { BookingButton } from "./booking-button";
import { IndustriesCarousel } from "./industries-carousel";
import { buttonStyles, ContentSection, SectionHeading } from "./page-components";
import { pillarIcons } from "./pillar-icons";

export function IndustriesShowcase() {
  return (
    <ContentSection labelledBy="industries-heading">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          id="industries-heading"
          eyebrow="Industries we serve"
          title="Specialized Support for Seven Core Industries"
          description="Teams and systems shaped around the workflows, terminology, and documentation your sector depends on."
        />
        <Link href="/industries" className={buttonStyles.secondary}>
          View all industries
        </Link>
      </div>
      <IndustriesCarousel />
    </ContentSection>
  );
}

const integratedPoints = [
  {
    title: "People",
    description: "Dedicated Philippine professionals for support, operations, sales, and specialized work.",
  },
  {
    title: "Technology",
    description: "HRIS, CRM, lead generation, hosting, and automation configured around your team.",
  },
  {
    title: "Operations",
    description: "Business setup, EOR, compliance, SOPs, and HR structure handled locally.",
  },
];

export function WhySkyBridgeBand() {
  return (
    <section
      aria-labelledby="why-heading"
      className="relative overflow-hidden bg-(--marketing-brand-navy) px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-[var(--marketing-section-space)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 size-[36rem] rounded-full bg-(--marketing-brand-royal)/40 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
        <div>
          <SectionHeading
            id="why-heading"
            tone="dark"
            eyebrow="Why SkyBridge"
            title="One Integrated Partner Instead of Four Separate Vendors"
            description="People, technology, and operational expertise under one roof — so the team, the systems, and the setup all work from the same plan."
          />
          <Link
            href="/why-skybridge"
            className={`mt-8 ${buttonStyles.onDark}`}
          >
            Why businesses choose SkyBridge
          </Link>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3">
          {integratedPoints.map((point, index) => (
            <li
              key={point.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <span className="font-mono text-xs font-semibold text-amber-200">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-xl font-semibold">{point.title}</h3>
              <p className="mt-2 text-sm leading-6 text-blue-50/80">
                {point.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FeaturedInsightsPreview() {
  return (
    <ContentSection labelledBy="insights-heading">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          id="insights-heading"
          eyebrow="Insights"
          title="Practical Guides for Growing Businesses"
          description="One focused guide for each pillar, written for founders and operators planning their next step."
        />
        <Link href="/insights" className={buttonStyles.secondary}>
          Visit Insights
        </Link>
      </div>
      <ArticleGrid className="mt-10 sm:grid-cols-2 lg:grid-cols-4" />
    </ContentSection>
  );
}

export function ArticleGrid({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid gap-5 ${className}`}>
      {plannedArticles.map((article) => {
        const Icon = pillarIcons[article.pillar];
        return (
          <li
            key={article.pillar}
            className="group flex flex-col overflow-hidden rounded-2xl border border-(--marketing-border) bg-white"
          >
            <div className="relative flex h-36 items-end overflow-hidden bg-gradient-to-br from-(--marketing-brand-navy) to-(--marketing-brand-royal) p-5">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:16px_16px]"
              />
              <Icon aria-hidden="true" className="absolute right-5 top-5 size-10 text-white/25" />
              <span className="relative rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                {article.pillarLabel}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-base font-semibold leading-6 text-(--marketing-brand-navy)">
                {article.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-6">{article.excerpt}</p>
              <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <BookOpen aria-hidden="true" className="size-3.5" />
                Coming soon
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function ClosingCtaBand({
  title = "Ready to Scale Your Business?",
  description = "Let's build a smarter, more efficient operation together.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-(--marketing-brand-navy) px-7 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-(--marketing-brand-royal)/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/3 size-80 rounded-full bg-(--marketing-brand-gold)/20 blur-3xl"
        />
        <div className="relative grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center">
          <div>
            <h2 className="font-heading text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
              {title}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-blue-50/85">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <BookingButton className="bg-white! text-(--marketing-brand-navy)! hover:bg-blue-50!" />
            <Link href="/contact" className={buttonStyles.onDark}>
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
