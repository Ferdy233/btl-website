"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Bot, Box, Gamepad2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import type { Programme } from "@/content/programs";

// Programmes without a photo in the Figma file get an illustrated panel until photos are supplied.
const fallbackIcons: Record<string, typeof Bot> = {
  "artificial-intelligence": Bot,
  "3d-design-printing": Box,
  "game-development": Gamepad2,
};

export function ProgrammeCarousel({ items }: { items: Programme[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 30 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-[30px] flex justify-end gap-5">
        <ArrowButton direction="prev" disabled={!canPrev} onClick={() => scroll(-1)} />
        <ArrowButton direction="next" disabled={!canNext} onClick={() => scroll(1)} />
      </div>

      <ul
        ref={track}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-[30px] overflow-x-auto scroll-smooth px-5 pb-2 sm:-mx-8 sm:px-8 xl:mx-0 xl:px-0"
        aria-label="Programmes"
      >
        {items.map((p, i) => {
          const Icon = fallbackIcons[p.slug] ?? Bot;
          return (
            <li
              key={p.slug}
              className="flex w-[85%] shrink-0 snap-start flex-col items-center rounded-card border border-[#014497] bg-white px-[23px] pt-[43px] pb-[34px] text-center text-navy-900 sm:w-[calc((100%-30px)/2)] lg:w-[calc((100%-60px)/3)]"
            >
              <div className="relative aspect-[470/289] w-full overflow-hidden rounded-card">
                {p.image ? (
                  <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 470px, 85vw" className="object-cover" />
                ) : (
                  <div className="flex size-full items-center justify-center bg-gradient-to-br from-navy-600 to-navy-950">
                    <Icon aria-hidden className="size-24 text-sky" strokeWidth={1.25} />
                  </div>
                )}
              </div>
              <h3 className="text-h3 mt-[15px] leading-[25px]">{p.title}</h3>
              <p className="mt-[15px] max-w-[447px] flex-1 text-[16px] leading-[20px] font-medium">{p.summary}</p>
              <ButtonLink
                href={`/programs#${p.slug}`}
                variant={i === 0 ? "navy" : "outline-navy"}
                className="mt-[30px]"
                aria-label={`Learn more about ${p.title}`}
              >
                Learn More
              </ButtonLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ArrowButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Previous programmes" : "Next programmes"}
      className="cursor-pointer rounded-full transition-opacity hover:opacity-80 disabled:cursor-default disabled:opacity-40"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG from Figma */}
      <img src={direction === "prev" ? "/icons/arrow-prev.svg" : "/icons/arrow-next.svg"} alt="" width={65} height={64} />
    </button>
  );
}
