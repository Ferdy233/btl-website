import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Plane, Trophy } from "lucide-react";
import { competitions, findCompetition } from "@/content/competitions";
import { enrolUrl } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { SectionStack } from "@/components/ui/SectionStack";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return competitions.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = findCompetition((await params).slug);
  if (!c) return {};
  return {
    title: c.result ? `${c.result} · ${c.label}` : c.label,
    description: c.summary,
    openGraph: { images: [c.cover.src] },
  };
}

export default async function CompetitionPage({ params }: Props) {
  const c = findCompetition((await params).slug);
  if (!c) notFound();

  return (
    <SectionStack>
      <PageHero
        size="compact"
        image={c.cover.src}
        imageAlt={c.cover.alt}
        imagePosition={c.coverPosition ?? "center 30%"}
        overlay="strong"
        eyebrow={`INTERNATIONAL COMPETITIONS · ${c.label.toUpperCase()}`}
        title={c.result ? `${c.result}.` : `${c.title}.`}
        description={c.summary}
      />

      <section className="bg-cream py-20 text-navy-950 lg:py-[100px]">
        <div className="container-site">
          <article className="mx-auto max-w-[800px]">
            <Link href="/competitions" className="inline-flex items-center gap-2 text-[15px] font-semibold text-navy-700 hover:underline">
              <ArrowLeft aria-hidden className="size-4" /> All competitions
            </Link>
            <p className="mt-8 text-[14px] font-semibold tracking-wide text-brand uppercase">{c.when}</p>
            <h2 className="mt-3 text-h2">{c.title}</h2>
            {c.result ? (
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[16px] font-semibold text-navy-950">
                <Trophy aria-hidden className="size-5" /> {c.result}
              </p>
            ) : c.tag ? (
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy-950 px-5 py-2.5 text-[16px] font-semibold text-white">
                <Plane aria-hidden className="size-5" /> {c.tag}
              </p>
            ) : null}
            <div className="mt-8 space-y-5 text-[18px] leading-[30px] text-navy-900">
              {c.story.map((para) =>
                para.startsWith("## ") ? (
                  <h3 key={para} className="pt-4 text-h3 text-navy-950">
                    {para.slice(3)}
                  </h3>
                ) : (
                  <p key={para.slice(0, 40)}>{para}</p>
                )
              )}
            </div>
          </article>
        </div>
      </section>

      <section className="bg-navy-950 py-20 lg:py-[100px]">
        <div className="container-site">
          <h2 className="text-h2">Photos From {c.label}</h2>
          <p className="mt-3 mb-10 text-[16px] text-white/80">Tap a photo to see it larger.</p>
          {c.gallerySections ? (
            <div className="space-y-12">
              {c.gallerySections.map((section) => (
                <div key={section.title}>
                  <h3 className="mb-6 text-h3">{section.title}</h3>
                  <PhotoGallery photos={section.photos} />
                </div>
              ))}
            </div>
          ) : (
            <PhotoGallery photos={c.gallery} />
          )}
          {c.video && (
            <figure className="mt-14">
              <h3 className="text-h3">Video</h3>
              <video
                controls
                playsInline
                preload="none"
                poster={c.video.poster}
                className={`mt-5 w-full rounded-[18px] bg-black ${c.video.portrait ? "aspect-[9/16] max-w-[380px]" : "aspect-video max-w-[900px]"}`}
              >
                <source src={c.video.src} type="video/mp4" />
              </video>
              <figcaption className="mt-3 text-[16px] text-white/80">{c.video.caption}</figcaption>
            </figure>
          )}
        </div>
      </section>

      <CtaBanner
        eyebrow="JOIN A TEAM"
        title="Could Your Child Be Next?"
        description="Learners build the skills for competitions like this in our robotics and coding programmes."
        image={c.gallery[0]?.src}
        imageAlt={c.gallery[0]?.alt}
        actions={
          <>
            <ButtonLink href={enrolUrl()} variant="white">
              Enrol Your Child
            </ButtonLink>
            <ButtonLink href="/contact?enquiry=competitions" variant="outline-white">
              Ask About Competitions
            </ButtonLink>
          </>
        }
      />
    </SectionStack>
  );
}
