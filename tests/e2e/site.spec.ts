import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("home presents approved structure without placeholder evidence", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Your Partner in Business Growth" }),
  ).toBeVisible();
  await expect(page.locator("[data-hero-scene]")).toHaveCount(1);
  await expect(page.getByRole("navigation")).toHaveCount(1);
  await expect(page.getByText("1,200+", { exact: true })).toHaveCount(0);
  await expect(page.getByText("4.9/5", { exact: true })).toHaveCount(0);
  await expect(page.getByText("Sarah Johnson")).toHaveCount(0);
  await expect(page.getByText("Michael Chen")).toHaveCount(0);
  await expect(page.locator("main [data-pillar-chip]")).toHaveCount(4);
  const onboardingSection = page.locator("section").filter({
    has: page.getByRole("heading", {
      name: "From Discovery Call to Full Operations",
    }),
  });
  await expect(onboardingSection.locator("ol > li")).toHaveCount(8);
});

test("onboarding steps glow in order, hold, and restart without scrolling", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 1000 });
  await page.clock.install({ time: 0 });
  await page.clock.pauseAt(1000);
  await page.goto("/why-skybridge");
  const rail = page.getByRole("list", { name: "The eight steps" });
  const lit = rail.locator("[data-step-dot][data-lit]");
  const scroller = rail.locator("../..");
  const steps = ["01", "02", "03", "04", "05", "06", "07", "08"];
  await rail.scrollIntoViewIfNeeded();
  const start = await scroller.evaluate((element) => ({
    railX: element.scrollLeft,
    pageY: window.scrollY,
  }));
  await expect
    .poll(async () => {
      await page.clock.fastForward(600);
      return lit.allTextContents();
    })
    .toEqual(["01"]);
  await expect(lit.first()).toHaveCSS("background-color", "rgb(29, 78, 216)");
  await expect(lit.first()).toHaveCSS("box-shadow", /rgba\(29, 78, 216, 0\.4\)/);

  await expect
    .poll(async () => {
      await page.clock.fastForward(600);
      return lit.allTextContents();
    })
    .toEqual(["01", "02"]);

  for (let count = 3; count <= steps.length; count++) {
    await page.clock.fastForward(600);
    await expect(lit).toHaveText(steps.slice(0, count));
  }
  await page.clock.runFor(1000);
  await expect(lit).toHaveText(steps);
  await page.clock.runFor(650);
  await expect(lit).toHaveCount(0);
  await page.clock.runFor(550);
  await expect(lit).toHaveText(["01"]);
  expect(
    await scroller.evaluate((element) => ({
      railX: element.scrollLeft,
      pageY: window.scrollY,
    })),
  ).toEqual(start);
  const lastStep = rail.getByRole("listitem").last();
  await lastStep.scrollIntoViewIfNeeded();
  await expect(lastStep).toBeInViewport({ ratio: 0.9 });
  expect(await scroller.evaluate((element) => element.scrollLeft)).toBeGreaterThan(start.railX);
});

test("onboarding keeps the tablet rail static and readable with reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 820, height: 1000 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install({ time: 0 });
  await page.clock.pauseAt(1000);
  await page.goto("/why-skybridge");
  const rail = page.getByRole("list", { name: "The eight steps" });
  await rail.scrollIntoViewIfNeeded();
  await page.clock.runFor(6500);
  await expect(rail.getByRole("listitem")).toHaveCount(8);
  await expect(rail.locator("[data-step-dot][data-lit]")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /animation/i })).toHaveCount(0);
  const scroller = rail.locator("../..");
  expect(await scroller.evaluate((element) => element.scrollLeft)).toBe(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(820);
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

test("industry carousel keeps rotating at a slower speed while hovered", async ({
  page,
}) => {
  await page.goto("/");
  const ring = page.getByRole("list", { name: "Industries", exact: true });
  await ring.scrollIntoViewIfNeeded();
  await page.waitForLoadState("networkidle");
  await page.mouse.move(1, 1);

  const speed = () =>
    ring.evaluate(
      (element) =>
        new Promise<number>((resolve) => {
          const angle = () => {
            const matrix = new DOMMatrix(getComputedStyle(element).transform);
            return (Math.atan2(matrix.m31, matrix.m11) * 180) / Math.PI;
          };
          requestAnimationFrame((start) => {
            const initial = angle();
            const sample = (now: number) => {
              if (now - start < 1000) {
                requestAnimationFrame(sample);
                return;
              }
              const delta = ((angle() - initial + 540) % 360) - 180;
              resolve(Math.abs(delta) / ((now - start) / 1000));
            };
            requestAnimationFrame(sample);
          });
        }),
    );

  const normalSpeed = await speed();
  const stage = ring.locator("../..");
  await stage.hover({ position: { x: 10, y: 10 } });
  const hoveredSpeed = await speed();

  expect(normalSpeed).toBeGreaterThan(4);
  expect(hoveredSpeed).toBeGreaterThan(0.5);
  expect(hoveredSpeed).toBeLessThan(normalSpeed * 0.4);
});

test("individual industry cards spring back after dragging and Explore still works", async ({
  page,
}) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Show Automotive", exact: true }).click();
  const ring = page.getByRole("list", { name: "Industries", exact: true });
  await expect
    .poll(() =>
      ring.evaluate((element) =>
        Math.abs(new DOMMatrix(getComputedStyle(element).transform).m31),
      ),
    )
    .toBeLessThan(0.001);
  const card = ring.locator(":scope > li").first();
  const neighbor = ring.locator(":scope > li").nth(1);
  const neighborTransform = await neighbor.evaluate(
    (element) => element.style.transform,
  );
  await card.getByRole("heading").hover();
  const title = await card.getByRole("heading").boundingBox();
  if (!title) throw new Error("Industry card title is not visible");
  await page.mouse.move(title.x + title.width / 2, title.y + title.height / 2);
  await page.mouse.down();
  await page.mouse.move(
    title.x + title.width / 2 + 95,
    title.y + title.height / 2 - 35,
    { steps: 8 },
  );
  await expect(card).toHaveAttribute("style", /translate3d/);
  expect(await neighbor.evaluate((element) => element.style.transform)).toBe(
    neighborTransform,
  );
  await page.mouse.up();
  await expect(page).toHaveURL("/");
  await expect(card).not.toHaveAttribute("style", /translate3d/, { timeout: 3000 });
  const explore = await card.getByText("Explore", { exact: true }).boundingBox();
  if (!explore) throw new Error("Industry Explore link is not visible");
  await page.mouse.click(explore.x + 25, explore.y + explore.height / 2);
  await expect(page).toHaveURL("/industries#automotive", { timeout: 15_000 });
});

test("repeated desktop industry cards retain working Explore links", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  for (const name of [
    "Legal",
    "E-Commerce",
    "Healthcare",
    "Construction & Engineering",
    "Accounting & Finance",
    "Oil & Gas",
  ]) {
    await page.getByRole("button", { name: `Show ${name}`, exact: true }).click();
  }
  const ring = page.getByRole("list", { name: "Industries", exact: true });
  const repeatedCard = ring.locator(":scope > li").nth(8);
  await repeatedCard.getByText("Explore", { exact: true }).click();
  await expect(page).toHaveURL("/industries#oil-gas", { timeout: 15_000 });
});

test.describe("touch industry cards", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  test("cancelled drags reset with reduced motion and Explore remains tappable", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const ring = page.getByRole("list", { name: "Industries", exact: true });
    const card = ring.locator(":scope > li").first();
    await card.scrollIntoViewIfNeeded();
    const title = await card.getByRole("heading").boundingBox();
    if (!title) throw new Error("Industry card title is not visible");
    const touch = {
      x: title.x + title.width / 2,
      y: title.y + title.height / 2,
    };
    const session = await page.context().newCDPSession(page);
    await session.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [touch],
    });
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: touch.x + 65, y: touch.y }],
    });
    await expect(card).toHaveAttribute("style", /translate3d/);
    await session.send("Input.dispatchTouchEvent", {
      type: "touchCancel",
      touchPoints: [],
    });
    await expect(card).not.toHaveAttribute("style", /translate3d/);
    await expect(page).toHaveURL("/");
    await card.getByText("Explore", { exact: true }).tap();
    await expect(page).toHaveURL("/industries#automotive", { timeout: 15_000 });
    await session.detach();
  });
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

test("careers lists the confirmed launch roles with role-specific email links", async ({
  page,
}) => {
  await page.goto("/careers");

  const roles = [
    "Automotive Quotes Processor",
    "Accounting Virtual Assistant",
    "Executive Assistant",
    "Business Development Representative",
  ];

  for (const role of roles) {
    const roleCard = page.locator("main li").filter({
      has: page.getByRole("heading", { name: role, exact: true }),
    });
    await expect(roleCard).toHaveCount(1);
    await expect(
      roleCard.getByRole("link", { name: "Apply by email" }),
    ).toHaveAttribute(
      "href",
      `mailto:info@skybridge-bpo.com?subject=Application%20-%20${encodeURIComponent(role)}`,
    );
  }
});

test("booking button opens the discovery call dialog", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  await page
    .getByRole("main")
    .getByRole("button", { name: "Book a Discovery Call Now" })
    .first()
    .click();
  const dialog = page.getByRole("dialog", {
    name: "Let's talk about your goals",
  });
  await expect(dialog).toBeVisible();
  const configuredBookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
  if (
    configuredBookingUrl &&
    configuredBookingUrl !== "https://calendar.google.com/calendar/u/0/r"
  ) {
    await expect(dialog.locator("iframe")).toHaveAttribute(
      "src",
      configuredBookingUrl,
    );
  } else {
    await expect(dialog.locator("iframe")).toHaveCount(0);
    await expect(
      dialog.getByRole("link", { name: "Open Google Calendar" }),
    ).toHaveAttribute("href", "https://calendar.google.com/calendar/u/0/r");
  }
  await dialog.getByRole("button", { name: "Close booking dialog" }).click();
  await expect(dialog).toBeHidden();
});

test("contact form validates required fields before sending", async ({
  page,
}) => {
  await page.goto("/contact");
  await page.waitForLoadState("networkidle");

  const form = page.getByRole("form", { name: "Inquiry form" });
  await expect(form).toHaveCount(1);
  await form.getByRole("button", { name: "Send inquiry" }).click();
  await expect(form.getByText("Please enter your full name.")).toBeVisible();
  await expect(form.getByLabel(/Full name/)).toBeFocused();

  await form.getByLabel(/Business email/).fill("not-an-email");
  await form.getByRole("button", { name: "Send inquiry" }).click();
  await expect(
    form.getByText("Please enter a valid email address."),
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

test("public pages have no serious accessibility violations", async ({
  page,
}) => {
  for (const route of [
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
  ]) {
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
