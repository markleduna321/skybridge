import type { Industry } from "./types";

export const industries = [
  { id: "automotive", name: "Automotive", reviewStatus: "client-review" },
  { id: "oil-gas", name: "Oil & Gas", reviewStatus: "client-review" },
  {
    id: "accounting-finance",
    name: "Accounting & Finance",
    reviewStatus: "client-review",
  },
  {
    id: "construction-engineering",
    name: "Construction & Engineering",
    reviewStatus: "client-review",
  },
  { id: "healthcare", name: "Healthcare", reviewStatus: "client-review" },
  { id: "e-commerce", name: "E-Commerce", reviewStatus: "client-review" },
  { id: "legal", name: "Legal", reviewStatus: "client-review" },
] satisfies readonly Industry[];
