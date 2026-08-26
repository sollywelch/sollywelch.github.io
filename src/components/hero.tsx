import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion";
import { CVDownloadButton } from "@/components/cv-download-button";
import { heroContent } from "@/content/profile";

export function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pb-24 lg:pt-24">
      <FadeIn className="space-y-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">{heroContent.eyebrow}</p>
        <div className="space-y-6">
          <h1 className="max-w-4xl font-serif text-5xl leading-[0.95] tracking-tight text-[var(--text)] sm:text-6xl lg:text-7xl">
            {heroContent.headline}
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
            {heroContent.supportingCopy}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href={heroContent.primaryCta.href}
            className="btn-primary group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {heroContent.primaryCta.label}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <CVDownloadButton variant="secondary" />
        </div>
        <p className="text-sm leading-6 text-[var(--muted)]">{heroContent.smallText}</p>
      </FadeIn>

      <FadeIn delay={0.08} className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 lg:p-8">
        <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--background)] p-5">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">Positioning</p>
          <p className="mt-4 text-2xl font-semibold leading-tight text-[var(--text)]">
            Forward Deployed Engineer building AI systems from first conversation to production.
          </p>
        </div>
        <StaggerGroup className="mt-5 grid gap-4 sm:grid-cols-2">
          {[
            "Customer discovery and stakeholder communication",
            "Full-stack engineering across frontend, backend and AI",
            "Production-minded delivery under ambiguity",
            "Commercial awareness grounded in real engagements",
          ].map((item) => (
            <StaggerItem key={item}>
              <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--background)] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]">
                <p className="text-sm leading-6 text-[var(--muted)]">{item}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </FadeIn>
    </section>
  );
}
