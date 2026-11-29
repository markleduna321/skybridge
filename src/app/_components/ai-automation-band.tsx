import { Bot, UserCheck, Workflow } from "lucide-react";
import { AiWorkflowDemo } from "./ai-workflow-demo";
import { IllustrativeLabel, SectionHeading } from "./page-components";

const capabilities = [
  {
    icon: Workflow,
    title: "Inside BPO workflows",
    description: "Teams use automation to route, tag, and draft — then review before anything reaches your customers.",
  },
  {
    icon: Bot,
    title: "Inside CRM pipelines",
    description: "Lead capture, enrichment, and follow-up tasks move automatically through your sales pipeline.",
  },
  {
    icon: UserCheck,
    title: "Inside our software",
    description: "HRIS, timekeeping, and reporting tools remove manual spreadsheet work from everyday operations.",
  },
];

export function AiAutomationBand() {
  return (
    <section
      aria-labelledby="ai-heading"
      className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            id="ai-heading"
            eyebrow="Cross-cutting capability"
            title="Practical AI & Automation Across Every Workflow"
            description="We don't treat AI as a buzzword or an isolated add-on. Across our BPO teams, CRM pipelines, and proprietary software, we pair skilled professionals with practical automation so your operation runs faster with fewer errors."
          />
          <ul className="mt-8 space-y-5">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-(--marketing-brand-royal)">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold text-(--marketing-brand-navy)">
                    {title}
                  </span>
                  <span className="mt-1 block text-sm leading-6">{description}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-blue-100 via-white to-amber-50 blur-2xl"
          />
          <figure className="relative overflow-hidden rounded-3xl border border-(--marketing-border) bg-white shadow-[0_40px_80px_-40px_rgba(15,41,92,0.45)]">
            <div className="flex items-center justify-between gap-3 border-b border-(--marketing-border) bg-[#F8FAFC] px-5 py-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-slate-300" />
                <span className="size-2.5 rounded-full bg-slate-300" />
                <span className="size-2.5 rounded-full bg-slate-300" />
              </div>
              <p className="text-xs font-semibold text-(--marketing-brand-navy)">SkyBridge Workflow</p>
              <IllustrativeLabel />
            </div>
            <AiWorkflowDemo />
            <figcaption className="sr-only">
              Illustrative example of requests moving through automated steps
              and human review.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
