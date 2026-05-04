import { LegalPage } from "@/components/layout/legal-page";

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      description="These placeholder terms explain the basic rules for using ClipPilot responsibly and lawfully."
      sections={[
        {
          heading: "Acceptable use",
          body: [
            "You may only upload, process, or export media that you own or have permission to edit and distribute.",
            "You may not use ClipPilot to bypass DRM, paywalls, private access controls, or platform restrictions.",
          ],
          bullets: [
            "No unauthorized downloading of copyrighted material",
            "No private-content scraping or circumvention",
            "No abusive or unlawful processing activity",
          ],
        },
        {
          heading: "Service availability",
          body: [
            "ClipPilot is provided on an as-available basis. Features, limits, and retention windows may evolve as the product matures.",
          ],
        },
      ]}
    />
  );
}
