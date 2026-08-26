import type { Metadata } from "next";
import Image from "next/image";

import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { playPageContent } from "@/content/play";

export const metadata: Metadata = {
  title: "Play",
  description:
    "A quieter engineering project: Solly Welch’s long-term restoration and development of a 1971 MGB GT.",
  alternates: { canonical: "https://sollywelch.com/play/" },
  openGraph: {
    title: "Play - Solly Welch",
    description:
      "A quieter engineering project: Solly Welch’s long-term restoration and development of a 1971 MGB GT.",
    url: "https://sollywelch.com/play/",
    images: [
      {
        url: playPageContent.hero.image.src,
        alt: playPageContent.hero.image.alt,
      },
    ],
  },
};

export default function PlayPage() {
  return (
    <>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <FadeIn className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
              {playPageContent.hero.eyebrow}
            </p>
            <h1 className="font-serif text-5xl leading-[0.95] tracking-tight text-[var(--text)] sm:text-6xl">
              {playPageContent.hero.title}
            </h1>
            <p className="max-w-xl text-lg leading-8 text-[var(--muted)]">
              {playPageContent.hero.description}
            </p>
          </FadeIn>

          <FadeIn delay={0.08}>
            <figure className="overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]">
              <div className="relative aspect-[5/4] overflow-hidden">
                <Image
                  src={playPageContent.hero.image.src}
                  alt={playPageContent.hero.image.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </figure>
          </FadeIn>
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <FadeIn>
            <div className="space-y-5 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:border-[var(--accent)] lg:p-8">
              <SectionHeading title={playPageContent.story.title} />
              {playPageContent.story.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-8 text-[var(--muted)]">
                  {paragraph}
                </p>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:border-[var(--accent)] lg:p-8">
              <h2 className="font-serif text-2xl tracking-tight text-[var(--text)]">
                {playPageContent.specification.title}
              </h2>
              <StaggerGroup className="mt-5 space-y-3 text-sm leading-6 text-[var(--text)]">
                {playPageContent.specification.items.map((item) => (
                  <StaggerItem key={item}>
                    <li className="flex gap-3 list-none">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </FadeIn>
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading
          eyebrow="Gallery"
          title="A restoration story told through a few deliberate images."
          description="From finished result to stripped shell and rebuilt structure, the car’s development is best understood as a sequence of careful stages rather than a single before-and-after moment."
        />
        <div className="mt-10 space-y-6">
          <FadeIn>
            <figure className="overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]">
              <div className="relative aspect-[16/9] overflow-hidden md:aspect-[21/9]">
                <Image
                  src={playPageContent.gallery[0].src}
                  alt={playPageContent.gallery[0].alt}
                  fill
                  sizes="100vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <figcaption className="border-t border-[var(--border)] px-5 py-4 text-sm leading-6 text-[var(--muted)]">
                {playPageContent.gallery[0].caption}
              </figcaption>
            </figure>
          </FadeIn>

          <StaggerGroup className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {playPageContent.gallery.slice(1).map((image) => (
              <StaggerItem key={image.src}>
                <figure className="overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]">
                  <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[3/4]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                  <figcaption className="border-t border-[var(--border)] px-5 py-4 text-sm leading-6 text-[var(--muted)]">
                    {image.caption}
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <FadeIn>
            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:border-[var(--accent)] lg:p-8">
              <h2 className="font-serif text-2xl tracking-tight text-[var(--text)]">
                {playPageContent.timeline.title}
              </h2>
              <StaggerGroup className="mt-6 space-y-4">
                {playPageContent.timeline.items.map((item, index) => (
                  <StaggerItem key={item}>
                    <li className="flex gap-4 list-none">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-xs font-medium text-[var(--muted)]">
                        {index + 1}
                      </span>
                      <span className="pt-0.5 text-sm leading-6 text-[var(--text)]">{item}</span>
                    </li>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </FadeIn>

          <div className="space-y-8">
            <FadeIn delay={0.08}>
              <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:border-[var(--accent)] lg:p-8">
                <h2 className="font-serif text-2xl tracking-tight text-[var(--text)]">
                  {playPageContent.reflection.title}
                </h2>
                <p className="mt-4 text-base leading-8 text-[var(--muted)]">{playPageContent.reflection.body}</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.12}>
              <figure className="overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] transition duration-300 hover:border-[var(--accent)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src="/images/play/mgb/mgb6.jpg"
                    alt="Finished engine bay of the 1971 MGB GT with Oselli engine setup"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="border-t border-[var(--border)] px-5 py-4 text-sm leading-6 text-[var(--muted)]">
                  Finished engine bay featuring the Oselli Stage 2 1950cc setup.
                </figcaption>
              </figure>
            </FadeIn>
          </div>
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <FadeIn>
            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:border-[var(--accent)] lg:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">Instagram</p>
              <h2 className="mt-4 font-serif text-3xl tracking-tight text-[var(--text)]">
                {playPageContent.instagram.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--muted)]">
                {playPageContent.instagram.body}
              </p>
              <a
                href={playPageContent.instagram.href}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex rounded-full border border-[var(--border)] bg-[var(--background)] px-5 py-3 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                {playPageContent.instagram.label}
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:border-[var(--accent)] lg:p-8">
              <h2 className="font-serif text-2xl tracking-tight text-[var(--text)]">
                {playPageContent.otherSystems.title}
              </h2>
              <p className="mt-4 text-base leading-8 text-[var(--muted)]">{playPageContent.otherSystems.body}</p>
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
