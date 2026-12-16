import type { Metadata } from "next";

import { ConfidentialityNotice } from "@/components/confidentiality-notice";
import { MetricCard } from "@/components/metric-card";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { SystemDiagram } from "@/components/system-diagram";
import { mitsubishiCaseStudy } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

const caseStudyMetadata = pageMetadata(
  "/work/mitsubishi-intelligent-companion",
  mitsubishiCaseStudy.title,
  "Solly Welch’s contribution to a watsonx-powered generative AI solution for Mitsubishi Motors Canada.",
);

export const metadata: Metadata = {
  ...caseStudyMetadata,
  openGraph: { ...caseStudyMetadata.openGraph, type: "article" },
};

export default function MitsubishiCaseStudyPage() {
  return (
    <>
      <Section className="pb-10">
        <SectionHeading
          as="h1" eyebrow="Flagship case study"
          title={mitsubishiCaseStudy.title}
          description={mitsubishiCaseStudy.strapline}
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {mitsubishiCaseStudy.metrics.map((metric) => (
            <MetricCard key={metric.label} label={metric.label} value={metric.value} />
          ))}
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <ConfidentialityNotice message={mitsubishiCaseStudy.confidentialityNote} />
          <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">Role and scope</p>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Solly contributed within a wider IBM and customer team. His approved contribution areas include customer-facing technical discovery, core frontend and backend AI components, retrieval and model integration, iterative development and productionisation considerations.
            </p>
          </div>
        </div>
      </Section>

      <Section className="pt-0">
        <SystemDiagram />
      </Section>

      <Section className="pt-0">
        <div className="grid gap-6 lg:grid-cols-2">
          {mitsubishiCaseStudy.sections.map((section) => (
            <article key={section.title} className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--text)]">{section.title}</h2>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{section.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">What I owned</p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-[var(--text)]">
              {mitsubishiCaseStudy.owned.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">Decision summary</p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-[var(--text)]">
              {mitsubishiCaseStudy.decisions.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
