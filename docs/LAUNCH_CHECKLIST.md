# SkyBridge Website Rebuild — Review & Launch Checklist

This checklist records implementation defaults and remaining client/hosting dependencies. The
current site is a review preview, not a production-ready public launch.

## Implemented defaults

- The six project documents are the requirements baseline. Copy is explicitly draft until
  SkyBridge verifies service scope, product capabilities, industry statements, and legal wording.
- The site uses the Option A light palette and labels workflow/product mock screens as
  "Illustrative interface".
- Testimonials, case-study claims, performance figures, certifications, response-time guarantees,
  article text, social profiles, and team photography are not fabricated.
- Booking and demo buttons open a modal using `NEXT_PUBLIC_BOOKING_URL` or the supplied Google
  Calendar route. The supplied general calendar view opens in a new tab; a configured booking URL
  is embedded.
- The contact form validates in the browser and opens the visitor's email app addressed to
  `info@skybridge-bpo.com`; the site stores or logs no visitor data. Careers lists the four supplied
  role titles and links applications to that inbox; descriptions and qualifications are not yet
  available.
- Legal pages are public with copy approved by Cielo Cupta on November 28, 2026. Confirm the
  effective date before launch, and update the policy if analytics, Turnstile, or an on-site
  application form are added or omitted differently from what it describes.
- Indexing is disabled by default. Set `ALLOW_INDEXING=true` only after content and launch
  approvals.
- Analytics are not enabled. Add consent handling and approved privacy language before GA4.
- No TimeSync, email-delivery, Turnstile, or form API credentials are required by the current
  build. Do not add credentials to chat or source files.
- Future first-party submissions should use Server Actions with server-side validation, durable
  rate limiting, spam controls, approved privacy/retention terms, and secure resume handling before
  accepting data.

## Client items still needed

- Confirm all service and product capabilities and approve the public copy.
- Replace the supplied general Google Calendar route with a dedicated booking URL when available.
- Supply the four pillar articles; confirm any testimonials or case studies before publication.
- Official logo files and a LinkedIn URL have been supplied. No office photos should be published;
  Facebook, leadership, and team photo assets remain unprovided.
- Supply/approve Privacy Policy and Terms of Service, including data flows, the requested
  24-month retention period, applicant data, and consent language.
- Provide role summaries, qualifications, work setup, employment type, TimeSync API documentation,
  test access, and resume/application handling requirements before adding an application system.
- Confirm final launch date and the remaining legacy URL inventory/mappings.

## Hosting and production access

- Hostinger documentation currently lists up to five Node.js websites on the Unlimited web plan,
  and supports Next.js server mode with Node.js 20+. The account owner reports one deployed app;
  verify the exact plan/version, a free app slot, Node version, and resource limits in hPanel.
- Confirm access to the Hostinger project, primary domain, DNS, SSL, and any required redirect
  settings. Never commit hosting credentials.
- `proxy.ts` returns HTTP 410 for `skybridgebposolutions.com` and its `www` host. Remove those
  domain bindings at the registrar/host to take the legacy domain fully offline. The primary
  `www` host and legacy paths still redirect as configured.
- Confirm `NEXT_PUBLIC_SITE_URL` before deployment. Keep `ALLOW_INDEXING=false` for previews.
- The production CSP allows `https://calendar.google.com` (and the configured booking URL's
  origin) in `frame-src`; analytics and Turnstile domains are not yet allowed. Update it only
  when those integrations are approved and tested.

## Local verification completed

The local build passed the following checks:

- `npm run typecheck`
- `npm run lint`
- `npm test` — 6 unit tests passed.
- `npm run test:e2e` — 9 browser tests passed, including route availability, mobile navigation,
  booking dialog open/close, contact form validation, EOR disclaimer, regional contacts,
  legal/redirect behavior, and serious/critical axe violations on all 12 public routes (1440px).
- `npm run build`

This is not a substitute for the full responsive/accessibility/performance matrix, client UAT, or
staging checks below. See [`NEEDS_ATTENTION.md`](./NEEDS_ATTENTION.md) for open integrations and
copy awaiting approval.

## Launch gates

- Complete content and legal review; do not use draft legal text as legal advice.
- Configure and verify the booking calendar URL in production.
- Replace the `mailto` inquiry hand-off with a server-side delivery path that includes durable
  abuse prevention and privacy-approved data handling.
- Verify Hostinger Node.js deployment, HTTPS, redirects, headers, sitemap, robots, and smoke tests.
- Run the full responsive, accessibility, and performance matrix; then perform staging UAT before
  DNS cutover.
