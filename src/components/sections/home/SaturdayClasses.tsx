import Image from "next/image";
import { saturdaySessions } from "@/content/programs";
import { ButtonLink } from "@/components/ui/Button";

export function SaturdayClasses({ id }: { id?: string }) {
  return (
    <section id={id} className="container-site scroll-mt-32">
      <div className="relative isolate overflow-hidden rounded-card bg-gradient-to-r from-[#2b5a96] via-[#193962] to-[#081930] lg:min-h-[528px]">
        {/* Binary-code texture from the Figma file */}
        <Image
          src="/images/binary-texture.svg"
          alt=""
          width={1797}
          height={1797}
          unoptimized
          className="pointer-events-none absolute top-[-409px] left-[-92px] -z-10 h-[1818px] w-[1797px] max-w-none"
        />

        <div className="relative z-10 flex flex-col gap-[15px] p-7 sm:p-10 lg:max-w-[680px] lg:px-[29px] lg:py-[57px]">
          <p className="text-eyebrow">WEEKEND LEARNING EXPERIENCE</p>
          <h2 className="text-h2">Make Saturdays Count!</h2>
          <p className="max-w-[638px] text-[16px] leading-[26px] font-medium">
            Give your child the opportunity to explore technology, build exciting projects and develop practical
            skills through hands-on learning at Bonwire Tech Lab.
          </p>
          <h3 className="text-h3 mt-[15px]">Join us every Saturday</h3>
          <ul className="flex flex-col gap-[15px]">
            {saturdaySessions.map((s) => (
              <li key={s.label} className="flex items-center gap-[14px] text-[16px] leading-6">
                <Image src="/icons/clock.svg" alt="" width={20} height={20} unoptimized />
                <span>
                  {s.label}: {s.time}
                </span>
              </li>
            ))}
          </ul>
          <ButtonLink href="/enroll?programme=saturday-classes" variant="white" className="mt-[15px] self-start">
            Enrol Your Child
          </ButtonLink>
        </div>

        <div className="pointer-events-none relative -mt-6 ml-auto aspect-[503/528] w-[min(100%,400px)] lg:absolute lg:right-[30px] lg:bottom-0 lg:mt-0 lg:h-full lg:w-auto">
          <Image
            src="/images/saturday-illustration.webp"
            alt="Illustration of a child using a tablet next to a friendly robot"
            fill
            sizes="503px"
            className="object-contain object-right-bottom [mask-image:linear-gradient(to_right,transparent,black_22%,black_96%,transparent)]"
          />
        </div>
      </div>
    </section>
  );
}
