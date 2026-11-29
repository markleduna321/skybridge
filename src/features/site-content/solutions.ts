import type { SolutionPillar } from "./types";

export const solutions = [
  {
    id: "bpo-services",
    number: "01",
    title: "BPO Services",
    shortTitle: "BPO Services",
    route: "/solutions/bpo-services",
    headline: "People-Powered BPO Teams Built Around Your Workflow",
    subheadline:
      "Dedicated Philippine professionals for customer experience, virtual assistance, back-office operations, sales, and digital marketing — trained on your tools and integrated into the way your business already works.",
    summary:
      "People-powered support teams for customer experience, virtual assistance, back-office operations, sales, and digital marketing.",
    reviewStatus: "client-review",
    categories: [
      {
        id: "customer-experience",
        title: "Customer Experience",
        benefit: "Keep customer conversations moving with dedicated, trained support.",
        items: [
          "Customer Service",
          "Inbound & Outbound Support",
          "Technical Support",
        ],
      },
      {
        id: "virtual-assistance",
        title: "Virtual Assistance",
        benefit: "Give your team more time for priorities, not administrative tasks.",
        items: ["Executive VA", "General VA", "Administrative Assistance"],
      },
      {
        id: "back-office-operations",
        title: "Back Office Operations",
        benefit: "Keep records, documents, and orders organized behind the scenes.",
        items: [
          "Data Entry",
          "Document Processing",
          "Order Management",
          "Data Management",
        ],
      },
      {
        id: "sales-business-development",
        title: "Sales & Business Development",
        benefit: "Turn prospecting and follow-ups into a consistent sales workflow.",
        items: [
          "Lead Generation",
          "Appointment Setting",
          "Sales Support",
          "BDR",
        ],
      },
      {
        id: "industry-specific-support",
        title: "Industry-Specific Support",
        benefit: "Work with support shaped around your sector's daily processes.",
        items: [
          "Automotive",
          "Oil & Gas",
          "Construction & Engineering",
          "Healthcare",
          "E-Commerce",
          "Legal",
          "Real Estate & Insurance",
        ],
      },
      {
        id: "technical-specialized-support",
        title: "Technical & Specialized Support",
        benefit: "Add focused operational expertise without stretching your core team.",
        items: [
          "Procurement",
          "Logistics",
          "Accounting Support",
          "Engineering Support",
        ],
      },
      {
        id: "digital-marketing",
        title: "Digital Marketing",
        benefit: "Keep campaigns and digital channels running with coordinated support.",
        items: [
          "Social Media Management",
          "SEO",
          "PPC",
          "Digital Campaign Support",
        ],
      },
    ],
    faqs: [
      {
        question: "How do we get started with a BPO team?",
        answer:
          "Book a discovery call. We review your workflows, agree on the job description and scope, and then source and present candidates for your selection before onboarding begins.",
      },
      {
        question: "Can we start with one person and grow later?",
        answer:
          "Yes. Engagements can start with a dedicated specialist and expand into a managed team as your workload grows.",
      },
      {
        question: "Will the team use our existing tools?",
        answer:
          "Yes. Tool and system mapping is part of onboarding, so your team is set up on the platforms you already use.",
      },
    ],
  },
  {
    id: "saas-technology",
    number: "02",
    title: "SaaS & Technology Solutions",
    shortTitle: "SaaS & Technology",
    route: "/solutions/saas-technology",
    headline: "Technology Systems & AI Automation That Fit How You Work",
    subheadline:
      "Ready-to-deploy business systems, CRM implementation, and practical AI automation — configured around your team instead of forcing your team around the software.",
    summary:
      "Ready-to-deploy HRIS, lead-generation, web hosting, CRM, and AI automation systems engineered to eliminate manual bottlenecks.",
    reviewStatus: "client-review",
    categories: [
      {
        id: "hr-workforce-technology",
        title: "HR & Workforce Technology",
        benefit: "Bring employee records and attendance into one organized workspace.",
        items: [
          "HRIS",
          "Employee Records",
          "Timekeeping",
          "Attendance Monitoring",
        ],
      },
      {
        id: "lead-generation-systems",
        title: "Lead Generation Systems",
        benefit: "Capture and organize prospects before opportunities slip away.",
        items: ["Lead Capture", "Lead Management", "Prospecting Tools"],
      },
      {
        id: "crm-solutions",
        title: "CRM Solutions",
        benefit: "Give your team a shared view of each customer and sales stage.",
        items: [
          "Zoho CRM",
          "CRM Implementation",
          "Configuration & Administration",
        ],
      },
      {
        id: "business-automation",
        title: "Business Automation",
        benefit: "Connect repetitive steps while keeping people in control of decisions.",
        items: [
          "Workflow Automation",
          "Process Automation",
          "AI Integration",
        ],
      },
      {
        id: "digital-solutions",
        title: "Digital Solutions",
        benefit: "Build websites and applications around the way your business works.",
        items: [
          "Website Development",
          "Business Applications",
          "System Integration",
        ],
      },
      {
        id: "reporting-analytics",
        title: "Reporting & Analytics",
        benefit: "Turn scattered data into a clear view of operational performance.",
        items: [
          "Business Dashboards",
          "Performance Tracking",
          "Data Reporting",
        ],
      },
    ],
    products: [
      {
        name: "SkyBridge HRIS & Timekeeping",
        kind: "hris",
        description:
          "Cloud attendance monitoring, employee records, automated payroll, and integrated applicant tracking built for remote and on-site teams.",
        ctaLabel: "Book a Demo",
      },
      {
        name: "SkyBridge Lead Generation",
        kind: "lead-generation",
        description:
          "Targeted B2B/B2C lead capture, prospecting, and contact enrichment to keep your sales pipeline full.",
        ctaLabel: "Book a Demo",
      },
      {
        name: "SkyBridge Web Hosting & Cloud",
        kind: "hosting",
        description:
          "Fast, reliable web hosting and deployment infrastructure for growing businesses, startups, and client web portals.",
        ctaLabel: "Book a Demo",
      },
      {
        name: "Zoho CRM & Workflow Automation",
        kind: "crm",
        description:
          "End-to-end CRM implementation, unified sales pipelines, custom process automation, and practical AI API integrations.",
        ctaLabel: "Book a Demo",
      },
      {
        name: "Custom Business Applications & Industry Systems",
        kind: "custom-apps",
        description:
          "Tailored web/mobile apps, executive reporting dashboards, and ready-to-deploy systems (Clinic Booking, Hotel Management, Enterprise Asset Management).",
        ctaLabel: "Book a Demo",
      },
    ],
    faqs: [
      {
        question: "Can we see a system before committing?",
        answer:
          "Yes. Every product can be walked through in a demo booked through the same calendar as our discovery calls.",
      },
      {
        question: "Do you work with tools we already use?",
        answer:
          "Yes. CRM implementation, system integration, and workflow automation are scoped around your existing stack wherever possible.",
      },
      {
        question: "How is AI used in your systems?",
        answer:
          "Practically and with people in the loop — automating repetitive steps, routing requests, and surfacing reporting, while your team stays responsible for decisions.",
      },
    ],
  },
  {
    id: "eor-workforce",
    number: "03",
    title: "Employer of Record & Workforce Solutions",
    shortTitle: "EOR & Workforce",
    route: "/solutions/eor-workforce",
    headline: "Hire via EOR — Your Philippine Workforce, Managed.",
    subheadline:
      "Hire, onboard, and pay top Philippine talent without setting up a local legal entity. We handle employment contracts, payroll, and statutory compliance while you manage day-to-day work.",
    summary:
      "Hire via EOR in the Philippines without setting up a local entity—covering payroll, statutory compliance, and full HR administration.",
    reviewStatus: "client-review",
    categories: [
      {
        id: "employer-of-record",
        title: "Employer of Record",
        items: ["Philippine Employment Administration"],
      },
      {
        id: "payroll-management",
        title: "Payroll Management",
        items: [
          "Payroll Processing",
          "Statutory Contributions",
          "Tax Administration",
        ],
      },
      {
        id: "employee-relations",
        title: "Employee Relations",
        items: ["Employee Records", "HR Administration", "Employee Support"],
      },
      {
        id: "statutory-compliance",
        title: "Statutory Compliance",
        items: ["SSS", "PhilHealth", "Pag-IBIG", "BIR", "DOLE Compliance Support"],
      },
      {
        id: "workforce-administration",
        title: "Workforce Administration",
        items: [
          "Contracts",
          "Employee Documentation",
          "Benefits Administration",
        ],
      },
      {
        id: "recruitment-staffing",
        title: "Recruitment & Staffing",
        items: [
          "Talent Acquisition",
          "Candidate Screening",
          "Workforce Deployment",
        ],
      },
    ],
    faqs: [
      {
        question: "Do we need a Philippine entity to hire through EOR?",
        answer:
          "No. As Employer of Record, SkyBridge employs your team members locally while you direct their day-to-day work.",
      },
      {
        question: "What does SkyBridge handle as Employer of Record?",
        answer:
          "Employment contracts, payroll processing, statutory contributions (SSS, PhilHealth, Pag-IBIG), tax administration, and HR documentation.",
      },
      {
        question: "Can you also help us find the right people?",
        answer:
          "Yes. Recruitment and staffing — talent acquisition, candidate screening, and deployment — can be combined with EOR.",
      },
    ],
    regulatoryDisclaimer:
      "All Employer of Record and workforce administration services are provided subject to applicable Philippine employment and regulatory requirements.",
  },
  {
    id: "business-setup",
    number: "04",
    title: "Business Setup & Operational Development",
    shortTitle: "Business Setup",
    route: "/solutions/business-setup",
    headline: "From Business Establishment to Operational Excellence",
    subheadline:
      "Launching or structuring an operation in the Philippines? We guide entrepreneurs, startups, and international companies through registration, SOP design, HR structure, and process optimization.",
    summary:
      "End-to-end Philippine business registration (SEC, BIR, LGU permits), SOP design, HR policies, and operational consulting.",
    reviewStatus: "client-review",
    categories: [
      {
        id: "business-registration-setup",
        title: "Business Registration & Setup",
        items: ["SEC Registration", "BIR Registration", "LGU Permits"],
      },
      {
        id: "business-consultancy",
        title: "Business Consultancy",
        items: ["Business Planning", "Market Entry", "Operational Advisory"],
      },
      {
        id: "operational-development",
        title: "Operational Development",
        items: ["SOP Development", "Process Design", "Workflow Optimization"],
      },
      {
        id: "hr-organizational-development",
        title: "HR & Organizational Development",
        items: [
          "Organizational Structure",
          "HR Policies",
          "Employee Handbook",
        ],
      },
      {
        id: "compliance-administration",
        title: "Compliance & Administration",
        items: ["Regulatory Documentation", "Administrative Support"],
      },
      {
        id: "business-process-improvement",
        title: "Business Process Improvement",
        items: [
          "Operational Audits",
          "Cost Optimization",
          "Performance Management",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you help us register a business in the Philippines?",
        answer:
          "Yes. We guide you through SEC registration, BIR registration, and LGU permits as part of business setup.",
      },
      {
        question: "Do you only help with registration?",
        answer:
          "No. After establishment we help design SOPs, HR policies, and organizational structure, and run operational audits as you grow.",
      },
      {
        question: "We already operate. Can you improve existing processes?",
        answer:
          "Yes. Business process improvement covers operational audits, cost optimization, and performance management for established teams.",
      },
    ],
  },
] satisfies readonly SolutionPillar[];
