import type { Metadata } from "next";
import Link from "next/link";
import { AiAutomationBand } from "./_components/ai-automation-band";
import { BookingButton } from "./_components/booking-button";
import { HeroBridgeScene } from "./_components/hero-bridge-scene";
import {
  ClosingCtaBand,
  FeaturedInsightsPreview,
  IndustriesShowcase,
  WhySkyBridgeBand,
} from "./_components/home-sections";
import { OnboardingTimeline } from "./_components/onboarding-timeline";
import { buttonStyles } from "./_components/page-components";
import { PillarGrid } from "./_components/pillar-grid";

export const metadata: Metadata = {
  title: "Your Partner in Business Growth",
  description:
    "SkyBridge combines dedicated Philippine talent, modern business technology, and local operational expertise so you can establish, manage, and scale your business with confidence.",
};

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-48 top-10 size-[42rem] rounded-full bg-blue-100/60 blur-3xl"
        />
        <div className="relative mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-7xl items-center gap-6 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,11fr)_minmax(0,10fr)] lg:px-10 lg:py-12">
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-(--marketing-brand-royal) backdrop-blur">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-(--marketing-brand-gold)" />
              BPO • Technology • Workforce • Business Solutions
            </p>
            <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.05em] text-(--marketing-brand-navy) sm:text-6xl lg:text-7xl">
              Your Partner in{" "}
              <span className="bg-gradient-to-r from-(--marketing-brand-royal) to-[#3b6ef5] bg-clip-text text-transparent">
                Business Growth
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-(--marketing-text-body)">
              SkyBridge combines dedicated Philippine talent, modern business
              technology, and local operational expertise so you can establish,
              manage, and scale your business with confidence.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <BookingButton />
              <Link href="/solutions" className={buttonStyles.secondary}>
                Explore Our Solutions
              </Link>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-(--marketing-border) pt-6">
              {[
                ["4", "Integrated pillars"],
                ["25", "Service categories"],
                ["3", "Regional contacts"],
              ].map(([value, label]) => (
                <div key={label} className="flex flex-col">
                  <dt className="text-xs leading-5 text-slate-500">{label}</dt>
                  <dd className="order-first font-heading text-2xl font-semibold text-(--marketing-brand-navy)">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative mx-auto w-full max-w-[40rem] lg:mr-[-2rem]">
            <HeroBridgeScene />
          </div>
        </div>
      </section>

      <PillarGrid />
      <AiAutomationBand />
      <IndustriesShowcase />
      <WhySkyBridgeBand />
      <OnboardingTimeline />
      <FeaturedInsightsPreview />
      <ClosingCtaBand />
    </>
  );
}
