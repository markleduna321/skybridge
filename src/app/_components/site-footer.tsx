import { MapPin } from "lucide-react";
import Link from "next/link";
import { siteConfig, telHref } from "@/features/site-content/site-config";
import { solutions } from "@/features/site-content/solutions";
import { BrandMark } from "./brand-mark";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Industries We Serve", href: "/industries" },
  { label: "Why SkyBridge", href: "/why-skybridge" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/insights" },
  { label: "Contact Us", href: "/contact" },
];

const legalLinkClass =
  "hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const linkClass =
  "text-sm text-blue-50/80 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-(--marketing-brand-navy) text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 size-[30rem] rounded-full bg-(--marketing-brand-royal)/30 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:px-10 lg:py-18">
        <div>
          <Link
            href="/"
            className="inline-flex rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <BrandMark className="h-auto w-40 sm:w-48" variant="white" />
          </Link>
          <p className="mt-4 text-sm font-semibold text-(--marketing-brand-gold)">
            Your Integrated Business Solutions Partner.
          </p>
          <p className="mt-2 max-w-sm text-sm leading-6 text-blue-50/75">
            {siteConfig.brand.footerBlurb}
          </p>
          <p className="mt-5 flex max-w-sm gap-2 text-sm leading-6 text-blue-50/80">
            <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-(--marketing-brand-gold)" />
            <span>
              <span className="block font-semibold text-white">Headquarters</span>
              {siteConfig.headquarters}
            </span>
          </p>
        </div>

        <FooterLinkGroup
          title="Solutions"
          links={solutions.map((solution) => ({
            label: solution.shortTitle,
            href: solution.route,
          }))}
        />
        <FooterLinkGroup title="Company" links={companyLinks} />

        <div>
          <h2 className="text-sm font-semibold text-white">Regional contacts</h2>
          <ul className="mt-4 space-y-4">
            {siteConfig.contacts.map((contact) => (
              <li key={contact.region} className="text-sm">
                <p className="text-xs font-bold uppercase tracking-wide text-(--marketing-brand-gold)">
                  {contact.region}
                </p>
                <a className={`mt-1 inline-block ${linkClass}`} href={telHref(contact.phone)}>
                  {contact.phone}
                </a>
                {contact.email && (
                  <a className={`block ${linkClass}`} href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-blue-50/70 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>© 2026 {siteConfig.brand.legalName}. All rights reserved.</span>
            <span aria-hidden="true" className="text-blue-50/40">·</span>
            <span className="text-blue-50/60">
              Built by{" "}
              <a
                href="https://asuratechsolutions.com/"
                target="_blank"
                rel="noopener"
                className="underline-offset-2 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                asuraTECH Solutions
              </a>
            </span>
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link className={legalLinkClass} href="/privacy-policy">
              Privacy Policy
            </Link>
            <Link className={legalLinkClass} href="/terms-of-service">
              Terms of Service
            </Link>
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  className="inline-flex items-center gap-1.5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label === "LinkedIn" && (
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M7 10v7m4 0v-7m0 3c0-4 6-4 6 0v4" />
                      <circle cx="7" cy="7" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  )}
                  {social.label}
                </a>
              ))}
            </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkGroup({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link className={linkClass} href={link.href}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
