import Link from "next/link";
import { techSolutions } from "@/content/techSolutions";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TechSolutionGrid({ linked = true }: { linked?: boolean }) {
  return (
    <ul className="grid gap-[20px] sm:grid-cols-2 sm:gap-[30px] min-[1400px]:grid-cols-4">
      {techSolutions.map((s) => {
        const Icon = s.icon;
        const body = (
          <>
            <span className="flex size-[86px] items-center justify-center rounded-full bg-navy-600 text-sky">
              <Icon aria-hidden className="size-10" strokeWidth={1.6} />
            </span>
            <h3 className="mt-[25px] text-[22px] leading-[1.5] font-semibold lg:text-[26px]">{s.title}</h3>
            <p className="mt-[15px] text-[16px] leading-[1.5]">{s.text}</p>
          </>
        );
        return (
          <li key={s.slug} id={linked ? undefined : s.slug} className="scroll-mt-32">
            {linked ? (
              <Link
                href={`/technology-solutions#${s.slug}`}
                className="flex h-full flex-col rounded-tile bg-sky p-[22px] text-brand-ink transition-transform hover:-translate-y-1 lg:min-h-[358px]"
              >
                {body}
              </Link>
            ) : (
              <div className="flex h-full flex-col rounded-tile bg-sky p-[22px] text-brand-ink lg:min-h-[358px]">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function TechSolutionsSection() {
  return (
    <section className="bg-navy-700 py-20 lg:pt-[125px] lg:pb-[125px]">
      <div className="container-site">
        <SectionHeading
          eyebrow="TECHNOLOGY SOLUTIONS"
          title="Technology Solutions That Move Your Ideas Forward."
          description="From business websites to custom software and digital platforms, we design and develop technology solutions that help organisations work smarter, connect with their audiences and bring their ideas to life."
        />
        <div className="mt-12 lg:mt-[30px]">
          <TechSolutionGrid />
        </div>
      </div>
    </section>
  );
}
