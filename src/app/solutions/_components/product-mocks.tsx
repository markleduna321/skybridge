import type { ReactNode } from "react";
import type { ProductPreviewKind } from "@/features/site-content/types";

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-xl border border-(--marketing-border) bg-white text-[0.65rem] text-slate-600 shadow-sm"
    >
      <div className="flex items-center gap-1.5 border-b border-(--marketing-border) bg-(--marketing-surface) px-3 py-2">
        <span className="size-1.5 rounded-full bg-slate-300" />
        <span className="size-1.5 rounded-full bg-slate-300" />
        <span className="size-1.5 rounded-full bg-slate-300" />
        <span className="ml-2 font-semibold text-(--marketing-brand-navy)">{title}</span>
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

function HrisMock() {
  const days = ["M", "T", "W", "T", "F"];
  const rows = [
    { name: "A. Santos", shifts: [1, 1, 1, 1, 0.5] },
    { name: "J. Reyes", shifts: [1, 1, 0, 1, 1] },
    { name: "M. Cruz", shifts: [1, 0.5, 1, 1, 1] },
  ];
  return (
    <Frame title="Attendance · This week">
      <div className="grid grid-cols-[4.5rem_repeat(5,1fr)] gap-1">
        <span />
        {days.map((day, index) => (
          <span key={`${day}-${index}`} className="text-center font-semibold">
            {day}
          </span>
        ))}
        {rows.map((row) => (
          <div key={row.name} className="contents">
            <span className="truncate font-medium text-(--marketing-brand-navy)">{row.name}</span>
            {row.shifts.map((value, index) => (
              <span
                key={index}
                className={`h-4 rounded ${value === 1 ? "bg-(--marketing-brand-royal)" : value > 0 ? "bg-blue-200" : "bg-slate-100"}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <span className="rounded-full bg-blue-50 px-2 py-0.5 font-semibold text-(--marketing-brand-royal)">Payroll ready</span>
        <span className="rounded-full bg-amber-50 px-2 py-0.5 font-semibold text-amber-800">1 exception</span>
      </div>
    </Frame>
  );
}

function LeadMock() {
  const stages = [
    { label: "Captured", width: "w-full" },
    { label: "Enriched", width: "w-4/5" },
    { label: "Qualified", width: "w-3/5" },
    { label: "Booked", width: "w-2/5" },
  ];
  return (
    <Frame title="Lead pipeline">
      <ul className="space-y-1.5">
        {stages.map((stage) => (
          <li key={stage.label} className="grid grid-cols-[3.75rem_1fr] items-center gap-2">
            <span className="font-medium">{stage.label}</span>
            <span className={`h-3.5 rounded bg-gradient-to-r from-(--marketing-brand-royal) to-blue-300 ${stage.width}`} />
          </li>
        ))}
      </ul>
      <p className="mt-3 rounded-lg bg-(--marketing-surface) px-2 py-1.5">
        <span className="font-semibold text-(--marketing-brand-navy)">New contact</span> · Operations Manager · enriched
      </p>
    </Frame>
  );
}

function HostingMock() {
  return (
    <Frame title="Deployments">
      <ul className="space-y-1.5">
        {[
          ["client-portal", "Live"],
          ["marketing-site", "Live"],
          ["staging", "Building"],
        ].map(([name, status]) => (
          <li key={name} className="flex items-center justify-between rounded-lg border border-(--marketing-border) px-2 py-1.5">
            <span className="font-mono text-(--marketing-brand-navy)">{name}</span>
            <span className="inline-flex items-center gap-1 font-semibold">
              <span className={`size-1.5 rounded-full ${status === "Live" ? "bg-emerald-500" : "bg-(--marketing-brand-gold)"}`} />
              {status}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex h-8 items-end gap-0.5">
        {[40, 55, 35, 60, 50, 70, 45, 65, 58, 72, 50, 62].map((height, index) => (
          <span key={index} className="flex-1 rounded-sm bg-blue-200" style={{ height: `${height}%` }} />
        ))}
      </div>
    </Frame>
  );
}

function CrmMock() {
  const columns = [
    { title: "New", cards: 2 },
    { title: "Proposal", cards: 2 },
    { title: "Won", cards: 1 },
  ];
  return (
    <Frame title="Sales pipeline">
      <div className="grid grid-cols-3 gap-1.5">
        {columns.map((column) => (
          <div key={column.title} className="rounded-lg bg-(--marketing-surface) p-1.5">
            <p className="font-semibold text-(--marketing-brand-navy)">{column.title}</p>
            <div className="mt-1.5 space-y-1">
              {Array.from({ length: column.cards }, (_, index) => (
                <div key={index} className="rounded border border-(--marketing-border) bg-white p-1.5">
                  <span className="block h-1.5 w-4/5 rounded bg-slate-200" />
                  <span className="mt-1 block h-1.5 w-1/2 rounded bg-blue-100" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 inline-flex rounded-full bg-amber-50 px-2 py-0.5 font-semibold text-amber-800">
        Automation: follow-up task created
      </p>
    </Frame>
  );
}

function CustomAppsMock() {
  return (
    <Frame title="Executive dashboard">
      <div className="grid grid-cols-3 gap-1.5">
        {["Bookings", "Occupancy", "Assets"].map((label) => (
          <div key={label} className="rounded-lg border border-(--marketing-border) p-1.5">
            <p>{label}</p>
            <span className="mt-1 block h-2 w-2/3 rounded bg-(--marketing-brand-navy)/80" />
          </div>
        ))}
      </div>
      <svg viewBox="0 0 200 50" className="mt-2 h-12 w-full">
        <path d="M0 40 C30 35 40 20 70 24 S120 10 140 16 S180 6 200 8" fill="none" stroke="#1D4ED8" strokeWidth="2" />
        <path d="M0 40 C30 35 40 20 70 24 S120 10 140 16 S180 6 200 8 V50 H0Z" fill="#1D4ED8" opacity=".08" />
      </svg>
    </Frame>
  );
}

export function ProductMock({ kind }: { kind: ProductPreviewKind }) {
  switch (kind) {
    case "hris":
      return <HrisMock />;
    case "lead-generation":
      return <LeadMock />;
    case "hosting":
      return <HostingMock />;
    case "crm":
      return <CrmMock />;
    case "custom-apps":
      return <CustomAppsMock />;
  }
}
