# Needs Attention — Functions, Data & Copy to Review

The site now presents a finished UI with no disabled buttons or "pending" banners. Items below
either work through a simple fallback today or use wording/data that SkyBridge must confirm.

## 1. Functions that need integration

| Area | Works today as | To finish | Where |
| :--- | :--- | :--- | :--- |
| Booking & demos | Booking buttons use `NEXT_PUBLIC_BOOKING_URL`, falling back to the supplied Google Calendar route, which opens in a new tab. | The supplied route is a general calendar view, not a dedicated appointment page. Replace it with the live appointment URL when available; configured URLs are embedded in the modal and `/contact`. | `src/app/_components/booking-modal.tsx`, `src/features/site-content/site-config.ts`, `next.config.ts` |
| Contact inquiry form | Validates in the browser (required fields, email format, consent, honeypot), then opens the visitor's email app pre-addressed to `info@skybridge-bpo.com`. No data is stored. | Replace the `mailto` hand-off with a Server Action: server-side validation, Resend email delivery, Cloudflare Turnstile, durable rate limiting (HTTP 429), and approved privacy/retention wording. | `src/app/contact/contact-form.tsx` (`handleSubmit`) |
| Careers | Four supplied role titles are listed; candidates can email a CV to `info@skybridge-bpo.com`. | Role summaries, qualifications, work setup, and employment type were not supplied. Listings are currently maintained in source, not through a client editing portal. TimeSync integration and approved applicant-data handling are also pending. | `src/app/careers/page.tsx`, `siteConfig.careers` |
| Insights articles | Four article cards marked "Coming soon" (no article pages). | Article bodies, final titles, `/insights/[slug]` route with `Article` JSON-LD. | `src/features/site-content/insights.ts` |
| Legal pages | Published with the client-approved copy (Nov 28, 2026); linked in the footer, sitemap, and inquiry consent text. | Confirm the effective date (the approved document left it as a placeholder; currently set to the approval date). The policy describes GA4, Cloudflare Turnstile, and an on-site Careers upload form that are not built yet; keep the site and the policy aligned. | `src/features/site-content/legal.ts` |
| Analytics | Not installed. | GA4 + consent banner after privacy approval (CSP needs the Google domains). | `next.config.ts`, `src/app/layout.tsx` |
| Hosting / domains | Not deployed. | Hostinger Node app slot, DNS, SSL, legacy-domain 301 verification. | `docs/LAUNCH_CHECKLIST.md` |

## 2. Data / assets SkyBridge must supply

- **Logo** — supplied full-color and white SkyBridge logos are used in the header/footer; the favicon uses the supplied bridge mark.
- **Photography** — no team, leadership, or office photos are used; the client asked not to show the office.
- **Social links** — the supplied LinkedIn URL is live in the footer; no Facebook URL was provided.
- **Testimonials / case studies** — hidden (`showTestimonials: false`). Supply verified quotes with permission.
- **Dedicated booking URL**, **TimeSync access**, **article content**, **legal text** — see table above.

## 3. Copy written by default (please approve or replace)

The blueprint did not provide this text, so it was written conservatively without numbers or guarantees:

- Pillar FAQs (3 per pillar) — `src/features/site-content/solutions.ts`
- About: origin story paragraph, Mission, Vision, the four Values descriptions — `src/app/about/page.tsx`
- Why SkyBridge: comparison wording and the four "Why the Philippines" points — `src/app/why-skybridge/page.tsx`
- Careers benefits cards — `src/app/careers/page.tsx`
- Three of the four article working titles (only the EOR title comes from the blueprint) — `src/features/site-content/insights.ts`
- BPO engagement-model descriptions, AI band capability text, product mock sample data — `src/app/solutions/_components/*`, `src/app/_components/ai-automation-band.tsx`
- Booking modal "What to expect on the call" bullets — `src/app/_components/booking-modal.tsx`
- Onboarding 3-phase summary mapping (Steps 01–02 / 03–06 / 07–08) — `src/app/_components/onboarding-timeline.tsx`
- Page hero headlines/descriptions for About, Why SkyBridge, Industries, Insights, Careers, Contact.

## 4. Claims deliberately left out until verified

"24/7 support", response-time promises, client counts, ratings, certifications, years in business,
and team size. Home stats only show derived counts (4 pillars, 25 categories, 3 regional contacts).

## Hero globe data

- Land dots in the home hero globe come from Natural Earth 50m land (public domain), baked into `src/app/_components/globe-land-mask.ts`.
- To regenerate: install `world-atlas@2 topojson-client@3 d3-geo@3` in a scratch folder, then run `node scripts/generate-globe-land-mask.mjs <scratch>/node_modules`.
- The map is a single sphere texture (0 particles, about 12 draw calls), which is within the spec's limits of <300 particles and <20 draw calls.
- Regional chips identify PHT, EST, and CET; they do not promise 24/7 staffing. The BPO region selector and SaaS uptime badge are explicitly illustrative, not live operational feeds.
- BPO and SaaS category cards expand one category at a time and synchronize with their sticky index and category hash links. New benefit lines and pillar outcomes remain client-review copy.
