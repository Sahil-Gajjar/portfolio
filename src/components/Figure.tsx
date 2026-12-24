"use client";

import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useRef } from "react";

/** Cut-out photo that stands on the bottom line of its section and rises gently on scroll. */
export function Figure({ src, alt, width, height, className = "" }: { src: string; alt: string; width: number; height: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["18%", "0%"]);

  return (
    <div ref={ref} className={`backlight mx-auto w-full ${className}`}>
      <div className="relative overflow-hidden">
        <m.div className="will-change-transform" style={{ y: reduced ? 0 : y }}>
          <Image src={src} alt={alt} width={width} height={height} className="h-auto w-full" />
        </m.div>
      </div>
    </div>
  );
}
