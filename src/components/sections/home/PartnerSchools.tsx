import { GraduationCap, MapPin } from "lucide-react";
import { partnerSchools } from "@/content/partners";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Props = {
  id?: string;
  /** Show the "Partner With Us" button under the list (home page) */
  showCta?: boolean;
};

export function PartnerSchools({ id, showCta = false }: Props) {
  return (
    <section id={id} className="scroll-mt-8 bg-white">
      <div className="container-site">
        <SectionHeading
          eyebrow="OUR PARTNER SCHOOLS"
          title="Trusted by Schools Across Accra and Tema."
          description={`We are proud to bring practical STEAM learning to ${partnerSchools.length} partner schools and counting.`}
          tone="dark"
        />
        <ul className="mt-12 flex flex-wrap justify-center gap-[20px] lg:mt-[60px] lg:gap-[24px]">
          {partnerSchools.map((school) => (
            <li
              key={school.name}
              className="flex w-full items-center gap-[16px] rounded-card bg-tint-blue p-[20px] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
            >
              <span className="flex size-[56px] shrink-0 items-center justify-center rounded-full bg-navy-600 text-white">
                <GraduationCap aria-hidden className="size-7" strokeWidth={1.6} />
              </span>
              <span className="min-w-0">
                <span className="block text-[17px] leading-[1.3] font-semibold text-navy-950">{school.name}</span>
                <span className="mt-1 flex items-center gap-1 text-[14px] text-navy-700">
                  <MapPin aria-hidden className="size-3.5 shrink-0" />
                  {school.location}
                </span>
              </span>
            </li>
          ))}
        </ul>
        {showCta && (
          <div className="mt-12 flex justify-center">
            <ButtonLink href="/schools" variant="navy">
              Partner With Us
            </ButtonLink>
          </div>
        )}
      </div>
    </section>
  );
}
