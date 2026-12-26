"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { duration, ease, media, scrub } from "@/lib/motion";

/** Counts up when seen. The final number is in the HTML for search engines. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = `${value.toLocaleString("en-US")}+`;

  useGSAP(() => {
    const node = ref.current!;
    gsap.matchMedia().add(media.motion, () => {
      const count = { n: 0 };
      gsap.to(count, {
        n: value,
        duration: duration.count,
        scrollTrigger: { trigger: node, start: "top 90%", once: true },
        onUpdate: () => {
          node.textContent = `${Math.round(count.n).toLocaleString("en-US")}+`;
        },
      });
      return () => {
        node.textContent = final;
      };
    });
  }, { dependencies: [value, final], revertOnUpdate: true });

  return (
    <span>
      <span className="sr-only">{final}</span>
      <span ref={ref} aria-hidden="true">{final}</span>
    </span>
  );
}

/** Vertical line that draws itself as the visitor scrolls the list. */
export function DrawnList({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      gsap.from(line.current, {
        scaleY: 0,
        ease: ease.scroll,
        scrollTrigger: { trigger: ref.current, start: "top 75%", end: "bottom 60%", scrub: scrub.soft },
      });
    });
  });

  return (
    <div ref={ref} className="relative pl-8 sm:pl-10">
      <div className="absolute inset-y-2 left-0 w-px bg-line" />
      <div ref={line} className="absolute inset-y-2 left-0 w-px origin-top bg-mark" />
      {children}
    </div>
  );
}

/** Thin reading-progress line at the top of the page. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(ref.current, { scaleX: 0 }, {
      scaleX: 1,
      ease: ease.scroll,
      scrollTrigger: { start: 0, end: "max", scrub: scrub.tight },
    });
  });

  return <div ref={ref} aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-mark" style={{ transform: "scaleX(0)" }} />;
}
