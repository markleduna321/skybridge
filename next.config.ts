import type { NextConfig } from "next";

function bookingFrameSources() {
  const sources = new Set(["https://calendar.google.com"]);
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
  if (bookingUrl) {
    try {
      sources.add(new URL(bookingUrl).origin);
    } catch {
      // Invalid URLs are ignored; the booking modal falls back to direct contacts.
    }
  }
  return [...sources].join(" ");
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  skipTrailingSlashRedirect: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "X-Frame-Options", value: "DENY" },
          ...(process.env.NODE_ENV === "production"
            ? [
                {
                  key: "Content-Security-Policy",
                  value: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; media-src 'self'; frame-src ${bookingFrameSources()}; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`,
                },
              ]
            : []),
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
