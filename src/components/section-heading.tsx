export function SectionHeading({
  as: Heading = "h2",
  eyebrow,
  title,
  description,
}: {
  as?: "h1" | "h2";
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl space-y-4">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">{eyebrow}</p>
      ) : null}
      <Heading className="font-serif text-3xl leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
        {title}
      </Heading>
      {description ? <p className="text-base leading-7 text-[var(--muted)] sm:text-lg">{description}</p> : null}
    </div>
  );
}
