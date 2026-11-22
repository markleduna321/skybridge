import type { OnboardingStep } from "./types";

export const onboardingSteps = [
  {
    number: "01",
    title: "Client Discovery Call",
    reviewStatus: "client-review",
  },
  {
    number: "02",
    title: "Job Description & Scope",
    reviewStatus: "client-review",
  },
  {
    number: "03",
    title: "Candidate Sourcing & Tech Mapping",
    reviewStatus: "client-review",
  },
  {
    number: "04",
    title: "Client Candidate Selection & Demos",
    reviewStatus: "client-review",
  },
  {
    number: "05",
    title: "Final Selection & Agreement",
    reviewStatus: "client-review",
  },
  {
    number: "06",
    title: "Employee Orientation & System Setup",
    reviewStatus: "client-review",
  },
  {
    number: "07",
    title: "Client Operations Handoff",
    reviewStatus: "client-review",
  },
  {
    number: "08",
    title: "Ongoing Support & QA",
    reviewStatus: "client-review",
  },
] satisfies readonly OnboardingStep[];
