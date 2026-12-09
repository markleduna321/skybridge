# SkyBridge Business Solutions — Technical Specification (Next.js + Three.js on Hostinger)

**Version:** 1.2 — Finalized Pre-Build Engineering Spec | **Date:** November 22, 2026  
**Companion Docs:** [URD.md](./URD.md) · [PAGE_COPY_BLUEPRINT.md](./PAGE_COPY_BLUEPRINT.md) · [UI_UX_MOTION_SPEC.md](./UI_UX_MOTION_SPEC.md) · [TEST_PLAN.md](./TEST_PLAN.md) · [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)

## Current Build Decisions

These implementation decisions take precedence over future-facing integration examples below
until the required client inputs and approvals are available:

- Booking and demo links remain disabled until one shared calendar URL is supplied.
- Contact and career submissions are UI-only/not accepting data. No email, TimeSync, Turnstile,
  or analytics integration is configured.
- The careers route shows no vacancies until approved data and TimeSync API documentation are
  supplied.
- Legal pages are drafts and return 404 unless explicitly enabled for a non-production review or
  after SkyBridge approves them. Indexing is disabled by default.
- Future first-party forms should use Server Actions and require durable rate limiting, validation,
  spam controls, approved privacy/retention terms, and secure resume handling before activation.
- Current HTTP 301 mappings cover only the legacy paths explicitly listed in this document and
  `/case-studies` → `/insights`; the complete legacy URL inventory is still pending.
- Content is a staging review draft. Conceptual UI must remain labeled; no unverified outcomes,
  testimonials, metrics, or availability claims may be published.

## 1. Document Control & Reference Basis

- **Target Production Domain:** `https://skybridge-bpo.com`
- **Legacy Domain Redirect Source:** `https://skybridgebposolutions.com` (301 permanent redirects)
- **Target Hosting Infrastructure:** [Hostinger Next.js Web App Hosting](https://www.hostinger.com/uk/web-apps-hosting/nextjs-hosting) (or Static Export fallback per [Next.js Deploying Docs](https://nextjs.org/docs/app/getting-started/deploying))

## 2. Technology Stack & Architectural Decisions

| Layer | Technology | Rationale & Configuration Notes |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router, Node.js 20+ LTS) + **TypeScript (strict mode)** | Full-HTML SSR/SSG for Google Search and AI crawlers; built-in Metadata and Sitemap APIs. |
| **Markup & Semantics** | Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) | Eliminates legacy WordPress quadruple-nav DOM duplication and enforces WCAG 2.1 AA landmarks. |
| **Styling** | Tailwind CSS | Utility-first layout with Option A design tokens (`#FFFFFF`, `#F8FAFC`, `#1D4ED8`, `#0F295C`, `#D4AF37`, `#334155`). |
| **3D & Motion** | **Vanilla `three` + `gsap` (`ScrollTrigger`)** | Light-mode 3D bridge/network hero + reversible scroll-scrubbed beats. Explicitly excludes `@react-three/fiber` for smaller bundle size and deterministic `.dispose()` cleanup. |
| **Forms & Email** | Zod + Next.js Route Handlers (`/api/contact`, `/api/careers`) + **Resend** | Typed validation, honeypot, Cloudflare Turnstile, IP rate limiting, Resend dispatch to `info@skybridge-bpo.com` (optional Hostinger SMTP swap via env vars). |
| **Analytics** | `@next/third-parties/google` (GA4) | Conversion event tracking (`booking_modal_opened`, `contact_form_submitted`, `career_application_submitted`). |
| **Deployment** | [Hostinger](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/) | Mode A: Managed Node.js Web App Hosting / VPS (recommended). Mode B: Static Export (`output: 'export'`). |
| **Testing & QA** | Vitest + Playwright + `@axe-core/playwright` + Lighthouse CI | Automated URD traceability verification (`TC-01`–`TC-24`). |

## 3. Hostinger Deployment Modes

| Feature / Capability | Mode A: Managed Node.js / VPS (Recommended) | Mode B: Static Export Fallback |
| :--- | :--- | :--- |
| Build Output | Standard / `standalone` | `output: 'export'` |
| Rendering | SSR + SSG | Pure Static HTML/CSS/JS |
| API Routes | Native (`/api/contact`, `/api/careers`, `/api/health`) | External / PHP mail handler |
| Images | Native `next/image` | `images: { unoptimized: true }` |
| 301 Redirects | `next.config.ts` | Apache `.htaccess` |
| Deploy Trigger | Hostinger GitHub Webhook | GitHub Actions SFTP |

## 4. Route Map & Project Structure

| Route Path | URD Mapping | Content & Interactive Highlights |
| :--- | :--- | :--- |
| `/` | FR-01 | Hero + Three.js PH–US–EU Bridge, 4-Pillar Consolidation Beat, AI Spotlight, 7 Industries Preview, Onboarding Timeline, Feature-Flagged Testimonials, 4 Pillar Articles Preview, Closing CTA. |
| `/about` | FR-04 | Company story, Mission/Vision/Values, San Carlos City HQ, Global Presence. |
| `/solutions` | FR-02 | 4-Pillar Master Hub. |
| `/solutions/bpo-services` | FR-02 | Pillar 1: 7 BPO subcategories, sticky operational stage, engagement models, FAQs. |
| `/solutions/saas-technology` | FR-02 | Pillar 2 (**white-labeled** under SkyBridge on public UI): *SkyBridge HRIS & Timekeeping* (internal: TimeSync), *SkyBridge Lead Generation* (internal: Diskobre), *SkyBridge Web Hosting & Cloud* (internal: Caleho Cloud), *Zoho CRM & Workflow Automation*, *Custom Business Applications & Industry Systems* + "Book a Demo". |
| `/solutions/eor-workforce` | FR-02, FR-09 | Pillar 3: Focused **"Hire via EOR"** messaging, 6 subcategories (SSS/PhilHealth/Pag-IBIG/BIR/DOLE), compliance ledger stage, mandatory regulatory disclaimer. **No EOR vs. Local Entity table.** |
| `/solutions/business-setup` | FR-02 | Pillar 4: 6 subcategories (SEC, BIR, LGU Permits, SOPs, HR Policies, Audits) + Launch Milestone Rail. |
| `/industries` | FR-03 | 7 Priority Verticals: Automotive, Oil & Gas, Accounting & Finance, Construction & Engineering, Healthcare, E-Commerce, Legal. |
| `/why-skybridge` | FR-04 | Integrated Partner vs. 4 Vendors comparison, Why the Philippines, 7-Step Onboarding Rail. |
| `/careers` | FR-05 | Open roles + on-site `<CareersApplicationForm />` wired to `POST /api/careers` → `src/lib/integrations/timesync.ts`. |
| `/contact` | FR-06, FR-07 | Inline Google Calendar embed + 3 Regional Contact cards (PH, USA, EU/Poland) + Multi-Pillar Inquiry Form. |
| `/insights` & `/insights/[slug]` | FR-08 | 4 new pillar-focused articles (no legacy WP blog migration). |
| `/privacy-policy`, `/terms-of-service` | FR-09 | Legal pages for **SkyBridge Business Solutions**. |
| `/api/contact`, `/api/careers`, `/api/health` | FR-05, FR-06, NFR-05 | Form handlers (Zod + Turnstile + Resend / TimeSync adapter) + uptime health endpoint. |

## 5. Design System & Tailwind Tokens (Alternating Light/Dark)

| Token | Hex | UI Role | Contrast Note |
| :--- | :--- | :--- | :--- |
| `canvas` | `#FFFFFF` | Primary page background | Base canvas |
| `surface` | `#F1F5F9` | Light section details & cards | Subtle elevation |
| `dark` | `#0B0D12` | Neutral dark page heroes, bands & footer | White/light-gray text |
| `dark-raised` | `#14171E` | Raised content on dark sections | White/light-gray text |
| `brand-navy` | `#0F295C` | Display & section headings | 14.8:1 on `#FFFFFF` |
| `text-body` | `#334155` | Body copy & descriptions | 7.2:1 on `#FFFFFF` |
| `brand-royal` | `#1D4ED8` | Primary CTAs, active bars, links (hover `#1E40AF`) | 4.6:1 on `#FFFFFF` |
| `brand-gold` | `#D4AF37` | 1px hairlines, eyebrow dots, icons, 3D glints | Decorative accent only (never small body text) |

Typography via `next/font/google`: `Plus Jakarta Sans` (headings), `Inter` (body), `JetBrains Mono` (tabular metrics, step indices, phone numbers).

## 6. Three.js 3D Visual Specification (Vanilla `three`)

- **Approved Concept:** Light-Mode Global Connection Bridge & PH–US–EU Network Mesh — translucent Royal Blue (`#1D4ED8`) arcs and slow Warm Gold (`#D4AF37`) light pulses connecting Philippines, USA, and Europe/Poland nodes over `#FFFFFF` / `#F8FAFC`.
- **Implementation Guardrails:**
  - Client component (`HeroBridgeScene.tsx`) lazy-loaded with `next/dynamic(..., { ssr: false })` and wrapped in `ThreeErrorBoundary.tsx`.
  - Render `HeroStaticFallback.tsx` (crisp SVG) immediately on SSR so LCP < 2.0s with zero layout shift.
  - Cap `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`, `< 20` draw calls, `< 300` particles.
  - Explicitly call `.dispose()` on geometries, materials, and `renderer.dispose()` inside `useEffect` cleanup.
  - Swap automatically to `HeroStaticFallback.tsx` on `(prefers-reduced-motion: reduce)`, WebGL failure, or viewports `< 768px`.

## 7. Forms, Google Calendar Booking & Integrations

- **Google Calendar Booking (`BookingModal.tsx`):** Every **"Book a Discovery Call Now"** and **"Book a Demo"** CTA opens an accessible modal embedding `NEXT_PUBLIC_GOOGLE_CALENDAR_URL` with an **"Open in new tab"** fallback link in the modal header; `/contact` also embeds the scheduler inline.
- **Contact Form (`POST /api/contact`):** Zod validation (`fullName`, `businessEmail`, `companyName`, `solutionPillar`, `message`, `consentAccepted: true`, honeypot `website`, `turnstileToken`), IP rate limit (5 req/min), Cloudflare Turnstile verification, HTML-escaped email dispatched via **Resend** (`RESEND_API_KEY`) to `info@skybridge-bpo.com`.
- **Careers Form (`POST /api/careers`):** Multipart Zod validation (`fullName`, `email`, `phone`, `positionId`, `positionTitle`, `experienceYears`, `portfolioOrLinkedIn`, `coverNote`, `resumeFile` PDF/DOCX ≤ 5MB, `consentAccepted: true`, honeypot, Turnstile). Routes through `src/lib/integrations/timesync.ts` to `TIMESYNC_API_URL` when configured, falling back cleanly to **Resend** notification during UI-only Phase 1 testing.

## 8. SEO, 301 Redirects, Security Headers & Legacy Cleanup

- **301 Redirects (`next.config.ts`):**
  - `/human-resources` → `/solutions/eor-workforce`
  - `/customer-support-services`, `/virtual-assistance-services`, `/digital-marketing` → `/solutions/bpo-services`
  - `/5-ways-bpo-can-transform-your-customer-service` → `/insights`
- **Security Headers & CSP (`next.config.ts`):** Allow `https://calendar.google.com` (`frame-src`), `https://challenges.cloudflare.com` (`script-src`, `frame-src`), and `https://www.googletagmanager.com` / `https://www.google-analytics.com` (GA4); enforce `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`.
- **JSON-LD:** `Organization` (root layout), `Service` & `FAQPage` (4 pillar pages), `Article` (4 pillar articles).
- **Automated Legacy Denylist:** Reject builds containing `"We take are of"`, `"Sarah Johnson"`, `"Michael Chen"`, `"New Digital Creatives"`, `"Industry: SaaS"`, or `"ImageWithFallback"`.

## 9. Required Environment Variables

```env
NEXT_PUBLIC_SITE_URL=https://skybridge-bpo.com
NEXT_PUBLIC_GOOGLE_CALENDAR_URL=
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
RESEND_API_KEY=
RESEND_FROM_EMAIL=info@skybridge-bpo.com
CONTACT_RECIPIENT_EMAIL=info@skybridge-bpo.com
TIMESYNC_API_URL=
TIMESYNC_API_KEY=
NEXT_PUBLIC_GA_MEASUREMENT_ID=
```
