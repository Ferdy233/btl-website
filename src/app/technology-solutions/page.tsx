import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionStack } from "@/components/ui/SectionStack";
import { TechSolutionGrid } from "@/components/sections/home/TechSolutionsSection";

export const metadata: Metadata = {
  title: "Technology Solutions",
  description:
    "Websites, mobile apps, custom software, system integrations, hosting and IT support for businesses and institutions in Ghana.",
};

// Draft copy for a page not yet designed in Figma — review before launch.
const process = [
  { title: "Discover", text: "We learn how your organisation works, who you serve and what success looks like." },
  { title: "Design", text: "We map out the solution and design clear, user-friendly screens before we build." },
  { title: "Develop", text: "We build in short cycles, sharing progress so you can give feedback early and often." },
  { title: "Launch & Support", text: "We deploy, train your team and keep your systems secure, updated and running well." },
];

const sectors = ["Schools & universities", "Small & growing businesses", "NGOs & foundations", "Churches & community groups", "Healthcare providers", "Government & public bodies"];

export default function TechnologySolutionsPage() {
  return (
    <SectionStack>
      <PageHero
        size="compact"
        image="/images/professional-laptop.webp"
        imageAlt="Team of professionals collaborating around laptops"
        imagePosition="center"
        overlay="strong"
        eyebrow="TECHNOLOGY SOLUTIONS"
        title="Technology Solutions That Move Your Ideas Forward."
        description="From business websites to custom software and digital platforms, we design and develop technology that helps organisations work smarter, connect with their audiences and bring their ideas to life."
        actions={
          <>
            <ButtonLink href="/contact?enquiry=tech" variant="white">
              Start a Project
            </ButtonLink>
            <ButtonLink href="#services" variant="outline-white">
              Our Services
            </ButtonLink>
          </>
        }
      />

      <section id="services" className="scroll-mt-8 bg-navy-700 py-20 lg:py-[125px]">
        <div className="container-site">
          <SectionHeading
            eyebrow="WHAT WE BUILD"
            title="Digital Solutions Built Around You."
            description="Whether you need a new website or a complete system, we combine creativity and technical expertise to deliver technology that solves real needs."
          />
          <div className="mt-12 lg:mt-[60px]">
            <TechSolutionGrid linked={false} />
          </div>
        </div>
      </section>

      <section className="bg-navy-950 py-20 lg:py-[116px]">
        <div className="container-site grid items-center gap-12 xl:grid-cols-2 xl:gap-[57px]">
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-[16/9] xl:aspect-[4/3] rounded-card border-[5px] border-white">
            <Image
              src="/images/professional-laptop.webp"
              alt="Developers reviewing code together"
              fill
              sizes="(min-width: 1280px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="HOW WE WORK"
              title="A Clear Process From Idea to Launch."
            />
            <ol className="mt-10 flex flex-col gap-[20px]">
              {process.map((p, i) => (
                <li key={p.title} className="flex items-center gap-[26px] rounded-card bg-navy-800 p-[20px] lg:px-[26px]">
                  <span className="flex size-[70px] shrink-0 items-center justify-center rounded-full bg-navy-900 text-[28px] font-bold text-gold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-h3">{p.title}</h3>
                    <p className="mt-1 text-[16px] leading-[24px] text-white/85">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-navy-600 py-20 lg:py-[100px]">
        <div className="container-site">
          <SectionHeading
            eyebrow="WHO WE HELP"
            title="Technology for Organisations of Every Size."
            description="We work with organisations across sectors that want technology to work harder for the people they serve."
          />
          <ul className="mx-auto mt-12 flex max-w-[1100px] flex-wrap justify-center gap-4">
            {sectors.map((s) => (
              <li key={s} className="rounded-full bg-white/10 px-6 py-3 text-[16px] font-medium ring-1 ring-white/20">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner
        eyebrow="LET'S BUILD IT TOGETHER"
        title="Have a Project in Mind?"
        description="Tell us what you're trying to achieve. We'll get back to you with ideas, a clear plan and a transparent quote."
        image="/images/professional-laptop.webp"
        imageAlt="Team collaborating in a bright office"
        actions={
          <>
            <ButtonLink href="/contact?enquiry=tech" variant="white">
              Start a Project
            </ButtonLink>
            <ButtonLink href="/about" variant="outline-white">
              About Us
            </ButtonLink>
          </>
        }
      />
    </SectionStack>
  );
}
