import type { Metadata } from "next";
import Link from "next/link";
import { solutions } from "@/features/site-content/solutions";
import { BookingButton } from "../_components/booking-button";
import { ClosingCtaBand } from "../_components/home-sections";
import { ContentSection, PageHero } from "../_components/page-components";
import { pillarIcons } from "../_components/pillar-icons";

export const metadata: Metadata = {
  title: "Our Solutions",
  description:
    "BPO services, SaaS & technology, Employer of Record, and business setup — four connected pillars from one SkyBridge partner.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our solutions"
        title="Four Connected Pillars. One Partner."
        description="Combine skilled teams, modern systems, compliant employment, and local setup support — or start with the one you need most."
      >
        <BookingButton />
      </PageHero>
      <ContentSection className="bg-(--marketing-dark) text-white">
        <ul className="space-y-5">
          {solutions.map((solution) => {
            const Icon = pillarIcons[solution.id];
            return (
              <li key={solution.id}>
                <Link
                  href={solution.route}
                  className="group grid gap-6 rounded-3xl border border-(--marketing-border) bg-white p-7 text-(--marketing-text-body) transition-[border-color,box-shadow] hover:border-blue-200 hover:shadow-[0_24px_48px_-30px_rgba(15,41,92,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal) motion-reduce:transition-none sm:p-9 lg:grid-cols-[auto_minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-10"
                >
                  <span className="grid size-16 place-items-center rounded-2xl bg-blue-50 text-(--marketing-brand-royal) transition-colors group-hover:bg-(--marketing-brand-royal) group-hover:text-white motion-reduce:transition-none">
                    <Icon aria-hidden="true" className="size-7" />
                  </span>
                  <div>
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      {solution.number} · {solution.categories.length} categories
                    </span>
                    <h2 className="mt-2 text-2xl font-semibold text-(--marketing-brand-navy)">
                      {solution.title}
                    </h2>
                    <p className="mt-2 text-sm leading-6">{solution.summary}</p>
                  </div>
                  <div>
                    <ul className="flex flex-wrap gap-2">
                      {solution.categories.map((category) => (
                        <li
                          key={category.id}
                          className="rounded-full bg-(--marketing-surface) px-3 py-1.5 text-xs font-medium ring-1 ring-inset ring-(--marketing-border)"
                        >
                          {category.title}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-(--marketing-brand-royal)">
                      Explore {solution.shortTitle}
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">→</span>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </ContentSection>
      <ClosingCtaBand />
    </>
  );
}
