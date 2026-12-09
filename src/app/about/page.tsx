import { Compass, Eye, Handshake, Medal, MapPin, ShieldCheck, Target } from "lucide-react";
import type { Metadata } from "next";
import { siteConfig } from "@/features/site-content/site-config";
import { BookingButton } from "../_components/booking-button";
import { ClosingCtaBand } from "../_components/home-sections";
import { ContentSection, PageHero, SectionHeading } from "../_components/page-components";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "SkyBridge Business Solutions is an integrated business solutions partner headquartered in San Carlos City, Negros Occidental, Philippines.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    description: "Honest advice, transparent processes, and commitments we keep.",
  },
  {
    icon: Medal,
    title: "Excellence",
    description: "High standards in every hire, system, and deliverable.",
  },
  {
    icon: Handshake,
    title: "Partnership",
    description: "We work as an extension of your business, not an outside vendor.",
  },
  {
    icon: Target,
    title: "Accountability",
    description: "Clear ownership of outcomes, with ongoing support and QA.",
  },
];

const presence = [
  { region: "Philippines", role: "Headquarters & delivery", detail: "San Carlos City, Negros Occidental" },
  { region: "USA", role: "Regional contact", detail: siteConfig.contacts[1]?.phone ?? "" },
  { region: "EU/Poland", role: "Regional contact", detail: siteConfig.contacts[2]?.phone ?? "" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SkyBridge"
        title="Your Integrated Business Solutions Partner"
        description={siteConfig.brand.positioningStatement.replace(
          "SkyBridge – Your Integrated Business Solutions Partner: ",
          "",
        )}
      >
        <BookingButton />
      </PageHero>

      <ContentSection>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Our story"
              title="Built in San Carlos City, Serving Businesses Worldwide"
              description="SkyBridge began as SkyBridge BPO Solutions in San Carlos City, Negros Occidental. As clients asked for more than outsourced teams, we grew into SkyBridge Business Solutions — bringing workforce, technology, employment, and business setup support together under one partner."
            />
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-(--marketing-dark) p-8 text-white sm:p-10">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:18px_18px]"
            />
            <div className="relative">
              <MapPin aria-hidden="true" className="size-8 text-(--marketing-brand-gold)" />
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
                Headquarters
              </p>
              <p className="mt-2 font-heading text-2xl font-semibold leading-snug">
                {siteConfig.headquarters}
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                {presence.map((item) => (
                  <li key={item.region} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="font-semibold">{item.region}</p>
                    <p className="mt-1 text-xs text-blue-50/70">{item.role}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </ContentSection>

      <ContentSection className="bg-(--marketing-dark) text-white">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-(--marketing-border) bg-white p-8 text-(--marketing-text-body) sm:p-10">
            <Compass aria-hidden="true" className="size-8 text-(--marketing-brand-royal)" />
            <h2 className="mt-5 text-2xl font-semibold text-(--marketing-brand-navy)">Our mission</h2>
            <p className="mt-3 leading-7">
              To help businesses establish, manage, and scale with confidence by
              combining skilled people, practical technology, and local
              operational expertise.
            </p>
          </article>
          <article className="rounded-3xl border border-(--marketing-border) bg-white p-8 text-(--marketing-text-body) sm:p-10">
            <Eye aria-hidden="true" className="size-8 text-(--marketing-brand-royal)" />
            <h2 className="mt-5 text-2xl font-semibold text-(--marketing-brand-navy)">Our vision</h2>
            <p className="mt-3 leading-7">
              To be the integrated partner growing businesses rely on — the
              bridge between global companies and the talent, systems, and
              setup support of the Philippines.
            </p>
          </article>
        </div>
      </ContentSection>

      <ContentSection>
        <SectionHeading
          eyebrow="Our values"
          title="What Guides Every Engagement"
          align="center"
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="rounded-3xl border border-(--marketing-border) bg-white p-7 text-center"
            >
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-blue-50 text-(--marketing-brand-royal)">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-(--marketing-brand-navy)">{title}</h3>
              <p className="mt-2 text-sm leading-6">{description}</p>
            </li>
          ))}
        </ul>
      </ContentSection>

      <ClosingCtaBand />
    </>
  );
}
