import type { Metadata } from "next";
import Link from "next/link";

import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected case studies and projects covering production AI, enterprise prototypes, technical writing and planned public builds by Solly Welch.",
  alternates: { canonical: "/work" },
};

const categories = [
  "Production AI",
  "Enterprise prototypes",
  "Full-stack systems",
  "Technical writing",
  "Personal projects",
] as const;

export default function WorkPage() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Work"
        title="Case studies and projects organised around real delivery contexts."
        description="This page groups Solly’s work by the kind of engineering and product problem it represents: production AI systems, enterprise prototypes, technical communication and planned public projects that will become stronger evidence over time."
      />

      <div className="mt-10 flex flex-wrap gap-3">
        {categories.map((category) => (
          <span
            key={category}
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--muted)]"
          >
            {category}
          </span>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <div className="mt-12 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 lg:p-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">Need more detail?</p>
        <h2 className="mt-4 font-serif text-3xl tracking-tight text-[var(--text)]">The flagship case study goes deepest on delivery context and engineering scope.</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-[var(--muted)]">
          Where customer confidentiality allows, Solly focuses on the actual shape of the work: what problem had to be defined, what he owned, how the solution evolved and what outcomes are approved for publication.
        </p>
        <Link href="/work/mitsubishi-intelligent-companion" className="mt-6 inline-flex text-sm font-medium text-[var(--text)]">
          Read the Mitsubishi Motors Canada case study →
        </Link>
      </div>
    </Section>
  );
}
