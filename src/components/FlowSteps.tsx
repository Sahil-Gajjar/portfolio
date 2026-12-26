"use client";

import { useRef } from "react";
import type { Project } from "@/data/site";
import { gsap } from "@/lib/gsap";
import { ease, media, scrub } from "@/lib/motion";
import { useScene } from "@/lib/useScene";

/** Numbered steps on a route that fills as the visitor scrolls. */
export function FlowSteps({ steps }: { steps: Project["flow"] }) {
  const ref = useRef<HTMLOListElement>(null);
  const fill = (axis: "scaleX" | "scaleY", start: string, end: string) => (root: HTMLElement) => {
    const tl = gsap.timeline({ defaults: { ease: ease.scroll }, scrollTrigger: { trigger: root, start, end, scrub: scrub.tight } });
    root.querySelectorAll("[data-route]").forEach((line) => tl.fromTo(line, { [axis]: 0 }, { [axis]: 1, immediateRender: true }));
  };
  useScene(ref, {
    desktop: fill("scaleX", "top 80%", "top 35%"),
    mobile: fill("scaleY", "top 65%", "bottom 65%"),
  } satisfies Partial<Record<keyof typeof media, (root: HTMLElement) => void>>);

  return (
    <ol ref={ref} className="mt-12 grid lg:grid-flow-col lg:auto-cols-fr">
      {steps.map((step, i) => (
        <li key={step.title} className="relative pb-9 pl-9 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-10">
          <span aria-hidden="true" className="absolute left-0 top-2 size-4 rounded-full bg-mark lg:top-0" />
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="absolute -bottom-2 left-[7px] top-6 w-0.5 bg-line lg:bottom-auto lg:left-4 lg:right-0 lg:top-[7px] lg:h-0.5 lg:w-auto">
              <span data-route className="absolute inset-0 origin-top bg-mark lg:origin-left" />
            </span>
          )}
          <h3 className="text-2xl font-semibold">{i + 1}. {step.title}</h3>
          <p className="mt-2 text-muted">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
