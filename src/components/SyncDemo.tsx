"use client";

import { useRef } from "react";
import { syncSample } from "@/data/site";
import { gsap } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { useScene } from "@/lib/useScene";

/** Sample loan records are created in one panel and arrive in the other. The HTML is the finished state. */
export function SyncDemo() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, {
    motion: (root) => {
      const q = gsap.utils.selector(root);
      const vertical = !window.matchMedia("(min-width: 40rem)").matches;
      const tl = gsap.timeline({
        defaults: { duration: 0.4 },
        // Plays once, and is ready again if the visitor scrolls back above it.
        scrollTrigger: { trigger: root, start: "top 70%", toggleActions: "play none none reset" },
      });
      syncSample.rows.forEach((_, i) => {
        const at = i * 1.1;
        tl.fromTo(q(`[data-from="${i}"]`), { opacity: 0, y: -14 }, { opacity: 1, y: 0, immediateRender: true }, at)
          .fromTo(q("[data-packet]"), vertical ? { yPercent: 0 } : { xPercent: 0 }, { ...(vertical ? { yPercent: 100 } : { xPercent: 100 }), duration: 0.6, ease: ease.move, immediateRender: false }, at + 0.4)
          .fromTo(q("[data-packet]"), { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: i === 0 }, at + 0.4)
          .to(q("[data-packet]"), { opacity: 0, duration: 0.1 }, at + 0.95)
          .fromTo(q(`[data-to="${i}"]`), { opacity: 0, x: vertical ? 0 : -14 }, { opacity: 1, x: 0, immediateRender: true }, at + 0.95)
          .fromTo(q(`[data-new="${i}"]`), { opacity: 1 }, { opacity: 0, duration: 0.2, immediateRender: true }, at + 1)
          .fromTo(q(`[data-shared="${i}"]`), { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: true }, at + 1.1);
      });
    },
  });

  return (
    <figure ref={ref}>
      <div aria-hidden="true" className="grid items-stretch sm:grid-cols-[1fr_4rem_1fr] xl:grid-cols-[1fr_5.5rem_1fr]">
        <div className="overflow-hidden rounded-xl bg-[#faf5ec] text-[#1c1320] shadow-[0_18px_40px_-20px_rgb(0_0_0/0.5)]">
          <p className="border-b border-black/10 px-4 py-3 font-display text-lg xl:px-5 xl:py-4 xl:text-xl font-semibold">{syncSample.from}</p>
          {syncSample.rows.map((row, i) => (
            <p key={row} data-from={i} className="flex items-center justify-between gap-2 border-b border-black/10 px-4 py-3.5 last:border-0 xl:px-5 xl:py-[1.35rem]">
              <span className="font-medium">{row}</span>
              <span className="relative text-sm font-medium">
                <span data-new={i} className="absolute right-0 rounded-full bg-black/10 px-2.5 py-0.5 opacity-0">Created</span>
                <span data-shared={i} className="block rounded-full bg-[#6b2470] px-2.5 py-0.5 text-white">Shared</span>
              </span>
            </p>
          ))}
        </div>
        <div className="relative mx-auto h-14 w-0.5 bg-mark/40 sm:mx-0 sm:h-0.5 sm:w-full sm:self-center">
          <span data-packet className="absolute inset-0 opacity-0">
            <span className="absolute -left-[7px] -top-2 size-4 rounded-full bg-mark sm:-left-2 sm:-top-[7px]" />
          </span>
        </div>
        <div className="overflow-hidden rounded-xl bg-[#4d1f51] text-[#faf5ec] shadow-[0_18px_40px_-20px_rgb(0_0_0/0.5)]">
          <p className="border-b border-white/15 px-4 py-3 font-display text-lg xl:px-5 xl:py-4 xl:text-xl font-semibold">{syncSample.to}</p>
          {syncSample.rows.map((row, i) => (
            <p key={row} data-to={i} className="flex items-center justify-between gap-2 border-b border-white/15 px-4 py-3.5 last:border-0 xl:px-5 xl:py-[1.35rem]">
              <span className="font-medium">{row}</span>
              <span className="text-sm">Received</span>
            </p>
          ))}
        </div>
      </div>
      <figcaption className="mt-4 text-[0.95rem] text-muted">{syncSample.note}</figcaption>
    </figure>
  );
}
