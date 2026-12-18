import type { Metadata } from "next";
import { site } from "@/content/site";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions">
      <p className="rounded-tile bg-tint-blue p-5 font-medium text-brand-ink">
        Our full terms and conditions are being finalised. For questions about enrolment, payments or services, please
        contact us at <a className="underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>
    </LegalPage>
  );
}
