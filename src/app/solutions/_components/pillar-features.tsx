import {
  ArrowRight,
  Check,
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
        tone="dark"
        eyebrow="Engagement models"
        title="Structured Around How You Want to Work"
        description="Choose the level of support that fits today, and change it as you grow."
      />
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {engagementModels.map(({ icon: Icon, title, description }, index) => (
          <li
            key={title}
            className={`rounded-3xl border p-7 ${index === 1 ? "border-(--marketing-brand-royal) bg-(--marketing-dark) text-white" : "border-(--marketing-border) bg-white text-(--marketing-text-body)"}`}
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
    <div className="overflow-hidden rounded-3xl border border-(--marketing-border) bg-slate-50 p-5 shadow-[0_8px_30px_rgba(15,41,92,0.1)]">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Before · fragmented tools</p>
        <IllustrativeLabel />
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-2">
        {frictions.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-xs text-slate-600 line-through decoration-slate-400"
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
      <div className="mt-3 overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-(--marketing-border) px-4 py-3">
          <BrandMark className="h-auto w-24" />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-1 text-[0.65rem] font-semibold text-emerald-800">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500" />
            Uptime · Live
          </span>
        </div>
        <div className="p-4">
          <p className="text-sm font-semibold text-(--marketing-brand-navy)">One connected system</p>
          <p className="mt-1 text-xs text-slate-500">Workspace overview · Sample data</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-blue-50 p-3">
              <p className="text-xs font-semibold text-(--marketing-brand-navy)">HRIS attendance</p>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[0.65rem] font-semibold text-blue-800"><Check aria-hidden="true" className="size-3" />Payroll ready</span>
            </div>
            <div className="rounded-xl bg-indigo-50 p-3">
              <p className="text-xs font-semibold text-(--marketing-brand-navy)">CRM stage</p>
              <p className="mt-2 text-xs font-semibold text-indigo-800">Qualified → Proposal</p>
            </div>
          </div>
          <p className="mt-3 flex items-center gap-2 rounded-lg border border-(--marketing-border) px-3 py-2 text-xs text-slate-600">
            <Check aria-hidden="true" className="size-3.5 text-emerald-600" />
            Follow-up task created · Just now
          </p>
        </div>
      </div>
    </div>
  );
}

export function ValueStrip() {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-[#22262E] to-(--marketing-dark) px-7 py-10 text-center text-white sm:px-12">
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
        tone="dark"
        eyebrow="How EOR works"
        title="You Lead the Work. We Handle the Employment."
        description="Grow a Philippine team without establishing a local entity."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {columns.map((column) => (
          <div
            key={column.title}
            className={`rounded-3xl p-7 sm:p-9 ${column.tone === "dark" ? "bg-(--marketing-dark) text-white" : "border border-(--marketing-border) bg-white text-(--marketing-text-body)"}`}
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
      className="flex gap-4 rounded-2xl border border-(--marketing-border) border-l-4 border-l-(--marketing-brand-gold) bg-white p-6"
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
