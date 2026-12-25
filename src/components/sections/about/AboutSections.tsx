import Image from "next/image";
import { Eye, Target } from "lucide-react";
import { aboutServices, approach, audiences, purpose, whyBtl } from "@/content/about";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { registerUrl } from "@/content/site";

export function WhoWeAre() {
  return (
    <section className="overflow-hidden bg-navy-950 py-20 lg:py-[124px]">
      <div className="container-site grid items-center gap-14 xl:grid-cols-[minmax(0,857px)_minmax(0,706px)] xl:gap-[44px]">
        {/* Two overlapping photo circles, as laid out in the Figma frame */}
        <div className="relative mx-auto aspect-[857/1025] w-full max-w-[520px] xl:max-w-none">
          <div className="absolute top-0 right-0 aspect-square w-full overflow-hidden rounded-full border-[6px] border-navy-800">
            <Image
              src="/images/schools-1.webp"
              alt="Students building a model house with electronics"
              fill
              sizes="(min-width: 1024px) 50vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-[2%] aspect-square w-[73%] overflow-hidden rounded-full border-[10px] border-navy-950">
            <Image
              src="/images/teach-electronics.webp"
              alt="Girl working with electronic components"
              fill
              sizes="(min-width: 1024px) 36vw, 65vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-[30px]">
          <SectionHeading
            align="left"
            eyebrow="WHO WE ARE"
            title="Where Technology Meets Creativity and Possibility."
          />
          <p className="max-w-[615px] text-[18px] leading-[24px] font-semibold">
            Bonwire Tech Lab is a technology and innovation company committed to making technology practical,
            accessible and meaningful.
          </p>
          <p className="max-w-[634px] text-[16px] leading-[21px] font-medium text-white/90">
            We bring together STEAM education, robotics and digital development to create opportunities for young
            learners, support educational institutions and help organisations turn their ideas into
            technology-driven solutions.
          </p>
          {[
            {
              title: "STEAM Education & Robotics",
              text: "We create practical learning experiences that introduce young people to robotics, coding and emerging technologies through exploration, experimentation and hands-on projects.",
            },
            {
              title: "Technology & Digital Solutions",
              text: "We design and develop digital solutions, including websites, applications and custom software, helping organisations use technology to improve the way they work and connect with people.",
            },
          ].map((c) => (
            <div key={c.title} className="flex max-w-[648px] flex-col gap-[15px] rounded-card bg-navy-800 p-[18px] py-[28px]">
              <h3 className="text-h3 leading-[31px]">{c.title}</h3>
              <p className="text-[16px] leading-[20px] font-medium">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MissionVision() {
  return (
    <section className="bg-navy-700 py-20 lg:py-[81px]">
      <div className="container-site">
        <SectionHeading
          eyebrow="OUR PURPOSE"
          title="Our Mission and Vision"
          description="We believe technology should create opportunities, inspire creativity and make a meaningful difference in the world around us."
        />
        <div className="mx-auto mt-12 grid max-w-[1504px] gap-[30px] lg:mt-[30px] lg:grid-cols-2">
          {purpose.map((p) => {
            const Icon = p.icon === "mission" ? Target : Eye;
            return (
              <article key={p.title} className="flex flex-col gap-[15px] rounded-card bg-white p-8 text-navy-950 lg:min-h-[342px] lg:px-[32px] lg:py-[44px]">
                <span className="flex size-[103px] items-center justify-center rounded-[24px] bg-navy-600 text-white">
                  <Icon aria-hidden className="size-[60px]" strokeWidth={1.4} />
                </span>
                <h3 className="mt-[14px] text-[26px] leading-[32px] font-semibold">{p.title}</h3>
                <p className="max-w-[605px] text-[18px] leading-[30px]">{p.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AboutWhatWeDo() {
  return (
    <section className="bg-navy-600 py-20 lg:py-[126px]">
      <div className="container-site">
        <SectionHeading
          eyebrow="WHAT WE DO"
          title="Turning Ideas Into Real-World Solutions"
          description="From inspiring the next generation of innovators to developing technology that solves everyday challenges, we bring ideas to life through learning and innovation."
        />
        <div className="mx-auto mt-12 grid max-w-[1574px] gap-[30px] lg:mt-[30px] lg:grid-cols-2">
          {aboutServices.map((s) => (
            <article key={s.title} className="flex flex-col overflow-hidden rounded-card bg-white text-navy-950 lg:min-h-[698px]">
              <div className="relative aspect-[772/396] w-full">
                <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-[15px] p-[26px] pt-[30px]">
                <h3 className="text-h3 leading-[31px]">{s.title}</h3>
                <p className="max-w-[701px] text-[16px] leading-[22px] font-medium">{s.text}</p>
                <ul className="grid max-w-[490px] gap-x-8 gap-y-[15px] text-[14px] leading-[14px] font-medium sm:grid-cols-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-[5px]">
                      <span aria-hidden className="size-[5px] shrink-0 rounded-full bg-navy-950" />
                      {b}
                    </li>
                  ))}
                </ul>
                <ButtonLink href={s.cta.href} className="mt-auto self-start pt-0 sm:mt-[15px]">
                  {s.cta.label}
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyBtl() {
  return (
    <section className="bg-navy-950 py-20 lg:py-[74px]">
      <div className="container-site">
        <SectionHeading
          eyebrow="WHY BONWIRE TECH LAB"
          title="More Than Technology. We Build Possibilities."
          description="We believe the best technology experiences go beyond tools. They empower people to think creatively, solve problems and build the confidence to shape the future."
        />
        <ol className="mx-auto mt-12 grid max-w-[1446px] gap-[30px] md:grid-cols-2 lg:mt-[98px]">
          {whyBtl.map((w, i) => (
            <li key={w.title} className="flex flex-col gap-[15px] rounded-card bg-navy-800 p-[21px] lg:min-h-[317px]">
              <span className="flex size-[84px] items-center justify-center rounded-[20px] bg-navy-600 text-[38px] font-bold">
                {i + 1}
              </span>
              <h3 className="text-[26px] leading-[39px] font-semibold">{w.title}</h3>
              <p className="max-w-[671px] text-[18px] leading-[30px] text-white/90">{w.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function OurApproach() {
  return (
    <section className="relative overflow-hidden bg-navy-700 py-20 lg:py-[84px]">
      <div className="container-site">
        <SectionHeading
          eyebrow="OUR APPROACH"
          title="From Curiosity to Creation"
          description="Every great idea starts with curiosity. Our approach combines exploration, practical experience and creative problem-solving to help learners and organisations turn ideas into meaningful outcomes."
        />

        <div className="relative mx-auto mt-14 max-w-[1341px] lg:mt-[30px] lg:min-h-[423px]">
          {/* Dotted connector wave between the three steps */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-[98px] right-[16.6%] left-[16.6%] hidden border-t-2 border-dashed border-sky/50 md:block md:top-[42px] lg:top-[98px]"
          />
          <ol className="relative grid gap-12 md:grid-cols-3 lg:gap-[100px] lg:pt-[56px]">
            {approach.map((step, i) => (
              <li key={step.title} className="flex flex-col items-center text-center">
                <span className="flex size-[84px] items-center justify-center rounded-full border-4 border-sky bg-navy-950 text-[38px] font-bold">
                  {i + 1}
                </span>
                <h3 className="mt-[15px] text-[26px] leading-[39px] font-semibold">{step.title}</h3>
                <p className="mt-[15px] max-w-[331px] text-[18px] leading-[30px] text-white/90">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function WhoWeWorkWith() {
  return (
    <section className="bg-navy-600 py-20 lg:py-[142px]">
      <div className="container-site">
        <SectionHeading
          eyebrow="WHO WE WORK WITH"
          title="Creating Opportunities for Everyone"
          description="We work with individuals, schools and organisations who believe in the power of technology, creativity and learning to shape a better future."
        />
        <ul className="mt-12 grid gap-[30px] sm:grid-cols-2 lg:mt-[30px] xl:grid-cols-4">
          {audiences.map((a) => (
            <li key={a.title} className="flex flex-col rounded-tile bg-sky p-[20px] pt-[29px] text-brand-ink lg:min-h-[540px]">
              <div className="relative aspect-[341/245] w-full overflow-hidden rounded-tile">
                <Image src={a.image} alt={a.alt} fill sizes="(min-width: 1280px) 341px, 50vw" className="object-cover" />
              </div>
              <h3 className="mt-[24px] text-[26px] leading-[39px] font-semibold">{a.title}</h3>
              <p className="mt-[15px] text-[16px] leading-[24px]">{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AboutCta() {
  return (
    <section className="relative isolate flex min-h-[600px] items-center overflow-hidden bg-navy-950 lg:min-h-[743px]">
      <Image
        src="/images/cta-child.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-[70%_center]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-950/10" />
      <div className="container-site flex flex-col gap-[15px] py-20">
        <p className="text-eyebrow">LET&apos;S BUILD THE FUTURE TOGETHER</p>
        <h2 className="text-h2 max-w-[582px]">Let&apos;s Create Something Amazing Together.</h2>
        <p className="max-w-[647px] text-[16px] leading-[25px] font-medium">
          Whether you&apos;re looking to introduce your child to technology, bring STEAM learning to your school or
          develop a digital solution for your organisation, Bonwire Tech Lab is ready to help you take the next step.
        </p>
        <div className="mt-[15px] flex flex-wrap gap-[20px] lg:gap-[30px]">
          <ButtonLink href={registerUrl} variant="white">
            Get Started
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline-white">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
