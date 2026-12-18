import Link from "next/link";
import { pathways } from "@/content/programs";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function LearningPathways({ id }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-32 bg-navy-600 py-20 lg:py-[114px]">
      <div className="container-site">
        <SectionHeading
          eyebrow="LEARNING PATHWAYS"
          title={
            <>
              A Learning Journey for <br className="hidden sm:block" />
              Every Young Innovator.
            </>
          }
          description="From their first steps into technology to building more advanced projects, our learning pathways help children explore, create and develop practical skills at every stage."
        />

        <ul className="mx-auto mt-12 grid max-w-[1308px] gap-[30px] md:grid-cols-3 lg:mt-[30px]">
          {pathways.map((p) => (
            <li
              key={p.number}
              className={`${p.tint} flex flex-col rounded-tile px-[23px] pt-[44px] pb-[40px] text-brand-ink lg:min-h-[439px]`}
            >
              <div className="flex items-start justify-between leading-[1.5]">
                <span className="text-[38px] font-bold">{p.number}</span>
                <span aria-hidden className="font-inter text-[32px]">
                  ↗
                </span>
              </div>
              <p className="mt-[15px] text-[14px] leading-[1.5] font-semibold">{p.ages}</p>
              <h3 className="mt-[12px] text-[26px] leading-[1.5] font-semibold">{p.title}</h3>
              <p className="mt-[15px] flex-1 text-[16px] leading-[1.5]">{p.description}</p>
              <Link
                href="/programs#pathways"
                className="mt-[25px] inline-flex h-[70px] min-w-[250px] items-center justify-between gap-2.5 self-start rounded-btn bg-cream px-[25px] text-[16px] leading-[15px] font-semibold whitespace-nowrap text-brand transition-colors hover:bg-white"
              >
                {p.cta}
                <span aria-hidden className="font-inter text-[14px] font-semibold">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
