import { StaggerGroup, StaggerItem } from "@/components/motion";
import { type ExperienceItem } from "@/content/experience";

export function ExperienceTimeline({ items }: { items: ExperienceItem[] }) {
  return (
    <StaggerGroup className="relative space-y-8 before:absolute before:left-[0.55rem] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-[var(--border)]">
      {items.map((item) => (
        <StaggerItem key={`${item.company}-${item.role}`}>
          <li className="relative pl-8 list-none">
            <span
              className="absolute left-0 top-2 h-4 w-4 rounded-full border border-[var(--border)] bg-[var(--background)]"
              aria-hidden="true"
            />
            <article className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">{item.company}</p>
                  <h3 className="text-xl font-semibold tracking-tight text-[var(--text)]">{item.role}</h3>
                  <p className="text-sm text-[var(--muted)]">
                    {[item.location, `${item.start} to ${item.end}`].filter(Boolean).join(" · ")}
                  </p>
                </div>
                {item.emphasis === "primary" ? (
                  <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                    Current focus
                  </span>
                ) : null}
              </div>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{item.summary}</p>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-[var(--text)]">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
