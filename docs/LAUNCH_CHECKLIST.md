# SkyBridge Website Rebuild — Review & Launch Checklist

This checklist records implementation defaults and remaining client/hosting dependencies. The
current site is a review preview, not a production-ready public launch.

## Implemented defaults

- The six project documents are the requirements baseline. Copy is explicitly draft until
  SkyBridge verifies service scope, product capabilities, industry statements, and legal wording.
- The site uses the Option A light palette and labels the workflow/product screens as conceptual.
- Testimonials, case-study claims, performance figures, certifications, response-time guarantees,
  article text, social profiles, and team photography are not fabricated.
- The booking and demo actions are disabled until the single shared Google Calendar link is
  supplied.
- Contact and career submissions are not enabled. The contact form is disabled UI only; it sends,
  stores, or logs no visitor data. Careers currently shows no vacancies.
- Legal routes return 404 by default. `LEGAL_DRAFT_PREVIEW=true` is for a non-production review
  build only. `LEGAL_PAGES_APPROVED=true` is required before exposing approved legal pages and
  adding them to the sitemap.
- Indexing is disabled by default. Set `ALLOW_INDEXING=true` only after content and launch
  approvals.
- Analytics are not enabled. Add consent handling and approved privacy language before GA4.
- No TimeSync, email-delivery, Turnstile, booking, or form API credentials are required by the
  current UI-only build. Do not add credentials to chat or source files.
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
- The current CSP intentionally does not allow third-party iframes or analytics. Update it only
  when approved integrations are configured and tested.

## Local verification completed

The local preview passed the following checks:

- `npm run typecheck`
- `npm run lint`
- `npm test` — 5 unit tests passed.
- `npm run test:e2e` — 8 browser tests passed, including route availability, mobile navigation,
  disabled form/booking states, EOR disclaimer, regional contacts, legal/redirect behavior, and
  serious/critical axe violations on the homepage and contact page.
- `npm run build`
- `npm audit` — 0 vulnerabilities.

This is not a substitute for the full responsive/accessibility/performance matrix, client UAT, or
staging checks below. The automated axe scan currently covers only the homepage and contact page.

## Launch gates

- Complete content and legal review; do not use draft legal text as legal advice.
- Configure and verify the booking calendar before enabling booking actions.
- Implement durable abuse prevention and privacy-approved data handling before activating forms.
- Verify Hostinger Node.js deployment, HTTPS, redirects, headers, sitemap, robots, and smoke tests.
- Run the full responsive, accessibility, and performance matrix; then perform staging UAT before
  DNS cutover.
