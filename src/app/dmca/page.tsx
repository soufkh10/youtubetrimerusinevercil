import { LegalPage } from "@/components/layout/legal-page";

export default function DmcaPage() {
  return (
    <LegalPage
      title="DMCA / Contact"
      description="Use this placeholder page to publish takedown, counter-notice, and support contact details."
      sections={[
        {
          heading: "DMCA notices",
          body: [
            "If you believe material processed through ClipPilot infringes your rights, send a detailed notice that includes the allegedly infringing material, your contact information, and a good-faith statement.",
          ],
        },
        {
          heading: "Support contact",
          body: [
            "Placeholder contact: legal@clippilot.app",
            "Placeholder mailing address: ClipPilot Legal, 100 Harbor Street, Suite 400, San Francisco, CA 94107",
          ],
        },
      ]}
    />
  );
}
