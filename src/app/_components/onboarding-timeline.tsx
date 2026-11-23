"use client";

import { useEffect, useRef } from "react";
import { onboardingSteps } from "@/features/site-content/onboarding";
import { SectionHeading } from "./page-components";

const summary = [
  {
    title: "Align & Strategize",
    description: "Discovery call, scope, and the right mix of people and technology.",
    steps: "Steps 01–02",
  },
  {
    title: "Build & Onboard",
    description: "Sourcing, selection, agreement, orientation, and system setup.",
    steps: "Steps 03–06",
  },
  {
    title: "Scale & Optimize",
    description: "Operations handoff with ongoing support and quality assurance.",
    steps: "Steps 07–08",
  },
];

export function OnboardingTimeline({ showSummary = true }: { showSummary?: boolean }) {
  const railRef = useRef<HTMLOListElement>(null);
  const traceRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const trace = traceRef.current;
    if (!rail || !trace) return;

    let revert: (() => void) | undefined;
    let cancelled = false;

    const initialize = async () => {
      const [gsapModule, scrollModule] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      const gsap = gsapModule.gsap;
      gsap.registerPlugin(scrollModule.ScrollTrigger);
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          trace,
          { scaleX: 0, scaleY: 0 },
          {
            scaleX: 1,
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: rail,
              start: "top 80%",
              end: "bottom 55%",
              scrub: true,
            },
          },
        );
        gsap.fromTo(
          rail.querySelectorAll("[data-step-dot]"),
          { backgroundColor: "#ffffff", color: "#1D4ED8" },
          {
            backgroundColor: "#1D4ED8",
            color: "#ffffff",
            stagger: 0.12,
            ease: "none",
            scrollTrigger: {
              trigger: rail,
              start: "top 80%",
              end: "bottom 55%",
              scrub: true,
            },
          },
        );
      });
      revert = () => media.revert();
    };

    void initialize().catch((error: unknown) => {
      console.error("Could not initialize the onboarding animation.", error);
    });
    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section
      aria-labelledby="onboarding-heading"
      className="bg-(--marketing-surface) px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-[var(--marketing-section-space)]"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="onboarding-heading"
          eyebrow="How we work"
          title="From Discovery Call to Full Operations"
          description="A clear, eight-step path that takes you from the first conversation to a fully supported operation."
        />

        {showSummary && (
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {summary.map((phase, index) => (
              <li
                key={phase.title}
                className="relative overflow-hidden rounded-2xl border border-(--marketing-border) bg-white p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-3 -top-6 font-heading text-8xl font-bold text-blue-50"
                >
                  {index + 1}
                </span>
                <p className="relative text-xs font-bold uppercase tracking-wide text-amber-700">
                  {phase.steps}
                </p>
                <h3 className="relative mt-2 text-lg font-semibold text-(--marketing-brand-navy)">
                  {phase.title}
                </h3>
                <p className="relative mt-2 text-sm leading-6">{phase.description}</p>
              </li>
            ))}
          </ul>
        )}

        <ol
          ref={railRef}
          className="relative mt-12 grid gap-6 pl-12 md:grid-cols-4 md:gap-x-5 md:gap-y-10 md:pl-0 xl:grid-cols-8"
        >
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-[1.0625rem] top-2 w-0.5 bg-slate-200 md:hidden xl:bottom-auto xl:left-4 xl:right-4 xl:top-[1.0625rem] xl:block xl:h-0.5 xl:w-auto"
          >
            <span
              ref={traceRef}
              className="absolute inset-0 origin-top bg-gradient-to-b from-(--marketing-brand-royal) to-(--marketing-brand-gold) xl:origin-left xl:bg-gradient-to-r"
            />
          </span>
          {onboardingSteps.map((step) => (
            <li key={step.number} className="relative">
              <span
                data-step-dot
                className="absolute -left-12 top-0 grid size-9 place-items-center rounded-full border-2 border-(--marketing-brand-royal) bg-(--marketing-brand-royal) font-mono text-xs font-bold text-white md:static"
              >
                {step.number}
              </span>
              <h3 className="text-sm font-semibold leading-6 text-(--marketing-brand-navy) md:mt-4">
                {step.title}
              </h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
