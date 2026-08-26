import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion";
import { Hero } from "@/components/hero";
import { CredibilityStrip } from "@/components/credibility-strip";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { MetricCard } from "@/components/metric-card";
import { SystemDiagram } from "@/components/system-diagram";
import { SkillCategory } from "@/components/skill-category";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { PublicationCard } from "@/components/publication-card";
import { ContactPanel } from "@/components/contact-panel";
import { ConfidentialityNotice } from "@/components/confidentiality-notice";
import { experienceItems } from "@/content/experience";
import { projects, mitsubishiCaseStudy } from "@/content/projects";
import { howIWorkStages, recognitionItems, siteConfig } from "@/content/profile";
import { publications } from "@/content/publications";
import { skillCategories } from "@/content/skills";

export const metadata: Metadata = {
  title: "Solly Welch - Forward Deployed Engineer building production AI systems",
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  const featuredProjects = projects.filter((project) => project.featured || project.slug !== "mitsubishi-intelligent-companion").slice(0, 4);

  return (
    <>
      <Hero />
      <CredibilityStrip />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Featured case study"
              title={mitsubishiCaseStudy.title}
              description="The clearest example of Solly’s ability to work directly with stakeholders, shape an AI product under ambiguity and contribute core full-stack delivery inside an enterprise engagement."
            />
            <ConfidentialityNotice message={mitsubishiCaseStudy.confidentialityNote} />
            <StaggerGroup className="grid gap-4 sm:grid-cols-3">
              {mitsubishiCaseStudy.metrics.map((metric) => (
                <StaggerItem key={metric.label}>
                  <MetricCard label={metric.label} value={metric.value} />
                </StaggerItem>
              ))}
            </StaggerGroup>
            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">What Solly owned</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[var(--text)]">
                {mitsubishiCaseStudy.owned.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/work/mitsubishi-intelligent-companion"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text)]"
            >
              Read the full case study
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-6">
            <SystemDiagram />
            <StaggerGroup className="grid gap-4 md:grid-cols-2">
              {mitsubishiCaseStudy.sections.slice(0, 4).map((section) => (
                <StaggerItem key={section.title}>
                  <article className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]">
                    <h3 className="text-lg font-semibold text-[var(--text)]">{section.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{section.body}</p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </Section>

      <Section id="selected-work" className="pt-0">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Selected work"
            title="A portfolio shaped around delivery, not demos."
            description="Selected projects show a mix of production AI, rapid enterprise prototypes, technical writing and planned public work that will make Solly’s engineering approach easier to inspect over time."
          />
          <Link href="/work" className="hidden text-sm font-medium text-[var(--muted)] md:inline">
            View all work
          </Link>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading
          eyebrow="How Solly works"
          title="An applied product-engineering process built for ambiguous environments."
          description="This is the shape of work Solly is strongest at: direct customer interaction, technical definition, full-stack implementation and iteration in the real world."
        />
        <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {howIWorkStages.map((stage, index) => (
            <StaggerItem key={stage.name}>
              <article className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]">
                <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">0{index + 1}</p>
                <h3 className="mt-4 text-xl font-semibold text-[var(--text)]">{stage.name}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{stage.description}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section className="pt-0">
        <SectionHeading
          eyebrow="Technical capabilities"
          title="Working across software, AI, infrastructure and delivery."
          description="Tools are grouped by where Solly has working or production experience across customer builds, rather than presented as inflated claims of expertise in every category."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {skillCategories.map((category) => (
            <SkillCategory key={category.title} title={category.title} items={category.items} />
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading
          eyebrow="Experience"
          title="A trajectory built around agency, customer contact and shipping software."
          description="From running a small consultancy to startup work and IBM Client Engineering, the through-line is ownership: understanding the problem, building the solution and helping it land with real users."
        />
        <div className="mt-10">
          <ExperienceTimeline items={experienceItems} />
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionHeading
              eyebrow="Writing and recognition"
              title="Technical communication and leadership beyond implementation."
              description="Solly’s profile is strengthened not just by shipping software, but by explaining complex systems clearly, mentoring other engineers and contributing to engineering communities."
            />
            <div className="mt-8 grid gap-4">
              {publications.map((publication) => (
                <PublicationCard key={publication.title} publication={publication} />
              ))}
            </div>
          </div>
          <FadeIn>
            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:border-[var(--accent)]">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">Recognition</p>
              <ul className="mt-5 space-y-4 text-sm leading-6 text-[var(--text)]">
                {recognitionItems.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </Section>

      <Section className="pt-0">
        <ContactPanel />
      </Section>
    </>
  );
}
