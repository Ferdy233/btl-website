import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";

export function ProductsTeaser() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900">
      {/* Flowing line background + soft glow from the Figma file */}
      <Image
        src="/images/waves.svg"
        alt=""
        width={4172}
        height={3079}
        unoptimized
        className="pointer-events-none absolute top-1/2 left-[40%] -z-10 h-[1600px] w-auto max-w-none -translate-y-1/2 opacity-90"
      />
      <Image
        src="/images/glow-blue.svg"
        alt=""
        width={1335}
        height={1335}
        unoptimized
        className="pointer-events-none absolute top-1/2 right-[-300px] -z-10 size-[1335px] max-w-none -translate-y-1/2"
      />

      <div className="container-site grid items-center gap-6 pt-16 pb-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-8 md:py-16 xl:min-h-[528px] xl:grid-cols-[minmax(0,647px)_1fr] xl:py-0">
        <div className="flex flex-col gap-[15px]">
          <p className="text-eyebrow">EXPLORE OUR COLLECTION</p>
          <h2 className="text-h2 max-w-[582px]">Discover the Tools to Build What&apos;s Next.</h2>
          <p className="max-w-[647px] text-[16px] leading-[25px] font-medium">
            Explore our range of innovative robotics and technology kits designed to spark creativity, encourage
            experimentation and turn ideas into real-world creations.
          </p>
          <ButtonLink href="/products" variant="white" className="mt-[15px] self-start">
            Explore Products
          </ButtonLink>
        </div>
        {/* The kits sit in the right half of the photo, so smaller screens crop to them */}
        <div className="relative aspect-[5/4] w-full md:aspect-square xl:-my-[41px] xl:aspect-[1074/604]">
          <Image
            src="/images/products-kits.webp"
            alt="Robotics and STEAM kits displayed on stepped blue podiums"
            fill
            sizes="(min-width: 1280px) 58vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-[78%_center] xl:object-contain"
          />
        </div>
      </div>
    </section>
  );
}
