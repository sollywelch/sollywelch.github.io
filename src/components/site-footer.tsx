import Link from "next/link";

import { footerLinks, siteConfig } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]/40">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-10 sm:px-6 lg:grid-cols-[1.4fr_0.8fr] lg:px-8">
        <div className="space-y-3">
          <p className="text-sm font-medium text-[var(--text)]">Solly Welch</p>
          <p className="max-w-xl text-sm leading-6 text-[var(--muted)]">
            Customer-facing Forward Deployed Engineer building AI systems from first conversation to production.
          </p>
          <p className="max-w-xl text-sm leading-6 text-[var(--muted)]">{siteConfig.footerNote}</p>
        </div>

        <div className="grid gap-2 sm:justify-self-end">
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--muted)] transition hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
