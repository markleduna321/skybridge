"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/features/site-content/site-config";
import { BookingButton } from "./booking-button";
import { BrandMark } from "./brand-mark";

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-shadow motion-reduce:transition-none ${scrolled ? "border-(--marketing-border) shadow-[0_8px_30px_-20px_rgba(15,41,92,0.35)]" : "border-transparent"}`}
    >
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:min-h-18 lg:px-10">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded font-heading text-xl font-bold tracking-[-0.04em] text-(--marketing-brand-navy) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal)"
        >
          <BrandMark />
          {siteConfig.brand.headerName}
        </Link>

        <button
          type="button"
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center rounded-lg border border-(--marketing-border) text-(--marketing-brand-navy) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--marketing-brand-royal) xl:hidden"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </button>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`${menuOpen ? "block" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-(--marketing-border) bg-white px-5 pb-6 shadow-lg xl:static xl:block xl:max-h-none xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none`}
        >
          <ul className="mx-auto flex max-w-7xl flex-col gap-1 pt-2 xl:flex-row xl:items-center xl:gap-1 xl:pt-0">
            {siteConfig.navigation.map((item) => (
              <li key={item.href} className="relative">
                {item.children ? (
                  <details className="group">
                    <summary
                      className={`flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-full px-3 text-sm font-medium hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--marketing-brand-royal) [&::-webkit-details-marker]:hidden ${isActive(item.href) ? "text-(--marketing-brand-royal)" : "text-(--marketing-brand-navy)"}`}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className="size-3.5 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                      />
                    </summary>
                    <ul className="z-10 mt-1 space-y-1 rounded-2xl border border-(--marketing-border) bg-white p-2 xl:absolute xl:left-0 xl:top-full xl:mt-2 xl:w-80 xl:shadow-xl">
                      {item.children.map((child, index) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={(event) => {
                              setMenuOpen(false);
                              event.currentTarget
                                .closest("details")
                                ?.removeAttribute("open");
                            }}
                            className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm text-(--marketing-text-body) hover:bg-(--marketing-surface) hover:text-(--marketing-brand-navy) focus-visible:outline-2 focus-visible:outline-(--marketing-brand-royal)"
                          >
                            <span className="font-mono text-xs font-semibold text-(--marketing-brand-royal)">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            {child.label}
                          </Link>
                        </li>
                      ))}
                      <li className="border-t border-(--marketing-border) pt-1">
                        <Link
                          href={item.href}
                          onClick={(event) => {
                            setMenuOpen(false);
                            event.currentTarget
                              .closest("details")
                              ?.removeAttribute("open");
                          }}
                          className="flex min-h-10 items-center rounded-xl px-3 text-sm font-semibold text-(--marketing-brand-royal) hover:bg-(--marketing-surface) focus-visible:outline-2 focus-visible:outline-(--marketing-brand-royal)"
                        >
                          View all solutions →
                        </Link>
                      </li>
                    </ul>
                  </details>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`flex min-h-11 items-center rounded-full px-3 text-sm font-medium hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--marketing-brand-royal) ${isActive(item.href) ? "text-(--marketing-brand-royal)" : "text-(--marketing-brand-navy)"}`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li className="pt-3 xl:hidden">
              <BookingButton className="w-full" />
            </li>
          </ul>
        </nav>

        <div className="hidden xl:block">
          <BookingButton className="min-h-11! px-5!" />
        </div>
      </div>
    </header>
  );
}
