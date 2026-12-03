"use client";

import { useState } from "react";

/** Copies a short text (the UPI ID) and confirms for two seconds. */
export function CopyButton({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => navigator.clipboard?.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); })}
      className="rounded-full border border-line px-3 py-1 text-sm font-semibold text-brand hover:bg-paper-2"
      aria-live="polite"
    >
      {copied ? `✓ ${done}` : label}
    </button>
  );
}
