import { testimonials, type Testimonial } from "@/content/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";

function initials(name: string) {
  return name
    .replace(/^(Mrs?|Ms|Dr)\.\s*/, "")
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}

function Card({ t, hidden }: { t: Testimonial; hidden?: boolean }) {
  return (
    <figure
      aria-hidden={hidden}
      className="flex w-[min(85vw,610px)] shrink-0 flex-col justify-between gap-6 rounded-card bg-white p-[33px] text-navy-950"
    >
      <blockquote className="text-[16px] leading-[25px]">“{t.quote}”</blockquote>
      <figcaption className="flex items-center gap-4">
        <span className="flex size-12 items-center justify-center rounded-full bg-navy-600 text-[16px] font-semibold text-white">
          {initials(t.name)}
        </span>
        <span>
          <span className="block text-[20px] leading-[30px] font-semibold">{t.name}</span>
          <span className="block text-[14px] leading-[18px] text-navy-700">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function Row({ items, reverse }: { items: Testimonial[]; reverse?: boolean }) {
  return (
    <div className="flex overflow-hidden">
      <div className={`flex w-max gap-[30px] pr-[30px] ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {items.map((t) => (
          <Card key={t.name} t={t} />
        ))}
        {/* Duplicate for a seamless loop; hidden from assistive tech */}
        {items.map((t) => (
          <Card key={`${t.name}-dup`} t={t} hidden />
        ))}
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-20 lg:py-[137px]">
      <div
        aria-hidden
        className="pointer-events-none absolute top-[101px] left-1/2 -z-10 size-[982px] -translate-x-1/2 rounded-full bg-[#4b7bb5] opacity-30 blur-[150px]"
      />
      <div className="container-site">
        <SectionHeading
          eyebrow="WHAT PEOPLE SAY ABOUT US"
          title="Real Experiences. Inspiring Possibilities."
          description="From a child's first robotics project to schools creating new opportunities for STEAM learning, discover how Bonwire Tech Lab is making technology more engaging, practical and accessible."
        />
      </div>
      <div className="marquee-pause mt-12 flex flex-col gap-[30px] lg:mt-[30px]">
        <Row items={testimonials.slice(0, 3)} />
        <Row items={testimonials.slice(3)} reverse />
      </div>
    </section>
  );
}
