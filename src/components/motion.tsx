"use client";

import { animate, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Counts up when seen. The final number is in the HTML for search engines. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const final = `${value.toLocaleString("en-US")}+`;

  useEffect(() => {
    const node = ref.current;
    if (!inView || reduced || !node) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease,
      onUpdate: (n) => {
        node.textContent = `${Math.round(n).toLocaleString("en-US")}+`;
      },
    });
    return () => {
      controls.stop();
      node.textContent = final;
    };
  }, [inView, reduced, value, final]);

  return (
    <span className="tabular-nums">
      <span className="sr-only">{final}</span>
      <span ref={ref} aria-hidden="true">{final}</span>
    </span>
  );
}

/** Vertical line that draws itself as the visitor scrolls the list. */
export function DrawnList({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  return (
    <div ref={ref} className="relative pl-8 sm:pl-10">
      <div className="absolute inset-y-2 left-0 w-px bg-line" />
      <m.div className="absolute inset-y-2 left-0 w-px origin-top bg-mark" style={{ scaleY }} />
      {children}
    </div>
  );
}

/** Thin reading-progress line at the top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return <m.div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-mark" style={{ scaleX }} />;
}
