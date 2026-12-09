import { Briefcase } from "lucide-react";
import type { Metadata } from "next";
import { industries } from "@/features/site-content/industries";
import { BookingButton } from "../_components/booking-button";
import { ClosingCtaBand } from "../_components/home-sections";
import { industryIcons } from "../_components/industry-icons";
import { ContentSection, PageHero } from "../_components/page-components";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Specialized BPO, technology, and workforce support for automotive, oil & gas, accounting & finance, construction & engineering, healthcare, e-commerce, and legal businesses.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries we serve"
        title="Specialized Support for Seven Core Industries"
        description="Teams trained on your sector's workflows, terminology, and documentation — backed by the systems and setup support to run them well."
      >
        <BookingButton />
      </PageHero>

      <nav
        aria-label="Industries"
        className="sticky top-16 z-30 border-b border-(--marketing-border) bg-white/90 backdrop-blur-md lg:top-18"
      >
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 sm:px-8 lg:px-10 [scrollbar-width:none]">
          {industries.map((industry) => (
            <li key={industry.id} className="shrink-0">
              <a
                href={`#${industry.id}`}
                className="inline-flex min-h-10 items-center rounded-full border border-(--marketing-border) bg-white px-4 text-sm font-medium text-(--marketing-brand-navy) hover:border-(--marketing-brand-royal) hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--marketing-brand-royal)"
              >
                {industry.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ContentSection className="bg-(--marketing-dark) text-white">
        <ul className="space-y-5">
          {industries.map((industry, index) => {
            const Icon = industryIcons[industry.id] ?? Briefcase;
            const services = industry.support
              .replace(/\.$/, "")
              .split(/,\s*(?:and\s+)?/);
            return (
              <li
                key={industry.id}
                id={industry.id}
                className="scroll-mt-36 grid gap-6 rounded-3xl border border-(--marketing-border) bg-white p-7 sm:p-9 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <span className="grid size-14 place-items-center rounded-2xl bg-blue-50 text-(--marketing-brand-royal)">
                      <Icon aria-hidden="true" className="size-7" />
                    </span>
                    <span className="font-mono text-sm font-semibold text-slate-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="mt-5 text-2xl font-semibold text-(--marketing-brand-navy)">
                    {industry.name}
                  </h2>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Core operational support
                  </p>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {services.map((service) => (
                      <li
                        key={service}
                        className="flex items-start gap-2.5 rounded-xl bg-(--marketing-surface) px-4 py-3 text-sm text-(--marketing-text-body)"
                      >
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-(--marketing-brand-gold)" />
                        <span className="first-letter:uppercase">{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </ContentSection>
      <ClosingCtaBand title="Don't See Your Industry?" description="Our teams adapt to specialized workflows. Tell us how your operation runs and we'll map the right support." />
    </>
  );
}
