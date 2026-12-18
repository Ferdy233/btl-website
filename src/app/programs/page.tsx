import type { Metadata } from "next";
import Image from "next/image";
import { Bot, Box, Check, Gamepad2 } from "lucide-react";
import { programmes } from "@/content/programs";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionStack } from "@/components/ui/SectionStack";
import { LearningPathways } from "@/components/sections/home/LearningPathways";
import { SaturdayClasses } from "@/components/sections/home/SaturdayClasses";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Hands-on STEM programmes in robotics, coding, electronics, AI, 3D design and game development for learners aged 6–18 in Accra.",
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
        description="Practical STEM programmes that help young people explore robotics, coding, electronics, AI and more — building creativity, confidence and future-ready skills along the way."
        actions={
          <>
            <ButtonLink href="/enroll" variant="white">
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
                    <ButtonLink href={`/enroll?programme=${p.slug}`} variant="white" arrow className="mt-4 self-start">
                      Enrol Now
                    </ButtonLink>
                  </div>
                </article>
              );
            })}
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
            <ButtonLink href="/enroll" variant="white">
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
