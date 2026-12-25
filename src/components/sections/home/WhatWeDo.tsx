import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const services = [
  {
    title: "STEAM Education & Robotics",
    description:
      "We help children develop practical technology skills through robotics, coding, electronics, artificial intelligence and other engaging STEAM learning experiences.",
    cta: "Explore Our Programs",
    href: "/programs",
    image: "/images/child-building-robot.webp",
    alt: "Boy assembling an orange robotic arm in a STEAM classroom",
  },
  {
    title: "Technology Solutions",
    description:
      "We develop websites, custom software, mobile applications and integrated technology systems that help businesses and organizations work smarter.",
    cta: "Explore Technology Services",
    href: "/technology-solutions",
    image: "/images/professional-laptop.webp",
    alt: "Team of professionals collaborating around laptops in a modern office",
  },
];

export function WhatWeDo() {
  return (
    <section className="bg-navy-950 py-20 lg:py-[116px]">
      <div className="container-site">
        <SectionHeading
          eyebrow="What We Do"
          title="Technology Education And Solutions For A Better Future."
          description="From introducing young minds to robotics and coding to developing digital solutions for businesses, we bring ideas to life through technology."
        />

        <div className="mt-12 grid gap-[30px] lg:mt-[30px] lg:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.title}
              className="relative flex flex-col overflow-hidden rounded-card bg-white shadow-card xl:h-[625px] xl:justify-end xl:p-5"
            >
              <div className="relative aspect-[16/10] w-full xl:absolute xl:inset-0 xl:aspect-auto">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative flex flex-1 flex-col gap-[15px] bg-white p-6 text-navy-950 sm:p-8 xl:flex-none xl:rounded-card xl:px-[41px] xl:py-[17px] xl:pb-[26px] xl:min-h-[235px]">
                <h3 className="text-h3 lg:leading-[30px]">{s.title}</h3>
                <p className="max-w-[647px] text-[16px] leading-[26px] font-medium lg:leading-[30px]">
                  {s.description}
                </p>
                <ButtonLink href={s.href} arrow className="mt-auto self-start pt-0 xl:mt-1">
                  {s.cta}
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
