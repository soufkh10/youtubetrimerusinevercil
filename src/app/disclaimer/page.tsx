import { LegalPage } from "@/components/layout/legal-page";

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      description="ClipPilot is a clipping utility, not a rights-clearing service or legal advisor."
      sections={[
        {
          heading: "Rights responsibility",
          body: [
            "Users are solely responsible for ensuring they own the media they process or have permission to create derivative clips.",
            "The rights confirmation checkbox is a required acknowledgement, not a substitute for legal review.",
          ],
        },
        {
          heading: "Platform compatibility",
          body: [
            "Support for direct media URLs depends on server accessibility and content-type validation. Public YouTube videos may be previewed through official embed methods, but not exported through this application.",
          ],
        },
      ]}
    />
  );
}
