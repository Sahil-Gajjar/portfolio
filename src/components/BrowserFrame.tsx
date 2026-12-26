"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { useScene } from "@/lib/useScene";

/** A real screenshot in a browser window. It stands up as it scrolls in and leans towards the pointer. */
export function BrowserFrame({ src, alt, address }: { src: string; alt: string; address: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useScene(ref, {
    desktop: (root) => {
      gsap.fromTo("[data-stand]", { rotationX: 22, y: 50 }, {
        rotationX: 0,
        y: 0,
        ease: ease.scroll,
        scrollTrigger: { trigger: root, start: "top bottom", end: "top 35%", scrub: true },
      });
    },
    pointer: (root) => {
      const x = gsap.quickTo("[data-lean]", "rotationY", { duration: 0.6 });
      const y = gsap.quickTo("[data-lean]", "rotationX", { duration: 0.6 });
      const onMove = (event: PointerEvent) => {
        const box = root.getBoundingClientRect();
        x(((event.clientX - box.left) / box.width - 0.5) * 9);
        y(((event.clientY - box.top) / box.height - 0.5) * -7);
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

  return (
    // Above the card link, so the pointer reaches it.
    <div ref={ref} className="relative z-10 [perspective:1100px]">
      <div data-stand className="origin-bottom [transform-style:preserve-3d]">
        <div data-lean className="overflow-hidden rounded-xl bg-[#faf5ec] shadow-[0_34px_70px_-24px_rgb(0_0_0/0.75)]">
          <div aria-hidden="true" className="flex items-center gap-1.5 px-3.5 py-2.5 text-sm text-[#4a3a45]">
            <span className="size-2.5 rounded-full bg-[#7a2e7e]" />
            <span className="size-2.5 rounded-full bg-[#7a2e7e]/50" />
            <span className="size-2.5 rounded-full bg-[#7a2e7e]/25" />
            <span className="ml-3 min-w-0 flex-1 truncate rounded-md bg-black/[0.07] px-3 py-0.5">{address}</span>
          </div>
          <Image src={src} alt={alt} width={1600} height={1000} className="h-auto w-full" />
        </div>
      </div>
    </div>
  );
}
