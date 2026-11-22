import Link from "next/link";
import { siteConfig } from "@/features/site-content/site-config";

const solutionLinks = siteConfig.navigation.find(
  (item) => item.label === "Our Solutions",
)?.children ?? [];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Industries We Serve", href: "/industries" },
  { label: "Why SkyBridge", href: "/why-skybridge" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/insights" },
  { label: "Contact Us", href: "/contact" },
];

const legalLinksEnabled =
  process.env.LEGAL_DRAFT_PREVIEW === "true" ||
  process.env.LEGAL_PAGES_APPROVED === "true";

export function SiteFooter() {
  return (
    <footer className="border-t border-(--marketing-border) bg-(--marketing-surface)">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div className="lg:col-span-1">
          <Link
            href="/"
            className="text-lg font-bold tracking-[-0.04em] text-(--marketing-brand-navy)"
          >
            {siteConfig.brand.legalName}
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-(--marketing-text-body)">
            Your Integrated Business Solutions Partner.
          </p>
        </div>

        <FooterLinkGroup title="Solutions" links={solutionLinks} />
        <FooterLinkGroup title="Company" links={companyLinks} />

        <div>
          <h2 className="text-sm font-semibold text-(--marketing-brand-navy)">
            Regional contacts
          </h2>
          <ul className="mt-4 space-y-4">
            {siteConfig.contacts.map((contact) => (
              <li key={contact.region} className="text-sm">
                <p className="font-medium text-(--marketing-brand-navy)">
                  {contact.region}
                </p>
                <a
                  className="mt-1 inline-block text-(--marketing-text-body) underline decoration-(--marketing-border) underline-offset-4 hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-(--marketing-brand-royal)"
                  href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                >
                  {contact.phone}
                </a>
                {contact.email && (
                  <a
                    className="block text-(--marketing-text-body) underline decoration-(--marketing-border) underline-offset-4 hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-(--marketing-brand-royal)"
                    href={`mailto:${contact.email}`}
                  >
                    {contact.email}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-(--marketing-border) px-5 py-5 text-xs text-slate-600 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <p>© 2026 {siteConfig.brand.legalName}. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {legalLinksEnabled && (
            <>
              <Link className="hover:text-(--marketing-brand-royal)" href="/privacy-policy">
                Privacy Policy
              </Link>
              <Link className="hover:text-(--marketing-brand-royal)" href="/terms-of-service">
                Terms of Service
              </Link>
            </>
          )}
          <span>Social profiles pending confirmation</span>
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
      <h2 className="text-sm font-semibold text-(--marketing-brand-navy)">
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              className="text-sm text-(--marketing-text-body) hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-(--marketing-brand-royal)"
              href={link.href}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
