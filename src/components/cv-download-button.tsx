"use client";

import { useState, useRef, useEffect } from "react";
import { Download, X, Lock, Mail, Check } from "lucide-react";

const SHARED_PASSWORD = "xHJK#joi4rs£qSg!";
const CV_URL = "/solly-welch-cv.pdf";
const EMAIL = "sollywelch@rocketmail.com";

// ─── Shared modal shell ───────────────────────────────────────────────────────

function PasswordModal({
  title,
  description,
  open,
  onClose,
  onSuccess,
}: {
  title: string;
  description: string;
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) {
      dialogRef.current?.showModal();
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      dialogRef.current?.close();
      setPassword("");
      setError(false);
    }
  }, [open]);

  function handleDialogClick(e: React.MouseEvent<HTMLDialogElement>) {
    if (e.target === dialogRef.current) onClose();
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password === SHARED_PASSWORD) {
      onSuccess();
    } else {
      setError(true);
      setPassword("");
      inputRef.current?.focus();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClick={handleDialogClick}
      className="m-auto w-full max-w-sm rounded-[2rem] border border-[var(--border)] bg-[var(--background)] p-0 shadow-lg backdrop:bg-black/40 backdrop:backdrop-blur-sm open:flex open:flex-col"
    >
      <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
        <p className="text-sm font-semibold text-[var(--text)]">{title}</p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-1 text-[var(--muted)] transition hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 p-6">
        <p className="text-sm leading-6 text-[var(--muted)]">{description}</p>
        <div className="space-y-2">
          <label htmlFor="modal-password" className="block text-xs font-medium text-[var(--text)]">
            Password
          </label>
          <input
            ref={inputRef}
            id="modal-password"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError(false);
            }}
            autoComplete="off"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 aria-[invalid=true]:border-red-400"
            aria-invalid={error}
            aria-describedby={error ? "modal-password-error" : undefined}
          />
          {error && (
            <p id="modal-password-error" className="text-xs text-red-500">
              Incorrect password. Please try again.
            </p>
          )}
        </div>
        <button
          type="submit"
          className="btn-primary w-full rounded-full py-3 text-sm font-medium transition hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          Continue
        </button>
      </form>
    </dialog>
  );
}

// ─── CV download button ───────────────────────────────────────────────────────

export function CVDownloadButton({
  variant = "secondary",
}: {
  variant?: "secondary" | "contact";
}) {
  const [open, setOpen] = useState(false);

  function handleSuccess() {
    setOpen(false);
    const a = document.createElement("a");
    a.href = CV_URL;
    a.download = "Solly-Welch-CV.pdf";
    a.click();
  }

  return (
    <>
      {variant === "secondary" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          Download CV
          <Download className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex w-full items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--background)] px-4 py-4 text-sm transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <span className="flex items-center gap-3">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border)] text-xs font-semibold text-[var(--accent)]">
              ↓
            </span>
            <span>
              <span className="block text-[var(--muted)]">Download CV</span>
              <span className="text-[var(--text)]">PDF résumé</span>
            </span>
          </span>
          <Lock className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
        </button>
      )}

      <PasswordModal
        title="Download CV"
        description="Enter the password to download my CV. If you don't have it, reach out via the contact form."
        open={open}
        onClose={() => setOpen(false)}
        onSuccess={handleSuccess}
      />
    </>
  );
}

// ─── Email reveal button ──────────────────────────────────────────────────────

export function EmailRevealButton() {
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  function handleSuccess() {
    setOpen(false);
    setRevealed(true);
  }

  function handleCopy() {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  if (revealed) {
    return (
      <div className="flex w-full items-center justify-between rounded-2xl border border-[var(--accent)] bg-[var(--background)] px-4 py-4 text-sm">
        <span className="flex items-center gap-3">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border)] text-xs font-semibold text-[var(--accent)]">
            ✉
          </span>
          <span>
            <span className="block text-[var(--muted)]">Email</span>
            <a
              href={`mailto:${EMAIL}`}
              className="text-[var(--text)] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {EMAIL}
            </a>
          </span>
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy email address"
          className="rounded-md p-1 text-[var(--muted)] transition hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          {copied ? <Check className="h-4 w-4 text-green-500" /> : <Mail className="h-4 w-4" />}
        </button>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-full items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--background)] px-4 py-4 text-left text-sm transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        <span className="flex items-center gap-3">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border)] text-xs font-semibold text-[var(--accent)]">
            ✉
          </span>
          <span>
            <span className="block text-[var(--muted)]">Email</span>
            <span className="text-[var(--text)]">Click to reveal</span>
          </span>
        </span>
        <Lock className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
      </button>

      <PasswordModal
        title="Reveal email"
        description="Enter the password to reveal my email address. If you don't have it, reach out via LinkedIn."
        open={open}
        onClose={() => setOpen(false)}
        onSuccess={handleSuccess}
      />
    </>
  );
}
