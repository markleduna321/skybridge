import type { Industry } from "./types";

export const industries = [
  {
    id: "automotive",
    name: "Automotive",
    support:
      "Inbound customer care, service scheduling, parts catalog administration, warranty verification, dealership lead follow-up, and back-office order processing.",
    reviewStatus: "client-review",
  },
  {
    id: "oil-gas",
    name: "Oil & Gas",
    support:
      "Technical documentation management, procurement and vendor coordination, logistics administration, safety compliance reporting, and finance/engineering back-office support.",
    reviewStatus: "client-review",
  },
  {
    id: "accounting-finance",
    name: "Accounting & Finance",
    support:
      "Bookkeeping assistance, AP/AR reconciliation, audit document preparation, payroll support, and structured monthly financial reporting.",
    reviewStatus: "client-review",
  },
  {
    id: "construction-engineering",
    name: "Construction & Engineering",
    support:
      "Project management coordination, subcontractor communication, document control, quantity estimating support, procurement tracking, and engineering admin.",
    reviewStatus: "client-review",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    support:
      "Patient appointment scheduling, insurance verification assistance, medical record processing, billing support, and multi-channel intake coordination.",
    reviewStatus: "client-review",
  },
  {
    id: "e-commerce",
    name: "E-Commerce",
    support:
      "Omnichannel customer service, order fulfillment tracking, inventory management, returns handling, catalog updates, and digital marketing support.",
    reviewStatus: "client-review",
  },
  {
    id: "legal",
    name: "Legal",
    support:
      "Legal virtual assistance, document indexing and formatting, client intake qualification, case management data entry, research collation, and calendar coordination.",
    reviewStatus: "client-review",
  },
] satisfies readonly Industry[];
