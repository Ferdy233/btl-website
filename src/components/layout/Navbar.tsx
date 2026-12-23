"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { registerUrl, mainNav, moreNav } from "@/content/site";
import { Logo } from "@/components/ui/Logo";

function isActive(pathname: string, href: string) {
  const path = href.split("#")[0];
  return path === "/" ? pathname === "/" : pathname.startsWith(path);
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLLIElement>(null);

  // Close menus when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setMoreOpen(false);
  }

  useEffect(() => {
    if (!moreOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMoreOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="absolute inset-x-0 top-4 z-50 sm:top-8 xl:top-[68px]">
      <div className="container-site min-[1400px]:px-[104px]">
        <nav
          aria-label="Main"
          className="relative flex h-[76px] items-center justify-between rounded-[25px] bg-white pr-3 pl-6 text-navy-950 shadow-[0_10px_40px_-12px_rgba(6,23,44,0.35)] xl:h-[98px] xl:pr-[27px] xl:pl-[37px]"
        >
          <Logo />

          <ul className="hidden items-center gap-5 text-[15px] leading-[10px] font-medium xl:flex min-[1400px]:gap-7 2xl:gap-[45px]">
            {mainNav.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`py-3 transition-colors hover:text-gold ${active ? "text-gold" : ""}`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li ref={moreRef} className="relative">
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="true"
                onClick={() => setMoreOpen((o) => !o)}
                className="flex cursor-pointer items-center gap-2.5 py-3 transition-colors hover:text-gold"
              >
                More
                {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG from Figma */}
                <img
                  src="/icons/caret-down.svg"
                  alt=""
                  width={9.518}
                  height={5.518}
                  className={`transition-transform ${moreOpen ? "rotate-180" : ""}`}
                />
              </button>
              {moreOpen && (
                <ul className="absolute top-full right-0 mt-4 w-64 overflow-hidden rounded-[20px] bg-white py-2 text-[15px] leading-normal shadow-card">
                  {moreNav.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="block px-5 py-3 hover:bg-cream hover:text-gold">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href={registerUrl}
              className="hidden h-[52px] items-center justify-center rounded-btn bg-navy-950 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-navy-800 sm:inline-flex xl:h-[70px] min-[1400px]:w-[200px] 2xl:w-[250px]"
            >
              Enroll Now
            </Link>
            <button
              type="button"
              className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full hover:bg-cream xl:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div
            id="mobile-menu"
            className="mt-3 max-h-[calc(100dvh-120px)] overflow-y-auto rounded-[25px] bg-white p-4 text-navy-950 shadow-card xl:hidden"
          >
            <ul className="flex flex-col text-[17px] font-medium">
              {[...mainNav, ...moreNav].map((link) => {
                const active = isActive(pathname, link.href) && !link.href.includes("#");
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-2xl px-4 py-3.5 hover:bg-cream ${active ? "text-gold" : ""}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              href={registerUrl}
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex h-[60px] items-center justify-center rounded-btn bg-navy-950 font-semibold text-white"
            >
              Enroll Now
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
