import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const services = [
  {
    title: "STEM Education & Robotics",
    description:
      "We help children develop practical technology skills through robotics, coding, electronics, artificial intelligence and other engaging STEM learning experiences.",
    cta: "Explore Our Programs",
    href: "/programs",
    image: "/images/child-building-robot.webp",
    alt: "Boy assembling an orange robotic arm in a STEM classroom",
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
              className="relative flex min-h-[560px] flex-col justify-end overflow-hidden rounded-card bg-white p-5 shadow-card lg:h-[625px]"
            >
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="relative flex flex-col gap-[15px] rounded-card bg-white p-6 text-navy-950 lg:min-h-[235px] lg:px-[41px] lg:py-[17px] lg:pb-[26px]">
                <h3 className="text-h3 lg:leading-[30px]">{s.title}</h3>
                <p className="max-w-[647px] text-[16px] leading-[26px] font-medium lg:leading-[30px]">
                  {s.description}
                </p>
                <ButtonLink href={s.href} arrow className="mt-1 self-start sm:min-w-[250px]">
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
