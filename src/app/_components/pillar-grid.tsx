"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { useEffect, useRef } from "react";
import { solutions } from "@/features/site-content/solutions";
import type { SolutionPillar } from "@/features/site-content/types";
import { SectionHeading } from "./page-components";
import { pillarIcons } from "./pillar-icons";

const pillarTints = {
  "bpo-services": "bg-blue-50 text-blue-700",
  "saas-technology": "bg-indigo-50 text-indigo-700",
  "eor-workforce": "bg-teal-50 text-teal-700",
  "business-setup": "bg-amber-50 text-amber-800",
};

const outcomes = {
  "bpo-services": ["Dedicated support in your tools", "Capacity that grows with demand"],
  "saas-technology": ["Connected systems and reporting", "Fewer repetitive manual steps"],
  "eor-workforce": ["Local employment administration", "Payroll and statutory support"],
  "business-setup": ["A structured Philippine launch", "Operational policies from day one"],
};

export function PillarGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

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
      media.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            section.querySelectorAll("[data-pillar-card]"),
            { y: 24 },
            {
              y: 0,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                end: "top 25%",
                scrub: 0.6,
              },
            },
          );
        },
      );
      revert = () => media.revert();
    };

    void initialize().catch((error: unknown) => {
      console.error("Could not initialize the pillar scroll animation.", error);
    });
    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-(--marketing-surface) px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
      aria-labelledby="pillars-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div>
          <SectionHeading
            id="pillars-heading"
            eyebrow="Our solutions"
            title="Four Pillars Built to Scale Together"
            description="Instead of coordinating separate outsourcing, software, HR, and setup vendors, work with one partner that connects all four."
          />
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {solutions.map((solution) => (
            <PillarCard key={solution.id} solution={solution} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function PillarCard({ solution }: { solution: SolutionPillar }) {
  const Icon = pillarIcons[solution.id];
  return (
    <li data-pillar-card>
      <Link
        href={solution.route}
        className="marketing-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-(--marketing-border) bg-white p-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal) sm:p-9"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-(--marketing-brand-royal) to-(--marketing-brand-gold) transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
        />
        <div className="flex items-start justify-between gap-4">
          <span className={`grid size-12 place-items-center rounded-2xl ${pillarTints[solution.id]}`}>
            <Icon aria-hidden="true" className="size-6" />
          </span>
          <span className="font-mono text-sm font-semibold tabular-nums text-slate-500">
            {solution.number}
          </span>
        </div>
        <h3 className="mt-6 text-xl font-semibold text-(--marketing-brand-navy) sm:text-2xl">
          {solution.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-(--marketing-text-body) sm:text-base sm:leading-7">
          {solution.summary}
        </p>
        <ul className="mt-5 space-y-2">
          {outcomes[solution.id].map((outcome) => (
            <li key={outcome} className="flex gap-2 text-sm text-(--marketing-brand-navy)">
              <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-(--marketing-brand-royal)" />
              {outcome}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-(--marketing-border) pt-5">
          <span className="text-xs font-medium text-slate-500">
            {solution.categories.length} service categories
          </span>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-(--marketing-brand-royal)">
            Explore
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            >
              →
            </span>
          </span>
        </div>
      </Link>
    </li>
  );
}
