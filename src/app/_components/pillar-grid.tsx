"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { solutions } from "@/features/site-content/solutions";
import type { SolutionPillar } from "@/features/site-content/types";
import { BrandMark } from "./brand-mark";
import { SectionHeading } from "./page-components";
import { pillarIcons } from "./pillar-icons";

const chips = ["BPO Services", "Technology", "Workforce", "Business Setup"];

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
          const chipElements = gsap.utils.toArray<HTMLElement>(
            "[data-pillar-chip]",
            section,
          );
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "top 25%",
              scrub: 0.6,
            },
          });
          timeline
            .fromTo(
              chipElements,
              {
                x: (index: number) => [-140, -50, 50, 140][index] ?? 0,
                y: (index: number) => [18, -22, 22, -18][index] ?? 0,
                rotate: (index: number) => [-6, 4, -4, 6][index] ?? 0,
              },
              { x: 0, y: 0, rotate: 0, ease: "power2.out", stagger: 0.04 },
            )
            .fromTo(
              section.querySelector("[data-pillar-merge]"),
              { opacity: 0, scale: 0.8 },
              { opacity: 1, scale: 1, ease: "back.out(2)" },
              "-=0.2",
            )
            .fromTo(
              section.querySelectorAll("[data-pillar-card]"),
              { y: 32, opacity: 0 },
              { y: 0, opacity: 1, stagger: 0.08, ease: "power2.out" },
              "<",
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
      className="relative bg-(--marketing-surface) px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-[var(--marketing-section-space)]"
      aria-labelledby="pillars-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end">
          <SectionHeading
            id="pillars-heading"
            eyebrow="Our solutions"
            title="Four Pillars Built to Scale Together"
            description="Instead of coordinating separate outsourcing, software, HR, and setup vendors, work with one partner that connects all four."
          />
          <div className="flex flex-col items-center gap-4 lg:items-end">
            <ul
              className="flex flex-wrap justify-center gap-2 lg:justify-end"
              aria-label="Service areas"
            >
              {chips.map((chip) => (
                <li
                  key={chip}
                  data-pillar-chip
                  className="rounded-full border border-(--marketing-border) bg-white px-4 py-2 text-sm font-medium text-(--marketing-brand-navy) shadow-sm"
                >
                  {chip}
                </li>
              ))}
            </ul>
            <p
              data-pillar-merge
              className="inline-flex items-center gap-2 rounded-full bg-(--marketing-brand-navy) px-4 py-2 text-sm font-semibold text-white"
            >
              <BrandMark className="size-5" />
              One connected SkyBridge partner
            </p>
          </div>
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
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-(--marketing-border) bg-white p-7 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_24px_48px_-28px_rgba(15,41,92,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal) motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-9"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-(--marketing-brand-royal) to-(--marketing-brand-gold) transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
        />
        <div className="flex items-start justify-between gap-4">
          <span className="grid size-12 place-items-center rounded-2xl bg-blue-50 text-(--marketing-brand-royal) transition-colors group-hover:bg-(--marketing-brand-royal) group-hover:text-white motion-reduce:transition-none">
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
