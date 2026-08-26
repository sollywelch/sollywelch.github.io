export function SystemDiagram() {
  return (
    <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="grid gap-4 lg:grid-cols-[0.9fr_0.4fr_0.9fr_0.4fr_0.9fr] lg:items-center">
        <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--background)] p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Users and stakeholders</p>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            Discovery conversations, workflow understanding and iterative feedback.
          </p>
        </div>
        <div className="hidden text-center text-[var(--muted)] lg:block">→</div>
        <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--background)] p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Product interface</p>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            Frontend experience engineered around real tasks rather than a model demo.
          </p>
        </div>
        <div className="hidden text-center text-[var(--muted)] lg:block">→</div>
        <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--background)] p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">AI and integration layer</p>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            Retrieval, orchestration, model integration and production-minded backend components.
          </p>
        </div>
      </div>
    </div>
  );
}
