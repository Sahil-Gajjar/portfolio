"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, type FocusEvent, type ReactNode } from "react";
import { BrowserFrame } from "@/components/BrowserFrame";
import { ProjectLinks } from "@/components/ProjectLinks";
import { ProjectTitle } from "@/components/ProjectTitle";
import { SyncDemo } from "@/components/SyncDemo";
import { TagList } from "@/components/ui";
import { projects, type Project } from "@/data/site";
import { gsap } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { useScene } from "@/lib/useScene";

function Card({ project, children }: { project: Project; children: ReactNode }) {
  return (
    <article
      data-panel
      className={`group relative grid h-full origin-top grid-cols-1 gap-10 overflow-hidden rounded-3xl p-6 sm:p-10 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-14 lg:p-12 xl:p-16 ${project.card === "sand" ? "card-sand" : "card-brand"}`}
    >
      <div>
        <h3 className="text-[clamp(2.25rem,4.4vw,4.25rem)] font-bold leading-none tracking-[-0.03em]">
          {/* The link covers the whole card. */}
          <Link href={`/projects/${project.slug}/`} className="after:absolute after:inset-0 after:rounded-3xl"><ProjectTitle project={project} /></Link>
        </h3>
        <p className="mt-3 text-muted">{project.period}</p>
        <p className="mb-6 mt-5 max-w-[36rem] text-lg">{project.summary}</p>
        {/* Above the card link, so these open their own pages. */}
        <ProjectLinks project={project} className="relative z-10 mb-7 w-fit" />
        <TagList items={project.stack} label={`${project.name} technologies`} />
        <p aria-hidden="true" className="mt-7 inline-flex items-center gap-2 font-medium text-mark">
          Read case study
          <ArrowRight size={20} className="transition-transform duration-500 ease-smooth group-hover:translate-x-2" />
        </p>
      </div>
      {children}
      <div data-shade aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-bg opacity-0" />
    </article>
  );
}

/** The cards after CredoVerify. On desktop each one slides over the last (.stack-card in globals.css). */
export function ProjectStack() {
  const ref = useRef<HTMLElement>(null);
  const [, bank, resume] = projects;
  const shot = resume.screenshots?.[0];

  useScene(ref, {
    pinned: (root) => {
      const cards = gsap.utils.toArray<HTMLElement>(".stack-card", root);
      cards.slice(1).forEach((next, i) => {
        const scrollTrigger = { trigger: next, start: "top bottom", end: "top 88px", scrub: true };
        gsap.to(cards[i].querySelector("[data-panel]"), { scale: 0.93, ease: ease.scroll, scrollTrigger });
        gsap.to(cards[i].querySelector("[data-shade]"), { opacity: 0.45, ease: ease.scroll, scrollTrigger });
      });
    },
  });

  // A keyboard user can tab back to a card that is covered. Bring it into view.
  const onFocus = (event: FocusEvent<HTMLElement>) => {
    const first = ref.current?.querySelector(".stack-card");
    const second = first?.nextElementSibling;
    if (!first?.contains(event.target) || !second || !event.target.matches(":focus-visible")) return;
    const top = first.parentElement!.getBoundingClientRect().top - 88;
    if (second.getBoundingClientRect().top < window.innerHeight * 0.6 && top < 0) window.scrollBy(0, top);
  };

  // The top padding matches the gap between the cards (from xl, CredoVerify adds the other half).
  return (
    <section ref={ref} aria-label="More projects" onFocus={onFocus} className="px-5 pb-16 pt-6 md:px-[4vw] lg:pb-28 lg:pt-10 xl:pt-5">
      <div className="grid grid-cols-1 gap-6 lg:gap-10">
        <div className="stack-card"><Card project={bank}><SyncDemo /></Card></div>
        <div className="stack-card">
          <Card project={resume}>
            {shot && resume.links && <BrowserFrame {...shot} address={new URL(resume.links.live).hostname} />}
          </Card>
        </div>
      </div>
    </section>
  );
}
