import type {
  AvailabilityStatus,
  NavigationLink,
  RegionalContact,
} from "./types";

type SiteConfig = {
  brand: {
    headerName: string;
    legalName: string;
    tagline: string;
    positioningStatement: string;
  };
  navigation: readonly NavigationLink[];
  contacts: readonly RegionalContact[];
  booking: {
    label: string;
    status: AvailabilityStatus;
    reason: string;
  };
  inquiryForm: {
    status: AvailabilityStatus;
    reason: string;
  };
  careers: {
    source: "TimeSync";
    status: "no-vacancies";
    roles: readonly never[];
  };
  showTestimonials: boolean;
  contentReviewRequired: boolean;
};

export const siteConfig = {
  brand: {
    headerName: "SkyBridge",
    legalName: "SkyBridge Business Solutions",
    tagline:
      "SKYBRIDGE — Your Partner in Business Growth | BPO • Technology • Workforce • Business Solutions",
    positioningStatement:
      "SkyBridge – Your Integrated Business Solutions Partner: We combine people, technology and operational expertise to help businesses establish, manage and scale with confidence.",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    {
      label: "Our Solutions",
      href: "/solutions",
      children: [
        { label: "BPO Services", href: "/solutions/bpo-services" },
        {
          label: "SaaS & Technology Solutions",
          href: "/solutions/saas-technology",
        },
        {
          label: "Employer of Record & Workforce Solutions",
          href: "/solutions/eor-workforce",
        },
        {
          label: "Business Setup & Operational Development",
          href: "/solutions/business-setup",
        },
      ],
    },
    { label: "Industries We Serve", href: "/industries" },
    { label: "Why SkyBridge", href: "/why-skybridge" },
    { label: "Careers", href: "/careers" },
    { label: "Contact Us", href: "/contact" },
  ],
  contacts: [
    {
      region: "Philippines",
      phone: "+63 992 970 6092",
      email: "info@skybridge-bpo.com",
    },
    { region: "USA", phone: "+1 858 221 7403" },
    {
      region: "EU/Poland",
      phone: "+48 604 551 351",
      email: "jacek@uhryn.pl",
    },
  ],
  booking: {
    label: "Book a Discovery Call Now",
    status: "unavailable",
    reason: "The public scheduling link has not been supplied yet.",
  },
  inquiryForm: {
    status: "ui-only",
    reason: "Submission is disabled until delivery and spam protection are configured.",
  },
  careers: {
    source: "TimeSync",
    status: "no-vacancies",
    roles: [],
  },
  showTestimonials: false,
  contentReviewRequired: true,
} satisfies SiteConfig;
