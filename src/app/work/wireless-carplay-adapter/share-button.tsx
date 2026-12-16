"use client";

import { useState } from "react";

export function ShareButton({ title, url }: { title: string; url: string }) {
  const [status, setStatus] = useState("");

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setStatus("Link copied");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("Share this link");
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={share}
        className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium hover:border-[var(--accent)]"
      >
        Share case study
      </button>
      <span role="status" className="ml-3 text-sm text-[var(--muted)]">{status}</span>
      {status === "Share this link" && <a className="block break-all underline" href={url}>{url}</a>}
    </div>
  );
}
