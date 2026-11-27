# SkyBridge Business Solutions — UI/UX Visual & Motion Design Spec (Page-by-Page)

**Version:** 1.0 | **Date:** November 22, 2026  
**References:** [URD.md](./URD.md) · [TECHNICAL_SPEC.md](./TECHNICAL_SPEC.md) · [PAGE_COPY_BLUEPRINT.md](./PAGE_COPY_BLUEPRINT.md)

## 0. Global Light-Mode Design & Motion System

Premium execution comes from restraint, whitespace, and purposeful interactive moments — never heavy drop shadows or bouncy gimmicks.

- **Color Discipline (Option A Light Mode):** `#FFFFFF` canvas alternating with `#F8FAFC` sections. Reserve Royal Blue (`#1D4ED8`) strictly for active states, primary CTAs, focus rings, and progress rails; Deep Navy (`#0F295C`) for tight-tracked headings (`-0.025em`); Warm Gold (`#D4AF37`) exclusively for `1px` top hairlines, eyebrow dots, active step rings, and 3D node glints (never small body text on white); Slate Gray (`#334155`) for body copy; `#E2E8F0` for `1px` structural borders.
- **Space & Surfaces:** `120–160px` desktop vertical padding (`72–96px` mobile), `max-w-[60ch]` text measure, crisp white frosted cards (`rgba(255,255,255,0.85)`, `1px solid #E2E8F0`, `shadow-[0_1px_2px_rgba(15,41,92,0.04)]`), subtle `opacity: 0.06` pointer spotlight on interactive cards.
- **Typography:** `Plus Jakarta Sans` (headings), `Inter` (body), `JetBrains Mono` (`tabular-nums` for step numbers, metrics, and regional phone numbers), `11–12px` uppercase tracked eyebrows (`tracking-[0.14em]`).
- **Motion & 3D Stack:** Strictly **vanilla `three` + `gsap` (`ScrollTrigger`)** (no `@react-three/fiber`). Slow `easeOutExpo` (`cubic-bezier(0.16, 1, 0.3, 1)`), `0.6–0.9s` durations, `60–90ms` staggers, reversible scroll-scrubbed beats. **Nothing bounces.** Swap 3D beats to 2D CSS on `< 768px` and static SVG/HTML on `prefers-reduced-motion: reduce`.

## 1. Home Page (`/`)

- **1.1 Hero (`<HeroSection />` + `<HeroBridgeScene />`):** 55/45 split on `#FFFFFF`. Left: Warm Gold eyebrow, H1 (`Your Partner in Business Growth`), 2-line subcopy, Royal Blue **"Book a Discovery Call Now"** + ghost **"Explore Our Solutions"**. Right: Vanilla `three` Global Connection Bridge & PH–US–EU Network Mesh (translucent `#1D4ED8` arcs + slow `#D4AF37` pulses, damped pointer parallax `lerp 0.05`, DPR ≤ 2, SSR SVG fallback `<HeroStaticFallback />`).
- **1.2 4-Pillar Consolidation Beat (`<PillarGrid />`):**
  - *Beat 1 (Scroll-Scrubbed Collapse):* Desktop pins briefly (`150vh`). Four vendor chips (`BPO Agency`, `Software & CRM Vendor`, `Local EOR Provider`, `Business Setup Firm`) pull via GSAP ScrollTrigger into one unified **SkyBridge** core ring before unpinning cleanly (2D stacked fade on mobile).
  - *Beat 2 (2x2 Architectural Grid):* `#F8FAFC` section with `01`–`04` tabular indices, 1-line benefits, 3 tags, subtle arrow hover.
- **1.3 Cross-Cutting AI & Automation Spotlight (`<AiAutomationBand />`):** Sticky 40/60 split. Left: 3 capabilities (active in `#0F295C` + Royal Blue bar, inactive at 45% opacity). Right: Sticky HTML/CSS mock dashboard frame transitioning between ticket triage, CRM card slide, and live KPI dashboard.
- **1.4 Industries We Serve (`<IndustriesCarousel />`):** Rotating 3D ring of industry cards. Hover slows rotation to 20% without pausing. Individual cards follow pointer drags and spring back on release/cancel; dragging does not navigate, while ordinary Explore clicks still open the industry. Keyboard focus pauses auto-rotation; reduced motion disables auto-rotation and snaps released cards back.
- **1.5 8-Step Onboarding Rail (`<OnboardingTimeline />`):** Phase cards above a horizontal rail (vertical on mobile). While visible, the eight markers glow in sequence and stay lit until a brief all-lit hold, then reset and repeat. The loop is disabled for reduced motion. Scrolling does not drive the animation or move the tablet rail automatically.
- **1.6 Testimonials, Insights & Closing CTA:** `<TestimonialsSection />` returns `null` when `SHOW_TESTIMONIALS` is `false`; `<FeaturedInsightsPreview />` 4-card editorial row; `<ClosingCtaBand />` Deep Navy (`#0F295C`) band with subtle Royal Blue glow and **"Book a Discovery Call Now"** CTA.

## 2. Pillar 1: BPO Services (`/solutions/bpo-services`)

- **Hero:** `01 / BPO SERVICES` eyebrow, H1, CTA + live HTML/CSS PH shift-coverage status card (US/UK/EU/AU time zones).
- **Sticky 7-Subcategory Stage:** Left vertical list of all 7 BPO subcategories; right pinned HTML/CSS mock operational panels (CX queue, VA inbox, Back-Office tracker, Sales pipeline, etc.).
- **Engagement Models Strip + FAQs:** 3-column strip (`Dedicated Specialist` | `Managed Team` | `Flexible Scaling`, no public rate clutter) + `1px`-bordered FAQ accordions.

## 3. Pillar 2: SaaS & Technology Solutions (`/solutions/saas-technology`)

- **Beat 1 (Fragmented Stack Collapse):** Desktop pins (`100vh`); floating friction chips (`Spreadsheets`, `Manual Attendance`, `Disconnected CRM`, `Scraped Lead Lists`, `Slow Hosting`, `Manual Reporting`) collapse via GSAP ScrollTrigger into one **SkyBridge Technology Ecosystem** core card (2D fallback on mobile).
- **Beat 2 (Sticky Interactive Product Stage — 100% White-Labeled HTML/CSS Mock UIs):**
  1. **SkyBridge HRIS & Timekeeping:** Live attendance clock-in status, shift timeline, and automated payroll summary card.
  2. **SkyBridge Lead Generation:** Prospect search filter bar with verified lead cards and contact enrichment pills.
  3. **SkyBridge Web Hosting & Cloud:** Clean deployment pipeline card (`Git Push → Build → Live HTTPS`) with uptime pulse.
  4. **Zoho CRM & Sales Pipelines:** Kanban board sliding a prospect card from `Qualified` → `Proposal` → `Closed Won`.
  5. **AI & Workflow Automation + Custom Apps:** Trigger flow (`New Lead → AI Qualification → Calendar Booked`) + ready-to-deploy system badges (Clinic Booking, Hotel Management, Enterprise Asset Management).
- **Beat 3 (Value Summary Strip):** **"Tailored Systems. Practical AI. Built Around Your Team."** + **"Book a Demo"** CTA + 6-subcategory grid.

## 4. Pillar 3: EOR & Workforce Solutions (`/solutions/eor-workforce`)

- **Hero:** `03 / EOR & WORKFORCE SOLUTIONS` eyebrow, H1 (`Hire via EOR — Your Philippine Workforce, Managed.`). **No EOR vs. Local Entity comparison table.**
- **Sticky Compliance & Payroll Stage:** Left 6 EOR subcategories; right pinned HTML/CSS **Philippine Statutory Compliance & Payroll Ledger** animating verified status pills for **SSS**, **PhilHealth**, **Pag-IBIG**, **BIR**, and **DOLE**.
- **Mandatory Regulatory Disclaimer:** `#F8FAFC` bar with `1px #E2E8F0` border and Warm Gold left hairline containing the verbatim URD disclaimer.

## 5. Pillar 4: Business Setup & Operational Development (`/solutions/business-setup`)

- **Hero:** `04 / BUSINESS SETUP & OPERATIONAL DEVELOPMENT` eyebrow, H1 (`From Business Establishment to Operational Excellence`).
- **Interactive Launch Milestone Rail:** Scroll-linked sequence (`01 SEC Registration` → `02 BIR Registration` → `03 LGU Permits` → `04 SOP & Process Design` → `05 HR Policies` → `06 Operational Audits`) lighting active stages in Royal Blue & Warm Gold.
- **6-Subcategory Architectural Grid:** 2x3 light-card grid + Discovery CTA.

## 6. Industries (`/industries`), About (`/about`), Why SkyBridge (`/why-skybridge`), Careers (`/careers`), Contact (`/contact`), Insights & Legal

- **`/industries`:** Sticky 7-pill anchor bar (`Automotive`, `Oil & Gas`, `Accounting & Finance`, `Construction & Engineering`, `Healthcare`, `E-Commerce`, `Legal`) + alternating 2-column vertical cards with Typical Roles, Applied Pillars, and Discovery CTA.
- **`/about` & `/why-skybridge`:** Split HQ editorial hero (San Carlos City), 4-column Values grid, PH/USA/EU strip, Integrated Partner vs. 4 Vendors comparison, and `<OnboardingTimeline />`.
- **`/careers`:** Clean employer hero + 45/55 split (left filterable `<OpenRolesList />` pre-filling right sticky `<CareersApplicationForm />` with PDF/DOCX ≤ 5MB dropzone and inline confirmation state).
- **`/contact`:** 50/50 split — left inline Google Calendar scheduler + PH/USA/EU tabular-mono contact cards + 24/7 Support badge; right Multi-Pillar Inquiry Form + Turnstile. Global **"Book a Discovery Call Now"** CTAs open `<BookingModal />` with "Open in new tab" fallback.
- **`/insights` & Legal:** 2x2 pillar article grid (`65ch` reading column on article detail pages); `68ch` clean legal prose for `/privacy-policy` and `/terms-of-service`.
