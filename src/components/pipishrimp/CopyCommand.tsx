"use client";

import { useState } from "react";

/** A shell command with a copy button. */
export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard access can be denied; the command stays selectable by hand.
    }
  };

  return (
    <div className="ps-cmd">
      <code>{command}</code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy command"}
        className="shrink-0 border border-[var(--ps-border-strong)] rounded px-2 py-1 text-xs text-[var(--ps-muted)] transition-colors hover:border-[var(--ps-accent)] hover:text-[var(--ps-accent)]"
      >
        {copied ? "copied" : "copy"}
      </button>
    </div>
  );
}
