"use client";

import { ArrowRight, BadgeCheck, FileText, Landmark, ListChecks } from "lucide-react";
import { useRef } from "react";
import { ProjectTitle } from "@/components/ProjectTitle";
import { RollNumber } from "@/components/RollNumber";
import { ButtonLink, TagList } from "@/components/ui";
import { credoSample, projects } from "@/data/site";
import { gsap } from "@/lib/gsap";
import { ease, scrub } from "@/lib/motion";
import { useScene } from "@/lib/useScene";

const credo = projects[0];
const icons = [FileText, ListChecks, BadgeCheck];

/**
 * One loan application moves through the platform as the visitor scrolls.
 * The HTML is the finished state, so it is complete without JavaScript or with reduced motion.
 * On desktop the section is held in place by CSS (.credo-track), which reserves its full
 * height from the first paint.
 */
function buildScene(root: HTMLElement, pinned: boolean) {
  const q = gsap.utils.selector(root);
  const lane = q("[data-lane]")[0];
  const card = q("[data-card]")[0];
  const wide = window.matchMedia("(min-width: 80rem)").matches;

  const tl = gsap.timeline({
    defaults: { ease: ease.move, duration: 0.5 },
    scrollTrigger: {
      trigger: pinned ? root : lane,
      start: pinned ? "top top" : "top 70%",
      end: pinned ? "bottom bottom" : "bottom 92%",
      scrub: scrub.soft,
    },
    // Follows the timeline in both directions, so scrolling back up works too.
    onUpdate: () => {
      const time = tl.time();
      const step = ["check", "validate", "bank"].filter((label) => time >= tl.labels[label] - 0.25).length;
      if (lane.dataset.step !== String(step)) lane.dataset.step = String(step);
    },
  });

  // Applies the starting state at once, also to staggered items that begin later.
  const now = { immediateRender: true };

  const label = (index: number, at: string) => tl.fromTo(q(`[data-trace="${index}"]`), { opacity: 0 }, { opacity: 1, duration: 0.3, ...now }, at);

  const travel = (to: number) => {
    if (wide) {
      tl.fromTo(q("[data-carrier]"), { xPercent: ((to - 4) * 100) / 3 }, { xPercent: ((to - 3) * 100) / 3, duration: 0.9, immediateRender: to === 1 }, ">")
        .to(card, { y: -12, rotation: 1.2, duration: 0.45, yoyo: true, repeat: 1 }, "<");
    }
    tl.fromTo(q(`[data-fill="${to - 1}"]`), { [wide ? "scaleX" : "scaleY"]: 0 }, { [wide ? "scaleX" : "scaleY"]: 1, duration: 0.9, ease: ease.scroll, ...now }, wide ? "<" : ">");
    // The labels are only on wide screens. The card's first stop is over them, so "Received" waits until it moves on.
    if (wide && to === 2) label(0, "<0.5");
    if (wide && to > 1) label(to - 1, to === 2 ? "<0.4" : "<0.9");
  };

  // Application: the fields fill in.
  tl.fromTo(q("[data-blank]"), { scaleX: 1 }, { scaleX: 0, stagger: 0.22, ...now }, 0.15)
    .fromTo(q("[data-value]"), { opacity: 0, x: -8 }, { opacity: 1, x: 0, stagger: 0.22, ...now }, 0.25);

  // Agency check: the details are ticked.
  travel(1);
  tl.addLabel("check")
    .fromTo(q("[data-ring]"), { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, stagger: 0.3, ease: "back.out(2)", ...now })
    .fromTo(q("[data-tick]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.3, stagger: 0.3, ...now }, "<0.15");

  // Validation: the stamp lands.
  travel(2);
  tl.addLabel("validate")
    .fromTo(q("[data-stamp]"), { opacity: 0, scale: 2.4, rotation: 6 }, { opacity: 1, scale: 1, rotation: -9, duration: 0.45, ease: "power3.in", ...now })
    .to(card, { scale: 0.975, duration: 0.1, yoyo: true, repeat: 1 });

  // Bank: the verified application is received.
  travel(3);
  tl.addLabel("bank")
    .fromTo(q("[data-received]"), { yPercent: 101 }, { yPercent: 0, duration: 0.4, ease: ease.out, ...now })
    .fromTo(q("[data-dock]"), { opacity: 0 }, { opacity: 1, duration: 0.3, ...now }, "<")
    .to({}, { duration: 0.7 });

  lane.dataset.step = "0";
  return () => {
    delete lane.dataset.step;
  };
}

function Tick() {
  return (
    <svg viewBox="0 0 20 20" className="size-5 shrink-0 overflow-visible">
      <circle data-ring cx="10" cy="10" r="10" className="fill-mark" />
      <path data-tick d="M5.5 10.5l3 3 6-6.5" pathLength={1} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" />
    </svg>
  );
}

export function CredoVerify() {
  const ref = useRef<HTMLElement>(null);
  useScene(ref, {
    scenePinned: (root) => buildScene(root, true),
    sceneFree: (root) => buildScene(root, false),
  });

  return (
    <section ref={ref} aria-labelledby="credo-title" className="credo-track border-t border-line">
      <div className="credo-stage px-5 pt-16 md:px-[4vw] lg:pt-20 xl:pb-5">
        <div className="credo-card card-brand grid h-full gap-12 rounded-3xl p-6 sm:p-10 lg:grid-cols-2 lg:gap-12 xl:grid-cols-[1fr_1.3fr] xl:items-center xl:gap-14 xl:px-12 xl:py-7 2xl:px-16">
          <div className="lg:max-xl:self-start">
            <h3 id="credo-title" className="text-[clamp(2.5rem,min(4.6vw,8.5svh),4.75rem)] font-bold leading-none tracking-[-0.03em]"><ProjectTitle project={credo} /></h3>
            <p className="mt-3 text-muted">{credo.period}</p>
            <p className="mt-[clamp(0.75rem,2.2svh,1.5rem)] max-w-[36rem] text-lg leading-normal">{credo.summary}</p>
            <dl className="mt-[clamp(1rem,3.2svh,2.25rem)] flex flex-wrap items-end gap-x-6 gap-y-5 lg:flex-nowrap lg:gap-x-4 2xl:gap-x-6">
              {credo.stats?.map((stat, i) => (
                // Reversed, so the label comes first for screen readers and the number first on screen.
                <div key={stat.label} className={`flex flex-col-reverse ${i === 0 ? "max-sm:w-full" : "sm:border-l sm:border-text/30 sm:pl-6 lg:pl-4 2xl:pl-6"}`}>
                  <dt className="mt-1.5 max-w-[8.5rem] text-[0.95rem] leading-snug text-muted max-sm:max-w-none sm:min-h-[2lh]">{stat.label}</dt>
                  <dd className={`font-display font-bold leading-none tracking-[-0.03em] ${i === 0 ? "text-[3rem] lg:text-[clamp(2.1rem,3.4vw,4.25rem)]" : "text-[2.1rem] lg:text-[clamp(1.6rem,2.3vw,2.9rem)]"}`}>
                    <RollNumber value={stat.value} delay={i * 0.1} />
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-[clamp(1rem,3.2svh,2.25rem)]"><TagList items={credo.stack} label={`${credo.name} technologies`} /></div>
            <ButtonLink href={`/projects/${credo.slug}/`} variant="light" className="group mt-[clamp(1rem,3.2svh,2.25rem)]">
              Read case study
              <ArrowRight size={20} aria-hidden="true" className="transition-transform duration-500 ease-smooth group-hover:translate-x-1" />
            </ButtonLink>
          </div>

          <div>
            {/* Phones and tablets: the application, then the steps. Wide screens: the steps above the lane it travels in. */}
            <div data-lane className="credo-lane flex flex-col gap-8 xl:flex-col-reverse xl:gap-6">
              <div aria-hidden="true" className="relative rounded-xl xl:h-[var(--card-h)] xl:border xl:border-dashed xl:border-text/35">
                <div className="absolute inset-y-0 left-6 hidden flex-col justify-center gap-6 xl:flex">
                  {credoSample.traces.map((trace, i) => {
                    const Icon = icons[i];
                    return (
                      <span key={trace} data-trace={i} className="flex items-center gap-2.5 font-medium"><Icon size={22} strokeWidth={1.7} /> {trace}</span>
                    );
                  })}
                </div>
                <span data-dock className="absolute -inset-y-[7px] -right-[7px] hidden w-[calc(var(--card-w)+14px)] rounded-2xl border-2 border-sand xl:block" />
                {/* The carrier is as wide as the whole journey, so moving it by 100% crosses the lane at any screen size. */}
                <div data-carrier className="relative z-10 xl:absolute xl:-top-px xl:left-[calc(100%-var(--card-w))] xl:w-[calc(100%-var(--card-w))]">
                  <div
                    data-card
                    className="card-sand relative flex h-[21rem] w-full max-w-[26rem] flex-col justify-between overflow-hidden rounded-xl p-5 pb-[3.25rem] text-[0.95rem] leading-[1.4] shadow-[0_30px_50px_-20px_rgb(0_0_0/0.55)] xl:h-[var(--card-h)] xl:w-[var(--card-w)] xl:max-w-none"
                  >
                    <p className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-xl font-semibold tracking-tight">{credoSample.title}</span>
                      <span className="text-sm text-muted">{credoSample.id}</span>
                    </p>
                    <div className="grid gap-1.5">
                      {credoSample.fields.map((field) => (
                        <p key={field.label} className="flex justify-between gap-3">
                          <span className="text-muted">{field.label}</span>
                          <span className="relative font-medium">
                            <span data-value className="block">{field.value}</span>
                            <span data-blank className="absolute inset-x-0 inset-y-1.5 origin-right rounded bg-text/15" style={{ transform: "scaleX(0)" }} />
                          </span>
                        </p>
                      ))}
                    </div>
                    <div className="grid gap-1.5 border-t border-text/20 pt-3">
                      {credoSample.checks.map((check) => (
                        <p key={check} className="flex items-center gap-2.5"><Tick /> {check}</p>
                      ))}
                    </div>
                    <span
                      data-stamp
                      className="absolute bottom-[3.5rem] right-3 rounded-md border-[3px] border-mark bg-sand/80 px-2.5 py-0.5 font-display text-xl font-bold text-mark"
                      style={{ transform: "rotate(-9deg)" }}
                    >
                      Verified
                    </span>
                    <p data-received className="absolute inset-x-0 bottom-0 flex h-10 items-center justify-center gap-2 bg-mark font-medium text-white">
                      <Landmark size={18} /> Received by the bank
                    </p>
                  </div>
                </div>
              </div>

              <ol className="grid xl:grid-cols-4">
                {credo.flow.map((step, i) => (
                  <li key={step.title} className="relative pb-6 pl-8 last:pb-0 xl:pb-0 xl:pl-0 xl:pr-4 xl:pt-6">
                    {/* The route: a dot for each step and a line that fills on the way to the next one. */}
                    <span aria-hidden="true" className="credo-dot absolute left-0 top-1.5 size-3.5 rounded-full border-2 border-sand xl:top-0" />
                    {i < credo.flow.length - 1 && (
                      <span aria-hidden="true" className="absolute -bottom-1.5 left-1.5 top-5 w-0.5 bg-text/25 xl:bottom-auto xl:left-3.5 xl:right-0 xl:top-1.5 xl:h-0.5 xl:w-auto">
                        <span data-fill={i} className="absolute inset-0 origin-top bg-sand xl:origin-left" />
                      </span>
                    )}
                    <div className="credo-step">
                      <h4 className="font-display text-xl font-semibold">{step.title}</h4>
                      <p className="mt-0.5 leading-snug text-muted xl:text-[0.95rem]">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <p className="mt-5 text-[0.95rem] leading-snug text-muted xl:mt-3">{credoSample.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
