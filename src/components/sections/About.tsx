"use client";

import Image from "next/image";
import { useRef } from "react";
import { about, impact } from "@/data/site";
import { gsap } from "@/lib/gsap";
import { duration, ease } from "@/lib/motion";
import { useScene } from "@/lib/useScene";

export function About() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, {
    motion: () => {
      // The portrait is wiped in from left to right, once, as it comes into view. Its glow follows it.
      gsap.timeline({ scrollTrigger: { trigger: "[data-wipe]", start: "top bottom", once: true } })
        .fromTo("[data-wipe]", { clipPath: "inset(0% 100% 0% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: duration.slow,
          ease: ease.move,
          clearProps: "clipPath",
        })
        .fromTo(".backlight", { "--glow": 0 }, { "--glow": 1, duration: duration.base, clearProps: "--glow", immediateRender: true }, 0.4);
    },
  });

  return (
    <section ref={ref} id="about" className="section-open bg-surface">
      <div className="wrap grid items-end gap-12 md:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="backlight mx-auto w-full max-w-[20rem] max-md:order-last md:max-w-[34rem]">
          <Image
            data-wipe
            src="/images/sahil-about-pink.webp"
            alt="Sahil Gajjar in a light pink shirt with arms folded, smiling"
            width={640}
            height={720}
            className="relative h-auto w-full"
          />
        </div>
        <div className="md:self-center md:pb-14">
          <h2 className="heading">About me</h2>
          <div className="mt-6 grid max-w-[40rem] gap-5 text-lg leading-relaxed text-muted lg:text-xl">
            {about.map((text) => <p key={text}>{text}</p>)}
          </div>
          <dl className="mt-10 grid gap-6 border-t border-line pt-7 sm:grid-cols-3">
            {impact.map((item) => (
              // Reversed, so the label comes first for screen readers and the number first on screen.
              <div key={item.label} className="flex flex-row-reverse items-center justify-end gap-4 sm:flex-col-reverse sm:items-start sm:gap-2">
                <dt className="leading-snug">
                  <span className="block font-medium">{item.label}</span>
                  <span className="text-[0.95rem] text-muted">{item.detail}</span>
                </dt>
                <dd className="w-14 font-display text-[2.5rem] font-bold leading-none text-accent">{item.value}+</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
