"use client";

import { useRef } from "react";
import { experience } from "@/data/site";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { ease, scrub } from "@/lib/motion";
import { useScene } from "@/lib/useScene";

export function Experience() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, {
    motion: (root) => {
      const list = root.querySelector<HTMLElement>("[data-timeline]")!;
      // The line follows the middle of the screen, and lights up the role it has reached.
      gsap.fromTo("[data-line]", { scaleY: 0 }, {
        scaleY: 1,
        ease: ease.scroll,
        scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: scrub.tight },
      });
      const roles = gsap.utils.toArray<HTMLElement>("[data-role]", root);
      roles.forEach((role, i) => {
        ScrollTrigger.create({
          trigger: role,
          start: i === 0 ? "top bottom" : "top 60%",
          // Stays lit until the line reaches the next role.
          endTrigger: roles[i + 1] ?? role,
          end: roles[i + 1] ? "top 60%" : "max",
          onToggle: (self) => role.toggleAttribute("data-active", self.isActive),
        });
      });
      list.dataset.live = "";
      return () => {
        delete list.dataset.live;
      };
    },
  });

  return (
    <section ref={ref} id="experience" className="section">
      <div className="wrap">
        <h2 className="heading">Work experience</h2>
        <div data-timeline className="timeline relative mt-12 pl-8 sm:pl-12">
          <div aria-hidden="true" className="absolute inset-y-2 left-[6px] w-0.5 bg-line">
            <div data-line className="size-full origin-top bg-mark" />
          </div>
          <ol className="grid gap-16 lg:gap-24">
            {experience.map((job) => (
              <li key={job.company} data-role className="relative grid gap-6 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
                <span aria-hidden="true" className="timeline-dot absolute -left-8 top-2 size-3.5 rounded-full border-2 border-mark bg-mark sm:-left-12" />
                <div>
                  <p className="text-accent">{job.period}</p>
                  <h3 className="timeline-name mt-2 text-[clamp(1.7rem,2.9vw,2.6rem)] font-semibold">{job.company}</h3>
                  <p className="mt-3 text-lg">{job.role}</p>
                  <p className="text-muted">{job.place}</p>
                </div>
                <ul className="grid list-disc content-start gap-3 pl-5 text-lg marker:text-accent">
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
