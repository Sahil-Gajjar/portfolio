"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { duration, media, stagger } from "@/lib/motion";

/**
 * A number whose digits roll one full turn, like a counter, when first seen.
 * It starts and ends on the real number, so it is never empty or wrong.
 */
export function RollNumber({ value, delay = 0 }: { value: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const text = `${value.toLocaleString("en-US")}+`;

  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      gsap.to(ref.current!.querySelectorAll("[data-digit]"), {
        yPercent: -1000,
        duration: duration.count,
        delay,
        ease: "power3.inOut",
        stagger: stagger.items,
        scrollTrigger: { trigger: ref.current, start: "top 95%", once: true },
      });
    });
  });

  return (
    <span className="whitespace-nowrap">
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true" className="inline-flex leading-none">
        {[...text].map((char, i) =>
          /\d/.test(char) ? (
            <span key={i} className="relative block h-[1em] overflow-y-clip">
              <span data-digit className="block h-[1em]">
                {char}
                {Array.from({ length: 10 }, (_, step) => (
                  <span key={step} className="absolute inset-x-0 text-center" style={{ top: `${step + 1}em` }}>
                    {(Number(char) + step + 1) % 10}
                  </span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i}>{char}</span>
          ),
        )}
      </span>
    </span>
  );
}
