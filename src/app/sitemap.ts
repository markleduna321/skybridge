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
  "/privacy-policy",
  "/terms-of-service",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://skybridge-bpo.com";
  return routes.map((route) => ({
    url: new URL(route, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
