import type { Metadata } from "next";
import { site } from "@/content/site";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p className="rounded-tile bg-tint-blue p-5 font-medium text-brand-ink">
        Our full privacy policy is being finalised. If you have any questions about how we handle your personal
        information, please contact us at{" "}
        <a className="underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>
    </LegalPage>
  );
}
