import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { siteConfig, telHref } from "@/features/site-content/site-config";
import { BookingButton } from "../_components/booking-button";
import { ContentSection, PageHero } from "../_components/page-components";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Book a discovery call or send an inquiry to SkyBridge Business Solutions. Regional contacts in the Philippines, USA, and EU/Poland.",
};

export default function ContactPage() {
  const bookingUrl = siteConfig.booking.url;
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's Build Your Next Step Together"
        description="Book a discovery call, reach a regional contact, or send us an inquiry — whichever works best for you."
      />
      <ContentSection>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="space-y-5">
            <div className="relative overflow-hidden rounded-3xl bg-(--marketing-brand-navy) p-8 text-white">
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-(--marketing-brand-royal)/60 blur-3xl" />
              <CalendarDays aria-hidden="true" className="relative size-8 text-(--marketing-brand-gold)" />
              <h2 className="relative mt-5 text-2xl font-semibold">Book a discovery call</h2>
              <p className="relative mt-2 text-sm leading-6 text-blue-50/80">
                A focused conversation about your goals, current workflows, and
                where SkyBridge can help most.
              </p>
              <div className="relative mt-6">
                <BookingButton variant="onDark" />
              </div>
            </div>
            {bookingUrl && siteConfig.booking.embedCalendar ? (
              <iframe
                src={bookingUrl}
                title="SkyBridge appointment calendar"
                loading="lazy"
                className="h-[640px] w-full rounded-3xl border border-(--marketing-border)"
              />
            ) : (
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-(--marketing-border) px-5 text-sm font-semibold text-(--marketing-brand-navy) hover:border-(--marketing-brand-royal) hover:text-(--marketing-brand-royal)"
              >
                Open Google Calendar
              </a>
            )}
            <ul aria-label="Regional contacts" className="space-y-3">
              {siteConfig.contacts.map((contact) => (
                <li key={contact.region} className="rounded-2xl border border-(--marketing-border) bg-white p-5">
                  <p className="font-semibold text-(--marketing-brand-navy)">{contact.region}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    <a href={telHref(contact.phone)} className="inline-flex items-center gap-2 hover:text-(--marketing-brand-royal)">
                      <Phone aria-hidden="true" className="size-4 text-(--marketing-brand-royal)" />
                      {contact.phone}
                    </a>
                    {contact.email && (
                      <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 hover:text-(--marketing-brand-royal)">
                        <Mail aria-hidden="true" className="size-4 text-(--marketing-brand-royal)" />
                        {contact.email}
                      </a>
                    )}
                  </div>
                </li>
              ))}
              <li className="flex items-start gap-3 rounded-2xl bg-(--marketing-surface) p-5 text-sm">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-(--marketing-brand-royal)" />
                <span>
                  <span className="block font-semibold text-(--marketing-brand-navy)">Headquarters</span>
                  {siteConfig.headquarters}
                </span>
              </li>
            </ul>
          </div>
          <section id="inquiry" aria-labelledby="inquiry-heading" className="scroll-mt-24">
            <h2 id="inquiry-heading" className="text-2xl font-semibold text-(--marketing-brand-navy)">
              Send an inquiry
            </h2>
            <p className="mt-2 mb-6 text-sm leading-6">
              Tell us about your business and the support you need.
            </p>
            <ContactForm />
          </section>
        </div>
      </ContentSection>
    </>
  );
}
