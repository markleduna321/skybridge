import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[55svh] max-w-3xl flex-col items-start justify-center px-5 py-20 sm:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-(--marketing-brand-royal)">
        404 · Page not found
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-(--marketing-brand-navy)">
        This page isn&apos;t available.
      </h1>
      <p className="mt-4 max-w-xl leading-7 text-(--marketing-text-body)">
        The address may be outdated, or the page may still be under review.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-full bg-(--marketing-brand-royal) px-5 text-sm font-semibold text-white hover:bg-(--marketing-brand-royal-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal)"
        >
          Return home
        </Link>
        <Link
          href="/solutions"
          className="inline-flex min-h-11 items-center rounded-full border border-(--marketing-border) px-5 text-sm font-semibold text-(--marketing-brand-navy) hover:border-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal)"
        >
          Explore solutions
        </Link>
      </div>
    </section>
  );
}
