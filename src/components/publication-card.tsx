import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { FadeIn } from "@/components/motion";
import { type Publication } from "@/content/publications";

export function PublicationCard({ publication }: { publication: Publication }) {
  const external = publication.href.startsWith("http") || publication.href.includes("INSERT");

  const body = (
    <>
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">{publication.outlet}</p>
        {publication.status ? (
          <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            {publication.status}
          </span>
        ) : null}
      </div>
      <h3 className="text-xl font-semibold tracking-tight text-[var(--text)]">{publication.title}</h3>
      <p className="text-sm leading-6 text-[var(--muted)]">{publication.summary}</p>
      <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text)]">
        {external ? `Read on ${publication.outlet}` : "Read case study"}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </>
  );

  const className =
    "flex h-full flex-col gap-5 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 transition hover:border-[var(--accent)]";

  return (
    <FadeIn>
      {external ? (
        <a
          href={publication.href}
          target={publication.href.startsWith("http") ? "_blank" : undefined}
          rel={publication.href.startsWith("http") ? "noreferrer" : undefined}
          className={className}
        >
          {body}
        </a>
      ) : (
        <Link href={publication.href} className={className}>
          {body}
        </Link>
      )}
    </FadeIn>
  );
}
