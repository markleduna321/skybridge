import type { ReactNode } from "react";

export function PreviewNotice() {
  return (
    <aside
      aria-label="Preview status"
      className="border-b border-amber-300 bg-amber-50 px-5 py-2 text-center text-xs font-medium text-slate-800 sm:text-sm"
    >
      Preview: service details and product interfaces are for review. Booking and
      form submissions are not available.
    </aside>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-(--marketing-border) bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-32 size-[28rem] rounded-full bg-blue-100/70 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-32">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-(--marketing-brand-royal)">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-(--marketing-brand-navy) sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lg leading-8 text-(--marketing-text-body) sm:text-xl">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-(--marketing-brand-royal)">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="mt-2 text-3xl font-semibold leading-tight tracking-[-0.035em] text-(--marketing-brand-navy) sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-7 text-(--marketing-text-body) sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

export function ContentSection({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`w-full px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-[var(--marketing-section-space)] ${className}`}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

export function ConceptualLabel() {
  return (
    <span className="inline-flex rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-slate-800">
      Conceptual preview
    </span>
  );
}

export function BookingNotice() {
  return (
    <p className="max-w-md rounded-xl border border-(--marketing-border) bg-(--marketing-surface) px-4 py-3 text-sm leading-6 text-(--marketing-text-body)">
      Scheduling is unavailable until SkyBridge provides the booking link.
    </p>
  );
}

export function DraftBadge() {
  return (
    <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-slate-800 ring-1 ring-inset ring-amber-300">
      Draft — client review required
    </span>
  );
}
