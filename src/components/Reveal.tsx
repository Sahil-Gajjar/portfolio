import type { ReactNode } from "react";

// These need no JavaScript of their own. The CSS is in globals.css and
// SmoothScroll.tsx marks each .reveal element when it is first seen.

type RevealProps = { children: ReactNode; delay?: number; className?: string; /** For content at the top of a page: plays at once. */ onLoad?: boolean };

/** Fades and lifts content into place the first time it is seen. */
export function Reveal({ children, delay = 0, className = "", onLoad = false }: RevealProps) {
  return (
    <div className={`${onLoad ? "enter" : "reveal"} ${className}`} style={{ [onLoad ? "animationDelay" : "transitionDelay"]: `${delay}s` }}>
      {children}
    </div>
  );
}

/** Headline words rise one after another from behind a mask. */
export function RisingText({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, i) => (
          <span key={i} className="-mb-[0.18em] mr-[0.24em] inline-block overflow-hidden pb-[0.18em] align-top last:mr-0">
            <span className="rise inline-block" style={{ animationDelay: `${i * 0.07}s` }}>{word}</span>
          </span>
        ))}
      </span>
    </>
  );
}
