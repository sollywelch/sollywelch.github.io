export function ConfidentialityNotice({ message }: { message: string }) {
  return (
    <div className="rounded-[1.75rem] border border-dashed border-[var(--border)] bg-[var(--surface)] p-5 text-sm leading-6 text-[var(--muted)]">
      <p className="font-medium text-[var(--text)]">Confidentiality note</p>
      <p className="mt-2">{message}</p>
    </div>
  );
}
