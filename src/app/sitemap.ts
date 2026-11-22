import type { MetadataRoute } from "next";

const routes = [
  "/",
  "/about",
  "/solutions",
  "/solutions/bpo-services",
  "/solutions/saas-technology",
  "/solutions/eor-workforce",
  "/solutions/business-setup",
  "/industries",
  "/why-skybridge",
  "/careers",
  "/contact",
  "/insights",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://skybridge-bpo.com";
  const entries = process.env.LEGAL_PAGES_APPROVED === "true"
    ? [...routes, "/privacy-policy", "/terms-of-service"]
    : routes;

  return entries.map((route) => ({
    url: new URL(route, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
