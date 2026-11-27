"use client";

import { CalendarDays, ExternalLink, Mail, Phone, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig, telHref } from "@/features/site-content/site-config";

const OPEN_EVENT = "skybridge:open-booking";

type BookingRequest = { topic?: string };

export function openBookingModal(request: BookingRequest = {}) {
  window.dispatchEvent(
    new CustomEvent<BookingRequest>(OPEN_EVENT, { detail: request }),
  );
}

export function BookingModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [topic, setTopic] = useState<string | undefined>();
  const bookingUrl = siteConfig.booking.url;
  const embedCalendar = siteConfig.booking.embedCalendar;

  const close = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    const open = (event: Event) => {
      const detail = (event as CustomEvent<BookingRequest>).detail;
      setTopic(detail?.topic);
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) dialog.showModal();
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const mailSubject = encodeURIComponent(
    topic ? `Demo request: ${topic}` : "Discovery call request",
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="booking-title"
      className="m-auto w-[min(100%-2rem,56rem)] max-h-[calc(100svh-2rem)] overflow-hidden rounded-3xl border border-(--marketing-border) bg-white p-0 text-(--marketing-text-body) shadow-2xl backdrop:bg-slate-950/50 backdrop:backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="flex max-h-[calc(100svh-2rem)] flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-(--marketing-border) px-6 py-5 sm:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-(--marketing-brand-royal)">
              {topic ? "Book a demo" : "Discovery call"}
            </p>
            <h2
              id="booking-title"
              className="mt-1 font-heading text-xl font-semibold text-(--marketing-brand-navy) sm:text-2xl"
            >
              {topic ? `See ${topic} in action` : "Let's talk about your goals"}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {bookingUrl && (
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden min-h-10 items-center gap-2 rounded-full border border-(--marketing-border) px-4 text-sm font-semibold text-(--marketing-brand-navy) hover:border-(--marketing-brand-royal) hover:text-(--marketing-brand-royal) sm:inline-flex"
              >
                Open in new tab
                <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            )}
            <button
              type="button"
              onClick={close}
              aria-label="Close booking dialog"
              className="grid size-10 place-items-center rounded-full border border-(--marketing-border) text-(--marketing-brand-navy) hover:border-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--marketing-brand-royal)"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
        </header>

        {embedCalendar ? (
          <iframe
            src={bookingUrl}
            title="Book a discovery call with SkyBridge"
            className="h-[70svh] w-full border-0"
            loading="lazy"
          />
        ) : (
          <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
            <div className="grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="rounded-2xl bg-(--marketing-brand-navy) p-6 text-white">
                <CalendarDays aria-hidden="true" className="size-8 text-(--marketing-brand-gold)" />
                <p className="mt-4 font-heading text-lg font-semibold">
                  What to expect on the call
                </p>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-blue-50/90">
                  {[
                    "Walk through your current workflows",
                    "Identify where people, systems, or setup support help most",
                    "Agree on clear next steps",
                  ].map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-(--marketing-brand-gold)" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm leading-6">
                  Open Google Calendar to check availability, or reach the
                  regional team that suits your time zone and we will confirm a
                  time that works for you.
                </p>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-(--marketing-border) px-4 text-sm font-semibold text-(--marketing-brand-navy) hover:border-(--marketing-brand-royal) hover:text-(--marketing-brand-royal)"
                >
                  Open Google Calendar
                  <ExternalLink aria-hidden="true" className="size-4" />
                </a>
                <ul className="mt-5 space-y-3">
                  {siteConfig.contacts.map((contact) => (
                    <li
                      key={contact.region}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-(--marketing-border) p-4"
                    >
                      <span className="text-sm font-semibold text-(--marketing-brand-navy)">
                        {contact.region}
                      </span>
                      <span className="flex flex-wrap gap-2">
                        <a
                          href={telHref(contact.phone)}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-(--marketing-surface) px-3 text-xs font-semibold text-(--marketing-brand-navy) hover:text-(--marketing-brand-royal)"
                        >
                          <Phone aria-hidden="true" className="size-3.5" />
                          {contact.phone}
                        </a>
                        {contact.email && (
                          <a
                            href={`mailto:${contact.email}?subject=${mailSubject}`}
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-(--marketing-surface) px-3 text-xs font-semibold text-(--marketing-brand-navy) hover:text-(--marketing-brand-royal)"
                          >
                            <Mail aria-hidden="true" className="size-3.5" />
                            {contact.email}
                          </a>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact#inquiry"
                  onClick={close}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-(--marketing-brand-royal) px-5 text-sm font-semibold text-white hover:bg-(--marketing-brand-royal-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal)"
                >
                  Send an inquiry instead
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
