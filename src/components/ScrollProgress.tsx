"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease, scrub } from "@/lib/motion";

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
