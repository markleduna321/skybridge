"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/features/site-content/site-config";

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-(--marketing-border) bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="shrink-0 rounded text-xl font-bold tracking-[-0.04em] text-(--marketing-brand-navy) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal)"
        >
          {siteConfig.brand.headerName}
        </Link>

        <button
          type="button"
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center rounded-lg border border-(--marketing-border) text-(--marketing-brand-navy) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--marketing-brand-royal) md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">
            {menuOpen ? (
              <path
                d="m6 6 12 12M18 6 6 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`${menuOpen ? "block" : "hidden"} absolute inset-x-0 top-full border-b border-(--marketing-border) bg-white px-5 pb-5 shadow-sm md:static md:block md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <ul className="mx-auto flex max-w-7xl flex-col gap-1 md:flex-row md:items-center md:gap-5 lg:gap-6">
            {siteConfig.navigation.map((item) => (
              <li key={item.href} className="relative">
                {item.children ? (
                  <details className="group">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 rounded px-2 text-sm font-medium text-(--marketing-brand-navy) hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--marketing-brand-royal) [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="size-3 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                      >
                        <path
                          d="m3 6 5 5 5-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </summary>
                    <ul className="z-10 mt-1 space-y-1 rounded-xl border border-(--marketing-border) bg-white p-2 md:absolute md:left-0 md:top-full md:mt-2 md:w-72 md:shadow-lg">
                      <li>
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="flex min-h-10 items-center rounded-lg px-3 text-sm font-semibold text-(--marketing-brand-royal) hover:bg-(--marketing-surface) focus-visible:outline-2 focus-visible:outline-(--marketing-brand-royal)"
                        >
                          All solutions
                        </Link>
                      </li>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setMenuOpen(false)}
                            className="flex min-h-10 items-center rounded-lg px-3 text-sm text-(--marketing-text-body) hover:bg-(--marketing-surface) hover:text-(--marketing-brand-navy) focus-visible:outline-2 focus-visible:outline-(--marketing-brand-royal)"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-11 items-center rounded px-2 text-sm font-medium text-(--marketing-brand-navy) hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--marketing-brand-royal)"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li className="pt-2 md:hidden">
              <BookingUnavailableButton />
            </li>
          </ul>
        </nav>

        <div className="hidden md:block">
          <BookingUnavailableButton />
        </div>
      </div>
    </header>
  );
}

export function BookingUnavailableButton({ label = siteConfig.booking.label }: { label?: string }) {
  return (
    <button
      type="button"
      disabled
      title={siteConfig.booking.reason}
      className="inline-flex min-h-11 cursor-not-allowed items-center justify-center rounded-full bg-slate-200 px-5 text-sm font-semibold text-slate-700"
    >
      {label}
      <span className="ml-2 rounded-full bg-white px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-slate-700">
        Unavailable
      </span>
    </button>
  );
}
