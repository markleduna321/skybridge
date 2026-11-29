import type { Metadata } from "next";
import { termsOfService } from "@/features/site-content/legal";
import { LegalDocumentPage } from "../_components/legal-document";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of the SkyBridge Business Solutions website, governed by the laws of the Republic of the Philippines.",
};

export default function TermsOfServicePage() {
  return <LegalDocumentPage document={termsOfService} />;
}