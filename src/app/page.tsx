import { ButtonLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { SectionStack } from "@/components/ui/SectionStack";
import { LearningPathways } from "@/components/sections/home/LearningPathways";
import { PartnerSchools } from "@/components/sections/home/PartnerSchools";
import { ProductsTeaser } from "@/components/sections/home/ProductsTeaser";
import { SaturdayClasses } from "@/components/sections/home/SaturdayClasses";
import { SchoolsSection } from "@/components/sections/home/SchoolsSection";
import { TechSolutionsSection } from "@/components/sections/home/TechSolutionsSection";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { WhatWeDo } from "@/components/sections/home/WhatWeDo";
import { WhatWeTeach } from "@/components/sections/home/WhatWeTeach";
import { WhyChooseUs } from "@/components/sections/home/WhyChooseUs";
import { registerUrl } from "@/content/site";

export default function HomePage() {
  return (
    <SectionStack>
      <PageHero
        image="/images/home-hero.webp"
        imageAlt="Smiling boy holding a robotic arm he built in a technology lab"
        imagePosition="80% center"
        title={
          <>
            Building Tomorrow&apos;s <br className="hidden sm:block" />
            Innovators Today.
          </>
        }
        description="We equip young minds with practical STEAM skills and help businesses and institutions solve real-world challenges through innovative technology solutions."
        actions={
          <>
            <ButtonLink href={registerUrl} variant="white">
              Enroll Now
            </ButtonLink>
            <ButtonLink href="/technology-solutions" variant="outline-white">
              Explore Our Services
            </ButtonLink>
          </>
        }
      />
      <WhatWeDo />
      <WhyChooseUs />
      <WhatWeTeach />
      <SaturdayClasses />
      <LearningPathways />
      <ProductsTeaser />
      <SchoolsSection />
      <PartnerSchools showCta />
      <TechSolutionsSection />
      <Testimonials />
      <CtaBanner
        eyebrow="LET'S CREATE WHAT'S NEXT"
        title="Ready to Build Something Amazing?"
        description="Whether you're looking to introduce your child to technology, bring STEAM learning to your school or develop a digital solution for your organisation, Bonwire Tech Lab is ready to help you get started."
        actions={
          <>
            <ButtonLink href="/contact" variant="white">
              Get In Touch
            </ButtonLink>
            <ButtonLink href="/programs" variant="outline-white">
              Explore Our Programmes
            </ButtonLink>
          </>
        }
      />
    </SectionStack>
  );
}
