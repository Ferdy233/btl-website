import type { Metadata } from "next";
import Image from "next/image";
import { Blocks, CircuitBoard, Cpu, School } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionStack } from "@/components/ui/SectionStack";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Robotics kits, electronics sets and classroom STEM bundles that spark creativity and hands-on learning at home and in school.",
};

// Draft categories — replace with the real catalogue (names, prices, photos) before launch.
const categories = [
  {
    title: "Starter Robotics Kits",
    ages: "Ages 6–10",
    text: "Easy-to-build robots and motorised models that introduce simple machines, motion and basic coding.",
    icon: Blocks,
    tint: "bg-tint-green",
  },
  {
    title: "Advanced Robotics Kits",
    ages: "Ages 10–18",
    text: "Multi-model kits with sensors, servos and programmable controllers for bigger, more ambitious builds.",
    icon: Cpu,
    tint: "bg-tint-blue",
  },
  {
    title: "Electronics & IoT Sets",
    ages: "Ages 12+",
    text: "Microcontrollers, sensors and components for learning circuits and building connected devices.",
    icon: CircuitBoard,
    tint: "bg-tint-purple",
  },
  {
    title: "Classroom STEM Bundles",
    ages: "Schools",
    text: "Kits in classroom quantities with storage, lesson guides and teacher training included.",
    icon: School,
    tint: "bg-sky",
  },
];

export default function ProductsPage() {
  return (
    <SectionStack>
      <section className="relative isolate overflow-hidden bg-navy-900 pt-[150px] pb-16 lg:min-h-[860px] lg:pt-[200px]">
        <Image
          src="/images/waves.svg"
          alt=""
          width={4172}
          height={3079}
          unoptimized
          preload
          className="pointer-events-none absolute top-1/2 left-[40%] -z-10 h-[1700px] w-auto max-w-none -translate-y-1/2"
        />
        <Image
          src="/images/glow-blue.svg"
          alt=""
          width={1335}
          height={1335}
          unoptimized
          className="pointer-events-none absolute top-1/2 right-[-300px] -z-10 size-[1335px] max-w-none -translate-y-1/2"
        />
        <div className="container-site grid items-center gap-10 lg:grid-cols-[minmax(0,680px)_1fr]">
          <div className="flex flex-col gap-[30px]">
            <p className="text-eyebrow">EXPLORE OUR COLLECTION</p>
            <h1 className="text-display text-balance">Discover the Tools to Build What&apos;s Next.</h1>
            <p className="max-w-[647px] text-[18px] leading-[30px]">
              Explore our range of innovative robotics and technology kits designed to spark creativity, encourage
              experimentation and turn ideas into real-world creations.
            </p>
            <div className="flex flex-wrap gap-[20px] lg:gap-[30px]">
              <ButtonLink href="#catalogue" variant="white">
                Browse Kits
              </ButtonLink>
              <ButtonLink href="/contact?enquiry=products" variant="outline-white">
                Request a Quote
              </ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[1074/604] w-full">
            <Image
              src="/images/products-kits.webp"
              alt="Robotics and STEM kits displayed on stepped blue podiums"
              fill
              preload
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      <section id="catalogue" className="scroll-mt-8 bg-navy-600 py-20 lg:py-[114px]">
        <div className="container-site">
          <SectionHeading
            eyebrow="SHOP BY CATEGORY"
            title="Kits for Every Age and Ambition."
            description="Every kit is chosen and tested by our instructors, so you know it's engaging, durable and genuinely educational."
          />
          <ul className="mt-14 grid gap-[30px] sm:grid-cols-2 lg:mt-[60px] xl:grid-cols-4">
            {categories.map((c) => {
              const Icon = c.icon;
              return (
                <li key={c.title} className={`${c.tint} flex flex-col rounded-tile p-[23px] text-brand-ink lg:min-h-[420px]`}>
                  <span className="flex size-[86px] items-center justify-center rounded-full bg-navy-600 text-sky">
                    <Icon aria-hidden className="size-10" strokeWidth={1.6} />
                  </span>
                  <p className="mt-[25px] text-[14px] leading-[1.5] font-semibold">{c.ages.toUpperCase()}</p>
                  <h2 className="mt-2 text-[26px] leading-[1.4] font-semibold">{c.title}</h2>
                  <p className="mt-[15px] flex-1 text-[16px] leading-[1.5]">{c.text}</p>
                  <a
                    href={`/contact?enquiry=products`}
                    className="mt-[25px] inline-flex h-[60px] items-center justify-between gap-3 self-stretch rounded-btn bg-cream px-[25px] text-[16px] font-semibold text-brand transition-colors hover:bg-white"
                  >
                    Enquire
                    <span aria-hidden className="font-inter text-[14px]">
                      →
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBanner
        eyebrow="BUYING FOR A SCHOOL?"
        title="Equip a Whole Classroom."
        description="We supply kits in classroom quantities, set up your STEM space and train your teachers to use every piece of equipment with confidence."
        image="/images/schools-1.webp"
        imageAlt="Students building a model house with electronics"
        actions={
          <>
            <ButtonLink href="/schools" variant="white">
              School Packages
            </ButtonLink>
            <ButtonLink href="/contact?enquiry=products" variant="outline-white">
              Request a Quote
            </ButtonLink>
          </>
        }
      />
    </SectionStack>
  );
}
