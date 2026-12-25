import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerNav, site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { NewsletterForm } from "./NewsletterForm";
import { SocialIcon } from "./SocialIcon";

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="text-[22px] leading-9 font-semibold lg:text-[24px]">{title}</h2>
      <ul className="mt-5 flex flex-col gap-[18px] lg:mt-[30px] lg:gap-[30px]">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="text-[16px] leading-6 text-white/85 transition-colors hover:text-gold">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute top-[30px] left-1/2 size-[776px] -translate-x-1/2 rounded-full bg-[#4b7bb5] opacity-25 blur-[150px]"
      />

      <div className="container-site relative pt-16 lg:pt-[77px]">
        <div className="grid gap-12 min-[1400px]:grid-cols-[minmax(0,560px)_repeat(4,auto)] min-[1400px]:justify-between min-[1400px]:gap-10">
          <div className="flex flex-col gap-[30px]">
            <Logo tone="light" size="lg" className="self-start" />
            <p className="max-w-[611px] text-[16px] leading-[26px] text-white/85">
              Building innovation and empowering futures through practical STEAM education, robotics and
              technology solutions. We help learners, schools and organisations turn ideas into possibilities.
            </p>
            <NewsletterForm />
          </div>

          <div className="grid grid-cols-2 gap-10 lg:grid-cols-[repeat(4,auto)] lg:justify-between min-[1400px]:contents">
            <Column title="QUICK LINKS" links={footerNav.quickLinks} />
            <Column title="Our Programmes" links={footerNav.programmes} />
            <Column title="SUPPORT" links={footerNav.support} />

            <div className="col-span-2 lg:col-span-1">
              <h2 className="text-[22px] leading-9 font-semibold lg:text-[24px]">Get In Touch</h2>
              <ul className="mt-5 flex flex-col gap-[30px] text-[16px] leading-5 text-white/85 lg:mt-[30px]">
                <li className="flex gap-[6px]">
                  <MapPin aria-hidden className="mt-0.5 size-[19px] shrink-0" />
                  <span className="max-w-[191px]">
                    {site.contact.address}
                    <span className="mt-1 block text-[14px] text-white/70">{site.contact.landmark}</span>
                  </span>
                </li>
                <li>
                  <a href={site.contact.phoneHref} className="flex gap-[5px] hover:text-gold">
                    <Phone aria-hidden className="size-[18px] shrink-0" />
                    {site.contact.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.contact.email}`} className="flex min-w-0 gap-[5px] [overflow-wrap:anywhere] hover:text-gold">
                    <Mail aria-hidden className="size-[18px] shrink-0" />
                    {site.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="mt-16 border-white/40 lg:mt-[100px]" />

        <div className="flex flex-col-reverse items-start justify-between gap-6 py-10 sm:flex-row sm:items-center lg:py-[100px]">
          <p className="text-[16px] leading-6 text-white/85">
            © 2026 Bonwire Tech Lab. All rights reserved.
          </p>
          <ul className="flex items-center gap-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Bonwire Tech Lab on ${s.label} (opens in a new tab)`}
                  className="flex size-11 items-center justify-center rounded-full text-white transition-colors hover:text-gold"
                >
                  <SocialIcon name={s.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
