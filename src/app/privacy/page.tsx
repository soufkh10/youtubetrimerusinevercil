import { LegalPage } from "@/components/layout/legal-page";

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="This placeholder privacy policy outlines how ClipPilot handles account data, job metadata, and uploaded media."
      sections={[
        {
          heading: "Information we collect",
          body: [
            "We collect account information you provide directly, such as your email address, display name, and encrypted password credentials.",
            "We also collect operational metadata related to trim jobs, including source details, timestamps, status changes, and storage object references.",
          ],
          bullets: [
            "Account and authentication details",
            "Job and usage analytics",
            "Billing-related identifiers from Stripe",
          ],
        },
        {
          heading: "Media handling",
          body: [
            "Uploaded files and exported clips are stored through the configured object storage provider rather than on the frontend host’s local filesystem.",
            "Retention periods depend on your plan and may be adjusted to meet legal, operational, or abuse-prevention requirements.",
          ],
        },
      ]}
    />
  );
}
