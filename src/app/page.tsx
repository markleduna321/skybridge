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
      <section className="relative overflow-hidden bg-(--marketing-dark) text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-48 top-10 size-[42rem] rounded-full bg-(--marketing-brand-royal)/15 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-5 pb-16 pt-24 sm:px-8 lg:grid-cols-[minmax(0,11fr)_minmax(0,10fr)] lg:px-10 lg:pt-24">
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-zinc-200 backdrop-blur">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-(--marketing-brand-gold)" />
              BPO • Technology • Workforce • Business Solutions
            </p>
            <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">
              Your Partner in{" "}
              <span className="bg-gradient-to-r from-[#F3DFA2] to-(--marketing-brand-gold) bg-clip-text text-transparent">
                Business Growth
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">
              SkyBridge combines dedicated Philippine talent, modern business
              technology, and local operational expertise so you can establish,
              manage, and scale your business with confidence.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <BookingButton />
              <Link href="/solutions" className={buttonStyles.onDark}>
                Explore Our Solutions
              </Link>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-6">
              {[
                ["4", "Integrated pillars"],
                ["25", "Service categories"],
                ["3", "Regional contacts"],
              ].map(([value, label]) => (
                <div key={label} className="flex flex-col px-4 first:pl-0">
                  <dt className="text-xs leading-5 text-zinc-400">{label}</dt>
                  <dd className="order-first font-heading text-3xl font-bold text-white">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative mx-auto w-full max-w-[40rem]">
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
