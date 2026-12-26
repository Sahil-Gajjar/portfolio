"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { useScene } from "@/lib/useScene";

/** Pulls its content a little towards a nearby mouse pointer. */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useScene(ref, {
    pointer: (root) => {
      const x = gsap.quickTo("[data-pull]", "x", { duration: 0.5 });
      const y = gsap.quickTo("[data-pull]", "y", { duration: 0.5 });
      const onMove = (event: PointerEvent) => {
        const box = root.getBoundingClientRect();
        x((event.clientX - box.left - box.width / 2) * 0.3);
        y((event.clientY - box.top - box.height / 2) * 0.35);
      };
      const onLeave = () => {
        x(0);
        y(0);
      };
      root.addEventListener("pointermove", onMove);
      root.addEventListener("pointerleave", onLeave);
      return () => {
        root.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerleave", onLeave);
      };
    },
  });

  // The padding is the magnetic field. The negative margin keeps it out of the layout.
  return <div ref={ref} className="-m-6 w-fit p-6"><div data-pull>{children}</div></div>;
}
