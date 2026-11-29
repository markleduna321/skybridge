export type SolutionPillarId =
  | "bpo-services"
  | "saas-technology"
  | "eor-workforce"
  | "business-setup";

export type ContentReviewStatus = "client-review" | "approved";

export type NavigationLink = {
  label: string;
  href: string;
  children?: readonly NavigationLink[];
};

export type RegionalContact = {
  region: string;
  phone: string;
  email?: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  benefit?: string;
  items: readonly string[];
};

export type ProductPreviewKind =
  | "hris"
  | "lead-generation"
  | "hosting"
  | "crm"
  | "custom-apps";

export type ProductPreview = {
  name: string;
  kind: ProductPreviewKind;
  description: string;
  ctaLabel: "Book a Demo";
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type SolutionPillar = {
  id: SolutionPillarId;
  number: string;
  title: string;
  shortTitle: string;
  route: string;
  headline: string;
  subheadline: string;
  summary: string;
  reviewStatus: ContentReviewStatus;
  categories: readonly ServiceCategory[];
  products?: readonly ProductPreview[];
  faqs: readonly FaqItem[];
  regulatoryDisclaimer?: string;
};

export type Industry = {
  id: string;
  name: string;
  support: string;
  reviewStatus: ContentReviewStatus;
};

export type OnboardingStep = {
  number: string;
  title: string;
  reviewStatus: ContentReviewStatus;
};
