export type SolutionPillarId =
  | "bpo-services"
  | "saas-technology"
  | "eor-workforce"
  | "business-setup";

export type ContentReviewStatus = "client-review" | "approved";

export type AvailabilityStatus =
  | "available"
  | "unavailable"
  | "ui-only"
  | "pending-integration";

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
  items: readonly string[];
};

export type ProductPreview = {
  name: string;
  status: "conceptual";
  ctaLabel: "Book a Demo";
  availability: AvailabilityStatus;
};

export type SolutionPillar = {
  id: SolutionPillarId;
  title: string;
  route: string;
  summary: string;
  reviewStatus: ContentReviewStatus;
  categories: readonly ServiceCategory[];
  products?: readonly ProductPreview[];
  regulatoryDisclaimer?: string;
};

export type Industry = {
  id: string;
  name: string;
  reviewStatus: ContentReviewStatus;
};

export type OnboardingStep = {
  number: string;
  title: string;
  reviewStatus: ContentReviewStatus;
};
