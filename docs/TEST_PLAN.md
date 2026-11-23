# SkyBridge Business Solutions — Test Plan & URD Traceability Matrix

**Version:** 1.0 | **Date:** November 22, 2026  
**References:** [URD.md](./URD.md) · [TECHNICAL_SPEC.md](./TECHNICAL_SPEC.md) · [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)

## 1. Overview & Automation Stack

- **Objective:** Prove 100% functional, visual, WCAG 2.1 AA, Three.js fallback, SEO, security, and Hostinger 301-redirect compliance against URD v1.0 prior to DNS cutover (`skybridgebposolutions.com` → `skybridge-bpo.com`).
- **Stack:** **Vitest** (unit & Zod/data checks) + **Playwright** & **`@axe-core/playwright`** (E2E, accessibility, visual tokens, 301s, legacy denylist) + **Lighthouse CI** (Core Web Vitals & SEO).

## Current Preview Acceptance Overrides

The full matrix below remains the target for a production launch. Until the corresponding client
inputs arrive, the current preview must instead satisfy these safety gates:

- Booking/demo buttons open `<BookingModal />`. Without `NEXT_PUBLIC_BOOKING_URL` it shows
  regional contacts and an inquiry link instead of the calendar iframe.
- The contact form validates client-side and hands off to the visitor's email app (`mailto`);
  no request is sent to or persisted by the site.
- Careers shows an empty vacancy state with an "Email your CV" link and no on-site application.
- Legal routes are not found by default. A review build may expose them with
  `LEGAL_DRAFT_PREVIEW=true`; approved production publication requires `LEGAL_PAGES_APPROVED=true`.
- Analytics is absent until consent and privacy language are approved.
- TC-14, the calendar-iframe part of TC-15, TC-16's server response/Resend delivery, TC-19, and
  TC-23 remain deferred for integration UAT.
- TC-21 redirect status and Hostinger resource behavior require a deployed staging domain. The
  route rules return 301, but do not imply that DNS, domain ownership, SSL, or cutover has been
  completed.
- Lighthouse/Core Web Vitals and the 375px axe scan remain staging QA gates.
- The current automated suite passes 6 Vitest tests and 9 Playwright tests. Playwright scans all
  12 public routes at 1440px for serious/critical axe violations, opens/closes the booking dialog,
  and checks inline contact-form validation.
- Run browser checks with `npm run test:e2e`; install Chromium once with
  `npx playwright install chromium`.

## 2. URD-to-Test Traceability Matrix

| URD ID / Section | Requirement Summary | Linked Test IDs | Automation |
| :--- | :--- | :--- | :--- |
| Brand & Visual System (URD §2) | `SkyBridge` header, `SkyBridge Business Solutions` footer, Option A palette, WCAG AA | TC-01, TC-02, TC-03 | Playwright + axe-core |
| Navigation & IA (URD §3) | 7 top nav items (`Careers` replaces `Insights`), single semantic `<nav>` | TC-04, TC-05 | Playwright |
| FR-01 (Home Page) | Hero + Three.js, Booking CTA, 4 Pillars, AI Band, 7 Industries, Onboarding, Flagged Testimonials, Articles | TC-06, TC-07 | Playwright |
| FR-02 (4 Pillar Pages) | BPO (7 subcats), SaaS & Tech (white-labeled + 6 subcats + Demo), EOR (Hire via EOR + 6 subcats + disclaimer, no comparison table), Business Setup (6 subcats) | TC-08, TC-09, TC-10, TC-11 | Playwright + Vitest |
| FR-03 (Industries) | Exactly 7 priority verticals (Automotive, Oil & Gas, Accounting & Finance, Construction & Engineering, Healthcare, E-Commerce, Legal) | TC-12 | Playwright + Vitest |
| FR-04 (About & Why SkyBridge) | Story, Mission/Vision/Values, San Carlos City HQ, Integrated differentiator | TC-13 | Playwright + Manual UAT |
| FR-05 (Careers) | Top-nav `/careers`, open roles, on-site form → `POST /api/careers` (TimeSync adapter) | TC-14 | Playwright + Vitest |
| FR-06 (Booking & Contact) | `<BookingModal />` + "Open in new tab" + inline `/contact` embed; Resend inquiry email | TC-15, TC-16 | Playwright + Vitest |
| FR-07 (Regional Contacts) | PH, USA, EU/Poland contacts identical on `/contact` and `<footer>` | TC-17 | Playwright + Vitest |
| FR-08 (4-Pillar Articles) | 4 new pillar articles under `/insights`; zero legacy WP posts | TC-18 | Playwright |
| FR-09 (Legal & Compliance) | Privacy Policy, Terms of Service, EOR disclaimer | TC-19 | Playwright |
| NFR-01 & NFR-04 (SSR & SEO) | Full HTML via `curl`, metadata/OG, `/sitemap.xml`, `/robots.txt`, JSON-LD | TC-20 | Playwright + curl/CI |
| NFR-02 (Hostinger & 301s) | `skybridge-bpo.com` HTTPS 200; 301s from `skybridgebposolutions.com` & legacy slugs | TC-21 | curl/Playwright |
| NFR-03 (Performance & 3D) | Lighthouse ≥ 90, LCP < 2.5s, CLS < 0.1, INP < 200ms, Three.js fallback & reduced-motion | TC-22 | Lighthouse CI + Playwright |
| NFR-05 (Security & Spam) | HTTPS, honeypot/Turnstile rejection, rate limit HTTP 429, XSS sanitization | TC-23 | Vitest + Playwright |
| Legacy Cleanup (URD §7) | Zero legacy typos, stock personas, or template leftovers across all routes | TC-24 | Playwright crawl |

## 3. Detailed Test Cases (`TC-01` to `TC-24`)

| Test ID | Linked URD | Scenario & Pass Criteria | Priority |
| :--- | :--- | :--- | :--- |
| **TC-01** | URD §2 | Header reads `SkyBridge`; footer reads `SkyBridge Business Solutions`; zero `SkyBridge BPO Solutions` or `New Digital Creatives` in footer/UI. | P0 |
| **TC-02** | URD §2 | Computed CSS tokens match Option A (`#FFFFFF`, `#F8FAFC`, `#1D4ED8`, `#0F295C`, `#D4AF37`, `#334155`); light mode default. | P0 |
| **TC-03** | URD §2 | `@axe-core/playwright` scan at `1440px` & `375px` returns zero critical/serious WCAG 2.1 AA violations; gold never used for small body text on white. | P0 |
| **TC-04** | URD §3 | Desktop & mobile nav show exact order: Home, About Us, Our Solutions (4 pillars), Industries We Serve, Why SkyBridge, Careers, Contact Us; no `Insights & Resources` in top nav. | P0 |
| **TC-05** | URD §3 / NFR-03 | Exactly one semantic `<nav>` landmark in header across all routes (no WordPress 4x nav duplication). | P1 |
| **TC-06** | FR-01 | `/` renders all 8 sections in order with zero broken images (`naturalWidth > 0`). | P0 |
| **TC-07** | FR-01 / URD §7 | When `SHOW_TESTIMONIALS=false`, testimonials section returns `null` with zero blank gap or placeholder quotes. | P1 |
| **TC-08** | FR-02 | `/solutions/bpo-services` renders all 7 subcategories, engagement models, FAQs, and CTA. | P0 |
| **TC-09** | FR-02 | `/solutions/saas-technology` renders all 6 subcategories, AI band, white-labeled SkyBridge product cards (*SkyBridge HRIS & Timekeeping*, *SkyBridge Lead Generation*, *SkyBridge Web Hosting & Cloud*, *Zoho CRM & Sales Pipelines*, *Custom Business Applications*), and "Book a Demo" CTA; **zero** leaks of `AsuraTECH`, `TimeSync`, `Diskobre`, or `Caleho` in public UI copy. | P0 |
| **TC-10** | FR-02 / FR-09 | `/solutions/eor-workforce` renders focused "Hire via EOR" messaging, all 6 subcategories (SSS/PhilHealth/Pag-IBIG/BIR/DOLE), and exact regulatory disclaimer; **no** EOR vs. Local Entity comparison table rendered. | P0 |
| **TC-11** | FR-02 | `/solutions/business-setup` renders all 6 subcategories (SEC/BIR/LGU Permits, Consultancy, Operational Dev, HR & Org Dev, Compliance, Process Improvement) + Launch Rail + CTA. | P0 |
| **TC-12** | FR-03 | `/industries` renders exactly 7 priority verticals: Automotive, Oil & Gas, Accounting & Finance, Construction & Engineering, Healthcare, E-Commerce, Legal. | P0 |
| **TC-13** | FR-04 | `/about` and `/why-skybridge` render Mission, Vision, Values, San Carlos City HQ, Why the Philippines, and integrated differentiator with zero duplicated copy. | P1 |
| **TC-14** | FR-05 | `/careers` loads HTTP 200, lists open roles, validates on-site form + PDF/DOCX ≤ 5MB, and submits cleanly to `POST /api/careers` (TimeSync adapter / Resend fallback). | P0 |
| **TC-15** | FR-06 | **"Book a Discovery Call Now"** opens embedded `<BookingModal />` with Google Calendar iframe + working **"Open in new tab"** header fallback; `/contact` renders inline calendar embed. | P0 |
| **TC-16** | FR-06 | `/contact` empty submit shows inline field errors (incl. Privacy Policy checkbox); valid submit returns HTTP 200 `{ ok: true }`, shows confirmation UI, and dispatches email to `info@skybridge-bpo.com` via **Resend**. | P0 |
| **TC-17** | FR-07 | PH (`+63 992 970 6092`, `info@skybridge-bpo.com`), USA (`+1 858 221 7403`), and EU/Poland (`+48 604 551 351`, `jacek@uhryn.pl`) match 100% on `/contact` and `<footer>` with valid `tel:`/`mailto:` links. | P0 |
| **TC-18** | FR-08 | `/insights` accessible from footer/home; shows 4 new pillar-focused article slots and zero legacy WordPress posts. | P1 |
| **TC-19** | FR-09 | `/privacy-policy` and `/terms-of-service` return HTTP 200 and are linked in footer and form consent notices. | P0 |
| **TC-20** | NFR-01 / NFR-04 | `curl` returns full readable HTML without JS; `/sitemap.xml` & `/robots.txt` valid; unique metadata/OG tags and valid JSON-LD (`Organization`, `Service`, `FAQPage`, `Article`). | P0 |
| **TC-21** | NFR-02 | `https://skybridge-bpo.com` returns 200 HTTPS; `skybridgebposolutions.com` and legacy slugs (`/human-resources/`, `/5-ways-bpo-can-transform-your-customer-service/`) return HTTP 301 to mapped routes. | P0 |
| **TC-22** | NFR-03 | Lighthouse Performance/Accessibility/SEO ≥ 90, LCP < 2.5s, CLS < 0.1, INP < 200ms; Three.js swaps cleanly to `HeroStaticFallback` under `reducedMotion: 'reduce'` or disabled WebGL with zero console errors. | P0 |
| **TC-23** | NFR-05 | Filled honeypot or invalid Turnstile rejected; XSS payload escaped; > 5 req/min returns HTTP 429. | P0 |
| **TC-24** | URD §7 | Global crawl of `/sitemap.xml` finds zero occurrences of `"We take are of"`, `"Sarah Johnson"`, `"Michael Chen"`, `"New Digital Creatives"`, `"Industry: SaaS"`, or `"ImageWithFallback"`. | P0 |

## 4. Pre-Launch Sign-Off Gate

- **Gate 1 (Staging QA):** 100% pass rate on all P0 test cases (`TC-01`–`TC-04`, `TC-06`, `TC-08`–`TC-12`, `TC-14`–`TC-17`, `TC-19`–`TC-24`) + `GET /api/health` HTTP 200.
- **Gate 2 (Client UAT):** Cielo Cupta review once pending assets (Google Calendar URL, 4 pillar articles, logo/team photos, verified testimonials, active social links) are populated.
- **Gate 3 (Production Smoke):** Verify HTTPS SSL padlock, live Resend inquiry email delivery, Google Calendar booking modal, and Google Search Console sitemap submission on `https://skybridge-bpo.com`.
