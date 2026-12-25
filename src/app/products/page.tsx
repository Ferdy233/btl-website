import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionStack } from "@/components/ui/SectionStack";
import { site } from "@/content/site";
import { formatCedis, primebookStandard, productGroups } from "@/content/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Robotics kits, electronics sets and classroom STEAM bundles that spark creativity and hands-on learning at home and in school.",
};

export default function ProductsPage() {
  return (
    <SectionStack>
      <section className="relative isolate overflow-hidden bg-navy-900 pt-[150px] pb-16 lg:min-h-[860px] lg:pt-[200px]">
        <Image
          src="/images/waves.svg"
          alt=""
          width={4172}
          height={3079}
          unoptimized
          preload
          className="pointer-events-none absolute top-1/2 left-[40%] -z-10 h-[1700px] w-auto max-w-none -translate-y-1/2"
        />
        <Image
          src="/images/glow-blue.svg"
          alt=""
          width={1335}
          height={1335}
          unoptimized
          className="pointer-events-none absolute top-1/2 right-[-300px] -z-10 size-[1335px] max-w-none -translate-y-1/2"
        />
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 min-[1400px]:grid-cols-[minmax(0,680px)_1fr]">
          <div className="flex flex-col gap-[30px]">
            <p className="text-eyebrow">EXPLORE OUR COLLECTION</p>
            <h1 className="text-display text-balance">Discover the Tools to Build What&apos;s Next.</h1>
            <p className="max-w-[647px] text-[18px] leading-[30px]">
              Explore our range of innovative robotics and technology kits designed to spark creativity, encourage
              experimentation and turn ideas into real-world creations.
            </p>
            <div className="flex flex-wrap gap-[20px] min-[1400px]:gap-[30px]">
              <ButtonLink href="#catalogue" variant="white">
                Browse Kits
              </ButtonLink>
              <ButtonLink href="/contact?enquiry=products" variant="outline-white">
                Request a Quote
              </ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[1074/604] w-full">
            <Image
              src="/images/products-kits.webp"
              alt="Robotics and STEAM kits displayed on stepped blue podiums"
              fill
              preload
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      <section id="catalogue" className="scroll-mt-8 bg-navy-600 py-20 lg:py-[114px]">
        <div className="container-site">
          <SectionHeading
            eyebrow="OUR KITS"
            title="Kits for Every Age and Ambition."
            description="Robotics, electronics and coding kits, plus affordable Primebook laptops, for learners at home and in school. Buying for a classroom or STEAM centre? Ask us about quantities."
          />

          <div className="mt-14 flex flex-col gap-14 lg:mt-[60px] lg:gap-[70px]">
            {productGroups.map((group) => {
              const Icon = group.icon;
              return (
                <section key={group.id} aria-labelledby={`group-${group.id}`}>
                  <div className="flex items-center gap-4">
                    <span className="flex size-[56px] shrink-0 items-center justify-center rounded-full bg-sky text-navy-600">
                      <Icon aria-hidden className="size-7" strokeWidth={1.6} />
                    </span>
                    <div>
                      <h2 id={`group-${group.id}`} className="text-[26px] leading-[1.3] font-semibold text-white lg:text-[32px]">
                        {group.title}
                      </h2>
                      {group.subtitle && <p className="text-[15px] text-sky">{group.subtitle}</p>}
                    </div>
                  </div>

                  <ul className="mt-[30px] grid gap-[20px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
                    {group.products.map((product) => (
                      <li
                        key={product.name}
                        className={`${group.tint} flex flex-col rounded-tile p-[23px] text-brand-ink`}
                      >
                        {product.image && (
                          <div className="relative mb-[20px] aspect-[5/4] overflow-hidden rounded-[10px] bg-navy-600">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              sizes="(min-width: 1152px) 360px, (min-width: 640px) 50vw, 100vw"
                              className="object-cover"
                            />
                          </div>
                        )}
                        <h3 className="text-[22px] leading-[1.3] font-semibold lg:text-[24px]">{product.name}</h3>
                        {product.description && (
                          <p className="mt-2 text-[15px] leading-[1.5]">{product.description}</p>
                        )}
                        {product.includes && (
                          <p className="mt-2 text-[15px] leading-[1.5]">Includes {product.includes}</p>
                        )}
                        {product.specs && (
                          <ul className="mt-[15px] flex flex-col gap-2 text-[15px] leading-[1.45]">
                            {product.specs.map((spec) => (
                              <li key={spec} className="flex gap-2">
                                <Check aria-hidden className="mt-[3px] size-4 shrink-0" strokeWidth={2.5} />
                                {spec}
                              </li>
                            ))}
                          </ul>
                        )}
                        {product.price !== undefined ? (
                          <p className="mt-[18px] flex-1 text-[28px] leading-none font-semibold text-navy-950 lg:text-[32px]">
                            {formatCedis(product.price)}
                          </p>
                        ) : (
                          <p className="mt-[18px] flex-1 text-[20px] leading-tight font-semibold text-navy-950 lg:text-[22px]">
                            Price on request
                          </p>
                        )}
                        <a
                          href="/contact?enquiry=products"
                          aria-label={`Enquire about ${product.name}`}
                          className="mt-[25px] inline-flex h-[56px] items-center justify-between gap-3 rounded-btn bg-cream px-[25px] text-[16px] font-semibold text-brand transition-colors hover:bg-white"
                        >
                          Enquire
                          <span aria-hidden className="font-inter text-[14px]">
                            →
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>

                  {group.id === "primebook" && (
                    <div className="mt-[20px] rounded-tile border border-white/20 p-[23px] text-white lg:mt-[30px]">
                      <h3 className="text-[18px] font-semibold">Standard on all three models</h3>
                      <ul className="mt-[15px] grid gap-x-8 gap-y-2 text-[15px] leading-[1.45] text-white/90 sm:grid-cols-2 lg:grid-cols-3">
                        {primebookStandard.map((item) => (
                          <li key={item} className="flex gap-2">
                            <Check aria-hidden className="mt-[3px] size-4 shrink-0 text-sky" strokeWidth={2.5} />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-[15px] text-[13px] text-white/70">
                        Battery life varies with use. Specs reflect the Ghana supplier sheet.
                      </p>
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          <p className="mt-12 text-center text-[15px] text-white/85">
            Prices are in Ghana cedis and may change. Contact us to confirm availability, or call/WhatsApp{" "}
            <a href={site.contact.whatsappHref} className="font-semibold text-white underline underline-offset-2 hover:text-gold">
              {site.contact.phone}
            </a>
            .
          </p>
        </div>
      </section>

      <CtaBanner
        eyebrow="BUYING FOR A SCHOOL?"
        title="Equip a Whole Classroom."
        description="We supply kits in classroom quantities, set up your STEAM space and train your teachers to use every piece of equipment with confidence."
        image="/images/schools-1.webp"
        imageAlt="Students building a model house with electronics"
        actions={
          <>
            <ButtonLink href="/schools" variant="white">
              School Packages
            </ButtonLink>
            <ButtonLink href="/contact?enquiry=products" variant="outline-white">
              Request a Quote
            </ButtonLink>
          </>
        }
      />
    </SectionStack>
  );
}
