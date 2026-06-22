"use client";

import { useState } from "react";
import { CopyIcon, CheckIcon } from "./icons";

export default function CopyButton({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        // Legacy fallback
        const el = document.createElement("textarea");
        el.value = value;
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked — silently ignore */
    }
  }

  return (
    <span className="relative inline-flex shrink-0">
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied to clipboard" : "Copy command"}
        className={`inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
          copied
            ? "border-primary/60 bg-primary/10 text-primary"
            : "border-line-strong bg-paper-soft/70 text-ink-soft hover:border-primary/60 hover:text-primary"
        } ${className}`}
      >
        {copied ? (
          <CheckIcon className="h-4 w-4 text-primary" />
        ) : (
          <CopyIcon className="h-4 w-4" />
        )}
      </button>
      <span
        aria-hidden
        className={`pointer-events-none absolute -top-8 right-0 rounded-md border border-primary/40 bg-paper-card px-2 py-1 font-mono text-xs text-primary shadow-md transition-all duration-200 ${
          copied ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
        }`}
      >
        Copied!
      </span>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </span>
  );
}
