import {
  BadgeDollarSign,
  Check,
  GraduationCap,
  Languages,
  Users,
  X,
} from "lucide-react";
import type { Metadata } from "next";
import { BookingButton } from "../_components/booking-button";
import { ClosingCtaBand } from "../_components/home-sections";
import { OnboardingTimeline } from "../_components/onboarding-timeline";
import { ContentSection, PageHero, SectionHeading } from "../_components/page-components";

export const metadata: Metadata = {
  title: "Why SkyBridge",
  description:
    "One integrated partner for people, technology, and operations — and why the Philippines is a strong base for growing teams.",
};

const comparison = [
  {
    topic: "Outsourced teams",
    separate: "A BPO vendor",
    integrated: "SkyBridge BPO Services",
  },
  {
    topic: "Business software",
    separate: "A software or IT agency",
    integrated: "SkyBridge SaaS & Technology",
  },
  {
    topic: "Employment & payroll",
    separate: "An EOR or payroll provider",
    integrated: "SkyBridge EOR & Workforce",
  },
  {
    topic: "Setup & compliance",
    separate: "A local consultant",
    integrated: "SkyBridge Business Setup",
  },
];

const philippines = [
  {
    icon: Languages,
    title: "English fluency",
    description: "Clear, professional communication with your customers and internal teams.",
  },
  {
    icon: Users,
    title: "Cultural alignment",
    description: "Strong familiarity with Western business culture and customer expectations.",
  },
  {
    icon: GraduationCap,
    title: "Skilled talent",
    description: "Professionals across customer service, finance, engineering support, and technology.",
  },
  {
    icon: BadgeDollarSign,
    title: "Cost efficiency",
    description: "Build capable teams while keeping operating costs sustainable as you grow.",
  },
];

export default function WhySkyBridgePage() {
  return (
    <>
      <PageHero
        eyebrow="Why SkyBridge"
        title="People, Technology, and Operations Under One Roof"
        description="Most growing businesses juggle separate vendors for staffing, software, payroll, and setup. SkyBridge brings all four together so everything works from the same plan."
      >
        <BookingButton />
      </PageHero>

      <ContentSection labelledBy="compare-heading">
        <SectionHeading
          id="compare-heading"
          eyebrow="The integrated difference"
          title="One SkyBridge Partner vs. Managing Four Separate Vendors"
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="rounded-3xl border border-(--marketing-border) bg-(--marketing-surface) p-7 sm:p-9">
            <h3 className="text-lg font-semibold text-slate-700">Four separate vendors</h3>
            <ul className="mt-6 space-y-3">
              {comparison.map((row) => (
                <li key={row.topic} className="flex items-start gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/60 p-4">
                  <X aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-slate-500" />
                  <span className="text-sm">
                    <span className="block font-semibold text-slate-700">{row.separate}</span>
                    <span className="text-slate-500">{row.topic} · separate contract, contacts, and onboarding</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-(--marketing-dark) p-7 text-white sm:p-9">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-(--marketing-brand-royal)/50 blur-3xl" />
            <h3 className="relative text-lg font-semibold">One integrated SkyBridge partner</h3>
            <ul className="relative mt-6 space-y-3">
              {comparison.map((row) => (
                <li key={row.topic} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-(--marketing-brand-gold)" />
                  <span className="text-sm">
                    <span className="block font-semibold">{row.integrated}</span>
                    <span className="text-blue-50/70">{row.topic} · one team, one plan, one point of contact</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </ContentSection>

      <ContentSection className="bg-(--marketing-dark) text-white" labelledBy="ph-heading">
        <SectionHeading
          id="ph-heading"
          tone="dark"
          eyebrow="Why the Philippines"
          title="A Strong Base for Growing Teams"
          description="Our delivery is rooted in the Philippines, giving clients access to a professional workforce that fits naturally into global operations."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {philippines.map(({ icon: Icon, title, description }) => (
            <li key={title} className="rounded-3xl border border-(--marketing-border) bg-white p-7 text-(--marketing-text-body)">
              <span className="grid size-12 place-items-center rounded-2xl bg-blue-50 text-(--marketing-brand-royal)">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-(--marketing-brand-navy)">{title}</h3>
              <p className="mt-2 text-sm leading-6">{description}</p>
            </li>
          ))}
        </ul>
      </ContentSection>

      <OnboardingTimeline showSummary={false} />
      <ClosingCtaBand />
    </>
  );
}
