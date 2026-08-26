import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { StaggerGroup, StaggerItem } from "@/components/motion";
import { CVDownloadButton, EmailRevealButton } from "@/components/cv-download-button";
import { contactLinks, opportunityCopy } from "@/content/profile";

const iconGlyphs = {
  Email: "✉",
  LinkedIn: "in",
  GitHub: "<>",
} as const;

export function ContactPanel() {
  return (
    <div className="grid gap-6 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 lg:grid-cols-[1.2fr_1fr] lg:p-8">
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">Contact</p>
        <h2 className="font-serif text-3xl tracking-tight text-[var(--text)] sm:text-4xl">
          Open to high-ownership product and AI engineering roles.
        </h2>
        <p className="max-w-2xl text-base leading-7 text-[var(--muted)]">{opportunityCopy}</p>
      </div>

      <StaggerGroup className="grid gap-3">
        {contactLinks.map((link) => {
          if (link.label === "Email") {
            return (
              <StaggerItem key={link.label}>
                <EmailRevealButton />
              </StaggerItem>
            );
          }

          if (link.label === "Download CV") {
            return (
              <StaggerItem key={link.label}>
                <CVDownloadButton variant="contact" />
              </StaggerItem>
            );
          }

          const external = link.href.startsWith("http") || link.href.startsWith("mailto:");
          const icon = iconGlyphs[link.label as keyof typeof iconGlyphs] ?? "→";

          const leading = (
            <span className="flex items-center gap-3">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border)] text-xs font-semibold text-[var(--accent)]">
                {icon}
              </span>
              <span>
                <span className="block text-[var(--muted)]">{link.label}</span>
                <span className="text-[var(--text)]">{link.value}</span>
              </span>
            </span>
          );

          return (
            <StaggerItem key={link.label}>
              {external ? (
                <a
                  href={link.href}
                  className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--background)] px-4 py-4 text-sm transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  {leading}
                  <ArrowUpRight className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={link.href}
                  className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--background)] px-4 py-4 text-sm transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  {leading}
                  <ArrowUpRight className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                </Link>
              )}
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </div>
  );
}
