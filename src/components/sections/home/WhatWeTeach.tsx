import { programmes } from "@/content/programs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProgrammeCarousel } from "./ProgrammeCarousel";

export function WhatWeTeach() {
  return (
    <section className="overflow-hidden bg-navy-700 py-20 lg:pt-[80px] lg:pb-[80px]">
      <div className="container-site">
        <SectionHeading
          eyebrow="What We Teach"
          title={
            <>
              Explore. Learn. <br />
              Create. Innovate.
            </>
          }
          description="From robotics and coding to artificial intelligence and electronics, our learning programmes introduce students to the technologies shaping the world while encouraging creativity, problem-solving and practical innovation."
        />
        <div className="mt-8 lg:mt-[30px]">
          <ProgrammeCarousel items={programmes} />
        </div>
      </div>
    </section>
  );
}
