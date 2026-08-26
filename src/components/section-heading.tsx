export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl space-y-4">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">{eyebrow}</p>
      ) : null}
      <h2 className="font-serif text-3xl leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
        {title}
      </h2>
      {description ? <p className="text-base leading-7 text-[var(--muted)] sm:text-lg">{description}</p> : null}
    </div>
  );
}
