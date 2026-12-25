import type { Metadata } from "next";
import Image from "next/image";
import { BookOpenCheck, Building2, Laptop, Monitor, Trophy, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionStack } from "@/components/ui/SectionStack";
import { SchoolServiceGrid } from "@/components/sections/home/SchoolsSection";
import { PartnerSchools } from "@/components/sections/home/PartnerSchools";

export const metadata: Metadata = {
  title: "Schools & Institutions",
  description:
    "Robotics equipment, STEAM curriculum integration, teacher training and technical support for schools and institutions in Ghana.",
};

// Draft copy for a page not yet designed in Figma — review before launch.
const steps = [
  { title: "Consultation", text: "We visit or call to understand your learners, timetable, facilities and goals for STEAM." },
  { title: "Tailored plan", text: "We recommend equipment, curriculum units and a training schedule that fits your school." },
  { title: "Setup & training", text: "We install equipment, set up your STEAM space and train your teachers to lead sessions." },
  { title: "Ongoing support", text: "We stay on hand with technical support, new project ideas and progress check-ins." },
];

// From the "Our Products & Services" flyer.
const extras = [
  { icon: Monitor, title: "Robotics & Computer Labs", text: "Design, setup and deployment of complete robotics and computer labs." },
  { icon: BookOpenCheck, title: "STEAM Curriculum", text: "Ready-to-use curriculum for schools and STEAM centres." },
  { icon: Users, title: "School Partnerships", text: "Robotics clubs, STEAM programmes and implementation support." },
  { icon: Building2, title: "STEAM Centre Enhancement", text: "Equipment, curriculum, training and technical support for STEAM centres." },
  { icon: Trophy, title: "International Robotics Competitions", text: "Preparing students to compete in global STEAM competitions.", href: "/competitions" },
  { icon: Laptop, title: "Laptops & Robotics Kits", text: "Institutional supply of Primebook laptops and wholesale robotics kits.", href: "/products" },
];

const outcomes = [
  { value: "Hands-on", label: "Project-based lessons students remember" },
  { value: "Confident", label: "Teachers equipped to lead STEAM sessions" },
  { value: "Future-ready", label: "Learners practising real-world problem solving" },
];

export default function SchoolsPage() {
  return (
    <SectionStack>
      <PageHero
        size="compact"
        image="/images/schools-2.webp"
        imageAlt="Teacher guiding pupils as they program a robot car on laptops"
        imagePosition="center"
        overlay="strong"
        eyebrow="FOR SCHOOLS & INSTITUTIONS"
        title="Build a Stronger STEAM Learning Environment."
        description="Give your students more opportunities to explore technology through practical learning. We support schools and STEAM centres with robotics and computer labs, curriculum, teacher training and technical support."
        actions={
          <>
            <ButtonLink href="#partner" variant="white">
              Partner With Us
            </ButtonLink>
            <ButtonLink href="#how-it-works" variant="outline-white">
              How It Works
            </ButtonLink>
          </>
        }
      />

      <PartnerSchools id="partners" />

      <section className="bg-navy-600 py-20 lg:py-[100px]">
        <div className="container-site grid items-center gap-12 min-[1400px]:grid-cols-[minmax(0,882px)_minmax(0,651px)] min-[1400px]:justify-between">
          <div>
            <SectionHeading
              align="left"
              eyebrow="WHAT WE OFFER"
              title="Everything Your School Needs to Teach STEAM."
              description="Choose a single service or combine them into a complete STEAM programme for your institution."
            />
            <div className="mt-12">
              <SchoolServiceGrid />
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-card md:aspect-[16/9] min-[1400px]:aspect-[651/675]">
            <Image
              src="/images/schools-1.webp"
              alt="Students in teal uniforms building a model house with electronics"
              fill
              sizes="(min-width: 1400px) 651px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-4 lg:py-0">
        <div className="container-site">
          <SectionHeading
            eyebrow="FROM EQUIPMENT TO FULL IMPLEMENTATION"
            title="Build a Sustainable STEAM Programme."
            description="We equip schools and STEAM centres with the technology, curriculum, training and support needed to build STEAM programmes that last."
            tone="dark"
          />
          <ul className="mt-12 grid gap-[20px] sm:grid-cols-2 lg:mt-[60px] lg:gap-[30px] xl:grid-cols-3">
            {extras.map((item) => {
              const Icon = item.icon;
              const body = (
                <>
                  <span className="flex size-[64px] shrink-0 items-center justify-center rounded-full bg-navy-600 text-white">
                    <Icon aria-hidden className="size-7" strokeWidth={1.6} />
                  </span>
                  <span>
                    <span className="block text-[20px] leading-[1.3] font-semibold text-navy-950">{item.title}</span>
                    <span className="mt-2 block text-[16px] leading-[1.5] text-navy-700">{item.text}</span>
                  </span>
                </>
              );
              return (
                <li key={item.title}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="flex h-full gap-[20px] rounded-card bg-tint-blue p-[26px] transition-colors hover:bg-sky"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="flex h-full gap-[20px] rounded-card bg-tint-blue p-[26px]">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-8 bg-navy-950 py-20 lg:py-[116px]">
        <div className="container-site">
          <SectionHeading
            eyebrow="HOW IT WORKS"
            title="A Simple Path to Practical STEAM."
            description="We work alongside your leadership and teachers at every step, so STEAM becomes a lasting part of your school."
          />
          <ol className="mt-14 grid gap-[30px] sm:grid-cols-2 lg:mt-[60px] xl:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-[15px] rounded-card bg-navy-800 p-[26px]">
                <span className="flex size-[84px] items-center justify-center rounded-[20px] bg-navy-600 text-[38px] font-bold">
                  {i + 1}
                </span>
                <h3 className="text-h3">{s.title}</h3>
                <p className="text-[16px] leading-[26px] text-white/85">{s.text}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-[30px] grid gap-[30px] lg:grid-cols-3">
            {outcomes.map((o) => (
              <li key={o.value} className="rounded-card border border-white/15 p-[26px] text-center">
                <p className="text-[26px] font-semibold whitespace-nowrap text-gold lg:text-[32px]">{o.value}</p>
                <p className="mt-2 text-[16px] text-white/85">{o.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div id="partner" className="scroll-mt-8">
        <CtaBanner
          eyebrow="LET'S WORK TOGETHER"
          title="Bring Practical STEAM to Your School."
          description="Book a free consultation and we'll put together a STEAM plan that fits your learners, staff and budget."
          image="/images/teach-electronics.webp"
          imageAlt="Student working on an electronics kit at her desk"
          actions={
            <>
              <ButtonLink href="/contact?enquiry=school" variant="white">
                Book a Consultation
              </ButtonLink>
              <a
                href="tel:+233591972399"
                className="inline-flex h-[60px] min-w-[200px] items-center justify-center rounded-btn border-2 border-white px-7 font-semibold transition-colors hover:bg-white hover:text-navy-950 sm:h-[70px] sm:min-w-[250px]"
              >
                Call 059 197 2399
              </a>
            </>
          }
        />
      </div>
    </SectionStack>
  );
}
