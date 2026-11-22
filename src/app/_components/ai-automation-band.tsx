import { ConceptualLabel, SectionHeading } from "./page-components";

const stages = [
  "Incoming request",
  "Human review + workflow",
  "Status and reporting",
];

export function AiAutomationBand() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-[var(--marketing-section-space)]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Cross-cutting capability"
            title="Practical automation, guided by people"
            description="AI integration and automation are included in the documented technology direction. Specific capabilities and results require client confirmation."
          />
          <ul className="mt-7 space-y-3">
            {[
              "Review workflows before proposing automation.",
              "Keep people responsible for decisions and customer interactions.",
              "Confirm tools, safeguards, and measurable outcomes for each project.",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-(--marketing-brand-gold)" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-(--marketing-border) bg-(--marketing-surface) p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-(--marketing-brand-navy)">
              Workflow concept
            </p>
            <ConceptualLabel />
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-600">
            Illustrative interface only — not a live system or performance
            report.
          </p>
          <ol className="mt-6 grid gap-3 sm:grid-cols-3">
            {stages.map((stage, index) => (
              <li
                key={stage}
                className="rounded-xl border border-(--marketing-border) bg-white p-4"
              >
                <span className="font-mono text-xs text-(--marketing-brand-royal)">
                  0{index + 1}
                </span>
                <p className="mt-3 text-sm font-medium text-(--marketing-brand-navy)">
                  {stage}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
