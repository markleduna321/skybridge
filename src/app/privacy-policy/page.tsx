import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentSection, PageHero } from "../_components/page-components";

export const metadata: Metadata = {
  title: "Privacy Policy (Draft)",
  description: "Private review draft for the SkyBridge privacy policy.",
  robots: { index: false, follow: false },
};

export default function PrivacyPolicyPage() {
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
        title="Privacy Policy"
        description="This outline is provided for SkyBridge review only. It is not a complete privacy notice or legal advice."
      />
      <ContentSection>
        <div className="prose max-w-3xl">
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm leading-6 text-slate-800">
            Do not publish this draft until SkyBridge and its legal reviewer
            confirm all data flows, responsible entities, service providers,
            retention periods, and applicable requirements.
          </div>
          <h2 className="mt-8 text-xl font-semibold text-(--marketing-brand-navy)">
            Items for SkyBridge to complete
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-6">
            <li>Confirm the legal entity name, address, and privacy contact.</li>
            <li>Describe personal data collected and the purposes for each use.</li>
            <li>Identify processors, hosting locations, and any cross-border transfers.</li>
            <li>
              Confirm the requested 24-month retention period for inquiries and
              applicant CVs, and document deletion practices.
            </li>
            <li>Confirm data-subject request handling and applicable legal bases.</li>
            <li>Review consent wording before enabling forms or analytics.</li>
          </ul>
          <p className="mt-6 text-sm leading-6">
            Current implementation status: the inquiry form validates input in
            the browser and opens the visitor&apos;s own email app addressed to
            info@skybridge-bpo.com (no data is stored by the website). Career
            CVs are sent by email, and analytics are not enabled. Update this
            statement if the implementation changes.
          </p>
        </div>
      </ContentSection>
    </>
  );
}
