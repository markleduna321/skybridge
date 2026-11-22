"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Site segment failed to render.", error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[55svh] max-w-3xl flex-col items-start justify-center px-5 py-20 sm:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-(--marketing-brand-royal)">
        Something went wrong
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-(--marketing-brand-navy)">
        This page could not be loaded.
      </h1>
      <p className="mt-4 max-w-xl leading-7 text-(--marketing-text-body)">
        Please try again. If the problem continues, use the contact details in
        the site footer.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-7 inline-flex min-h-11 items-center rounded-full bg-(--marketing-brand-royal) px-5 text-sm font-semibold text-white hover:bg-(--marketing-brand-royal-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal)"
      >
        Try again
      </button>
    </section>
  );
}
