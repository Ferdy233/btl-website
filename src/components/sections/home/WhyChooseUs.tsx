import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    title: "Practical, Hands-On Learning",
    text: "We believe technology should create opportunities. Through practical learning, creative problem-solving and innovative digital solutions, we help individuals and organisations turn ideas into real-world possibilities.",
    icon: { src: "/icons/why-bulb.svg", w: 39, h: 64 },
  },
  {
    title: "Learning For Every Stage",
    text: "From young learners to schools and organisations, our programmes and services are designed around different needs.",
    icon: { src: "/icons/why-people.svg", w: 57, h: 48 },
  },
  {
    title: "Technology With Purpose",
    text: "We combine creativity and technical expertise to develop solutions that address real-world needs.",
    icon: { src: "/icons/why-code.svg", w: 65, h: 44 },
  },
  {
    title: "Building Future-Ready Skills",
    text: "We create opportunities for learners to explore emerging technologies and develop skills for tomorrow.",
    icon: { src: "/icons/why-rocket.svg", w: 56, h: 59 },
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-navy-900 py-20 lg:py-[140px]">
      <div className="container-site grid gap-12 xl:grid-cols-[minmax(0,729fr)_minmax(0,813fr)] xl:gap-[57px]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card border-[5px] border-white sm:aspect-[16/10] xl:aspect-auto xl:min-h-[1052px]">
          <Image
            src="/images/child-robotics-project.webp"
            alt="Boy building a wheeled robot from a kit in a classroom"
            fill
            sizes="(min-width: 1280px) 45vw, 100vw"
            className="object-cover object-[center_40%]"
          />
        </div>

        <div className="flex flex-col gap-[30px]">
          <SectionHeading
            align="left"
            eyebrow="Why Choose Us"
            title={
              <>
                More Than Technology. <br className="hidden sm:block" />
                We Build Possibilities.
              </>
            }
            description="We believe technology should create opportunities. Through practical learning, creative problem-solving and innovative digital solutions, we help individuals and organisations turn ideas into real-world possibilities."
          />

          <ul className="grid gap-[20px] md:grid-cols-2 md:gap-[30px] xl:grid-cols-1">
            {reasons.map((r) => (
              <li
                key={r.title}
                className="flex flex-col gap-5 rounded-card bg-navy-800 p-6 xl:min-h-[172px] xl:flex-row xl:items-center xl:gap-[26px] xl:px-[26px]"
              >
                <span className="flex size-[100px] shrink-0 items-center justify-center rounded-full bg-navy-900">
                  <Image src={r.icon.src} alt="" width={r.icon.w} height={r.icon.h} unoptimized />
                </span>
                <div className="flex flex-col gap-[15px]">
                  <h3 className="text-h3 leading-[1.2]">{r.title}</h3>
                  <p className="max-w-[615px] text-[16px] leading-[20px] font-medium">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
