import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-navy-950 pt-[160px] pb-24">
      <div className="container-site flex flex-col items-start gap-6">
        <p className="text-eyebrow text-gold">404 — PAGE NOT FOUND</p>
        <h1 className="text-display max-w-[800px]">This page took a wrong turn.</h1>
        <p className="max-w-[600px] text-[18px] leading-[30px]">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s get you back on track.
        </p>
        <div className="flex flex-wrap gap-5">
          <ButtonLink href="/" variant="white">
            Back to Home
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline-white">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
