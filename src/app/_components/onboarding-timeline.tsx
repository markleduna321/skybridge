"use client";

import { useEffect, useRef, useState } from "react";
import { onboardingSteps } from "@/features/site-content/onboarding";
import { SectionHeading } from "./page-components";

const STEP_DELAY_MS = 550;
const ALL_LIT_HOLD_MS = 1600;

const summary = [
  {
    number: "01",
    title: "Align & Strategize",
    description: "Discovery call, scope, and the right mix of people and technology.",
    steps: "Steps 01–02",
  },
  {
    number: "02",
    title: "Build & Onboard",
    description: "Sourcing, selection, agreement, orientation, and system setup.",
    steps: "Steps 03–05",
  },
  {
    number: "03",
    title: "Scale & Optimize",
    description: "Operations handoff with ongoing support and quality assurance.",
    steps: "Steps 06–07",
  },
];

export function OnboardingTimeline({ showSummary = true }: { showSummary?: boolean }) {
  const railRef = useRef<HTMLOListElement>(null);
  const litCountRef = useRef(0);
  const [litCount, setLitCount] = useState(0);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;

    const schedule = () => {
      window.clearTimeout(timer);
      if (!visible || document.hidden || reducedMotion.matches) return;

      const allLit = litCountRef.current === onboardingSteps.length;
      timer = window.setTimeout(
        () => {
          litCountRef.current = allLit ? 0 : litCountRef.current + 1;
          setLitCount(litCountRef.current);
          schedule();
        },
        allLit ? ALL_LIT_HOLD_MS : STEP_DELAY_MS,
      );
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(rail);
    reducedMotion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      observer.takeRecords();
      reducedMotion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);

  return (
    <section
      aria-labelledby="onboarding-heading"
      className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="onboarding-heading"
          eyebrow="How we work"
          title="From Discovery Call to Full Operations"
          description="A clear path from the first conversation to a fully supported operation."
        />

        {showSummary && (
          <ul className="mt-10 grid gap-4 lg:grid-cols-3">
            {summary.map((phase, index) => (
              <li
                key={phase.title}
                className="group relative overflow-hidden rounded-3xl border border-(--marketing-border) bg-white p-6 shadow-[0_16px_40px_-32px_rgba(15,41,92,0.5)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_24px_48px_-32px_rgba(29,78,216,0.32)] motion-reduce:transform-none motion-reduce:transition-none sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 ${
                    index === 1
                      ? "bg-gradient-to-r from-blue-400 to-(--marketing-brand-gold)"
                      : "bg-(--marketing-brand-royal)"
                  }`}
                />
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-11 place-items-center rounded-2xl bg-blue-50 font-mono text-sm font-bold text-(--marketing-brand-royal) transition-colors group-hover:bg-(--marketing-brand-royal) group-hover:text-white motion-reduce:transition-none">
                    {phase.number}
                  </span>
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.08em] text-amber-800">
                    {phase.steps}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-(--marketing-brand-navy) sm:text-xl">
                  {phase.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-(--marketing-text-body)">
                  {phase.description}
                </p>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-12 rounded-3xl border border-(--marketing-border) bg-white/80 p-5 shadow-[0_20px_50px_-40px_rgba(15,41,92,0.45)] sm:p-7">
          <h3
            id="onboarding-steps-heading"
            className="mb-3 font-heading text-lg font-semibold text-(--marketing-brand-navy)"
          >
            The seven steps
          </h3>

          <div className="-mx-5 overflow-x-auto px-5 pt-2 pb-3 sm:-mx-7 sm:px-7 md:mx-0 md:px-0 xl:overflow-visible">
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 left-[1.1875rem] top-5 w-0.5 bg-slate-200 md:hidden"
              />
              <ol
                ref={railRef}
                aria-labelledby="onboarding-steps-heading"
                className="relative grid gap-6 pl-12 md:auto-cols-[minmax(8.25rem,1fr)] md:grid-flow-col md:gap-0 md:pl-0"
              >
                {onboardingSteps.map((step, index) => (
                  <li
                    key={step.number}
                    className="relative min-h-10 md:flex md:flex-col md:items-center md:px-2"
                  >
                    {index < onboardingSteps.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-[1.1875rem] hidden h-0.5 w-full bg-slate-200 md:block"
                      />
                    )}
                    <span
                      data-step-dot
                      data-lit={index < litCount ? "" : undefined}
                      className="absolute -left-12 top-0 grid size-10 place-items-center rounded-full border-2 border-(--marketing-brand-royal) bg-white font-mono text-xs font-bold text-(--marketing-brand-royal) shadow-[0_0_0_5px_white] motion-safe:transition-shadow motion-safe:duration-300 motion-safe:data-lit:bg-(--marketing-brand-royal) motion-safe:data-lit:text-white motion-safe:data-lit:shadow-[0_0_0_4px_#dbeafe,0_0_18px_3px_#1d4ed866] md:static md:z-10 md:mx-auto"
                    >
                      {step.number}
                    </span>
                    <h3 className="text-sm font-semibold leading-6 text-(--marketing-brand-navy) md:mt-4 md:w-full md:text-center">
                      {step.title}
                    </h3>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
