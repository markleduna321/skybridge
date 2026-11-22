import type { Metadata } from "next";
import Link from "next/link";
import { AiAutomationBand } from "./_components/ai-automation-band";
import { BookingNotice, ContentSection, SectionHeading } from "./_components/page-components";
import { HeroBridgeScene } from "./_components/hero-bridge-scene";
import { OnboardingTimeline } from "./_components/onboarding-timeline";
import { PillarGrid } from "./_components/pillar-grid";
import { WhySkyBridgeBand } from "./_components/why-skybridge-band";
import { industries } from "@/features/site-content/industries";
import { siteConfig } from "@/features/site-content/site-config";

export const metadata: Metadata = {
  title: "Your Partner in Business Growth",
  description:
    "SkyBridge brings together people, technology, and operational expertise for business growth.",
};

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-white">
        <div className="mx-auto grid min-h-[calc(100svh-8rem)] max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:px-10 lg:py-20">
          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-(--marketing-brand-royal)">
              BPO • Technology • Workforce • Business Solutions
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.05em] text-(--marketing-brand-navy) sm:text-6xl lg:text-7xl">
              Your Partner in Business Growth
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-(--marketing-text-body)">
              SkyBridge combines people, technology, and operational expertise
              to help businesses establish, manage, and scale with confidence.
              This draft positioning is pending client review.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled
                title={siteConfig.booking.reason}
                className="inline-flex min-h-12 cursor-not-allowed items-center justify-center rounded-full bg-slate-200 px-6 text-sm font-semibold text-slate-700"
              >
                {siteConfig.booking.label}
                <span className="ml-2 rounded-full bg-white px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-slate-700">
                  Unavailable
                </span>
              </button>
              <Link
                href="/solutions"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-(--marketing-border) bg-white px-6 text-sm font-semibold text-(--marketing-brand-navy) hover:border-(--marketing-brand-royal) hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal)"
              >
                Explore our solutions
              </Link>
            </div>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">
              Booking is unavailable until the appointment link is confirmed.
            </p>
          </div>
          <div className="mx-auto w-full max-w-[34rem] lg:ml-auto">
            <HeroBridgeScene />
          </div>
        </div>
      </section>

      <PillarGrid />
      <AiAutomationBand />

      <ContentSection>
        <SectionHeading
          eyebrow="Priority industries"
          title="Industry areas identified for the new site"
          description="These are the seven priority verticals listed in the requirements; detailed service claims remain subject to review."
        />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => (
            <li
              key={industry.id}
              className="rounded-xl border border-(--marketing-border) bg-white p-5 text-sm font-semibold text-(--marketing-brand-navy)"
            >
              {industry.name}
            </li>
          ))}
        </ul>
        <Link
          href="/industries"
          className="mt-6 inline-flex min-h-11 items-center rounded-full border border-(--marketing-border) px-5 text-sm font-semibold text-(--marketing-brand-navy) hover:border-(--marketing-brand-royal) hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--marketing-brand-royal)"
        >
          View industries
        </Link>
      </ContentSection>

      <WhySkyBridgeBand />
      <OnboardingTimeline />

      <ContentSection className="bg-(--marketing-surface)">
        <SectionHeading
          eyebrow="Insights"
          title="Articles are being prepared"
          description="Four pillar-focused articles are planned. Titles and copy will be added when SkyBridge supplies and approves them."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {["BPO", "SaaS & Technology", "EOR & Workforce", "Business Setup"].map(
            (pillar) => (
              <li
                key={pillar}
                className="rounded-2xl border border-(--marketing-border) bg-white p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-(--marketing-brand-royal)">
                  {pillar}
                </p>
                <p className="mt-3 text-sm leading-6 text-(--marketing-text-body)">
                  Article content pending.
                </p>
              </li>
            ),
          )}
        </ul>
        <Link
          href="/insights"
          className="mt-6 inline-flex min-h-11 items-center rounded-full border border-(--marketing-border) px-5 text-sm font-semibold text-(--marketing-brand-navy) hover:border-(--marketing-brand-royal) hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--marketing-brand-royal)"
        >
          Visit Insights
        </Link>
      </ContentSection>

      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-[var(--marketing-section-space)]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 rounded-3xl bg-(--marketing-brand-navy) p-7 text-white sm:p-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:p-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
              Continue the conversation
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
              Ready to explore your options?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-blue-50/90">
              The booking calendar and online inquiry submission are not
              configured yet. Contact details are available while those
              services are prepared.
            </p>
          </div>
          <div className="lg:justify-self-end">
            <BookingNotice />
            <Link
              href="/contact"
              className="mt-4 inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-(--marketing-brand-navy) hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              View contact details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
