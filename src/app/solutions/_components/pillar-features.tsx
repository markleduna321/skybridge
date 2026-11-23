import {
  ArrowRight,
  Check,
  Clock3,
  FileSpreadsheet,
  FileText,
  Globe2,
  Mail,
  ShieldCheck,
  Unplug,
  UserCog,
  Users,
  UserRound,
} from "lucide-react";
import { BrandMark } from "../../_components/brand-mark";
import { IllustrativeLabel, SectionHeading } from "../../_components/page-components";

/* ---------- BPO ---------- */

export function ShiftCoverageCard() {
  const regions = [
    { region: "USA", hours: "Your business hours", offset: "col-start-1 col-span-3" },
    { region: "Europe", hours: "Your business hours", offset: "col-start-3 col-span-3" },
    { region: "Philippines", hours: "Team schedule matched to you", offset: "col-start-2 col-span-4" },
  ];
  return (
    <div className="rounded-3xl border border-(--marketing-border) bg-white p-6 shadow-[0_30px_60px_-40px_rgba(15,41,92,0.5)]">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-semibold text-(--marketing-brand-navy)">
          <Clock3 aria-hidden="true" className="size-4 text-(--marketing-brand-royal)" />
          Shift coverage
        </p>
        <IllustrativeLabel />
      </div>
      <ul className="mt-5 space-y-3">
        {regions.map((item) => (
          <li key={item.region}>
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-(--marketing-brand-navy)">{item.region}</span>
              <span className="text-slate-500">{item.hours}</span>
            </div>
            <div className="mt-1.5 grid grid-cols-6 gap-1 rounded-full bg-(--marketing-surface) p-1">
              <span
                className={`h-2.5 rounded-full ${item.region === "Philippines" ? "bg-(--marketing-brand-gold)" : "bg-(--marketing-brand-royal)"} ${item.offset}`}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm leading-6">
        Philippine teams can work schedules aligned to US or European business
        hours, so support runs while your customers are active.
      </p>
    </div>
  );
}

const engagementModels = [
  {
    icon: UserRound,
    title: "Dedicated Specialist",
    description: "One trained professional working full-time inside your tools and workflows.",
  },
  {
    icon: Users,
    title: "Managed Team",
    description: "A coordinated team with supervision and quality assurance for larger workloads.",
  },
  {
    icon: UserCog,
    title: "Flexible Scaling",
    description: "Start small and add capacity as volumes, channels, or service hours grow.",
  },
];

export function EngagementModels() {
  return (
    <>
      <SectionHeading
        eyebrow="Engagement models"
        title="Structured Around How You Want to Work"
        description="Choose the level of support that fits today, and change it as you grow."
      />
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {engagementModels.map(({ icon: Icon, title, description }, index) => (
          <li
            key={title}
            className={`rounded-3xl border p-7 ${index === 1 ? "border-(--marketing-brand-royal) bg-(--marketing-brand-navy) text-white" : "border-(--marketing-border) bg-white"}`}
          >
            <Icon
              aria-hidden="true"
              className={`size-7 ${index === 1 ? "text-(--marketing-brand-gold)" : "text-(--marketing-brand-royal)"}`}
            />
            <h3 className={`mt-5 text-xl font-semibold ${index === 1 ? "text-white" : "text-(--marketing-brand-navy)"}`}>
              {title}
            </h3>
            <p className={`mt-2 text-sm leading-6 ${index === 1 ? "text-blue-50/85" : ""}`}>
              {description}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

/* ---------- SaaS ---------- */

export function FrictionCollapseCard() {
  const frictions = [
    { icon: FileSpreadsheet, label: "Spreadsheet timesheets" },
    { icon: Mail, label: "Manual lead follow-ups" },
    { icon: Unplug, label: "Disconnected tools" },
    { icon: FileText, label: "Copy-paste reporting" },
  ];
  return (
    <div className="rounded-3xl border border-(--marketing-border) bg-white p-6 shadow-[0_30px_60px_-40px_rgba(15,41,92,0.5)]">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Before</p>
      <ul className="mt-3 grid grid-cols-2 gap-2">
        {frictions.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-3 py-2 text-xs text-slate-500 line-through decoration-slate-400"
          >
            <Icon aria-hidden="true" className="size-3.5 shrink-0" />
            {label}
          </li>
        ))}
      </ul>
      <div className="my-4 flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-(--marketing-border)" />
        <ArrowRight className="size-4 rotate-90 text-(--marketing-brand-gold)" />
        <span className="h-px flex-1 bg-(--marketing-border)" />
      </div>
      <p className="text-xs font-bold uppercase tracking-wide text-(--marketing-brand-royal)">After</p>
      <div className="mt-3 flex items-center gap-3 rounded-2xl bg-(--marketing-brand-navy) p-4 text-white">
        <BrandMark className="size-9" />
        <div>
          <p className="text-sm font-semibold">One connected system</p>
          <p className="text-xs text-blue-50/75">HR, leads, CRM, hosting, and reporting</p>
        </div>
      </div>
    </div>
  );
}

export function ValueStrip() {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-(--marketing-brand-navy) to-(--marketing-brand-royal) px-7 py-10 text-center text-white sm:px-12">
      <p className="font-heading text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
        Tailored Systems. Practical AI.{" "}
        <span className="text-(--marketing-brand-gold)">Built Around Your Team.</span>
      </p>
    </div>
  );
}

/* ---------- EOR ---------- */

const ledger = ["SSS", "PhilHealth", "Pag-IBIG", "BIR", "DOLE"];

export function ComplianceLedgerCard() {
  return (
    <div className="rounded-3xl border border-(--marketing-border) bg-white p-6 shadow-[0_30px_60px_-40px_rgba(15,41,92,0.5)]">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-semibold text-(--marketing-brand-navy)">
          <ShieldCheck aria-hidden="true" className="size-4 text-(--marketing-brand-royal)" />
          Compliance ledger
        </p>
        <IllustrativeLabel />
      </div>
      <ul className="mt-5 divide-y divide-(--marketing-border) rounded-2xl border border-(--marketing-border)">
        {ledger.map((item) => (
          <li key={item} className="flex items-center justify-between px-4 py-3 text-sm">
            <span className="font-semibold text-(--marketing-brand-navy)">{item}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-(--marketing-brand-royal)">
              <Check aria-hidden="true" className="size-3.5" />
              Managed
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function EorResponsibilitySplit() {
  const columns = [
    {
      title: "You manage",
      tone: "light",
      items: ["Day-to-day work and priorities", "Team goals and performance", "Tools and processes"],
    },
    {
      title: "SkyBridge handles",
      tone: "dark",
      items: [
        "Employment contracts",
        "Payroll and statutory contributions",
        "Tax administration and HR documentation",
        "Benefits administration",
      ],
    },
  ] as const;
  return (
    <>
      <SectionHeading
        eyebrow="How EOR works"
        title="You Lead the Work. We Handle the Employment."
        description="Grow a Philippine team without establishing a local entity."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {columns.map((column) => (
          <div
            key={column.title}
            className={`rounded-3xl p-7 sm:p-9 ${column.tone === "dark" ? "bg-(--marketing-brand-navy) text-white" : "border border-(--marketing-border) bg-white"}`}
          >
            <h3 className={`text-xl font-semibold ${column.tone === "dark" ? "text-white" : "text-(--marketing-brand-navy)"}`}>
              {column.title}
            </h3>
            <ul className="mt-5 space-y-3">
              {column.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6">
                  <Check
                    aria-hidden="true"
                    className={`mt-0.5 size-4 shrink-0 ${column.tone === "dark" ? "text-(--marketing-brand-gold)" : "text-(--marketing-brand-royal)"}`}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

export function ComplianceDisclaimer({ text }: { text: string }) {
  return (
    <aside
      aria-label="Regulatory disclaimer"
      className="flex gap-4 rounded-2xl border border-(--marketing-border) border-l-4 border-l-(--marketing-brand-gold) bg-(--marketing-surface) p-6"
    >
      <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-(--marketing-brand-navy)" />
      <p className="text-sm leading-6 text-slate-800">{text}</p>
    </aside>
  );
}

/* ---------- Business setup ---------- */

const milestones = [
  { code: "SEC", label: "Company registration" },
  { code: "BIR", label: "Tax registration" },
  { code: "LGU", label: "Local permits" },
  { code: "SOP", label: "Operating procedures" },
  { code: "HR", label: "Policies & handbook" },
  { code: "Audit", label: "Operational review" },
];

export function LaunchMilestoneRail({ compact = false }: { compact?: boolean }) {
  return (
    <ol
      className={`relative grid gap-3 ${compact ? "grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-6 lg:gap-4"}`}
    >
      {milestones.map((milestone, index) => (
        <li
          key={milestone.code}
          className={`relative flex items-center rounded-2xl border border-(--marketing-border) bg-white ${compact ? "gap-3 p-3" : "gap-4 p-4 lg:flex-col lg:items-start"}`}
        >
          <span
            className={`grid shrink-0 place-items-center rounded-xl font-mono text-xs font-bold ${compact ? "size-10" : "size-12"} ${index < 3 ? "bg-(--marketing-brand-navy) text-white" : "bg-blue-50 text-(--marketing-brand-royal)"}`}
          >
            {milestone.code}
          </span>
          <span>
            <span className="block font-mono text-[0.65rem] font-semibold text-slate-500">
              Milestone {String(index + 1).padStart(2, "0")}
            </span>
            <span className="block text-sm font-semibold text-(--marketing-brand-navy)">
              {milestone.label}
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}

export function LaunchCard() {
  return (
    <div className="rounded-3xl border border-(--marketing-border) bg-(--marketing-surface) p-5 shadow-[0_30px_60px_-40px_rgba(15,41,92,0.5)]">
      <p className="mb-4 flex items-center gap-2 px-1 text-sm font-semibold text-(--marketing-brand-navy)">
        <Globe2 aria-hidden="true" className="size-4 text-(--marketing-brand-royal)" />
        Your launch path in the Philippines
      </p>
      <LaunchMilestoneRail compact />
    </div>
  );
}
