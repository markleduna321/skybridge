# SkyBridge Business Solutions — User Requirements Document (v1.0)

**Version:** 1.0 — Updated with Client Questionnaire Sign-Off | **Date:** November 22, 2026

## 1. Document Control & Approval Status

| Attribute | Details |
| :--- | :--- |
| **Project Name** | SkyBridge Website Rebuild (WordPress to Next.js) |
| **Client** | SkyBridge Business Solutions (formerly SkyBridge BPO Solutions; San Carlos City, Negros Occidental, Philippines) |
| **Primary Approver** | Cielo V. Cupta, Director & Co-Founder (`info@skybridge-bpo.com`) |
| **Legacy Website** | [skybridgebposolutions.com](https://skybridgebposolutions.com/) (301 redirect to primary domain `skybridge-bpo.com`) |
| **Version & Status** | v1.0 — Client Requirements Confirmed |

## 2. Confirmed Brand Identity & Visual Design System

- **Header / Primary Brand Name:** SkyBridge
- **Footer / Legal Brand Name:** SkyBridge Business Solutions
- **Brand Tagline:** "SKYBRIDGE — Your Partner in Business Growth | BPO • Technology • Workforce • Business Solutions"
- **Core Positioning Statement:** "SkyBridge – Your Integrated Business Solutions Partner: We combine people, technology and operational expertise to help businesses establish, manage and scale with confidence."
- **Approved Color Palette — Option A: Executive Royal & Warm Gold (Light Mode):**
  - Pure White Background: `#FFFFFF`
  - Soft Ice Surface / Cards: `#F8FAFC`
  - Royal Blue Primary (CTAs & Highlights): `#1D4ED8`
  - Deep Navy Headings: `#0F295C`
  - Warm Gold Accent (Icons, Badges, Dividers): `#D4AF37`
  - Slate Gray Body Text: `#334155`
- **Accessibility & Media:** Maintain WCAG 2.1 AA contrast (warm gold reserved for accents/icons/dividers, never small body copy on white). Replace generic WordPress export images with optimized `next/image` assets and authentic team/leadership photography once provided.

## 3. Confirmed Website Navigation & Information Architecture

Per Cielo Cupta's questionnaire sign-off (removing "Insights & Resources" from the top bar and replacing it with "Careers"):

- **Top Navigation Bar:**
  - Home
  - About Us
  - Our Solutions (Dropdown / Mega-Menu):
    - BPO Services
    - SaaS & Technology Solutions
    - Employer of Record & Workforce Solutions
    - Business Setup & Operational Development
  - Industries We Serve
  - Why SkyBridge
  - Careers
  - Contact Us
- **Primary Header & Section CTA:** **"Book a Discovery Call Now"** — connects directly to SkyBridge's Google Calendar appointment scheduling page (alongside the consultation inquiry form).
- **Articles / Insights Placement:** Accessible via homepage "Featured Insights" preview and footer link (hosting 4 new pillar-focused articles rather than migrating legacy posts).

## 4. 4-Pillar Service Architecture (Phase 1 Launch Scope)

Phase 1 launches with **4 thorough, easy-to-scan Pillar Pages** covering all 25 subcategories (with individual deep-dive SEO sub-pages planned for Phase 2):

### 4.1 Pillar 1: BPO Services — People-powered business support and outsourcing
- **Customer Experience:** Customer Service, Inbound & Outbound Support, Technical Support
- **Virtual Assistance:** Executive VA, General VA, Administrative Assistance
- **Back Office Operations:** Data Entry, Document Processing, Order Management, Data Management
- **Sales & Business Development:** Lead Generation, Appointment Setting, Sales Support, BDR
- **Industry-Specific Support:** Automotive, Oil & Gas, Construction & Engineering, Healthcare, E-Commerce, Legal, Real Estate & Insurance
- **Technical & Specialized Support:** Procurement, Logistics, Accounting Support, Engineering Support
- **Digital Marketing:** Social Media Management, SEO, PPC, Digital Campaign Support

### 4.2 Pillar 2: SaaS & Technology Solutions — Technology-enabled business solutions
- **Positioning Note:** Highlight **AI integration and automation** as a cross-cutting capability across the entire technology portfolio, and showcase our available platforms cleanly **white-labeled under SkyBridge** on the public frontend with a **"Book a Demo"** CTA.
- **HR & Workforce Technology:** HRIS, Employee Records, Timekeeping, Attendance Monitoring
- **Lead Generation Systems:** Lead Capture, Lead Management, Prospecting Tools
- **CRM Solutions:** Zoho CRM, CRM Implementation, Configuration & Administration
- **Business Automation:** Workflow Automation, Process Automation, AI Integration
- **Digital Solutions:** Website Development, Business Applications, System Integration
- **Reporting & Analytics:** Business Dashboards, Performance Tracking, Data Reporting

### 4.3 Pillar 3: Employer of Record (EOR) & Workforce Solutions — "Hire via EOR — Your Philippine Workforce, Managed."
- **Positioning Note:** Lead with **"Hire via EOR"** messaging for international companies hiring Philippine talent without setting up a local legal entity, including the regulatory disclaimer: *"subject to applicable Philippine employment and regulatory requirements."* Keep Pillar 3 focused directly on **Hire via EOR** (no EOR vs. Local Entity comparison table).
- **Employer of Record:** Philippine Employment Administration
- **Payroll Management:** Payroll Processing, Statutory Contributions, Tax Administration
- **Employee Relations:** Employee Records, HR Administration, Employee Support
- **Statutory Compliance:** SSS, PhilHealth, Pag-IBIG, BIR and DOLE Compliance Support
- **Workforce Administration:** Contracts, Employee Documentation, Benefits Administration
- **Recruitment & Staffing:** Talent Acquisition, Candidate Screening, Workforce Deployment

### 4.4 Pillar 4: Business Setup & Operational Development — "From Business Establishment to Operational Excellence."
- **Business Registration & Setup:** SEC Registration, BIR Registration, LGU Permits
- **Business Consultancy:** Business Planning, Market Entry, Operational Advisory
- **Operational Development:** SOP Development, Process Design, Workflow Optimization
- **HR & Organizational Development:** Organizational Structure, HR Policies, Employee Handbook
- **Compliance & Administration:** Regulatory Documentation, Administrative Support
- **Business Process Improvement:** Operational Audits, Cost Optimization, Performance Management

## 5. Confirmed Functional Requirements (FR-01 to FR-09)

| ID | Feature Area | Confirmed Requirement | Launch Phase |
| :--- | :--- | :--- | :--- |
| **FR-01** | **Home Page** | Hero with "SkyBridge" branding & integrated positioning, **"Book a Discovery Call Now"** primary CTA, 4-Pillar Solutions grid, cross-cutting AI & Automation highlight, 7 Highlighted Industries preview, Why SkyBridge & 7-Step Onboarding Flow, Modular Testimonials/Case Studies block (feature-flagged until client feedback arrives), 4-Pillar Featured Articles preview, and Contact/Booking CTA section. | Phase 1 |
| **FR-02** | **Our Solutions (4 Pillar Pages)** | Four dedicated, well-structured pages (BPO, SaaS & Tech, EOR, Business Setup) detailing all 25 subcategories, white-labeled technology previews under Pillar 2, focused "Hire via EOR" under Pillar 3, FAQs, and Google Calendar booking CTAs. | Phase 1 |
| **FR-03** | **Industries We Serve** | Dedicated page highlighting the 7 client-selected priority verticals: **Automotive**, **Oil and Gas**, **Accounting and Finance**, **Construction & Engineering**, **Healthcare**, **E-Commerce**, and **Legal**. | Phase 1 |
| **FR-04** | **About Us & Why SkyBridge** | Company story, Mission/Vision/Values, San Carlos City HQ & global delivery standards, and SkyBridge's integrated People + Technology + Operations differentiator. | Phase 1 |
| **FR-05** | **Careers Page** | Top-level navigation page showcasing company culture, open positions, and on-site application workflow wired for TimeSync API integration. | Phase 1 |
| **FR-06** | **Discovery Call Booking & Contact Forms** | Primary CTA **"Book a Discovery Call Now"** opening an embedded Google Calendar modal (plus inline embed on `/contact`), paired with a validated inquiry form routing leads to `info@skybridge-bpo.com`. | Phase 1 |
| **FR-07** | **Regional Contact Details (All Active)** | Consistent display across Contact Us and Footer for all 3 regions: Philippines (`+63 992 970 6092`, `info@skybridge-bpo.com`), USA (`+1 858 221 7403`), and EU/Poland (`+48 604 551 351`, `jacek@uhryn.pl`). | Phase 1 |
| **FR-08** | **4-Pillar Articles Section** | Do NOT migrate legacy WordPress blog posts; publish **4 new pillar-focused articles** (one per business pillar: BPO, SaaS/Tech, EOR, Business Setup) once supplied by the client. | Phase 1 (content-gated) |
| **FR-09** | **Legal & Compliance Pages** | Dedicated Privacy Policy and Terms of Service pages linked in the footer and inquiry form consent notices, plus the EOR regulatory disclaimer (*"subject to applicable Philippine employment and regulatory requirements"*). | Phase 1 |

## 6. Technical & Non-Functional Requirements (Next.js)

- **NFR-01 — Framework & Rendering:** Next.js (App Router) with SSG/SSR so all public pages serve complete HTML for Google Search and AI crawlers.
- **NFR-02 — Primary Domain & Redirects:** Launch on `skybridge-bpo.com` with permanent 301 redirects from `skybridgebposolutions.com` (and legacy WordPress slugs like `/human-resources/` mapped to the relevant new pillar route).
- **NFR-03 — Performance & Clean Markup:** Mobile-first responsive UI targeting Core Web Vitals "Good" thresholds (LCP < 2.5s, CLS < 0.1, INP < 200ms) and eliminating the legacy WordPress duplicate navigation markup.
- **NFR-04 — Technical SEO & Structured Data:** Unique per-page metadata, Open Graph cards, `/sitemap.xml`, `/robots.txt`, and JSON-LD (`Organization`, `Service`, `FAQPage`, `Article`).
- **NFR-05 — Security & Spam Protection:** HTTPS, server-side form validation, rate limiting, and honeypot/Turnstile spam protection.
- **NFR-06 — Analytics & Hosting:** Google Analytics 4 (GA4), Google Search Console, CTA/booking conversion tracking, deployed on **Hostinger**.

## 7. Legacy Content Cleanup (Confirmed)

- Remove all placeholder testimonials (`"Sarah Johnson"`, `"Michael Chen"`) and mismatched Pool Construction / `"Industry: SaaS"` case-study metadata from [skybridgebposolutions.com](https://skybridgebposolutions.com/).
- Fix all legacy copy typos (`"We take are of the Details"`), duplicated "Why Choose Us" paragraphs, `"Web Development By New Digital Creatives"` footer credit, and mismatched CTA subtitles.
- Replace `"SkyBridge BPO Solutions"` footer branding with **"SkyBridge Business Solutions"**.

## 8. Pending Client Assets Needed Before Go-Live

| Item | Owner | Status |
| :--- | :--- | :--- |
| Google Calendar "Book a Discovery Call Now" appointment link | SkyBridge (Cielo) | Pending URL |
| 4 new articles covering the 4 business pillars | SkyBridge | In Progress |
| Verified client testimonials & case study feedback | SkyBridge | In Progress |
| High-resolution logo files & authentic team/office photos | SkyBridge | Pending |
| Official active LinkedIn & Facebook profile URLs | SkyBridge | Pending |
| Target Phase 1 Launch Date | SkyBridge | Pending confirmation |
