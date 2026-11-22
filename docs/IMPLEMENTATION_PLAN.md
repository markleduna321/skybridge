# SkyBridge Business Solutions — Next.js Implementation Plan

**Project:** SkyBridge Business Solutions Website Rebuild (WordPress → Next.js)

**Primary Domain:** `https://skybridge-bpo.com` (301 redirect from `https://skybridgebposolutions.com`)

**Hosting Target:** [Hostinger](https://www.hostinger.com/uk/web-apps-hosting/nextjs-hosting)

**Stack:** Next.js (App Router, strict TypeScript), Semantic HTML5, Tailwind CSS, vanilla `three`, `gsap` (`ScrollTrigger`), Zod, Resend, `@next/third-parties`, Vitest, Playwright, Lighthouse CI

**Local Reference Docs:** [URD.md](./URD.md) · [TECHNICAL_SPEC.md](./TECHNICAL_SPEC.md) · [PAGE_COPY_BLUEPRINT.md](./PAGE_COPY_BLUEPRINT.md) · [UI_UX_MOTION_SPEC.md](./UI_UX_MOTION_SPEC.md) · [TEST_PLAN.md](./TEST_PLAN.md)

## Confirmed Implementation Decisions

The client has confirmed a wholesale replacement, but external integrations and production
publication remain gated:

- Keep all new service copy in review status. Use neutral empty states and label mock product
  interfaces as conceptual; do not invent evidence or business claims.
- Booking uses one calendar for discovery calls and demos, but both remain unavailable until the
  URL is supplied.
- Contact form UI is present but disabled; do not create a submission endpoint or imply successful
  delivery. Careers shows no openings until approved TimeSync vacancy data is available.
- Keep legal drafts hidden by default and non-indexable. Publish only after SkyBridge review.
- Use Next.js Server Actions for future first-party forms; activate only after durable rate
  limiting, validation, spam controls, consent, retention, and secure attachment handling are ready.
- Do not enable analytics until privacy and consent requirements are approved.
- Legacy `/case-studies` redirects to `/insights`; the redirect and old-domain cutover require
  deployed-domain verification.

## Non-Negotiable Engineering & Brand Guardrails

Follow these rules across every phase and PR:

1. **Strict TypeScript Only:** `strict: true` in `tsconfig.json`. Zero `any` in components, data models, or API routes.

2. **Option A Light-Mode Palette Only:**

   * Canvas: `#FFFFFF` | Surface: `#F8FAFC` | Borders: `#E2E8F0`

   * Primary CTA / Active: `#1D4ED8` (hover `#1E40AF`) | Headings: `#0F295C`

   * Warm Gold Accent: `#D4AF37` (1px hairlines, eyebrow dots, icons, 3D glints only — **never** small body text on white)

   * Body Text: `#334155` (WCAG 2.1 AA contrast > 7:1)

3. **Brand Naming:** Header displays **SkyBridge**; Footer and legal pages display **SkyBridge Business Solutions**. Zero mentions of `SkyBridge BPO Solutions` or `New Digital Creatives` in footer/UI.

4. **White-Labeled Pillar 2:** Public UI on `/solutions/saas-technology` uses SkyBridge product names only (*SkyBridge HRIS & Timekeeping*, *SkyBridge Lead Generation*, *SkyBridge Web Hosting & Cloud*, *Zoho CRM & Sales Pipelines*, *Custom Business Applications*). **Never** leak internal product names (`AsuraTECH`, `TimeSync`, `Diskobre`, `Caleho`) into public page copy.

5. **Pillar 3 Scope:** Focus strictly on **"Hire via EOR"** with the mandatory regulatory disclaimer (*"All Employer of Record and workforce administration services are provided subject to applicable Philippine employment and regulatory requirements."*). Do **not** build an "EOR vs. Register Your Own Company" comparison table.

6. **Top Navigation Order:** Exactly `Home`, `About Us`, `Our Solutions` (4-pillar dropdown), `Industries We Serve`, `Why SkyBridge`, `Careers`, `Contact Us` + **"Book a Discovery Call Now"** CTA. Single semantic `<nav>` landmark. `Insights` lives in Footer & Home preview only.

7. **Animation & 3D Discipline:** Use **vanilla `three` + `gsap` (`ScrollTrigger`)** only (no `@react-three/fiber`). Lazy-load Three.js via `next/dynamic({ ssr: false })`, cap `devicePixelRatio` at `2`, dispose geometries/materials on unmount, honor `prefers-reduced-motion: reduce`, and provide 2D/SVG fallbacks on mobile and non-WebGL browsers. Nothing bounces (`easeOutExpo`, `0.6–0.9s`).

8. **Zero Legacy Defects:** Never copy legacy typos (`"We take are of"`), placeholder testimonials (`"Sarah Johnson"`, `"Michael Chen"`), mismatched case studies (`"Industry: SaaS"`), or old WordPress blog posts.

## Phase 0 — Repository Scaffold, Design Tokens, CI & Core Data Layer

**Goal:** Initialize a clean Next.js App Router TypeScript project with Tailwind Option A tokens, typography, typed data files, CI checks, and test tooling.

### Tasks

* \[ \] **0.1** Scaffold Next.js (App Router, TypeScript, Tailwind CSS, ESLint) on Node.js 20+ LTS.

* \[ \] **0.2** Install core dependencies: `three`, `@types/three`, `gsap`, `zod`, `resend`, `lucide-react`, `@next/third-parties`.

* \[ \] **0.3** Install dev/test dependencies: `vitest`, `@testing-library/react`, `@playwright/test`, `@axe-core/playwright`.

* \[ \] **0.4** Configure `tailwind.config.ts` and `src/app/globals.css` with Option A color tokens (`canvas`, `surface`, `brand-royal`, `brand-navy`, `brand-gold`, `text-body`), `Plus Jakarta Sans` + `Inter` + `JetBrains Mono` via `next/font/google`, and `120–160px` desktop section rhythm utilities.

* \[ \] **0.5** Create `.env.example` with all required variables:

  * `NEXT_PUBLIC_SITE_URL=https://skybridge-bpo.com`

  * `NEXT_PUBLIC_GOOGLE_CALENDAR_URL=`

  * `NEXT_PUBLIC_TURNSTILE_SITE_KEY=`

  * `TURNSTILE_SECRET_KEY=`

  * `RESEND_API_KEY=`

  * `RESEND_FROM_EMAIL=`

  * `CONTACT_RECIPIENT_EMAIL=info@skybridge-bpo.com`

  * `TIMESYNC_API_URL=`

  * `TIMESYNC_API_KEY=`

  * `NEXT_PUBLIC_GA_MEASUREMENT_ID=`

* \[ \] **0.6** Create typed single-source-of-truth data files under `src/data/`:

  * `siteConfig.ts` (brand strings, `SHOW_TESTIMONIALS: false`, social URLs, nav links)

  * `solutions.ts` (all 4 pillars + 25 subcategories + white-labeled Pillar 2 product cards)

  * `industries.ts` (7 priority verticals: Automotive, Oil & Gas, Accounting & Finance, Construction & Engineering, Healthcare, E-Commerce, Legal)

  * `contacts.ts` (PH `+63 992 970 6092` / `info@skybridge-bpo.com`, USA `+1 858 221 7403`, EU/Poland `+48 604 551 351` / `jacek@uhryn.pl`)

  * `articles.ts` (4 pillar-focused article slots — zero legacy WP posts)

  * `careers.ts` (initial open roles schema)

* \[ \] **0.7** Add Vitest unit tests verifying data integrity (4 pillars, 25 subcategories, 7 industries, 3 regional contacts, zero internal brand leaks in `solutions.ts`).

* \[ \] **0.8** Add `.github/workflows/ci.yml` running `npm run typecheck`, `npm run lint`, `npx vitest run`, and `npm run build` on every pull request and push to `main`.

### Phase 0 QA Gate

* Run `npm run typecheck && npm run lint && npx vitest run && npm run build`.

* Verify **TC-02** token definitions and data-layer integrity pass 100%.

## Phase 1 — Global Layout, Booking Modal, Analytics & Branded Fallbacks

**Goal:** Build the reusable shell shared across every route with zero duplicate navigation markup, Google Calendar booking modal, GA4 event tracking, and branded error/404/OG assets.

### Tasks

* \[ \] **1.1** Build `src/components/layout/Navbar.tsx`:

  * Single semantic `<header>` + `<nav>` landmark (desktop mega-menu for `Our Solutions` + accessible mobile drawer).

  * Exact 7 links (`Home`, `About Us`, `Our Solutions`, `Industries We Serve`, `Why SkyBridge`, `Careers`, `Contact Us`) + **"Book a Discovery Call Now"** CTA (`#1D4ED8`).

  * Left wordmark: **SkyBridge**.

* \[ \] **1.2** Build `src/components/sections/BookingModal.tsx` + global modal context (`BookingProvider.tsx`):

  * Triggered by every **"Book a Discovery Call Now"** and **"Book a Demo"** CTA site-wide.

  * Embeds `NEXT_PUBLIC_GOOGLE_CALENDAR_URL` cleanly inside an accessible modal (`Esc` to close, focus trap) with an **"Open in new tab"** fallback link in the modal header and a clean placeholder notice when the env var is unset in dev.

* \[ \] **1.3** Build `src/components/layout/Footer.tsx`:

  * **SkyBridge Business Solutions** branding and positioning line.

  * Solutions links, Company links (including `Insights` and `Careers`), all 3 regional contacts from `contacts.ts` with `tel:`/`mailto:` links, Privacy Policy, Terms of Service, and active LinkedIn/Facebook icons.

* \[ \] **1.4** Wire `src/app/layout.tsx` with `<BookingProvider>`, `<Navbar />`, `<main>`, `<Footer />`, and base Open Graph / Metadata configuration.

* \[ \] **1.5** Add branded app metadata & fallback pages:

  * `src/app/not-found.tsx` (branded Option A 404 page with quick links to Solutions & Discovery Call)

  * `src/app/error.tsx` (graceful client error boundary with reset action)

  * `src/app/icon.png` (favicon), `src/app/manifest.ts`, and `src/app/opengraph-image.tsx` (crisp SkyBridge Option A social share card for LinkedIn/WhatsApp/Messenger).

* \[ \] **1.6** Wire GA4 (`@next/third-parties/google` `<GoogleAnalytics />` gated on `NEXT_PUBLIC_GA_MEASUREMENT_ID`) and create `src/lib/analytics.ts` helper firing typed conversion events (`booking_modal_opened`, `contact_form_submitted`, `career_application_submitted`).

### Phase 1 QA Gate

* Verify **TC-01**, **TC-04**, **TC-05**, **TC-15** (modal trigger + fallback link), and **TC-17** (footer contacts).

* Run `npm run typecheck && npm run build`.

## Phase 2 — Home Page (`/`) & Light-Mode Three.js Hero Scene

**Goal:** Deliver the flagship Home page with restrained light-mode aesthetics, the Three.js PH–US–EU Bridge Hero, and reversible scroll-driven beats.

### Tasks

* \[ \] **2.1** Build `src/components/three/HeroStaticFallback.tsx` (crisp SVG architectural bridge/network graphic in Royal Blue & Warm Gold rendered immediately during SSR so LCP < 2.0s) and `src/components/three/ThreeErrorBoundary.tsx` (catches any runtime WebGL failure and swaps cleanly to `HeroStaticFallback`).

* \[ \] **2.2** Build `src/components/three/HeroBridgeScene.tsx` (client component loaded via `next/dynamic({ ssr: false })` wrapped in `ThreeErrorBoundary`):

  * Vanilla `three` WebGL scene rendering translucent Royal Blue (`#1D4ED8`) arcs and slow Warm Gold (`#D4AF37`) light pulses connecting PH, USA, and EU nodes over `#FFFFFF` / `#F8FAFC`.

  * Damped pointer parallax (`lerp 0.05`), DPR cap `<= 2`, `< 20` draw calls, `< 300` particles, full `.dispose()` cleanup on unmount, and automatic swap to `HeroStaticFallback` on `prefers-reduced-motion: reduce`, WebGL error, or low-power mobile.

* \[ \] **2.3** Build `src/components/sections/HeroSection.tsx`: 2-column split (55% copy / 45% 3D canvas), eyebrow badge, H1 (`Your Partner in Business Growth`), tight 2-line subcopy, primary **"Book a Discovery Call Now"** + secondary **"Explore Our Solutions"** CTAs.

* \[ \] **2.4** Build `src/components/sections/PillarGrid.tsx`:

  * Beat 1: Reversible `gsap` `ScrollTrigger` consolidation animation pulling 4 disconnected vendor chips (`BPO Agency`, `Software & CRM Vendor`, `Local EOR Provider`, `Business Setup Firm`) into one unified **SkyBridge** core ring (2D fade fallback on `< 768px`).

  * Beat 2: Clean 2x2 light architectural grid for Pillars `01`–`04` linking to `/solutions/*`.

* \[ \] **2.5** Build `src/components/sections/AiAutomationBand.tsx`: Sticky split layout with 3 benefit-led items on the left and a live HTML/CSS mock UI stage on the right (triage flow → CRM pipeline move → KPI dashboard).

* \[ \] **2.6** Build `src/components/sections/IndustriesShowcase.tsx`: 7-tile light bento grid linking to `/industries`.

* \[ \] **2.7** Build `src/components/sections/OnboardingTimeline.tsx`: Scroll-progress rail expanding the 3-step summary into the 8-step onboarding flow.

* \[ \] **2.8** Build `src/components/sections/TestimonialsSection.tsx` (gated by `siteConfig.SHOW_TESTIMONIALS`), `FeaturedInsightsPreview.tsx` (4 pillar article slots), and `ClosingCtaBand.tsx` (Deep Navy `#0F295C` closing band).

* \[ \] **2.9** Assemble `src/app/page.tsx`.

### Phase 2 QA Gate

* Verify **TC-06**, **TC-07**, and **TC-22** (Three.js desktop WebGL + mobile 2D fallback + `reducedMotion: 'reduce'` + `ThreeErrorBoundary` + zero console errors).

## Phase 3 — Four Pillar Solution Pages (`/solutions/*`)

**Goal:** Build the Solutions overview hub and all 4 comprehensive Pillar pages covering all 25 subcategories with live HTML/CSS product stages.

### Tasks

* \[ \] **3.1** Build `/solutions` (`src/app/solutions/page.tsx`): Clean 4-pillar hub linking to all 4 pillar pages.

* \[ \] **3.2** Build `/solutions/bpo-services` (`src/app/solutions/bpo-services/page.tsx`):

  * Pillar Hero + live PH shift-coverage HTML/CSS status card.

  * Sticky 7-subcategory interactive stage (`Customer Experience`, `Virtual Assistance`, `Back Office Operations`, `Sales & Business Development`, `Industry-Specific Support`, `Technical & Specialized Support`, `Digital Marketing`) with tailored HTML/CSS mock operational panels.

  * Engagement Models strip (`Dedicated Specialist` | `Managed Team` | `Flexible Scaling`) + FAQ accordion + Discovery CTA.

* \[ \] **3.3** Build `/solutions/saas-technology` (`src/app/solutions/saas-technology/page.tsx`):

  * Beat 1: Scroll-scrubbed "Fragmented Stack → SkyBridge Technology Ecosystem" collapse (`gsap` `ScrollTrigger` + 2D mobile fallback).

  * Beat 2: Sticky HTML/CSS live product stage for all 5 **white-labeled** systems (*SkyBridge HRIS & Timekeeping*, *SkyBridge Lead Generation*, *SkyBridge Web Hosting & Cloud*, *Zoho CRM & Sales Pipelines*, *AI & Workflow Automation + Custom Apps*).

  * Beat 3: Value summary strip + **"Book a Demo"** CTA + full 6-subcategory grid.

* \[ \] **3.4** Build `/solutions/eor-workforce` (`src/app/solutions/eor-workforce/page.tsx`):

  * Focused **"Hire via EOR — Your Philippine Workforce, Managed."** hero.

  * Sticky 6-subcategory stage paired with an HTML/CSS **Philippine Compliance & Payroll Ledger** (SSS, PhilHealth, Pag-IBIG, BIR, DOLE verified pills).

  * Mandatory `<ComplianceDisclaimer />` bar verbatim from URD v1.0. **No EOR vs. Local Entity table.**

* \[ \] **3.5** Build `/solutions/business-setup` (`src/app/solutions/business-setup/page.tsx`):

  * Hero (`From Business Establishment to Operational Excellence`), scroll-linked Philippine Launch Milestone Rail (SEC → BIR → LGU Permits → SOPs → HR Handbook → Audits), and 6-subcategory architectural grid.

* \[ \] **3.6** Add `Service` and `FAQPage` JSON-LD scripts to all 4 pillar pages.

### Phase 3 QA Gate

* Verify **TC-08**, **TC-09** (including zero internal brand leaks), **TC-10** (focused Hire via EOR + exact disclaimer), and **TC-11**.

## Phase 4 — Industries, About Us, Why SkyBridge & Careers (TimeSync Adapter)

**Goal:** Deliver the remaining top-level pages and the on-site Careers application workflow ready for TimeSync API integration.

### Tasks

* \[ \] **4.1** Build `/industries` (`src/app/industries/page.tsx`): Filter/anchor pill bar + 7 alternating vertical cards (**Automotive**, **Oil & Gas**, **Accounting & Finance**, **Construction & Engineering**, **Healthcare**, **E-Commerce**, **Legal**) with role highlights and Discovery CTA.

* \[ \] **4.2** Build `/about` (`src/app/about/page.tsx`): Editorial split hero (San Carlos City HQ + leadership/team photo frame), Mission/Vision/Values architectural grid, and PH/US/EU global coverage strip.

* \[ \] **4.3** Build `/why-skybridge` (`src/app/why-skybridge/page.tsx`): Integrated Partner vs. Disconnected Vendors narrative, Why the Philippines 5-point strip, and reusable `<OnboardingTimeline />`.

* \[ \] **4.4** Build `/careers` (`src/app/careers/page.tsx`) + `src/components/sections/CareersApplicationForm.tsx`:

  * Employer hero + filterable Open Roles list (clicking "Apply" pre-fills Position dropdown).

  * Sticky on-site application card: `fullName`, `email`, `phone`, `positionId`, `positionTitle`, `experienceYears`, `portfolioOrLinkedIn`, `coverNote`, drag-and-drop `resumeFile` (PDF/DOCX ≤ 5MB), `consentAccepted`, honeypot, and Turnstile widget.

* \[ \] **4.5** Build `src/lib/integrations/timesync.ts` and `src/app/api/careers/route.ts`:

  * Validate multipart/form-data payload with Zod + file MIME/size checks + honeypot + Turnstile + rate limiter.

  * When `TIMESYNC_API_URL` and `TIMESYNC_API_KEY` are configured, forward applicant payload to TimeSync Recruitment API.

  * When unset during Phase 1 UI testing, fall back cleanly to sending a formatted notification via **Resend** to `CONTACT_RECIPIENT_EMAIL` (or structured stub log in local dev).

### Phase 4 QA Gate

* Verify **TC-12**, **TC-13**, and **TC-14** (valid/invalid Careers submits, file size > 5MB rejection, TimeSync adapter unit test).

## Phase 5 — Contact Us (Resend + Inline Calendar), Insights, Legal, Security & SEO

**Goal:** Complete lead capture, legal compliance, 4-pillar articles, security headers, health checks, and full technical SEO / redirect infrastructure.

### Tasks

* \[ \] **5.1** Build `src/lib/email/resend.ts` and `src/app/api/contact/route.ts`:

  * Zod schema (`fullName`, `businessEmail`, `companyName`, `solutionPillar`, `message`, `consentAccepted`, honeypot, Turnstile token).

  * In-memory/IP rate limit (`5 req/min`), Turnstile server-side verification, HTML-escaped email body dispatched via **Resend** to `info@skybridge-bpo.com`.

* \[ \] **5.2** Build `/contact` (`src/app/contact/page.tsx`):

  * Left column: Inline Google Calendar scheduler (`NEXT_PUBLIC_GOOGLE_CALENDAR_URL`) + all 3 Regional Contact cards (PH, USA, EU/Poland) + `24/7 Support Available` badge.

  * Right column: Validated Multi-Pillar Inquiry Form (`InquiryForm.tsx`) with inline errors and confirmation UI.

* \[ \] **5.3** Build `/insights` (`src/app/insights/page.tsx`) and `/insights/[slug]` (`src/app/insights/[slug]/page.tsx`):

  * Clean 2x2 editorial grid for the 4 upcoming pillar articles (`65ch` prose layout + `Article` JSON-LD). Zero legacy WordPress posts.

* \[ \] **5.4** Build `/privacy-policy` and `/terms-of-service` (`68ch` clean prose for **SkyBridge Business Solutions**).

* \[ \] **5.5** Implement `src/app/sitemap.ts`, `src/app/robots.ts`, and `Organization` JSON-LD in root layout.

* \[ \] **5.6** Configure 301 redirects in `next.config.ts` (and `.htaccess` template in `docs/` if static export is ever used):

  * `/human-resources` → `/solutions/eor-workforce`

  * `/customer-support-services`, `/virtual-assistance-services`, `/digital-marketing` → `/solutions/bpo-services`

  * `/5-ways-bpo-can-transform-your-customer-service` → `/insights`

* \[ \] **5.7** Configure HTTP security headers & CSP in `next.config.ts`:

  * Allow `https://calendar.google.com` in `frame-src` (for Google Calendar modal & `/contact` embed), `https://challenges.cloudflare.com` in `script-src`/`frame-src` (for Turnstile), and `https://www.googletagmanager.com` / `https://www.google-analytics.com` (for GA4).

  * Enforce `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.

* \[ \] **5.8** Add `src/app/api/health/route.ts` (`GET /api/health` returning `{ status: 'ok', timestamp }`) for Hostinger Node.js deployment and uptime smoke checks.

### Phase 5 QA Gate

* Verify **TC-15** (inline `/contact` embed), **TC-16**, **TC-17**, **TC-18**, **TC-19**, **TC-20**, **TC-23**, and `GET /api/health` returning HTTP 200.

## Phase 6 — Full URD Automated Test Suite & Hostinger Cutover

**Goal:** Automate all 24 URD test cases (`TC-01`–`TC-24`), verify Core Web Vitals, and deploy cleanly to Hostinger.

### Tasks

* \[ \] **6.1** Implement Playwright E2E suite (`tests/e2e/`) covering every URD acceptance test:

  * `brand-and-nav.spec.ts` (`TC-01`, `TC-02`, `TC-04`, `TC-05`)

  * `accessibility.spec.ts` (`TC-03` via `@axe-core/playwright` at 1440px and 375px)

  * `home-and-threejs.spec.ts` (`TC-06`, `TC-07`, `TC-22` including `reducedMotion: 'reduce'` and WebGL disabled)

  * `solutions-and-industries.spec.ts` (`TC-08`, `TC-09` white-label check, `TC-10` EOR-only check, `TC-11`, `TC-12`, `TC-13`)

  * `forms-and-booking.spec.ts` (`TC-14`, `TC-15`, `TC-16`, `TC-17`, `TC-23`)

  * `seo-legal-cleanup.spec.ts` (`TC-18`, `TC-19`, `TC-20`, `TC-24` global legacy defect denylist crawl)

* \[ \] **6.2** Configure Lighthouse CI (`lighthouserc.json`) asserting Performance ≥ 90, Accessibility ≥ 90, SEO ≥ 90, LCP < 2.5s, CLS < 0.1.

* \[ \] **6.3** Deploy staging build to Hostinger (per [Hostinger Node.js Deployment Guide](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/) or [Next.js Deploying Docs](https://nextjs.org/docs/app/getting-started/deploying)), set production env vars, verify `GET /api/health`, and run full Playwright + `curl` SSR/301 checks (`TC-20`, `TC-21`) against staging.

* \[ \] **6.4** Complete client UAT with Cielo Cupta once pending assets arrive (Google Calendar booking URL, 4 pillar articles, verified testimonials, high-res logo/team photos, LinkedIn/Facebook URLs).

* \[ \] **6.5** Switch DNS to `https://skybridge-bpo.com`, enable SSL, activate `skybridgebposolutions.com` → `skybridge-bpo.com` 301 redirect, run live smoke test (`GET /api/health`, inquiry email delivery via Resend, booking modal, CSP header check), and submit `/sitemap.xml` to Google Search Console.

## Phase-to-URD Test Coverage Summary

| Phase | Deliverables | URD Test Cases Verified | 
| ----- | ----- | ----- | 
| **Phase 0** | Repo scaffold, Option A tokens, typed data layer, GitHub CI | TC-02, Unit Data Checks | 
| **Phase 1** | Navbar, Footer, `<BookingModal />`, GA4, 404/Error/OG assets | TC-01, TC-04, TC-05, TC-15, TC-17 | 
| **Phase 2** | Home page, Three.js PH–US–EU Hero + ErrorBoundary, GSAP scroll beats | TC-06, TC-07, TC-22 | 
| **Phase 3** | Solutions hub + 4 Pillar pages (white-labeled Pillar 2, Hire via EOR) | TC-08, TC-09, TC-10, TC-11 | 
| **Phase 4** | Industries (7), About, Why SkyBridge, Careers + TimeSync adapter | TC-12, TC-13, TC-14 | 
| **Phase 5** | Contact (Resend + inline calendar), Insights, Legal, CSP, `/api/health`, SEO, 301s | TC-15, TC-16, TC-17, TC-18, TC-19, TC-20, TC-23 | 
| **Phase 6** | Full Playwright/axe/Lighthouse CI suite + Hostinger production cutover | TC-03, TC-21, TC-22, TC-24 (Full Sign-Off) | 
