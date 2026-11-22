import type { SolutionPillar } from "./types";

export const solutions = [
  {
    id: "bpo-services",
    title: "BPO Services",
    route: "/solutions/bpo-services",
    summary:
      "People-powered business support and outsourcing, organized around the documented service categories below.",
    reviewStatus: "client-review",
    categories: [
      {
        id: "customer-experience",
        title: "Customer Experience",
        items: [
          "Customer Service",
          "Inbound & Outbound Support",
          "Technical Support",
        ],
      },
      {
        id: "virtual-assistance",
        title: "Virtual Assistance",
        items: [
          "Executive VA",
          "General VA",
          "Administrative Assistance",
        ],
      },
      {
        id: "back-office-operations",
        title: "Back Office Operations",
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
        items: [
          "Social Media Management",
          "SEO",
          "PPC",
          "Digital Campaign Support",
        ],
      },
    ],
  },
  {
    id: "saas-technology",
    title: "SaaS & Technology Solutions",
    route: "/solutions/saas-technology",
    summary:
      "Technology-enabled business solutions, including AI integration and automation as cross-cutting capabilities.",
    reviewStatus: "client-review",
    categories: [
      {
        id: "hr-workforce-technology",
        title: "HR & Workforce Technology",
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
        items: ["Lead Capture", "Lead Management", "Prospecting Tools"],
      },
      {
        id: "crm-solutions",
        title: "CRM Solutions",
        items: [
          "Zoho CRM",
          "CRM Implementation",
          "Configuration & Administration",
        ],
      },
      {
        id: "business-automation",
        title: "Business Automation",
        items: [
          "Workflow Automation",
          "Process Automation",
          "AI Integration",
        ],
      },
      {
        id: "digital-solutions",
        title: "Digital Solutions",
        items: [
          "Website Development",
          "Business Applications",
          "System Integration",
        ],
      },
      {
        id: "reporting-analytics",
        title: "Reporting & Analytics",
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
        status: "conceptual",
        ctaLabel: "Book a Demo",
        availability: "unavailable",
      },
      {
        name: "SkyBridge Lead Generation",
        status: "conceptual",
        ctaLabel: "Book a Demo",
        availability: "unavailable",
      },
      {
        name: "SkyBridge Web Hosting & Cloud",
        status: "conceptual",
        ctaLabel: "Book a Demo",
        availability: "unavailable",
      },
      {
        name: "Zoho CRM & Sales Pipelines",
        status: "conceptual",
        ctaLabel: "Book a Demo",
        availability: "unavailable",
      },
      {
        name: "Custom Business Applications",
        status: "conceptual",
        ctaLabel: "Book a Demo",
        availability: "unavailable",
      },
    ],
  },
  {
    id: "eor-workforce",
    title: "Employer of Record & Workforce Solutions",
    route: "/solutions/eor-workforce",
    summary:
      "Hire via EOR — Your Philippine Workforce, Managed. Draft positioning pending client and legal review.",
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
        items: [
          "Employee Records",
          "HR Administration",
          "Employee Support",
        ],
      },
      {
        id: "statutory-compliance",
        title: "Statutory Compliance",
        items: [
          "SSS",
          "PhilHealth",
          "Pag-IBIG",
          "BIR",
          "DOLE Compliance Support",
        ],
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
    regulatoryDisclaimer:
      "All Employer of Record and workforce administration services are provided subject to applicable Philippine employment and regulatory requirements.",
  },
  {
    id: "business-setup",
    title: "Business Setup & Operational Development",
    route: "/solutions/business-setup",
    summary:
      "From Business Establishment to Operational Excellence. Draft positioning pending client review.",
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
        items: [
          "SOP Development",
          "Process Design",
          "Workflow Optimization",
        ],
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
        items: [
          "Regulatory Documentation",
          "Administrative Support",
        ],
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
  },
] satisfies readonly SolutionPillar[];
