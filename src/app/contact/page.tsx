import type { Metadata } from "next";
import { siteConfig } from "@/features/site-content/site-config";
import { ContactFormPreview } from "../_components/contact-form-preview";
import {
  BookingNotice,
  ContentSection,
  PageHero,
  SectionHeading,
} from "../_components/page-components";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact SkyBridge Business Solutions by phone or email.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact SkyBridge"
        description="Booking and online inquiry submission are not configured. You can contact the listed regional representatives directly."
      />
      <ContentSection>
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Scheduling"
              title="Discovery calls and demos"
              description="The same calendar is intended for discovery calls and product demos. The public link has not been supplied yet."
            />
            <div className="mt-6">
              <BookingNotice />
            </div>
            <ul className="mt-8 space-y-4">
              {siteConfig.contacts.map((contact) => (
                <li
                  key={contact.region}
                  className="rounded-xl border border-(--marketing-border) bg-white p-5"
                >
                  <h2 className="font-semibold text-(--marketing-brand-navy)">
                    {contact.region}
                  </h2>
                  <a
                    className="mt-2 inline-block text-sm text-(--marketing-text-body) underline underline-offset-4 hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-(--marketing-brand-royal)"
                    href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                  >
                    {contact.phone}
                  </a>
                  {contact.email && (
                    <a
                      className="mt-1 block text-sm text-(--marketing-text-body) underline underline-offset-4 hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-(--marketing-brand-royal)"
                      href={`mailto:${contact.email}`}
                    >
                      {contact.email}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <ContactFormPreview />
        </div>
      </ContentSection>
    </>
  );
}
