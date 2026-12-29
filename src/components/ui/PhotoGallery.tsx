"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/content/competitions";

/** A grid of photos; clicking one opens it large, with previous/next (also arrow keys) and Esc to close. */
export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const show = (i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const step = useCallback(
    (by: number) => setOpen((i) => (i === null ? i : (i + by + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (open === null) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const photo = open === null ? null : photos[open];

  return (
    <>
      <ul className="grid grid-cols-2 gap-[12px] sm:gap-[16px] md:grid-cols-3 xl:grid-cols-4">
        {photos.map((p, i) => (
          <li key={p.src}>
            <button
              type="button"
              onClick={() => show(i)}
              className="group relative block aspect-[5/4] w-full cursor-zoom-in overflow-hidden rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                className={`object-cover transition-transform duration-500 group-hover:scale-105 ${p.portrait ? "object-[50%_25%]" : ""}`}
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={photo?.alt}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-navy-950/95"
      >
        {photo && (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-8" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="relative h-[75dvh] w-full max-w-[1200px]">
              <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" priority />
            </div>
            <p className="max-w-[800px] text-center text-[16px] text-white/90">
              {photo.alt} <span className="text-white/60">· {open! + 1} of {photos.length}</span>
            </p>
            <div className="flex gap-3">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                <ChevronLeft className="size-6" />
              </button>
              <button type="button" onClick={close} aria-label="Close" className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                <X className="size-6" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                <ChevronRight className="size-6" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
