import Link from "next/link";
import type { ReactNode } from "react";
import type { FaqItem } from "@/features/site-content/types";

export const buttonStyles = {
  primary:
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-(--marketing-brand-royal) px-6 text-sm font-semibold text-white shadow-[0_8px_24px_-12px_rgba(29,78,216,0.8)] transition-colors hover:bg-(--marketing-brand-royal-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal) motion-reduce:transition-none",
  secondary:
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-(--marketing-border) bg-white px-6 text-sm font-semibold text-(--marketing-brand-navy) transition-colors hover:border-(--marketing-brand-royal) hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal) motion-reduce:transition-none",
  onDark:
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none",
} as const;

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-xs font-bold uppercase tracking-[0.16em] text-(--marketing-brand-royal) ${className}`}
    >
      {children}
    </p>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  aside,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-(--marketing-dark) text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-32 size-[28rem] rounded-full bg-(--marketing-brand-royal)/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
      />
      <div
        className={`relative mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28 ${aside ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center" : ""}`}
      >
        <div>
          <Eyebrow className="text-(--marketing-brand-gold)!">{eyebrow}</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-heading text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
              {description}
            </p>
          )}
          {children && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {children}
            </div>
          )}
        </div>
        {aside && <div className="w-full">{aside}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = "left",
  tone = "light",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <Eyebrow className={dark ? "text-(--marketing-brand-gold)!" : ""}>{eyebrow}</Eyebrow>
      )}
      <h2
        id={id}
        className={`mt-2 font-heading text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl ${dark ? "text-white" : "text-(--marketing-brand-navy)"}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-7 sm:text-lg ${dark ? "text-zinc-300" : "text-(--marketing-text-body)"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function ContentSection({
  children,
  className = "",
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`w-full px-5 py-20 sm:px-8 lg:px-10 lg:py-28 ${className}`}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

export function IllustrativeLabel({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-slate-600 ring-1 ring-inset ring-slate-200 ${className}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-(--marketing-brand-gold)" />
      Illustrative interface
    </span>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-sm font-semibold text-(--marketing-brand-royal) hover:text-(--marketing-brand-royal-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal)"
    >
      {children}
      <span
        aria-hidden="true"
        className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
      >
        →
      </span>
    </Link>
  );
}

export function FaqList({ faqs }: { faqs: readonly FaqItem[] }) {
  return (
    <div className="divide-y divide-(--marketing-border) rounded-2xl border border-(--marketing-border) bg-white">
      {faqs.map((faq) => (
        <details key={faq.question} className="group px-6 py-1 sm:px-7">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-base font-semibold text-(--marketing-brand-navy) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--marketing-brand-royal) [&::-webkit-details-marker]:hidden">
            {faq.question}
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full border border-(--marketing-border) text-(--marketing-brand-royal) transition-transform group-open:rotate-45 motion-reduce:transition-none"
            >
              +
            </span>
          </summary>
          <p className="pb-6 pr-10 text-sm leading-7 text-(--marketing-text-body)">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

export function faqSchema(faqs: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
