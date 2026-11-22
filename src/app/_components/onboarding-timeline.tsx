import { onboardingSteps } from "@/features/site-content/onboarding";
import { SectionHeading } from "./page-components";

export function OnboardingTimeline() {
  return (
    <section className="bg-(--marketing-surface) px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-[var(--marketing-section-space)]">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="A proposed process"
          title="A clear path from discovery to ongoing support"
          description="These eight steps follow the supplied project brief and are pending operational review. No timeline is promised."
        />
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {onboardingSteps.map((step) => (
            <li
              key={step.number}
              className="rounded-2xl border border-(--marketing-border) bg-white p-5"
            >
              <span className="font-mono text-xs font-semibold tabular-nums text-(--marketing-brand-royal)">
                {step.number}
              </span>
              <h3 className="mt-3 text-base font-semibold leading-6 text-(--marketing-brand-navy)">
                {step.title}
              </h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
