import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "../features/site-content/marketing-tokens.css";
import { BookingModal } from "./_components/booking-modal";
import { SiteFooter } from "./_components/site-footer";
import { SiteNav } from "./_components/site-nav";
import { siteConfig } from "@/features/site-content/site-config";

const headingFont = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const bodyFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const monoFont = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  preload: false,
});

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.brand.legalName,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://skybridge-bpo.com",
  email: siteConfig.contacts.find((contact) => contact.region === "Philippines")
    ?.email,
  telephone: siteConfig.contacts.find(
    (contact) => contact.region === "Philippines",
  )?.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Carlos City",
    addressRegion: "Negros Occidental",
    postalCode: "6127",
    addressCountry: "PH",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://skybridge-bpo.com",
  ),
  title: {
    default: "SkyBridge | Your Partner in Business Growth",
    template: "%s | SkyBridge",
  },
  description:
    "SkyBridge brings together people, technology, and operational expertise for business growth.",
  openGraph: {
    type: "website",
    siteName: "SkyBridge Business Solutions",
    title: "SkyBridge | Your Partner in Business Growth",
    description:
      "People, technology, and operational expertise for business growth.",
  },
  robots: {
    index: process.env.ALLOW_INDEXING === "true",
    follow: process.env.ALLOW_INDEXING === "true",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body
        className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable} marketing-theme flex min-h-full flex-col`}
      >
        <SiteNav />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <BookingModal />
      </body>
    </html>
  );
}
