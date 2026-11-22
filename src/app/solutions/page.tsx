import type { Metadata } from "next";
import Link from "next/link";
import { solutions } from "@/features/site-content/solutions";
import {
  ContentSection,
  DraftBadge,
  PageHero,
} from "../_components/page-components";

export const metadata: Metadata = {
  title: "Our Solutions",
  description:
    "Explore the four solution areas outlined for SkyBridge Business Solutions.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our solutions"
        title="Four connected service pillars"
        description="A draft overview of the four service pillars in the project brief. All service details require SkyBridge confirmation."
      >
        <DraftBadge />
      </PageHero>
      <ContentSection>
        <ul className="grid gap-4 md:grid-cols-2">
          {solutions.map((solution, index) => (
            <li key={solution.id}>
              <Link
                href={solution.route}
                className="group flex h-full flex-col rounded-2xl border border-(--marketing-border) bg-white p-6 transition-colors hover:border-blue-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal) motion-reduce:transition-none sm:p-8"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-(--marketing-brand-royal)">
                  0{index + 1} · {solution.categories.length} categories
                </span>
                <h2 className="mt-4 text-2xl font-semibold text-(--marketing-brand-navy)">
                  {solution.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-6 text-(--marketing-text-body)">
                  {solution.summary}
                </p>
                <span className="mt-6 text-sm font-semibold text-(--marketing-brand-royal)">
                  View draft scope <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </ContentSection>
    </>
  );
}
