import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  image: string;
  imageAlt: string;
  /** Focal point for object-position, e.g. "70% center". */
  imagePosition?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  size?: "full" | "compact";
  /** "light" suits photos that already fade to navy (Figma exports); "strong" for any other photo. */
  overlay?: "light" | "strong";
};

/**
 * Full-bleed photo hero used at the top of every page. The Figma photos already
 * fade to navy on the left; the extra gradient keeps text readable on narrow screens
 * where the subject sits behind the copy.
 */
export function PageHero({
  image,
  imageAlt,
  imagePosition = "70% center",
  eyebrow,
  title,
  description,
  actions,
  size = "full",
  overlay = "light",
}: Props) {
  const height =
    size === "full"
      ? "min-h-[760px] lg:min-h-[min(1117px,max(860px,100svh))]"
      : "min-h-[620px] lg:min-h-[760px]";

  return (
    <section className={`relative isolate flex items-center overflow-hidden bg-navy-950 ${height}`}>
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover"
        style={{ objectPosition: imagePosition }}
      />
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-950/70 to-navy-950/10 ${
          overlay === "strong"
            ? "xl:from-navy-950/95 xl:via-navy-950/65 xl:to-navy-950/5"
            : "xl:from-navy-950/90 xl:via-navy-950/45 xl:to-transparent min-[1600px]:from-navy-950/60 min-[1600px]:via-transparent"
        }`}
      />

      <div className="container-site pt-[140px] pb-20 lg:pt-[100px]">
        <div className="max-w-[842px]">
          {eyebrow && <p className="text-eyebrow mb-6 text-gold">{eyebrow}</p>}
          <h1 className="text-display text-balance">{title}</h1>
          {description && (
            <p className="mt-[30px] max-w-[822px] text-[16px] leading-[26px] sm:text-[18px] sm:leading-[30px]">
              {description}
            </p>
          )}
          {actions && <div className="mt-[30px] flex flex-wrap gap-[20px] lg:gap-[30px]">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
