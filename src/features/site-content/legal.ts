// Approved by Cielo Cupta on November 28, 2026 ("Approved as written").
// Copy must stay verbatim; route any wording changes back through client approval.

export type LegalBlock =
  | { type: "p"; text: string; lead?: string }
  | { type: "list"; items: readonly { text: string; lead?: string }[] };

export type LegalSection = {
  id: string;
  title: string;
  blocks: readonly LegalBlock[];
};

export type LegalDocument = {
  title: string;
  description: string;
  effectiveDate: string;
  details: readonly { label: string; value: string }[];
  sections: readonly LegalSection[];
};

// The approved document leaves the effective date as a placeholder ("Effective upon launch").
export const legalEffectiveDate = "November 28, 2026";

const p = (text: string, lead?: string): LegalBlock => ({ type: "p", text, lead });
const list = (...items: (string | [lead: string, text: string])[]): LegalBlock => ({
  type: "list",
  items: items.map((item) =>
    typeof item === "string" ? { text: item } : { lead: item[0], text: item[1] },
  ),
});

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  description:
    "How SkyBridge Business Solutions collects, uses, stores, and safeguards personal information.",
  effectiveDate: legalEffectiveDate,
  details: [
    { label: "Entity", value: "SkyBridge Business Solutions" },
    { label: "Website", value: "https://skybridge-bpo.com" },
    { label: "Headquarters", value: "San Carlos City, Negros Occidental, 6127 Philippines" },
    { label: "Contact Email", value: "info@skybridge-bpo.com" },
  ],
  sections: [
    {
      id: "introduction",
      title: "1. Introduction & Scope",
      blocks: [
        p(
          'SkyBridge Business Solutions ("SkyBridge," "we," "our," or "us") respects your privacy and is committed to protecting personal data in accordance with the Philippine Data Privacy Act of 2012 (Republic Act No. 10173) and applicable international data protection standards (including GDPR principles for visitors from the European Union and United Kingdom). This Privacy Policy explains how we collect, use, store, and safeguard personal information when you visit https://skybridge-bpo.com, book a discovery call, submit a business inquiry, or apply for a job through our Careers page.',
        ),
      ],
    },
    {
      id: "information-we-collect",
      title: "2. Information We Collect",
      blocks: [],
    },
    {
      id: "business-inquiries",
      title: "2.1 Business Inquiries & Discovery Call Bookings",
      blocks: [
        p(
          'When you submit our Contact / Inquiry form or book a call via our "Book a Discovery Call Now" or "Book a Demo" scheduling tools, we collect:',
        ),
        list(
          "Full Name and Business Email Address",
          "Company Name and Selected Solution Pillar (BPO Services, SaaS & Technology Solutions, EOR & Workforce Solutions, or Business Setup & Operational Development)",
          "Project details or messages you voluntarily provide",
          "Appointment booking details submitted through Google Calendar",
        ),
      ],
    },
    {
      id: "careers-data",
      title: "2.2 Careers & Job Applicant Data (/careers)",
      blocks: [
        p(
          "When you apply for an open role through our Careers page, we collect the following personal and professional information:",
        ),
        list(
          ["Identity & Contact Details:", "Full Name, Email Address, and Mobile/Phone Number"],
          [
            "Application & Qualification Details:",
            "Position Applied For, Years of Experience, LinkedIn or Portfolio URL (if provided), and your Cover Note",
          ],
          ["Uploaded Documents:", "Resume / Curriculum Vitae (CV) files (PDF or DOCX format, up to 5 MB)"],
          ["Consent Record:", "Confirmation that you have read and agreed to this Privacy Policy"],
        ),
        p(
          "Applicant submissions are securely transmitted to and stored within SkyBridge's internal HR and recruitment management system strictly for evaluating your suitability for the role you applied for, communicating interview updates, conducting recruitment screening, and—unless you opt out—considering you for future suitable openings at SkyBridge Business Solutions. We ask that you do not include unnecessary sensitive personal information (such as government ID numbers or medical records) in your initial resume upload.",
          "How Careers Data Is Processed:",
        ),
      ],
    },
    {
      id: "technical-data",
      title: "2.3 Technical, Security & Analytics Data",
      blocks: [
        p(
          "To keep our website secure and measure performance, we may automatically collect limited technical data such as IP address, browser type, device type, pages visited, and interaction events via Google Analytics (GA4), as well as automated bot-prevention verification signals via Cloudflare Turnstile on our public forms.",
        ),
      ],
    },
    {
      id: "how-we-use",
      title: "3. How We Use Your Information",
      blocks: [
        p("We use collected personal information strictly to:"),
        list(
          "Respond to business inquiries, prepare tailored proposals, and conduct discovery calls or demos",
          "Process job applications, evaluate candidates, schedule interviews, and manage our recruitment pipeline",
          "Protect our website and forms from spam, abuse, and unauthorized access",
          "Improve website performance, content relevance, and user experience",
          "Comply with applicable legal, regulatory, and statutory obligations",
        ),
        p("We never sell, rent, or trade your personal information or job applicant data to third parties."),
      ],
    },
    {
      id: "data-retention",
      title: "4. Data Retention (24-Month Policy)",
      blocks: [
        list(
          [
            "Careers & Job Applicant Data:",
            "Resumes/CVs and application records submitted through our Careers page are retained for up to 24 months from the date of submission so we may consider you for current and future matching opportunities. If you are hired, relevant records transfer to your employee personnel file under our internal HR policies. After 24 months (or earlier upon your written deletion request), applicant records are securely deleted or anonymized.",
          ],
          [
            "Business Inquiries & Contact Records:",
            "Contact form submissions and related correspondence are retained for up to 24 months from our last interaction, or longer where required to fulfill an active client engagement or legal obligation.",
          ],
        ),
      ],
    },
    {
      id: "third-parties",
      title: "5. Third-Party Service Providers & Cross-Border Transfers",
      blocks: [
        p(
          "We rely on trusted infrastructure providers to operate our website and recruitment workflow—including web hosting, transactional email delivery, Google Calendar scheduling, internal HR/recruitment software, anti-spam security (Cloudflare Turnstile), and website analytics (Google Analytics). Because SkyBridge serves clients across the Philippines, United States, Europe, and Australia, data may be processed on secure servers outside your home jurisdiction under appropriate contractual and technical safeguards.",
        ),
      ],
    },
    {
      id: "data-security",
      title: "6. Data Security",
      blocks: [
        p(
          "We implement reasonable administrative, technical, and physical safeguards to protect personal data—including HTTPS/TLS encryption in transit, strict file-type and file-size validation on resume uploads, anti-spam and rate-limiting controls, and role-based access restrictions so only authorized SkyBridge personnel can access inquiry and recruitment records.",
        ),
      ],
    },
    {
      id: "privacy-rights",
      title: "7. Your Privacy Rights",
      blocks: [
        p(
          "Under the Philippine Data Privacy Act of 2012 (RA 10173) and applicable international privacy laws, you have the right to:",
        ),
        list(
          "Be informed about how your personal data is collected and processed",
          "Request access to a copy of the personal data we hold about you",
          "Request correction or updating of inaccurate or incomplete information",
          "Withdraw consent or request deletion/erasure of your data (including removing your resume/CV before the 24-month retention period ends)",
          "Object to processing or lodge a complaint with the Philippine National Privacy Commission (NPC) or your local supervisory authority",
        ),
        p('To exercise any of these rights, email info@skybridge-bpo.com with the subject line "Privacy Request".'),
      ],
    },
    {
      id: "updates-contact",
      title: "8. Updates to This Policy & Contact Us",
      blocks: [
        p(
          "We may update this Privacy Policy periodically to reflect operational or legal changes. Any updates will be posted on this page with a revised effective date.",
        ),
        p(
          "SkyBridge Business Solutions — San Carlos City, Negros Occidental, 6127 Philippines | Email: info@skybridge-bpo.com | Phone: +63 992 970 6092",
          "Data Privacy Contact:",
        ),
      ],
    },
  ],
};

export const termsOfService: LegalDocument = {
  title: "Terms of Service",
  description: "The terms that apply when you access or use the SkyBridge Business Solutions website.",
  effectiveDate: legalEffectiveDate,
  details: [{ label: "Entity", value: "SkyBridge Business Solutions (https://skybridge-bpo.com)" }],
  sections: [
    {
      id: "acceptance",
      title: "1. Acceptance of Terms",
      blocks: [
        p(
          'By accessing or using https://skybridge-bpo.com (the "Website"), you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree with these terms, please discontinue use of the Website.',
        ),
      ],
    },
    {
      id: "website-purpose",
      title: "2. Website Purpose & Scope of Services",
      blocks: [
        p(
          "This Website provides general information about SkyBridge Business Solutions' four core service pillars—BPO Services, SaaS & Technology Solutions, Employer of Record (EOR) & Workforce Solutions, and Business Setup & Operational Development—as well as consultation booking and career application tools. Content on this Website is for informational purposes only and does not constitute a binding offer, legal advice, or tax advice. Any commercial engagement with SkyBridge is governed exclusively by a separate written Master Services Agreement (MSA) or Statement of Work (SOW) signed by both parties.",
        ),
      ],
    },
    {
      id: "eor-notice",
      title: "3. Employer of Record (EOR) & Regulatory Notice",
      blocks: [
        p(
          "All Employer of Record and workforce administration services are provided subject to applicable Philippine employment and regulatory requirements (including SSS, PhilHealth, Pag-IBIG, BIR, and DOLE regulations).",
        ),
      ],
    },
    {
      id: "careers-applications",
      title: "4. Careers Applications & Candidate Representations",
      blocks: [
        p("When you submit an application or upload a resume/CV through /careers:"),
        list(
          "You represent and warrant that all information and documents submitted are true, accurate, and belong to you.",
          "Submitting an application does not create an employment relationship, agency relationship, or guarantee of an interview or job offer.",
          "SkyBridge reserves the right to modify, pause, or close any open job listing at any time without notice.",
        ),
      ],
    },
    {
      id: "intellectual-property",
      title: "5. Intellectual Property",
      blocks: [
        p(
          "All trademarks, logos (including the SkyBridge and SkyBridge Business Solutions names and marks), website copy, visual designs, 3D graphics, and software previews displayed on this Website are the property of SkyBridge Business Solutions or its licensors and are protected by applicable intellectual property laws. You may not copy, reproduce, redistribute, or commercially exploit any portion of the Website without our prior written consent.",
        ),
      ],
    },
    {
      id: "acceptable-use",
      title: "6. Acceptable Use",
      blocks: [
        p("You agree not to:"),
        list(
          "Submit false, misleading, or spam inquiries or job applications",
          "Upload malicious files, viruses, or oversized/unsupported attachments to our forms",
          "Attempt to scrape, reverse-engineer, disrupt, or bypass security controls on the Website",
        ),
      ],
    },
    {
      id: "third-party-services",
      title: "7. Third-Party Services & Links",
      blocks: [
        p(
          "The Website may embed or link to third-party services (such as Google Calendar appointment scheduling or LinkedIn). SkyBridge is not responsible for the availability, content, or privacy practices of external third-party websites.",
        ),
      ],
    },
    {
      id: "disclaimer-liability",
      title: "8. Disclaimer of Warranties & Limitation of Liability",
      blocks: [
        p(
          'The Website is provided on an "as is" and "as available" basis without warranties of any kind, express or implied. To the fullest extent permitted by law, SkyBridge Business Solutions shall not be liable for any indirect, incidental, consequential, or punitive damages arising out of your access to or inability to use the Website.',
        ),
      ],
    },
    {
      id: "governing-law",
      title: "9. Governing Law & Contact",
      blocks: [
        p(
          "These Terms of Service are governed by and construed in accordance with the laws of the Republic of the Philippines, without regard to conflict-of-law principles. For questions regarding these Terms, contact us at info@skybridge-bpo.com.",
        ),
      ],
    },
  ],
};
