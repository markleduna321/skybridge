# SkyBridge Business Solutions — Page Copy & Component Blueprint

**Version:** 1.0 | **Date:** November 22, 2026  
**References:** [URD.md](./URD.md) · [TECHNICAL_SPEC.md](./TECHNICAL_SPEC.md) · [UI_UX_MOTION_SPEC.md](./UI_UX_MOTION_SPEC.md)

## Content Review Status

This blueprint and the initial site-content data are drafts for review, not final approved publication copy. Confirm service scope, product capabilities, industry statements, regulatory wording, and all other factual claims with SkyBridge before they appear on a live site. Label conceptual product interfaces as illustrative; do not present invented metrics, client outcomes, testimonials, or case studies as evidence.

Until supplied or approved, keep booking unavailable, show no open vacancies, and do not publish placeholder articles, testimonials, legal pages, or unverified social links. Legal pages require SkyBridge review before publication. Replace draft text and placeholders when verified copy, assets, and integration details are provided.

## 1. Global Layout (`<Navbar />` & `<Footer />`)

### `<Navbar />`
- **Brand Left:** **SkyBridge**
- **Center Links:** `Home` (`/`) | `About Us` (`/about`) | `Our Solutions` (dropdown: `01. BPO Services`, `02. SaaS & Technology Solutions`, `03. Employer of Record & Workforce Solutions`, `04. Business Setup & Operational Development`) | `Industries We Serve` (`/industries`) | `Why SkyBridge` (`/why-skybridge`) | `Careers` (`/careers`) | `Contact Us` (`/contact`)
- **Right Primary CTA (`#1D4ED8`):** **Book a Discovery Call Now** — opens embedded `<BookingModal />` (Google Calendar iframe with **"Open in new tab"** fallback link in modal header).

### `<Footer />`
- **Brand Column:** **SkyBridge Business Solutions** — *Your Integrated Business Solutions Partner.* Combining skilled workforce solutions, custom technology, and local operational setup so businesses can establish, manage, and scale with confidence.
- **Solutions:** BPO Services (`/solutions/bpo-services`), SaaS & Technology Solutions (`/solutions/saas-technology`), EOR & Workforce Solutions (`/solutions/eor-workforce`), Business Setup & Operational Development (`/solutions/business-setup`)
- **Company:** About Us (`/about`), Industries We Serve (`/industries`), Why SkyBridge (`/why-skybridge`), Careers (`/careers`), Insights (`/insights`), Contact Us (`/contact`)
- **Regional Contacts (All Active):**
  - Headquarters: San Carlos City, Negros Occidental, 6127 Philippines
  - PH: `+63 992 970 6092` | USA: `+1 858 221 7403` | EU/Poland: `+48 604 551 351`
  - Emails: `info@skybridge-bpo.com` | `jacek@uhryn.pl`
- **Bottom Bar:** `© 2026 SkyBridge Business Solutions. All rights reserved.` | Privacy Policy (`/privacy-policy`) | Terms of Service (`/terms-of-service`) | Active LinkedIn & Facebook links.

## 2. Home Page (`/`)

- **Section 1 (`<HeroSection />` + `<HeroBridgeScene />`):**
  - Eyebrow: `BPO • Technology • Workforce • Business Solutions`
  - H1: **Your Partner in Business Growth**
  - Subheadline: SkyBridge combines dedicated Philippine talent, modern business technology, and local operational expertise so you can establish, manage, and scale your business with confidence.
  - CTAs: **Book a Discovery Call Now** | **Explore Our Solutions**
- **Section 2 (`<PillarGrid />`):**
  - Heading: **Four Pillars Built to Scale Together**
  - `01. BPO Services` (`/solutions/bpo-services`): People-powered support teams for customer experience, virtual assistance, back-office operations, sales, and digital marketing.
  - `02. SaaS & Technology Solutions` (`/solutions/saas-technology`): Ready-to-deploy HRIS, lead-generation, web hosting, CRM, and AI automation systems engineered to eliminate manual bottlenecks.
  - `03. EOR & Workforce Solutions` (`/solutions/eor-workforce`): Hire via EOR in the Philippines without setting up a local entity—covering payroll, statutory compliance, and full HR administration.
  - `04. Business Setup & Operational Development` (`/solutions/business-setup`): End-to-end Philippine business registration (SEC, BIR, LGU permits), SOP design, HR policies, and operational consulting.
- **Section 3 (`<AiAutomationBand />`):**
  - Heading: **Practical AI & Automation Across Every Workflow**
  - Copy: We don't treat AI as a buzzword or an isolated add-on. Across our BPO teams, CRM pipelines, and proprietary software, we pair skilled professionals with practical automation so your operation runs faster with fewer errors.
- **Section 4 (`<IndustriesShowcase />`):** 7-card grid linking to `/industries` (Automotive, Oil & Gas, Accounting & Finance, Construction & Engineering, Healthcare, E-Commerce, Legal).
- **Section 5 (`<OnboardingTimeline />`):**
  - Heading: **From Discovery Call to Full Operations**
  - 3-Step Summary: (1) Align & Strategize, (2) Build & Onboard, (3) Scale & Optimize.
  - 8-Step Flow: 01 Client Discovery Call → 02 Job Description & Scope → 03 Candidate Sourcing & Tech Mapping → 04 Client Candidate Selection & Demos → 05 Final Selection & Agreement → 06 Employee Orientation & System Setup → 07 Client Operations Handoff → 08 Ongoing Support & QA.
- **Section 6 (`<TestimonialsSection />`):** Gated by `siteConfig.SHOW_TESTIMONIALS: false` until verified client quotes arrive.
- **Section 7 (`<FeaturedInsightsPreview />`):** 4 upcoming pillar-focused article cards linking to `/insights`.
- **Section 8 (`<ClosingCtaBand />`):**
  - Heading: **Ready to Scale Your Business?**
  - Subcopy: Let's build a smarter, more efficient operation together.
  - CTA: **Book a Discovery Call Now** | Contact Us (`/contact`)

## 3. Four Pillar Solution Pages (`/solutions/*`)

### 3.1 BPO Services (`/solutions/bpo-services`)
- **Headline:** **People-Powered BPO Teams Built Around Your Workflow**
- **7 Subcategories:**
  1. **Customer Experience:** Customer Service, Inbound & Outbound Support, Technical Support
  2. **Virtual Assistance:** Executive VA, General VA, Administrative Assistance
  3. **Back Office Operations:** Data Entry, Document Processing, Order Management, Data Management
  4. **Sales & Business Development:** Lead Generation, Appointment Setting, Sales Support, BDR
  5. **Industry-Specific Support:** Automotive, Oil & Gas, Construction & Engineering, Healthcare, E-Commerce, Legal, Real Estate & Insurance
  6. **Technical & Specialized Support:** Procurement, Logistics, Accounting Support, Engineering Support
  7. **Digital Marketing:** Social Media Management, SEO, PPC, Digital Campaign Support
- **Engagement Models:** Dedicated Specialist | Managed Team | Flexible Scaling (no public rate clutter).

### 3.2 SaaS & Technology Solutions (`/solutions/saas-technology`)
- **Headline:** **Technology Systems & AI Automation That Fit How You Work**
- **White-Labeled `<ProductShowcaseGrid />` (Zero internal brand names exposed):**
  1. **SkyBridge HRIS & Timekeeping:** Cloud attendance monitoring, employee records, automated payroll, and integrated applicant tracking built for remote and on-site teams. `[Book a Demo]`
  2. **SkyBridge Lead Generation:** Targeted B2B/B2C lead capture, prospecting, and contact enrichment to keep your sales pipeline full. `[Book a Demo]`
  3. **SkyBridge Web Hosting & Cloud:** Fast, reliable web hosting and deployment infrastructure for growing businesses, startups, and client web portals. `[Book a Demo]`
  4. **Zoho CRM & Workflow Automation:** End-to-end CRM implementation, unified sales pipelines, custom process automation, and practical AI API integrations. `[Book a Demo]`
  5. **Custom Business Applications & Industry Systems:** Tailored web/mobile apps, executive reporting dashboards, and ready-to-deploy systems (Clinic Booking, Hotel Management, Enterprise Asset Management). `[Book a Demo]`
- **6 Subcategories:** HR & Workforce Technology, Lead Generation Systems, CRM Solutions, Business Automation, Digital Solutions, Reporting & Analytics.

### 3.3 Employer of Record (EOR) & Workforce Solutions (`/solutions/eor-workforce`)
- **Headline:** **Hire via EOR — Your Philippine Workforce, Managed.**
- **Subheadline:** Hire, onboard, and pay top Philippine talent without setting up a local legal entity. We handle employment contracts, payroll, and statutory compliance while you manage day-to-day work.
- **6 Subcategories:** Employer of Record, Payroll Management, Employee Relations, Statutory Compliance (SSS, PhilHealth, Pag-IBIG, BIR, DOLE), Workforce Administration, Recruitment & Staffing.
- **Mandatory `<ComplianceDisclaimer />`:** *"All Employer of Record and workforce administration services are provided subject to applicable Philippine employment and regulatory requirements."*

### 3.4 Business Setup & Operational Development (`/solutions/business-setup`)
- **Headline:** **From Business Establishment to Operational Excellence**
- **Subheadline:** Launching or structuring an operation in the Philippines? We guide entrepreneurs, startups, and international companies through registration, SOP design, HR structure, and process optimization.
- **6 Subcategories:** Business Registration & Setup (SEC, BIR, LGU Permits), Business Consultancy, Operational Development, HR & Organizational Development, Compliance & Administration, Business Process Improvement.

## 4. Industries We Serve (`/industries`)

| Industry | Core Operational Support |
| :--- | :--- |
| **Automotive** | Inbound customer care, service scheduling, parts catalog administration, warranty verification, dealership lead follow-up, and back-office order processing. |
| **Oil & Gas** | Technical documentation management, procurement and vendor coordination, logistics administration, safety compliance reporting, and finance/engineering back-office support. |
| **Accounting & Finance** | Bookkeeping assistance, AP/AR reconciliation, audit document preparation, payroll support, and structured monthly financial reporting. |
| **Construction & Engineering** | Project management coordination, subcontractor communication, document control, quantity estimating support, procurement tracking, and engineering admin. |
| **Healthcare** | Patient appointment scheduling, insurance verification assistance, medical record processing, billing support, and multi-channel intake coordination. |
| **E-Commerce** | 24/7 omnichannel customer service, order fulfillment tracking, inventory management, returns handling, catalog updates, and digital marketing support. |
| **Legal** | Legal virtual assistance, document indexing and formatting, client intake qualification, case management data entry, research collation, and calendar coordination. |

## 5. About Us (`/about`), Why SkyBridge (`/why-skybridge`) & Careers (`/careers`)

- **`/about`:** San Carlos City, Negros Occidental HQ origin story, Mission, Vision, Values (Integrity, Excellence, Partnership, Accountability), leadership/office photo section, and PH/USA/EU presence.
- **`/why-skybridge`:** One Integrated SkyBridge Partner vs. Managing 4 Separate Vendors, Why the Philippines (English fluency, cultural alignment, skilled talent, cost efficiency), and 8-Step Onboarding Flow.
- **`/careers`:** Headline **Build Your Career With SkyBridge**, filterable `<OpenRolesList />` (clicking a role pre-fills the form), and sticky `<CareersApplicationForm />` (`fullName`, `email`, `phone`, `positionId`/`positionTitle`, `experienceYears`, `portfolioOrLinkedIn`, `coverNote`, `resumeFile` PDF/DOCX ≤ 5MB, `consentAccepted`, honeypot, Turnstile) submitting to `POST /api/careers` (TimeSync adapter).

## 6. Contact (`/contact`), Insights (`/insights`) & Legal

- **`/contact`:** Left column = inline Google Calendar booking embed + PH/USA/EU regional contact cards + 24/7 Support badge; Right column = Multi-Pillar Inquiry Form (`fullName`, `businessEmail`, `companyName`, `solutionPillar`, `message`, Privacy consent, Turnstile).
- **`/insights`:** Clean 2x2 grid for 4 new pillar-focused articles (1 each for BPO, SaaS & Tech, EOR, and Business Setup — e.g., *"Expanding to the Philippines: A Practical Guide to Hiring via EOR"*). Zero legacy WordPress posts.
- **`/privacy-policy` & `/terms-of-service`:** Clean `68ch` prose templates for **SkyBridge Business Solutions** referencing Philippine Data Privacy Act (RA 10173), GDPR alignment, and `info@skybridge-bpo.com`.
