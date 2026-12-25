import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { SectionStack } from "@/components/ui/SectionStack";
import {
  AboutCta,
  AboutWhatWeDo,
  MissionVision,
  OurApproach,
  WhoWeAre,
  WhoWeWorkWith,
  WhyBtl,
} from "@/components/sections/about/AboutSections";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Bonwire Tech Lab is a technology and innovation company making technology practical, accessible and meaningful through STEAM education, robotics and digital solutions.",
};

export default function AboutPage() {
  return (
    <SectionStack>
      {/* TODO: swap in the Figma hero photo ("Girl demonstrating robotics product") once exported */}
      <PageHero
        image="/images/schools-1.webp"
        imageAlt="Students working together on a robotics and electronics project"
        imagePosition="center"
        overlay="strong"
        title={
          <>
            Building Innovation. <br className="hidden sm:block" />
            Empowering Futures.
          </>
        }
        description="Bonwire Tech Lab is a technology and innovation company focused on making technology more accessible through practical STEAM education, robotics and digital solutions. We work with learners, schools and organisations to develop skills, explore ideas and create solutions that make a difference."
        actions={
          <>
            <ButtonLink href="#our-story" variant="white">
              Discover Our Story
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline-white">
              Contact Us
            </ButtonLink>
          </>
        }
      />
      <div id="our-story" className="scroll-mt-8">
        <WhoWeAre />
      </div>
      <MissionVision />
      <AboutWhatWeDo />
      <WhyBtl />
      <OurApproach />
      <WhoWeWorkWith />
      <AboutCta />
    </SectionStack>
  );
}
