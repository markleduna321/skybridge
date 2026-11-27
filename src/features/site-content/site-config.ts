import type { NavigationLink, RegionalContact } from "./types";

type SocialLink = { label: "LinkedIn" | "Facebook"; href: string };
type CareerRole = { title: string };

type SiteConfig = {
  brand: {
    headerName: string;
    legalName: string;
    tagline: string;
    positioningStatement: string;
    footerBlurb: string;
  };
  headquarters: string;
  navigation: readonly NavigationLink[];
  contacts: readonly RegionalContact[];
  socials: readonly SocialLink[];
  booking: {
    label: string;
    url: string;
    embedCalendar: boolean;
  };
  inquiryForm: {
    recipient: string;
    /** "mailto" opens the visitor's email client until a server-side delivery adapter exists. */
    delivery: "mailto";
  };
  careers: {
    source: "TimeSync";
    status: "open" | "no-vacancies";
    roles: readonly CareerRole[];
    applicationEmail: string;
  };
  showTestimonials: boolean;
  contentReviewRequired: boolean;
};

const defaultCalendarUrl = "https://calendar.google.com/calendar/u/0/r";
const configuredBookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
const bookingUrl = configuredBookingUrl || defaultCalendarUrl;
const embedCalendar = Boolean(
  configuredBookingUrl && configuredBookingUrl !== defaultCalendarUrl,
);

export const siteConfig = {
  brand: {
    headerName: "SkyBridge",
    legalName: "SkyBridge Business Solutions",
    tagline:
      "SKYBRIDGE — Your Partner in Business Growth | BPO • Technology • Workforce • Business Solutions",
    positioningStatement:
      "SkyBridge – Your Integrated Business Solutions Partner: We combine people, technology and operational expertise to help businesses establish, manage and scale with confidence.",
    footerBlurb:
      "Combining skilled workforce solutions, custom technology, and local operational setup so businesses can establish, manage, and scale with confidence.",
  },
  headquarters: "San Carlos City, Negros Occidental, 6127 Philippines",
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
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/skybridge-bpo-solutions/posts/?feedView=all",
    },
  ] satisfies readonly SocialLink[],
  booking: {
    label: "Book a Discovery Call Now",
    url: bookingUrl,
    embedCalendar,
  },
  inquiryForm: {
    recipient: "info@skybridge-bpo.com",
    delivery: "mailto",
  },
  careers: {
    source: "TimeSync",
    status: "open",
    roles: [
      { title: "Automotive Quotes Processor" },
      { title: "Accounting Virtual Assistant" },
      { title: "Executive Assistant" },
      { title: "Business Development Representative" },
    ],
    applicationEmail: "info@skybridge-bpo.com",
  },
  showTestimonials: false,
  contentReviewRequired: true,
} satisfies SiteConfig;

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
