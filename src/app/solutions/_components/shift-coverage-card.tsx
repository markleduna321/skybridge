"use client";

import { Clock3 } from "lucide-react";
import { useState } from "react";
import { IllustrativeLabel } from "../../_components/page-components";

const regions = [
  { region: "USA", zone: "EST / PST", hours: "US business hours", offset: "col-start-1 col-span-3" },
  { region: "Europe", zone: "CET / GMT", hours: "European business hours", offset: "col-start-3 col-span-3" },
  { region: "Philippines", zone: "PHT", hours: "Philippine business hours", offset: "col-start-2 col-span-4" },
] as const;

export function ShiftCoverageCard() {
  const [selected, setSelected] = useState(0);
  const region = regions[selected];

  return (
    <div className="overflow-hidden rounded-3xl border border-(--marketing-border) bg-white shadow-[0_8px_30px_rgba(15,41,92,0.1)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-(--marketing-border) bg-[#F8FAFC] px-5 py-4">
        <p className="flex items-center gap-2 text-sm font-semibold text-(--marketing-brand-navy)">
          <Clock3 aria-hidden="true" className="size-4 text-(--marketing-brand-royal)" />
          Shift coverage
        </p>
        <IllustrativeLabel />
      </div>
      <div className="p-5">
        <div role="group" aria-label="Coverage region" className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
          {regions.map((item, index) => (
            <button
              key={item.region}
              type="button"
              aria-pressed={selected === index}
              aria-controls="coverage-schedule"
              onClick={() => setSelected(index)}
              className={`min-h-11 rounded-lg px-2 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-(--marketing-brand-royal) ${selected === index ? "bg-white text-(--marketing-brand-royal) shadow-sm" : "text-slate-600 hover:bg-white/60"}`}
            >
              {item.region}
            </button>
          ))}
        </div>
        <div id="coverage-schedule" className="mt-4">
          <p className="flex items-center gap-2 text-xs font-medium text-emerald-800">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Coverage preview · {region.hours}
          </p>
          <ul className="mt-4 space-y-4">
            {regions.map((item, index) => (
              <li key={item.region}>
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-(--marketing-brand-navy)">{item.region}</span>
                  <span className="font-mono text-slate-600">{item.zone}</span>
                </div>
                <div className="mt-2 grid grid-cols-6 gap-1 rounded-full bg-slate-100 p-1">
                  <span className={`h-3 rounded-full transition-colors motion-reduce:transition-none ${item.region === "Philippines" ? "bg-(--marketing-brand-gold)" : selected === index ? "bg-(--marketing-brand-royal)" : "bg-blue-200"} ${item.offset}`} />
                </div>
              </li>
            ))}
          </ul>
          <p aria-live="polite" className="mt-4 rounded-xl bg-blue-50 p-3 text-sm leading-6 text-(--marketing-brand-navy)">
            {region.region === "Philippines"
              ? "Coordinate local operations with a team working in PHT."
              : `Align your Philippine team's schedule to ${region.zone} customer hours.`}
          </p>
        </div>
        <p className="mt-3 text-xs leading-5 text-slate-500">Illustrative schedule, not a live staffing feed. Coverage is agreed during discovery.</p>
      </div>
    </div>
  );
}
