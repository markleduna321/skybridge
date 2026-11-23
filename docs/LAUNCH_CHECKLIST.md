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
- Booking and demo buttons open a booking modal. Without `NEXT_PUBLIC_BOOKING_URL` it shows call
  expectations and regional contacts; with it, the modal and `/contact` embed the calendar.
- The contact form validates in the browser and opens the visitor's email app addressed to
  `info@skybridge-bpo.com`; the site stores or logs no visitor data. Careers shows no vacancies
  with an "Email your CV" link.
- Legal routes return 404 by default. `LEGAL_DRAFT_PREVIEW=true` is for a non-production review
  build only. `LEGAL_PAGES_APPROVED=true` is required before exposing approved legal pages and
  adding them to the sitemap.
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
- Supply the booking URL (same calendar for discovery calls and demos).
- Supply the four pillar articles; confirm any testimonials or case studies before publication.
- Supply approved logo files, authentic leadership/team/office photography, and active social URLs.
- Supply/approve Privacy Policy and Terms of Service, including data flows, retention, applicant
  data, and consent language.
- Provide TimeSync API documentation, test access, approved vacancy data, and resume/application
  handling requirements before enabling Careers.
- Confirm final launch date and the complete legacy URL inventory/mappings.

## Hosting and production access

- Hostinger documentation currently lists up to five Node.js websites on the Unlimited web plan,
  and supports Next.js server mode with Node.js 20+. The account owner reports one deployed app;
  verify the exact plan/version, a free app slot, Node version, and resource limits in hPanel.
- Confirm access to the Hostinger project, primary and legacy domains, DNS, SSL, and any required
  redirect settings. Never commit hosting credentials.
- `proxy.ts` contains HTTP 301 rules for `/case-studies` → `/insights`, the legacy slugs named in
  the specification, `www` normalization, and the documented legacy domain. The redirects can
  only be verified once the domains resolve to this app.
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
