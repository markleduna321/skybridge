"use client";

import { ArrowRight, Bot, CheckCircle2, Inbox, Loader2, UserCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Tone = "royal" | "gold" | "done";

// Rows are derived from the item id (id % length). Ids 3..0 form the static
// first frame, so keep the first four entries in bottom-to-top order.
const pool: { label: string; result: string; tone: Tone }[] = [
  { label: "Weekly operations report", result: "Verified", tone: "done" },
  { label: "Timesheet exceptions", result: "Awaiting review", tone: "gold" },
  { label: "New web lead · enrichment", result: "Synced to CRM", tone: "royal" },
  { label: "Customer email · refund request", result: "Auto-triaged", tone: "royal" },
  { label: "Chat transcript · order status", result: "Reply drafted", tone: "done" },
  { label: "Invoice query · billing", result: "Routed to finance", tone: "royal" },
  { label: "Payroll cutoff check", result: "Awaiting review", tone: "gold" },
  { label: "Demo request · lead scoring", result: "Added to CRM", tone: "royal" },
];

const steps = [
  { icon: Inbox, label: "Request in" },
  { icon: Bot, label: "Automated steps" },
  { icon: UserCheck, label: "Human review" },
];

const VISIBLE_ROWS = 4;
const STEP_MS = 1300;

const toneClass: Record<Tone, string> = {
  royal: "bg-blue-50 text-(--marketing-brand-royal)",
  gold: "bg-amber-50 text-amber-800",
  done: "bg-emerald-50 text-emerald-800",
};

export function AiWorkflowDemo() {
  // -1 is the static frame (reduced motion / before hydration). Every three
  // ticks a new request enters and moves Received → Automating → result.
  const [tick, setTick] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;

    const sync = () => {
      const shouldRun = visible && !media.matches && !document.hidden;
      if (shouldRun && timer === undefined) {
        timer = window.setInterval(() => setTick((t) => t + 1), STEP_MS);
      } else if (!shouldRun && timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
      }
      if (media.matches) setTick(-1);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(root);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      if (timer !== undefined) window.clearInterval(timer);
    };
  }, []);

  const animating = tick >= 0;
  const cycle = Math.floor(tick / 3);
  const topStage = ((tick % 3) + 3) % 3;
  const topId = VISIBLE_ROWS + cycle;
  const rows = Array.from({ length: VISIBLE_ROWS }, (_, index) => {
    const id = topId - index;
    return { id, item: pool[id % pool.length], stage: index === 0 ? topStage : 2 };
  });
  const activeStep = animating ? topStage : null;

  return (
    <div ref={rootRef} className="grid gap-4 p-4 sm:p-5">
      <ol className="grid grid-cols-3 gap-4 text-center text-xs font-semibold text-(--marketing-brand-navy)">
        {steps.map(({ icon: Icon, label }, index) => {
          const active = activeStep === index;
          return (
            <li
              key={label}
              aria-current={active ? "step" : undefined}
              className={`relative rounded-xl border px-2 py-3 transition-[background-color,border-color,box-shadow,transform] duration-500 motion-reduce:transition-none ${
                active
                  ? "-translate-y-0.5 border-blue-200 bg-blue-50 shadow-[0_12px_24px_-16px_rgba(29,78,216,0.6)]"
                  : "border-(--marketing-border) bg-(--marketing-surface)"
              }`}
            >
              <Icon
                aria-hidden="true"
                className={`mx-auto size-5 text-(--marketing-brand-royal) transition-transform duration-500 ${
                  active ? "scale-110" : ""
                }`}
              />
              <span className="mt-2 block">{label}</span>
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-4 top-1/2 z-10 w-4 -translate-y-1/2 text-(--marketing-brand-royal)"
                >
                  <ArrowRight className="size-4" />
                  {activeStep === index + 1 && (
                    <span
                      key={tick}
                      className="absolute top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-(--marketing-brand-gold) shadow-[0_0_8px_2px_rgba(212,175,55,0.7)] animate-[workflow-pulse_700ms_ease-out_forwards]"
                    />
                  )}
                </span>
              )}
            </li>
          );
        })}
      </ol>

      <div className="overflow-hidden rounded-2xl border border-(--marketing-border)">
        <div className="flex items-center justify-between border-b border-(--marketing-border) bg-[#F8FAFC] px-4 py-3">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Workflow queue
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <span aria-hidden="true" className="relative flex size-2">
              {animating && (
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              )}
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Live
          </span>
        </div>
        <ul className="divide-y divide-(--marketing-border)">
          {rows.map(({ id, item, stage }, index) => (
            <li
              key={id}
              className={`flex min-h-12 flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm transition-colors duration-500 ${
                stage < 2 ? "bg-blue-50/60" : ""
              } ${animating && id >= VISIBLE_ROWS ? "animate-[workflow-row-in_500ms_cubic-bezier(0.16,1,0.3,1)]" : ""}`}
            >
              <span className="min-w-0">
                <span className="block font-medium text-(--marketing-brand-navy)">{item.label}</span>
                <span className="mt-0.5 block text-xs text-slate-500">{index === 0 ? "Just now" : `${index * 2}m ago`}</span>
              </span>
              <span
                key={`${id}-${stage}`}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                  stage === 0
                    ? "bg-slate-100 text-slate-600"
                    : stage === 1
                      ? toneClass.royal
                      : toneClass[item.tone]
                } ${animating ? "animate-[workflow-badge-in_350ms_cubic-bezier(0.16,1,0.3,1)]" : ""}`}
              >
                {stage === 1 && <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />}
                {stage === 2 && item.tone === "done" && (
                  <CheckCircle2 aria-hidden="true" className="size-3.5" />
                )}
                {stage === 0 ? "Received" : stage === 1 ? "Automating" : item.result}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
