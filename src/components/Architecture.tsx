"use client";

import { useRef } from "react";
import type { Project } from "@/data/site";
import { gsap } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { useScene } from "@/lib/useScene";

function Node({ title, text }: { title: string; text: string }) {
  return (
    <div data-node className="relative rounded-2xl border-2 border-text/20 bg-[#faf5ec]/55 p-5 lg:p-6">
      <span data-glow aria-hidden="true" className="pointer-events-none absolute -inset-0.5 rounded-2xl border-2 border-mark opacity-0" />
      <p className="font-display text-xl font-semibold">{title}</p>
      <p className="mt-1 text-[0.95rem] leading-snug text-muted">{text}</p>
    </div>
  );
}

function Wire() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-14 w-0.5 bg-text/25 lg:mx-0 lg:h-0.5 lg:w-full">
      <span data-pulse className="absolute inset-0 opacity-0">
        <span className="absolute -left-[7px] -top-2 size-4 rounded-full bg-mark lg:-left-2 lg:-top-[7px]" />
      </span>
    </div>
  );
}

/** One request: from the interface to the API, on to each service, and back. */
function play(root: HTMLElement, axis: "xPercent" | "yPercent") {
  const [first, second] = gsap.utils.toArray<HTMLElement>("[data-pulse]", root);
  const [client, api, ...services] = gsap.utils.toArray<HTMLElement>("[data-glow]", root);
  const tl = gsap.timeline({
    repeat: 1,
    repeatDelay: 0.4,
    defaults: { ease: ease.move },
    scrollTrigger: { trigger: root, start: "top 65%", toggleActions: "play pause resume reset" },
  });
  const glow = (targets: HTMLElement | HTMLElement[]) =>
    tl.fromTo(targets, { opacity: 0 }, { opacity: 1, duration: 0.2, stagger: 0.12, yoyo: true, repeat: 1, immediateRender: false });
  const send = (pulse: HTMLElement, back = false) =>
    tl.set(pulse, { opacity: 1 })
      .fromTo(pulse, { [axis]: back ? 100 : 0 }, { [axis]: back ? 0 : 100, duration: back ? 0.35 : 0.45, immediateRender: false })
      .set(pulse, { opacity: 0 });
  glow(client);
  send(first);
  glow(api);
  send(second);
  glow(services);
  send(second, true);
  send(first, true);
}

export function Architecture({ data }: { data: Project["architecture"] }) {
  const ref = useRef<HTMLElement>(null);
  useScene(ref, {
    desktop: (root) => play(root, "xPercent"),
    mobile: (root) => play(root, "yPercent"),
  });

  return (
    <figure ref={ref}>
      <div className="grid items-center lg:grid-cols-[1fr_6rem_1.15fr_6rem_1.15fr]">
        <Node {...data.client} />
        <Wire />
        <Node {...data.api} />
        <Wire />
        <div className="grid gap-3">
          {data.services.map((service) => <Node key={service.title} {...service} />)}
        </div>
      </div>
      <figcaption className="mt-6 text-[0.95rem] text-muted">{data.note}</figcaption>
    </figure>
  );
}
