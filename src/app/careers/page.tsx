import { Briefcase, GraduationCap, HeartHandshake, Mail, Sparkles, TrendingUp } from "lucide-react";
import type { Metadata } from "next";
import { siteConfig } from "@/features/site-content/site-config";
import { ContentSection, PageHero, SectionHeading, buttonStyles } from "../_components/page-components";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Build your career with SkyBridge Business Solutions in San Carlos City, Negros Occidental, Philippines.",
};

const benefits = [
  {
    icon: TrendingUp,
    title: "Growth paths",
    description: "Work across BPO, technology, workforce, and business setup engagements as you build your skills.",
  },
  {
    icon: GraduationCap,
    title: "Training & coaching",
    description: "Structured onboarding and ongoing coaching aligned with each client's processes.",
  },
  {
    icon: HeartHandshake,
    title: "Supportive team",
    description: "A collaborative culture where people look out for each other and the clients they serve.",
  },
  {
    icon: Sparkles,
    title: "Modern tools",
    description: "Use practical automation and business systems that make everyday work smoother.",
  },
];

export default function CareersPage() {
  const cvSubject = encodeURIComponent("Career interest – SkyBridge");
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build Your Career With SkyBridge"
        description="Join a growing team in San Carlos City helping businesses around the world establish, manage, and scale with confidence."
      >
        <a href="#openings" className={buttonStyles.primary}>
          View openings
        </a>
      </PageHero>

      <ContentSection labelledBy="life-heading">
        <SectionHeading
          id="life-heading"
          eyebrow="Life at SkyBridge"
          title="Why People Grow With Us"
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }) => (
            <li key={title} className="rounded-3xl border border-(--marketing-border) bg-white p-7">
              <span className="grid size-12 place-items-center rounded-2xl bg-blue-50 text-(--marketing-brand-royal)">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-(--marketing-brand-navy)">{title}</h3>
              <p className="mt-2 text-sm leading-6">{description}</p>
            </li>
          ))}
        </ul>
      </ContentSection>

      <ContentSection id="openings" labelledBy="openings-heading" className="scroll-mt-20 bg-(--marketing-surface)">
        <SectionHeading
          id="openings-heading"
          eyebrow="Open positions"
          title="Current Openings"
        />
        <div className="mt-10 grid gap-8 rounded-3xl border border-(--marketing-border) bg-white p-8 sm:p-12 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center">
          <span className="grid size-16 place-items-center rounded-2xl bg-blue-50 text-(--marketing-brand-royal)">
            <Briefcase aria-hidden="true" className="size-8" />
          </span>
          <div>
            <h3 className="text-xl font-semibold text-(--marketing-brand-navy)">
              No open roles right now
            </h3>
            <p className="mt-2 max-w-2xl leading-7">
              New positions are posted here as soon as they open. You are welcome
              to send your CV now and we will keep it on file for future roles
              that match your experience.
            </p>
          </div>
          <a
            href={`mailto:${siteConfig.careers.applicationEmail}?subject=${cvSubject}`}
            className={buttonStyles.primary}
          >
            <Mail aria-hidden="true" className="size-4" />
            Email your CV
          </a>
        </div>
      </ContentSection>
    </>
  );
}
