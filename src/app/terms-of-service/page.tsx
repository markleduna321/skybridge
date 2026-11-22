import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentSection, PageHero } from "../_components/page-components";

export const metadata: Metadata = {
  title: "Terms of Service (Draft)",
  description: "Private review draft for the SkyBridge terms of service.",
  robots: { index: false, follow: false },
};

export default function TermsOfServicePage() {
  if (
    process.env.LEGAL_DRAFT_PREVIEW !== "true" &&
    process.env.LEGAL_PAGES_APPROVED !== "true"
  ) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow="Legal draft · not approved for use"
        title="Terms of Service"
        description="This outline is for review only. It is not a complete agreement or legal advice."
      />
      <ContentSection>
        <div className="max-w-3xl">
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm leading-6 text-slate-800">
            Do not publish or rely on this draft until SkyBridge and its legal
            reviewer approve the terms and the legal entity details.
          </div>
          <h2 className="mt-8 text-xl font-semibold text-(--marketing-brand-navy)">
            Items for SkyBridge to complete
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-6">
            <li>Confirm the contracting entity and contact details.</li>
            <li>Define services, ordering, fees, payment, and change procedures.</li>
            <li>Review confidentiality, intellectual property, and acceptable use.</li>
            <li>Define support, service levels, suspension, and termination terms.</li>
            <li>Confirm governing law, dispute handling, and liability wording.</li>
            <li>Review the separate EOR regulatory disclaimer with counsel.</li>
          </ul>
        </div>
      </ContentSection>
    </>
  );
}
