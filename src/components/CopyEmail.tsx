"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

type Status = "idle" | "copied" | "failed";
const messages: Record<Status, string> = {
  idle: "Copy",
  copied: "Copied",
  failed: "Couldn’t copy. Select the address instead.",
};

/** The email address as a button that copies it. */
export function CopyEmail() {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    let next: Status = "copied";
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      next = "failed";
    }
    setStatus(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 3000);
  }

  const Icon = status === "copied" ? Check : Copy;
  return (
    <div>
      <button
        type="button"
        aria-label={`Copy email address ${site.email}`}
        onClick={copy}
        className="group flex min-h-12 flex-wrap items-center gap-x-4 gap-y-1 text-left font-display text-[clamp(1.3rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em] active:opacity-80"
      >
        <span className="select-text break-all underline decoration-text/40 decoration-2 underline-offset-8 transition-[text-decoration-color] duration-300 group-hover:decoration-text">{site.email}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-text/15 px-3.5 py-1 font-sans text-base font-medium tracking-normal transition-colors duration-300 group-hover:bg-text/25">
          <Icon size={17} aria-hidden="true" /> {messages[status]}
        </span>
      </button>
      <p role="status" className="sr-only">{status === "copied" ? "Email address copied" : status === "failed" ? messages.failed : ""}</p>
    </div>
  );
}
