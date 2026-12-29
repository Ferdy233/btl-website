import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bot, Code2, Plane, Presentation, Trophy } from "lucide-react";
import { competitions } from "@/content/competitions";
import { enrolUrl, site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionStack } from "@/components/ui/SectionStack";

export const metadata: Metadata = {
  title: "International Competitions",
  description:
    "Bonwire Tech Lab prepares learners and schools in Ghana to compete in international robotics and STEAM competitions.",
};

// Draft copy for a page not yet designed in Figma — review before launch.
const preparation = [
  { icon: Bot, title: "Build", text: "Teams design and build their robots with the kits and tools they will use on competition day." },
  { icon: Code2, title: "Program", text: "Learners code, test and improve their robots until they complete each challenge reliably." },
  { icon: Trophy, title: "Practise", text: "Timed practice rounds under competition rules, so nothing on the day is a surprise." },
  { icon: Presentation, title: "Present", text: "Coaching to explain their ideas and solutions confidently to judges." },
];

export default function CompetitionsPage() {
  return (
    <SectionStack>
      <PageHero
        size="compact"
        image="/images/child-robotics-project.webp"
        imageAlt="Learner working on a robotics project"
        imagePosition="center"
        overlay="strong"
        eyebrow="INTERNATIONAL COMPETITIONS"
        title="Compete on the World Stage."
        description="We prepare learners and schools to take part in international robotics and STEAM competitions, from building and coding their robots to presenting their ideas with confidence."
        actions={
          <>
            <ButtonLink href="/contact?enquiry=competitions" variant="white">
              Ask About Competitions
            </ButtonLink>
            <ButtonLink href="#competitions" variant="outline-white">
              See Competitions
            </ButtonLink>
          </>
        }
      />

      <section className="bg-cream py-20 lg:py-[100px]">
        <div className="container-site">
          <SectionHeading
            eyebrow="HOW WE PREPARE TEAMS"
            title="From First Build to Competition Day."
            description="Learners train in teams with our instructors, building the skills, teamwork and confidence to compete with learners from around the world."
            tone="dark"
          />
          <ol className="mt-12 grid gap-[20px] sm:grid-cols-2 lg:mt-[60px] lg:gap-[30px] xl:grid-cols-4">
            {preparation.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="flex flex-col rounded-card bg-white p-[28px] text-navy-950 shadow-card">
                  <span className="flex size-[64px] items-center justify-center rounded-full bg-navy-600 text-white">
                    <Icon aria-hidden className="size-7" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-[22px] text-[22px] leading-[1.3] font-semibold">
                    {i + 1}. {step.title}
                  </h3>
                  <p className="mt-[10px] text-[16px] leading-[1.5] text-navy-700">{step.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="competitions" className="scroll-mt-8 bg-navy-950 py-20 lg:py-[116px]">
        <div className="container-site">
          <SectionHeading
            eyebrow="COMPETITIONS"
            title="Where Our Learners Compete."
            description="Our teams have taken their robots to international competitions, and explored the world along the way. Here are their stories."
          />
          {competitions.length ? (
            <ul className={`mt-14 grid gap-[30px] lg:mt-[60px] ${competitions.length === 1 ? "mx-auto max-w-[640px]" : competitions.length === 2 || competitions.length === 4 ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3"}`}>
              {competitions.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/competitions/${c.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-card bg-navy-800 transition-transform hover:-translate-y-1"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={c.cover.src}
                        alt={c.cover.alt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {c.result ? (
                        <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-[14px] font-semibold text-navy-950">
                          <Trophy aria-hidden className="size-4" /> {c.result}
                        </span>
                      ) : c.tag ? (
                        <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-navy-950">
                          <Plane aria-hidden className="size-4" /> {c.tag}
                        </span>
                      ) : null}
                    </div>
                    <div className="flex flex-1 flex-col gap-[12px] p-[26px]">
                      <p className="text-[14px] font-semibold tracking-wide text-gold uppercase">{c.when}</p>
                      <h3 className="text-h3">{c.title}</h3>
                      <p className="text-[16px] leading-[26px] text-white/85">{c.summary}</p>
                      <span className="mt-auto pt-2 text-[16px] font-semibold underline-offset-4 group-hover:underline">
                        Read the story and see photos <span aria-hidden>→</span>
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mx-auto mt-14 max-w-[720px] rounded-card border border-white/15 p-[30px] text-center lg:mt-[60px]">
              <Trophy aria-hidden className="mx-auto size-10 text-gold" strokeWidth={1.6} />
              <p className="mt-4 text-[18px] leading-[28px] text-white/90">
                Details of upcoming competitions are coming soon. To find out which competitions your child or school can
                join, get in touch or call us on{" "}
                <a className="font-semibold underline" href={site.contact.phoneHref}>
                  {site.contact.phone}
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        eyebrow="JOIN A TEAM"
        title="Ready to Take On the World?"
        description="Learners can join a competition team through our programmes, and schools can enter teams with our support."
        actions={
          <>
            <ButtonLink href={enrolUrl()} variant="white">
              Enrol Your Child
            </ButtonLink>
            <ButtonLink href="/contact?enquiry=competitions" variant="outline-white">
              Enter Your School
            </ButtonLink>
          </>
        }
      />
    </SectionStack>
  );
}
