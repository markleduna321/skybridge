import type { Metadata } from "next";
import { privacyPolicy } from "@/features/site-content/legal";
import { LegalDocumentPage } from "../_components/legal-document";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How SkyBridge Business Solutions collects, uses, and protects personal data under the Philippine Data Privacy Act (RA 10173), with GDPR-aligned notices.",
};

export default function PrivacyPolicyPage() {
  return <LegalDocumentPage document={privacyPolicy} />;
}