import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { FadeIn } from "@/components/motion";
import { type Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  const external = project.href.startsWith("http") || project.href.includes("INSERT");

  const content = (
    <>
      <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
        <span>{project.category}</span>
        {project.status ? <span>{project.status}</span> : null}
      </div>
      <div className="space-y-3">
        <h3 className="text-xl font-semibold tracking-tight text-[var(--text)]">{project.title}</h3>
        <p className="text-sm leading-6 text-[var(--muted)]">{project.summary}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]"
          >
            {tag}
          </span>
        ))}
      </div>
      {project.metrics?.length ? (
        <dl className="grid gap-3 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
              <dt className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">{metric.label}</dt>
              <dd className="mt-2 text-lg font-semibold text-[var(--text)]">{metric.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text)]">
        {project.href === "/work" ? "View overview" : "View project"}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </>
  );

  const className =
    "group flex h-full flex-col justify-between gap-6 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] focus-within:border-[var(--accent)]";

  return (
    <FadeIn>
      {external ? (
        <a
          href={project.href}
          target={project.href.startsWith("http") ? "_blank" : undefined}
          rel={project.href.startsWith("http") ? "noreferrer" : undefined}
          className={className}
        >
          {content}
        </a>
      ) : (
        <Link href={project.href} className={className}>
          {content}
        </Link>
      )}
    </FadeIn>
  );
}
