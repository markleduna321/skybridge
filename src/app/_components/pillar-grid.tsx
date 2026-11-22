"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { solutions } from "@/features/site-content/solutions";
import type { SolutionPillar } from "@/features/site-content/types";
import { SectionHeading } from "./page-components";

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
          const chips = section.querySelectorAll("[data-pillar-chip]");
          gsap.fromTo(
            chips,
            { y: 12, opacity: 0.45 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top 75%",
                end: "top 35%",
                scrub: true,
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
      className="bg-(--marketing-surface) px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-[var(--marketing-section-space)]"
      aria-labelledby="pillars-heading"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="pillars-heading"
          eyebrow="Integrated business solutions"
          title="Four pillars, one connected partner"
          description="The following service areas are based on the project brief and remain subject to SkyBridge review."
        />
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Conceptual service areas">
          {["BPO services", "Technology", "Workforce", "Business setup"].map(
            (item) => (
              <li
                key={item}
                data-pillar-chip
                className="rounded-full border border-(--marketing-border) bg-white px-4 py-2 text-sm text-(--marketing-text-body)"
              >
                {item}
              </li>
            ),
          )}
        </ul>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {solutions.map((solution, index) => (
            <PillarCard key={solution.id} solution={solution} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function PillarCard({
  solution,
  index,
}: {
  solution: SolutionPillar;
  index: number;
}) {
  return (
    <li>
      <Link
        href={solution.route}
        className="group flex h-full flex-col rounded-2xl border border-(--marketing-border) bg-white p-6 transition-colors hover:border-blue-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal) motion-reduce:transition-none sm:p-8"
      >
        <span className="font-mono text-xs font-semibold tabular-nums text-(--marketing-brand-royal)">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="mt-5 text-xl font-semibold text-(--marketing-brand-navy) sm:text-2xl">
          {solution.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-(--marketing-text-body)">
          {solution.summary}
        </p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-(--marketing-brand-royal)">
          Explore this pillar
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
            →
          </span>
        </span>
      </Link>
    </li>
  );
}
