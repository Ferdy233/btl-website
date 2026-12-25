import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "@/content/site";
import { EnquiryForm, type Field } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionStack } from "@/components/ui/SectionStack";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Bonwire Tech Lab about programmes, school partnerships, products or technology projects.",
};

const fields: Field[] = [
  { name: "name", label: "Full name", type: "text", required: true, half: true, autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", required: true, half: true, autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", half: true, autoComplete: "tel" },
  {
    name: "enquiry",
    label: "What can we help with?",
    type: "select",
    required: true,
    half: true,
    options: [
      { value: "programmes", label: "Programmes & Saturday classes" },
      { value: "school", label: "School partnership" },
      { value: "products", label: "Products & kits" },
      { value: "tech", label: "Technology solutions" },
      { value: "competitions", label: "International competitions" },
      { value: "other", label: "Something else" },
    ],
  },
  { name: "message", label: "Message", type: "textarea", required: true, placeholder: "Tell us a little about what you need…" },
];

// Draft FAQ — confirm answers before launch.
const faqs = [
  {
    q: "What ages do your programmes cover?",
    a: "Our learning pathways cover ages 6–18: Little Explorers (6–8), Robotics Lab (9–12) and Future Innovators (13–18).",
  },
  {
    q: "When are Saturday classes held?",
    a: "Every Saturday, with a morning session from 9:00 AM to 12:00 PM and an afternoon session from 1:00 PM to 5:00 PM.",
  },
  {
    q: "Do you run sessions on weekdays or online?",
    a: "Yes. Alongside our weekend sessions we run midweek after-school sessions with homework support, and online sessions are available too.",
  },
  {
    q: "Do you sell laptops?",
    a: "Yes. We supply Primebook 2 laptops (Neo, Pro and Max) to individuals and institutions, each with a 1-year warranty.",
  },
  {
    q: "Does my child need any experience?",
    a: "No. Beginners are welcome — we place every learner in a pathway that matches their age and experience.",
  },
  {
    q: "Can you come to our school?",
    a: "Yes. We partner with schools to set up STEAM spaces, supply equipment, train teachers and run sessions on site.",
  },
];

const contactCards = [
  { icon: MapPin, label: "Visit us", value: `${site.contact.address}
${site.contact.landmark}` },
  { icon: Phone, label: "Call us", value: site.contact.phone, href: site.contact.phoneHref },
  { icon: MessageCircle, label: "WhatsApp us", value: site.contact.phone, href: site.contact.whatsappHref },
  { icon: Mail, label: "Email us", value: site.contact.email, href: `mailto:${site.contact.email}` },
  { icon: Clock, label: "Saturday classes", value: "9:00 AM – 12:00 PM\n1:00 PM – 5:00 PM" },
];

export default function ContactPage() {
  return (
    <SectionStack>
      <PageHero
        size="compact"
        image="/images/cta-child.webp"
        imageAlt="Smiling child playing with an educational robot"
        imagePosition="70% center"
        overlay="strong"
        eyebrow="CONTACT US"
        title="Let's Start a Conversation."
        description="Whether you're a parent, a school or an organisation, we'd love to hear from you. Send us a message and our team will get back to you shortly."
      />

      <section className="bg-cream py-20 text-navy-950 lg:py-[100px]">
        <div className="container-site grid grid-cols-[minmax(0,1fr)] gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,400px)] xl:gap-[50px] min-[1400px]:grid-cols-[minmax(0,1fr)_minmax(0,520px)] min-[1400px]:gap-[60px]">
          <div className="rounded-card bg-white p-6 shadow-card sm:p-10">
            <h2 className="text-h2 text-navy-950">Send Us a Message</h2>
            <p className="mt-3 mb-8 text-[16px] text-navy-950/75">Fields marked * are required.</p>
            <Suspense>
              <EnquiryForm
                fields={fields}
                subject="Website enquiry"
                submitLabel="Send Message"
                prefillParam={{ param: "enquiry", field: "enquiry" }}
              />
            </Suspense>
          </div>

          <ul className="grid content-start gap-[20px] md:grid-cols-2 xl:grid-cols-1">
            {contactCards.map((c) => {
              const Icon = c.icon;
              const content = (
                <>
                  <span className="flex size-[64px] shrink-0 items-center justify-center rounded-full bg-navy-600 text-white">
                    <Icon aria-hidden className="size-7" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] font-semibold text-navy-700">{c.label}</span>
                    <span className="block text-[16px] font-semibold whitespace-pre-line [overflow-wrap:anywhere] xl:text-[18px]">{c.value}</span>
                  </span>
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a href={c.href} className="flex items-center gap-5 rounded-card bg-sky p-5 transition-transform hover:-translate-y-0.5">
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-5 rounded-card bg-sky p-5">{content}</div>
                  )}
                </li>
              );
            })}
            <li className="overflow-hidden rounded-card">
              <iframe
                title="Map showing Spintex Road, Accra"
                src="https://www.google.com/maps?q=Spintex+Road+Rainbow+Accra+Ghana&output=embed"
                className="h-[280px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </li>
          </ul>
        </div>
      </section>

      <section id="faq" className="scroll-mt-8 bg-navy-950 py-20 lg:py-[100px]">
        <div className="container-site">
          <SectionHeading
            eyebrow="HELP CENTER"
            title="Frequently Asked Questions"
            description="Quick answers to the questions we hear most often. Can't find what you need? Send us a message."
          />
          <div className="mx-auto mt-12 flex max-w-[900px] flex-col gap-4">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-card bg-navy-800 p-6 open:bg-navy-700">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-semibold">
                  {f.q}
                  <span aria-hidden className="text-[24px] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-[16px] leading-[26px] text-white/85">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SectionStack>
  );
}
