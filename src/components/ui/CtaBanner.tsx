import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  actions: ReactNode;
  image?: string;
  imageAlt?: string;
};

/** "Ready to Build Something Amazing?" closing banner from the homepage, reusable on every page. */
export function CtaBanner({
  eyebrow,
  title,
  description,
  actions,
  image = "/images/cta-child.webp",
  imageAlt = "Smiling child playing with an educational coding robot at a classroom table",
}: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-600">
      <Image
        src="/images/pattern-triangles.svg"
        alt=""
        width={2199}
        height={612}
        unoptimized
        className="pointer-events-none absolute top-[-12px] left-[-165px] -z-10 h-[612px] w-[2199px] max-w-none"
      />
      <div className="container-site grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-10 lg:py-[33px]">
        <div className="flex flex-col gap-[15px] lg:py-[80px]">
          <p className="text-eyebrow">{eyebrow}</p>
          <h2 className="text-h2 max-w-[582px]">{title}</h2>
          <p className="max-w-[647px] text-[16px] leading-[25px] font-medium">{description}</p>
          <div className="mt-[15px] flex flex-wrap gap-[20px] lg:gap-[30px]">{actions}</div>
        </div>
        <div className="relative aspect-[702/522] w-full overflow-hidden rounded-card border-4 border-white lg:ml-auto lg:max-w-[702px]">
          <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 702px, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
