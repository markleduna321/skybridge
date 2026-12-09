# SkyBridge Business Solutions — UI/UX Visual & Motion Design Spec (Page-by-Page)

**Version:** 1.0 | **Date:** November 22, 2026  
**References:** [URD.md](./URD.md) · [TECHNICAL_SPEC.md](./TECHNICAL_SPEC.md) · [PAGE_COPY_BLUEPRINT.md](./PAGE_COPY_BLUEPRINT.md)

## 0. Global Alternating Light/Dark Design & Motion System

Premium execution comes from restraint, whitespace, and purposeful interactive moments — never heavy drop shadows or bouncy gimmicks.

- **Color Discipline (client direction, Dec 2026):** Use a neutral near-black (`--marketing-dark` `#0B0D12`) for every page hero and selected content bands, alternating with white content sections and cards throughout the site. On `/`, the sequence is dark Hero → white Pillars → dark AI & Automation → white Industries → dark Why SkyBridge → white Onboarding → dark Insights → white Closing CTA → dark Footer. Interior pages use the same dark hero/footer framing with alternating dark and white content bands; dark surfaces are graphite, not navy/blue. Use gold eyebrows and white product-card mockups on dark bands. Royal Blue (`#1D4ED8`) accents active states, primary CTAs, focus rings, and progress rails; Deep Navy (`#0F295C`) anchors headings on white; Warm Gold (`#D4AF37`) highlights accents and globe arcs (never small body text on white); Slate Gray (`#334155`) for body copy; `#E2E8F0` for structural borders. Use the supplied full-color/white PNG logos.
- **Space & Surfaces:** `80px` section padding, `112px` on desktop; `max-w-[60ch]` text measure. Light cards use `0 8px 30px rgba(15,41,92,0.06)` elevation, a `2px` top accent on hover/focus, and a `4px` lift disabled for reduced motion.
- **Typography:** `Plus Jakarta Sans` (headings), `Inter` (body), `JetBrains Mono` (`tabular-nums` for step numbers, metrics, and regional phone numbers), `11–12px` uppercase tracked eyebrows (`tracking-[0.14em]`).
- **Motion & 3D Stack:** Strictly **vanilla `three` + `gsap` (`ScrollTrigger`)** (no `@react-three/fiber`). Slow `easeOutExpo` (`cubic-bezier(0.16, 1, 0.3, 1)`), `0.6–0.9s` durations, `60–90ms` staggers, reversible scroll-scrubbed beats. **Nothing bounces.** Swap 3D beats to 2D CSS on `< 768px` and static SVG/HTML on `prefers-reduced-motion: reduce`.

## 1. Home Page (`/`)

- **1.1 Hero (`<HeroBridgeScene />`):** Two-column split on `#FFFFFF` with `96px` top padding, no viewport-height spacer, and bold `30px` stats separated by subtle dividers. The navbar has a visible border and backdrop blur at scroll zero. Right: vanilla `three` globe enlarged by approximately 27%, stronger Royal Blue dots, gold arcs, a soft radial blue halo, and frosted PH/PHT, USA/EST, and EU/CET chips. Retain damped pointer parallax `lerp 0.05`, DPR ≤ 2, and the stronger-contrast SVG fallback below 768px or without WebGL.
- **1.2 4-Pillar Consolidation Beat (`<PillarGrid />`):**
  - No static filter-like header pills or pinned consolidation stage. Cards enter with a small scroll-scrubbed translation, without hiding content.
  - *2x2 Architectural Grid:* `#F1F5F9` section with `01`–`04` tabular indices, distinct icon-well tints, summaries, two outcomes per pillar, and subtle arrow hover.
- **1.3 Cross-Cutting AI & Automation Spotlight (`<AiAutomationBand />`):** Sticky 40/60 split. Left: 3 capabilities (active in `#0F295C` + Royal Blue bar, inactive at 45% opacity). Right: Sticky HTML/CSS mock dashboard frame transitioning between ticket triage, CRM card slide, and live KPI dashboard.
- **1.4 Industries We Serve (`<IndustriesCarousel />`):** Rotating 3D ring of industry cards with full, unclamped descriptions and increased text clearance. Hover slows rotation to 20% without pausing. Individual cards follow pointer drags and spring back on release/cancel; dragging does not navigate, while ordinary Explore clicks still open the industry. Rear card boxes cannot intercept front-face interactions. Keyboard focus pauses auto-rotation; reduced motion disables auto-rotation and snaps released cards back.
- **1.5 7-Step Onboarding Rail (`<OnboardingTimeline />`):** Phase cards above a horizontal rail (vertical on mobile). While visible, the seven markers glow in sequence and stay lit until a brief all-lit hold, then reset and repeat. The loop is disabled for reduced motion. Scrolling does not drive the animation or move the tablet rail automatically.
- **1.6 Testimonials, Insights & Closing CTA:** Testimonials remain hidden until verified. Insights use four distinct tinted icon headers and understated Coming soon labels. The closing CTA is a Royal Blue-to-Navy gradient card with a geometric grid and radial glow inside a `#F8FAFC` wrapper, visually separated from the footer.

## 2. Pillar 1: BPO Services (`/solutions/bpo-services`)

- **Hero:** `01 / BPO SERVICES` eyebrow, H1, CTA + illustrative shift-coverage card. USA, Europe, and Philippines region buttons update the schedule context; bars show EST/PST, CET/GMT, and PHT. No unverified live staffing or 24/7 claim.
- **Sticky 7-Subcategory Stage:** Left sticky index synchronized with expandable category cards and hash links; cards include category icons, benefits, and service details.
- **Engagement Models Strip + FAQs:** 3-column strip (`Dedicated Specialist` | `Managed Team` | `Flexible Scaling`, no public rate clutter) + `1px`-bordered FAQ accordions.

## 3. Pillar 2: SaaS & Technology Solutions (`/solutions/saas-technology`)

- **Beat 1 (Before / After):** Dimmed fragmented tool chips feed into a structured SkyBridge dashboard preview with HRIS attendance, CRM stage, and an illustrative live uptime badge. Six service categories use a single-column expandable layout synchronized with the sticky index.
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
