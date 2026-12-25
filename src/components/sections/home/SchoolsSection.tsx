import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const schoolServices = [
  {
    title: "Robotics & STEAM Equipment",
    text: "Provide learners with access to robotics kits, technology tools and equipment that support practical STEAM activities.",
    icon: { src: "/icons/school-robot.svg", w: 46, h: 45 },
  },
  {
    title: "STEAM Curriculum Integration",
    text: "Support the introduction of structured STEAM learning experiences into your school's existing educational programme.",
    icon: { src: "/icons/school-book.svg", w: 54, h: 41 },
  },
  {
    title: "Teacher Training",
    text: "Equip educators with the knowledge and practical skills to guide students through robotics and technology-based learning.",
    icon: { src: "/icons/school-graduation.svg", w: 66, h: 40 },
  },
  {
    title: "Technical Support & Implementation",
    text: "Get support with setting up, integrating and maintaining practical STEAM learning environments within your institution.",
    icon: { src: "/icons/school-gear.svg", w: 57, h: 57 },
  },
];

export function SchoolServiceGrid() {
  return (
    <ul className="grid gap-[30px] sm:grid-cols-2">
      {schoolServices.map((s) => (
        <li key={s.title} className="flex flex-col gap-[15px] rounded-tile bg-sky p-[22px] text-brand-ink lg:min-h-[308px] lg:justify-center">
          <span className="flex size-[86px] items-center justify-center rounded-full bg-navy-600">
            <Image src={s.icon.src} alt="" width={s.icon.w} height={s.icon.h} unoptimized />
          </span>
          <h3 className="text-[22px] leading-[1.5] font-semibold lg:text-[26px]">{s.title}</h3>
          <p className="text-[16px] leading-[1.5]">{s.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function SchoolsSection() {
  return (
    <section className="bg-navy-600 py-20 lg:pt-[56px] lg:pb-[100px]">
      <div className="container-site grid gap-12 min-[1400px]:grid-cols-[minmax(0,882px)_minmax(0,651px)] min-[1400px]:justify-between min-[1400px]:gap-[70px]">
        <div>
          <SectionHeading
            align="left"
            eyebrow="FOR SCHOOLS & INSTITUTIONS"
            title="Build a Stronger STEAM Learning Environment."
            description="Give your students more opportunities to explore technology through practical learning. Bonwire Tech Lab works with schools and institutions to support STEAM education through robotics equipment, curriculum integration, teacher training and technical support."
          />
          <div className="mt-12 lg:mt-[55px]">
            <SchoolServiceGrid />
          </div>
          <ButtonLink href="/schools" variant="white" className="mt-12 text-navy-600 lg:mt-[65px]">
            Partner With Us
          </ButtonLink>
        </div>

        <div className="relative hidden min-h-[675px] self-center min-[1400px]:block">
          <div className="absolute top-0 right-0 h-[411px] w-[85%] overflow-hidden rounded-card">
            <Image
              src="/images/schools-1.webp"
              alt="Students in teal uniforms building a model house with electronics"
              fill
              sizes="554px"
              className="object-cover object-[center_80%]"
            />
          </div>
          <div className="absolute bottom-0 left-0 h-[371px] w-[86%] overflow-hidden rounded-card border-[12px] border-navy-600">
            <Image
              src="/images/schools-2.webp"
              alt="Teacher guiding pupils as they program a robot car on laptops"
              fill
              sizes="558px"
              className="object-cover"
            />
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-card sm:aspect-[16/9] lg:aspect-[21/9] min-[1400px]:hidden">
          <Image
            src="/images/schools-2.webp"
            alt="Teacher guiding pupils as they program a robot car on laptops"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
