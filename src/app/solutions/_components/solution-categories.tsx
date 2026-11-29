"use client";

import {
  BarChart3, Bot, Briefcase, ChevronDown, ClipboardList, Code2,
  Headphones, Layers3, Megaphone, MonitorCog, Target, UserRound, Users,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { SolutionPillar } from "@/features/site-content/types";
import { SectionHeading } from "../../_components/page-components";
import { pillarIcons } from "../../_components/pillar-icons";

const categoryIcons: Record<string, LucideIcon> = {
  "customer-experience": Headphones,
  "virtual-assistance": UserRound,
  "back-office-operations": ClipboardList,
  "sales-business-development": Target,
  "industry-specific-support": Briefcase,
  "technical-specialized-support": MonitorCog,
  "digital-marketing": Megaphone,
  "hr-workforce-technology": Users,
  "lead-generation-systems": Target,
  "crm-solutions": Users,
  "business-automation": Bot,
  "digital-solutions": Code2,
  "reporting-analytics": BarChart3,
};

export function SolutionCategories({ solution }: { solution: SolutionPillar }) {
  const [expanded, setExpanded] = useState<string | null>(solution.categories[0].id);
  const PillarIcon = pillarIcons[solution.id];

  useEffect(() => {
    const syncHash = () => {
      const id = window.location.hash.slice(1);
      if (solution.categories.some((category) => category.id === id)) {
        setExpanded(id);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [solution.categories]);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <span className="grid size-12 place-items-center rounded-2xl bg-blue-50 text-(--marketing-brand-royal)">
          <PillarIcon aria-hidden="true" className="size-6" />
        </span>
        <div className="mt-5">
          <SectionHeading id="services-heading" eyebrow={`${solution.categories.length} service categories`} title={`What ${solution.shortTitle} Covers`} />
        </div>
        <nav aria-label={`${solution.shortTitle} categories`} className="mt-6 hidden lg:block">
          <ul className="space-y-1 border-l border-(--marketing-border)">
            {solution.categories.map((category, index) => (
              <li key={category.id}>
                <a
                  href={`#${category.id}`}
                  aria-current={expanded === category.id ? "location" : undefined}
                  onClick={() => setExpanded(category.id)}
                  className={`-ml-px flex gap-3 border-l-2 py-2 pl-4 text-sm focus-visible:outline-2 focus-visible:outline-(--marketing-brand-royal) ${expanded === category.id ? "border-(--marketing-brand-royal) bg-blue-50 font-semibold text-(--marketing-brand-royal)" : "border-transparent text-slate-600 hover:border-blue-200 hover:text-(--marketing-brand-navy)"}`}
                >
                  <span className="font-mono text-xs">{String(index + 1).padStart(2, "0")}</span>
                  {category.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <ul className={`grid items-start gap-4 ${solution.id === "bpo-services" ? "sm:grid-cols-2" : ""}`}>
        {solution.categories.map((category, index) => {
          const Icon = categoryIcons[category.id] ?? Layers3;
          const active = expanded === category.id;
          return (
            <li
              key={category.id}
              id={category.id}
              className={`marketing-card scroll-mt-28 overflow-hidden rounded-2xl border bg-white ${active ? "border-blue-300 ring-1 ring-blue-100" : "border-(--marketing-border)"}`}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={`${category.id}-items`}
                  onClick={() => setExpanded(active ? null : category.id)}
                  className="flex w-full items-center gap-3 p-5 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-(--marketing-brand-royal)"
                >
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${solution.id === "saas-technology" ? "bg-indigo-50 text-indigo-700" : "bg-blue-50 text-blue-700"}`}>
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-mono text-[0.65rem] text-slate-500">{String(index + 1).padStart(2, "0")}</span>
                    <span className="block text-base font-semibold text-(--marketing-brand-navy)">{category.title}</span>
                  </span>
                  <ChevronDown aria-hidden="true" className={`size-4 shrink-0 text-(--marketing-brand-royal) transition-transform motion-reduce:transition-none ${active ? "rotate-180" : ""}`} />
                </button>
              </h3>
              <p className="px-5 pb-5 text-sm leading-6">{category.benefit}</p>
              <ul id={`${category.id}-items`} hidden={!active} className="mx-5 mb-5 space-y-2 border-t border-(--marketing-border) pt-4">
                {category.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-6 text-(--marketing-brand-navy)">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-(--marketing-brand-gold)" />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
