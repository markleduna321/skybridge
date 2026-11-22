import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("home presents approved structure without placeholder evidence", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Your Partner in Business Growth" }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("main")
      .getByRole("button", { name: /Book a Discovery Call Now.*Unavailable/ }),
  ).toBeDisabled();
  await expect(page.getByRole("navigation")).toHaveCount(1);
  await expect(page.getByText("1,200+", { exact: true })).toHaveCount(0);
  await expect(page.getByText("4.9/5", { exact: true })).toHaveCount(0);
  await expect(page.getByText("Sarah Johnson")).toHaveCount(0);
  await expect(page.getByText("Michael Chen")).toHaveCount(0);
  await expect(page.locator("main [data-pillar-chip]")).toHaveCount(4);
  const onboardingSection = page.locator("section").filter({
    has: page.getByRole("heading", {
      name: "A clear path from discovery to ongoing support",
    }),
  });
  await expect(onboardingSection.locator("ol > li")).toHaveCount(8);
});

test("mobile navigation opens and exposes one navigation landmark", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await page.waitForLoadState("networkidle");
  const menuButton = page.locator('button[aria-controls="primary-navigation"]');
  await menuButton.click();

  const navigation = page.getByRole("navigation", {
    name: "Primary navigation",
  });
  await expect(navigation).toBeVisible();
  await expect(navigation.getByRole("link", { name: "Home" })).toBeVisible();
  await expect(page.getByRole("navigation")).toHaveCount(1);
  await expect(menuButton).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("button", { name: "Close menu" }).click();
});

test("all documented public routes render", async ({ page }) => {
  const routes = [
    "/",
    "/about",
    "/why-skybridge",
    "/industries",
    "/careers",
    "/contact",
    "/insights",
    "/solutions",
    "/solutions/bpo-services",
    "/solutions/saas-technology",
    "/solutions/eor-workforce",
    "/solutions/business-setup",
  ];

  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
  }
});

test("contact form is disabled and does not accept submissions", async ({
  page,
}) => {
  await page.goto("/contact");

  await expect(
    page.getByRole("form", { name: "Inquiry form preview" }),
  ).toHaveCount(1);
  await expect(page.locator("form input").first()).toBeDisabled();
  await expect(page.locator("form button[type=submit]")).toBeDisabled();
  await expect(
    page.getByText(
      "This is a visual preview only. Online submissions are disabled; no information is collected or sent.",
    ),
  ).toBeVisible();
});

test("EOR page contains its disclaimer and no comparison table", async ({
  page,
}) => {
  await page.goto("/solutions/eor-workforce");

  await expect(
    page.getByText(
      "All Employer of Record and workforce administration services are provided subject to applicable Philippine employment and regulatory requirements.",
    ),
  ).toBeVisible();
  await expect(page.locator("table")).toHaveCount(0);
  await expect(page.getByText("Hire via EOR", { exact: false })).toBeVisible();
});

test("case studies permanently redirect and legal drafts stay private by default", async ({
  request,
}) => {
  const redirect = await request.get("/case-studies", { maxRedirects: 0 });
  expect(redirect.status()).toBe(301);
  expect(redirect.headers().location).toBe("/insights");

  const legalDraft = await request.get("/privacy-policy", {
    maxRedirects: 0,
  });
  expect(legalDraft.status()).toBe(404);
});

test("contact and footer expose the same regional contacts", async ({
  page,
}) => {
  await page.goto("/contact");
  const contacts = [
    "+63 992 970 6092",
    "info@skybridge-bpo.com",
    "+1 858 221 7403",
    "+48 604 551 351",
    "jacek@uhryn.pl",
  ];

  for (const contact of contacts) {
    await expect(page.getByRole("contentinfo").getByText(contact)).toBeVisible();
    await expect(page.getByText(contact, { exact: true }).first()).toBeVisible();
  }
});

test("homepage and contact page have no serious accessibility violations", async ({
  page,
}) => {
  for (const route of ["/", "/contact"]) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    expect(
      results.violations.filter((violation) =>
        ["critical", "serious"].includes(violation.impact ?? ""),
      ),
      `Accessibility violations on ${route}`,
    ).toEqual([]);
  }
});
