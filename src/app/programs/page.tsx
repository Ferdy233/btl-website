import type { Metadata } from "next";
import Image from "next/image";
import { Bot, Box, CalendarDays, Check, Gamepad2, MonitorPlay, School, Sun } from "lucide-react";
import { learningModes, programmes } from "@/content/programs";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionStack } from "@/components/ui/SectionStack";
import { enrolUrl, registerUrl, site } from "@/content/site";
import { LearningPathways } from "@/components/sections/home/LearningPathways";
import { SaturdayClasses } from "@/components/sections/home/SaturdayClasses";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Hands-on STEAM programmes in robotics, coding, electronics, AI, 3D design and game development for learners aged 6–18 in Accra.",
};

const modeIcons: Record<string, typeof Bot> = {
  weekend: CalendarDays,
  midweek: School,
  online: MonitorPlay,
  holiday: Sun,
};

const fallbackIcons: Record<string, typeof Bot> = {
  "artificial-intelligence": Bot,
  "3d-design-printing": Box,
  "game-development": Gamepad2,
};

export default function ProgramsPage() {
  return (
    <SectionStack>
      <PageHero
        size="compact"
        image="/images/teach-robotics.webp"
        imageAlt="Boy building a colourful robot car in a classroom"
        imagePosition="center"
        overlay="strong"
        eyebrow="OUR PROGRAMMES"
        title="Hands-On Learning for Curious Minds."
        description="Practical STEAM programmes that help young people explore robotics, coding, electronics, AI and more — building creativity, confidence and future-ready skills along the way."
        actions={
          <>
            <ButtonLink href={registerUrl} variant="white">
              Enroll Now
            </ButtonLink>
            <ButtonLink href="#pathways" variant="outline-white">
              Find the Right Pathway
            </ButtonLink>
          </>
        }
      />

      <section className="bg-navy-950 py-20 lg:py-[116px]">
        <div className="container-site">
          <SectionHeading
            eyebrow="What We Teach"
            title="Six Ways to Explore Technology."
            description="Every programme combines short lessons with plenty of building, testing and improving, so learners understand not just how technology works but how to create with it."
          />
          <div className="mt-14 flex flex-col gap-[30px] lg:mt-[60px]">
            {programmes.map((p, i) => {
              const Icon = fallbackIcons[p.slug] ?? Bot;
              return (
                <article
                  key={p.slug}
                  id={p.slug}
                  className="grid scroll-mt-32 items-center gap-8 overflow-hidden rounded-card bg-navy-800 p-5 lg:grid-cols-2 lg:gap-[57px] lg:p-[30px]"
                >
                  <div className={`relative aspect-[470/289] overflow-hidden rounded-card ${i % 2 ? "lg:order-2" : ""}`}>
                    {p.image ? (
                      <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                    ) : (
                      <div className="flex size-full items-center justify-center bg-gradient-to-br from-navy-600 to-navy-950">
                        <Icon aria-hidden className="size-28 text-sky" strokeWidth={1.1} />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-[15px] lg:py-6">
                    <p className="text-eyebrow text-gold">Programme {String(i + 1).padStart(2, "0")}</p>
                    <h3 className="text-h2 lg:text-[40px] lg:leading-[46px]">{p.title}</h3>
                    <p className="text-[18px] leading-[28px] font-medium">{p.summary}</p>
                    <p className="text-[16px] leading-[26px] text-white/80">{p.details}</p>
                    <ul className="mt-2 grid gap-3 sm:grid-cols-2">
                      {p.topics.map((t) => (
                        <li key={t} className="flex items-center gap-2.5 text-[15px] font-medium">
                          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-sky text-navy-950">
                            <Check aria-hidden className="size-3.5" strokeWidth={3} />
                          </span>
                          {t}
                        </li>
                      ))}
                    </ul>
                    <ButtonLink href={registerUrl} variant="white" arrow className="mt-4 self-start">
                      Enrol Now
                    </ButtonLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="ways-to-learn" className="scroll-mt-8 bg-cream py-20 lg:py-[100px]">
        <div className="container-site">
          <SectionHeading
            eyebrow="WAYS TO LEARN"
            title="Coding & Robotics for Ages 6–18."
            description="AI, IoT and STEAM projects on a schedule that suits your family: at weekends, after school, online or in the school holidays."
            tone="dark"
          />
          <ul className="mt-12 grid gap-[20px] md:grid-cols-2 lg:mt-[60px] lg:gap-[30px] xl:grid-cols-4">
            {learningModes.map((mode) => {
              const Icon = modeIcons[mode.id] ?? Bot;
              return (
                <li key={mode.id} className="flex flex-col rounded-card bg-white p-[28px] text-navy-950 shadow-card">
                  <span className="flex size-[64px] items-center justify-center rounded-full bg-navy-600 text-white">
                    <Icon aria-hidden className="size-7" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-[22px] text-[22px] leading-[1.3] font-semibold">{mode.title}</h3>
                  <p className="mt-[10px] flex-1 text-[16px] leading-[1.5] text-navy-700">{mode.text}</p>
                  <p className="mt-[18px] text-[14px] font-semibold text-brand">{mode.detail}</p>
                  <a
                    href={enrolUrl(mode.programme)}
                    className="mt-[18px] inline-flex items-center gap-1.5 self-start text-[16px] font-semibold text-navy-950 underline-offset-4 hover:underline"
                  >
                    Enrol <span aria-hidden>→</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-12 flex flex-wrap justify-center gap-[20px]">
            <ButtonLink href={registerUrl} variant="navy">
              Enrol Now
            </ButtonLink>
            <ButtonLink href={site.contact.whatsappHref} variant="outline-navy">
              WhatsApp {site.contact.phone}
            </ButtonLink>
          </div>
        </div>
      </section>

      <LearningPathways id="pathways" />
      <SaturdayClasses id="saturday-classes" />

      <CtaBanner
        eyebrow="NOT SURE WHERE TO START?"
        title="Let's Find the Right Fit for Your Child."
        description="Tell us a little about your child's age and interests and we'll recommend the programme and session that suits them best."
        actions={
          <>
            <ButtonLink href={registerUrl} variant="white">
              Enrol Your Child
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline-white">
              Ask a Question
            </ButtonLink>
          </>
        }
      />
    </SectionStack>
  );
}
