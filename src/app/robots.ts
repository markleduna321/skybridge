import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const indexingEnabled =
    process.env.ALLOW_INDEXING === "true";
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://skybridge-bpo.com";

  return {
    rules: {
      userAgent: "*",
      allow: indexingEnabled ? "/" : undefined,
      disallow: indexingEnabled ? undefined : "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
