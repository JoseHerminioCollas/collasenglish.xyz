"use client";

import { useEffect, useRef, useState } from "react";

function LinkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5" />
      <path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5" />
    </svg>
  );
}

/**
 * Copies a link to an anchor on this page (e.g. …/gramatica/#sustantivo),
 * puts the anchor in the address bar without jumping, and shows a short
 * confirmation. Records a GA4 `copy_link` event.
 */
export default function CopyLinkButton({
  anchor,
  title,
  copiedText,
  failedText,
}: {
  anchor: string;
  /** Hover text and accessible name, e.g. "Copiar enlace a «Sustantivo»". */
  title: string;
  copiedText: string;
  failedText: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    const url = `${window.location.origin}${window.location.pathname}#${anchor}`;
    window.history.replaceState(null, "", `#${anchor}`);
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
      window.gtag?.("event", "copy_link", { anchor });
    } catch {
      setStatus("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <span className="inline-flex items-center gap-2 align-middle">
      <button
        type="button"
        onClick={copy}
        title={title}
        aria-label={title}
        className="p-1 rounded opacity-40 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 transition"
      >
        <LinkIcon />
      </button>
      <span role="status" className="text-sm font-normal">
        {status === "copied" ? copiedText : status === "failed" ? failedText : ""}
      </span>
    </span>
  );
}
