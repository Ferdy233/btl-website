import type { Metadata } from "next";
import { Suspense } from "react";
import { programmes, saturdaySessions } from "@/content/programs";
import { EnquiryForm, type Field } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/ui/PageHero";
import { SectionStack } from "@/components/ui/SectionStack";

export const metadata: Metadata = {
  title: "Enroll Now",
  description: "Enrol your child in a Bonwire Tech Lab STEAM programme or Saturday class.",
};

const fields: Field[] = [
  { name: "parentName", label: "Parent / guardian name", type: "text", required: true, half: true, autoComplete: "name" },
  { name: "phone", label: "Phone number", type: "tel", required: true, half: true, autoComplete: "tel" },
  { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email" },
  { name: "childName", label: "Child's name", type: "text", required: true, half: true },
  { name: "childAge", label: "Child's age", type: "number", required: true, half: true },
  {
    name: "programme",
    label: "Programme of interest",
    type: "select",
    required: true,
    half: true,
    options: [
      { value: "saturday-classes", label: "Saturday STEAM Classes" },
      ...programmes.map((p) => ({ value: p.slug, label: p.title })),
      { value: "not-sure", label: "Not sure yet — please advise" },
    ],
  },
  {
    name: "session",
    label: "Preferred session",
    type: "select",
    half: true,
    options: [
      ...saturdaySessions.map((s) => ({ value: `Saturday ${s.label}`, label: `Saturday ${s.label.toLowerCase()} (${s.time})` })),
      { value: "Midweek after-school", label: "Midweek after-school (with homework support)" },
      { value: "Online", label: "Online sessions" },
    ],
  },
  { name: "notes", label: "Anything we should know?", type: "textarea", placeholder: "Interests, prior experience, questions…" },
];

export default function EnrollPage() {
  return (
    <SectionStack>
      <PageHero
        size="compact"
        image="/images/child-building-robot.webp"
        imageAlt="Boy assembling a robot in a STEAM classroom"
        imagePosition="center"
        overlay="strong"
        eyebrow="ENROL YOUR CHILD"
        title="Start Your Child's Tech Journey."
        description="Fill in the form below and our team will contact you to confirm a place, answer your questions and share everything you need for the first class."
      />
      <section className="bg-cream py-20 text-navy-950 lg:py-[100px]">
        <div className="container-site">
          <div className="mx-auto max-w-[1000px] rounded-card bg-white p-6 shadow-card sm:p-10">
            <h2 className="text-h2">Enrolment Form</h2>
            <p className="mt-3 mb-8 text-[16px] text-navy-950/75">Fields marked * are required.</p>
            <Suspense>
              <EnquiryForm
                fields={fields}
                subject="Enrolment request"
                submitLabel="Submit Enrolment"
                prefillParam={{ param: "programme", field: "programme" }}
              />
            </Suspense>
          </div>
        </div>
      </section>
    </SectionStack>
  );
}
