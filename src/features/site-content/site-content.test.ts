import { describe, expect, it } from "vitest";
import { industries } from "./industries";
import { onboardingSteps } from "./onboarding";
import { siteConfig } from "./site-config";
import { solutions } from "./solutions";

describe("site content", () => {
  it("contains four pillars and the 25 documented service categories", () => {
    expect(solutions).toHaveLength(4);
    expect(solutions.map((solution) => solution.categories.length)).toEqual([
      7, 6, 6, 6,
    ]);
    expect(
      new Set(
        solutions.flatMap((solution) =>
          solution.categories.map((category) => category.id),
        ),
      ).size,
    ).toBe(25);
  });

  it("contains the seven requested industries and eight ordered onboarding steps", () => {
    expect(industries.map((industry) => industry.name)).toEqual([
      "Automotive",
      "Oil & Gas",
      "Accounting & Finance",
      "Construction & Engineering",
      "Healthcare",
      "E-Commerce",
      "Legal",
    ]);
    expect(onboardingSteps.map((step) => step.number)).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
    ]);
  });

  it("routes booking and inquiries through configured channels and keeps unverified evidence gated", () => {
    const configuredBookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
    expect(siteConfig.booking.url).toBe(
      configuredBookingUrl || "https://calendar.google.com/calendar/u/0/r",
    );
    expect(siteConfig.booking.embedCalendar).toBe(
      Boolean(
        configuredBookingUrl &&
          configuredBookingUrl !== "https://calendar.google.com/calendar/u/0/r",
      ),
    );
    expect(siteConfig.inquiryForm).toEqual({
      recipient: "info@skybridge-bpo.com",
      delivery: "mailto",
    });
    expect(siteConfig.careers.roles.map((role) => role.title)).toEqual([
      "Automotive Quotes Processor",
      "Accounting Virtual Assistant",
      "Executive Assistant",
      "Business Development Representative",
    ]);
    expect(siteConfig.socials).toEqual([
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/skybridge-bpo-solutions/posts/?feedView=all",
      },
    ]);
    expect(siteConfig.showTestimonials).toBe(false);
    expect(siteConfig.contentReviewRequired).toBe(true);
  });

  it("gives every pillar FAQs and every product a description", () => {
    for (const solution of solutions) {
      expect(solution.faqs.length).toBeGreaterThan(0);
      for (const product of solution.products ?? []) {
        expect(product.description.length).toBeGreaterThan(0);
      }
    }
  });

  it("does not expose internal product names in public solution data", () => {
    const publicContent = JSON.stringify(solutions).toLowerCase();
    for (const internalName of ["asur", "timesync", "diskobre", "caleho"]) {
      expect(publicContent).not.toContain(internalName);
    }
  });

  it("includes the required EOR regulatory disclaimer", () => {
    const eor = solutions.find((solution) => solution.id === "eor-workforce");
    expect(eor?.regulatoryDisclaimer).toBe(
      "All Employer of Record and workforce administration services are provided subject to applicable Philippine employment and regulatory requirements.",
    );
  });
});
