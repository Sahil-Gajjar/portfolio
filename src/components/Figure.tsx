"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease, media } from "@/lib/motion";

/** Cut-out photo that stands on the bottom line of its section and rises gently on scroll. */
export function Figure({ src, alt, width, height, className = "" }: { src: string; alt: string; width: number; height: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      gsap.from(photo.current, {
        yPercent: 18,
        ease: ease.scroll,
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: true },
      });
    });
  });

  return (
    <div ref={ref} className={`backlight mx-auto w-full ${className}`}>
      <div className="relative overflow-hidden">
        <div ref={photo} className="will-change-transform">
          <Image src={src} alt={alt} width={width} height={height} className="h-auto w-full" />
        </div>
      </div>
    </div>
  );
}
