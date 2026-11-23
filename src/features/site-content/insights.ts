import type { SolutionPillarId } from "./types";

export type PlannedArticle = {
  pillar: SolutionPillarId;
  pillarLabel: string;
  title: string;
  excerpt: string;
};

/** Working titles for the four launch articles; article bodies are supplied by SkyBridge. */
export const plannedArticles = [
  {
    pillar: "bpo-services",
    pillarLabel: "BPO Services",
    title: "Building a Remote Support Team That Feels In-House",
    excerpt:
      "How to scope roles, onboard on your tools, and keep quality consistent as an offshore team grows.",
  },
  {
    pillar: "saas-technology",
    pillarLabel: "SaaS & Technology",
    title: "Where Practical Automation Saves Your Team the Most Time",
    excerpt:
      "Finding the repetitive steps worth automating — and keeping people responsible for the decisions that matter.",
  },
  {
    pillar: "eor-workforce",
    pillarLabel: "EOR & Workforce",
    title: "Expanding to the Philippines: A Practical Guide to Hiring via EOR",
    excerpt:
      "What an Employer of Record handles, what you still manage, and how hiring works without a local entity.",
  },
  {
    pillar: "business-setup",
    pillarLabel: "Business Setup",
    title: "Registering a Business in the Philippines: SEC, BIR, and LGU Explained",
    excerpt:
      "The registration path from SEC to BIR to local permits, and the operational groundwork to plan alongside it.",
  },
] as const satisfies readonly PlannedArticle[];
