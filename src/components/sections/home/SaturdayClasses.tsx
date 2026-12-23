import Image from "next/image";
import { saturdaySessions } from "@/content/programs";
import { ButtonLink } from "@/components/ui/Button";
import { enrolUrl } from "@/content/site";

export function SaturdayClasses({ id }: { id?: string }) {
  return (
    <section id={id} className="container-site scroll-mt-32">
      <div className="relative isolate overflow-hidden rounded-card bg-gradient-to-r from-[#2b5a96] via-[#193962] to-[#081930] lg:min-h-[480px] xl:min-h-[528px]">
        {/* Binary-code texture from the Figma file */}
        <Image
          src="/images/binary-texture.svg"
          alt=""
          width={1797}
          height={1797}
          unoptimized
          className="pointer-events-none absolute top-[-409px] left-[-92px] -z-10 h-[1818px] w-[1797px] max-w-none"
        />

        <div className="relative z-10 flex flex-col gap-[15px] p-6 sm:p-10 lg:max-w-[56%] xl:max-w-[680px] xl:px-[29px] xl:py-[57px]">
          <p className="text-eyebrow">WEEKEND LEARNING EXPERIENCE</p>
          <h2 className="text-h2">Make Saturdays Count!</h2>
          <p className="max-w-[638px] text-[16px] leading-[26px] font-medium">
            Give your child the opportunity to explore technology, build exciting projects and develop practical
            skills through hands-on learning at Bonwire Tech Lab.
          </p>
          <h3 className="text-h3 mt-[15px]">Join us every Saturday</h3>
          <ul className="flex flex-col gap-[15px]">
            {saturdaySessions.map((s) => (
              <li key={s.label} className="flex items-start gap-[14px] text-[15px] leading-6 sm:text-[16px]">
                <Image src="/icons/clock.svg" alt="" width={20} height={20} unoptimized className="mt-0.5 shrink-0" />
                <span>
                  {s.label}: <span className="whitespace-nowrap">{s.time}</span>
                </span>
              </li>
            ))}
          </ul>
          <ButtonLink href={enrolUrl("weekend_robotics")} variant="white" className="mt-[15px] self-start">
            Enrol Your Child
          </ButtonLink>
        </div>

        <div className="pointer-events-none relative mx-auto -mt-4 aspect-[503/528] w-[min(90%,340px)] lg:absolute lg:right-[3%] lg:bottom-0 lg:mx-0 lg:mt-0 lg:h-[85%] lg:w-auto xl:right-[30px] xl:h-full">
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
