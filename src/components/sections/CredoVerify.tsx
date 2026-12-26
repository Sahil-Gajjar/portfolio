"use client";

import { ArrowRight, BadgeCheck, FileText, Landmark, ListChecks } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { ProjectTitle } from "@/components/ProjectTitle";
import { credoSample, projects } from "@/data/site";
import { gsap } from "@/lib/gsap";
import { ease, scrub } from "@/lib/motion";
import { useScene } from "@/lib/useScene";

const credo = projects[0];
const icons = [FileText, ListChecks, BadgeCheck, Landmark];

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
  const wide = window.matchMedia("(min-width: 64rem)").matches;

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

  const travel = (to: number) => {
    if (wide) {
      // The carrier is exactly one stop wide, so 100% is one stop at any screen size.
      tl.fromTo(q("[data-carrier]"), { xPercent: (to - 4) * 100 }, { xPercent: (to - 3) * 100, duration: 0.9, immediateRender: to === 1 }, ">")
        .to(card, { y: -12, rotation: 1.2, duration: 0.45, yoyo: true, repeat: 1 }, "<");
    }
    tl.fromTo(q(`[data-fill="${to - 1}"]`), { [wide ? "scaleX" : "scaleY"]: 0 }, { [wide ? "scaleX" : "scaleY"]: 1, duration: 0.9, ease: ease.scroll, ...now }, wide ? "<" : ">")
      .fromTo(q(`[data-trace="${to - 1}"]`), { opacity: 0 }, { opacity: 1, duration: 0.3, ...now }, "<0.45");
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
    pinned: (root) => buildScene(root, true),
    unpinned: (root) => buildScene(root, false),
  });

  return (
    <section ref={ref} aria-labelledby="credo-title" className="credo-track card-brand">
      <div className="credo-stage flex flex-col justify-center px-5 py-16 md:px-[4vw] lg:pb-6 lg:pt-[4.75rem]">
        <div className="grid gap-4 lg:grid-cols-[1fr_minmax(0,34rem)_auto] lg:items-end lg:gap-12">
          <h3 id="credo-title" className="text-[clamp(2.75rem,min(6vw,9svh),5.5rem)] font-bold leading-[0.95] tracking-[-0.035em]"><ProjectTitle project={credo} /></h3>
          <p className="text-lg leading-snug text-muted">{credo.summary}</p>
          <Link
            href={`/projects/${credo.slug}/`}
            className="group inline-flex min-h-12 w-fit items-center gap-2 whitespace-nowrap rounded-full bg-text px-6 font-medium text-bg transition-[background-color,transform] duration-300 hover:bg-sand active:scale-[0.98]"
          >
            Read case study
            <ArrowRight size={20} aria-hidden="true" className="transition-transform duration-500 ease-smooth group-hover:translate-x-1" />
          </Link>
        </div>

        <div data-lane className="credo-lane relative mt-8 flex flex-col gap-8 lg:mt-[clamp(1.25rem,4svh,3rem)]">
          <div data-carrier aria-hidden="true" className="relative z-10 lg:absolute lg:left-[calc(75%+0.9375rem)] lg:w-[calc(25%+0.3125rem)]">
            <div
              data-card
              className="card-sand relative flex h-[21rem] w-full max-w-[26rem] flex-col justify-between overflow-hidden rounded-xl p-5 pb-[3.25rem] text-[0.95rem] leading-[1.4] shadow-[0_30px_50px_-20px_rgb(0_0_0/0.55)] lg:h-[var(--card-h)] lg:w-[calc(100%-1.25rem)] lg:max-w-none"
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
                      <span data-blank className="absolute inset-x-0 inset-y-1.5 origin-right scale-x-0 rounded bg-text/15" style={{ scale: "none", transform: "scaleX(0)" }} />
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
                className="absolute bottom-[4.4rem] right-3 rounded-md border-[3px] border-mark bg-sand/80 px-2.5 py-0.5 font-display text-xl font-bold text-mark"
                style={{ transform: "rotate(-9deg)" }}
              >
                Verified
              </span>
              <p data-received className="absolute inset-x-0 bottom-0 flex h-10 items-center justify-center gap-2 bg-mark font-medium text-white">
                <Landmark size={18} /> Received by the bank
              </p>
            </div>
          </div>

          <ol className="grid lg:grid-cols-4 lg:gap-5">
            {credo.flow.map((step, i) => {
              const Icon = icons[i];
              const last = i === credo.flow.length - 1;
              return (
                <li key={step.title} data-step-item className="relative pb-6 pl-8 last:pb-0 lg:p-0">
                  <div aria-hidden="true" className="relative mb-6 hidden h-[var(--card-h)] place-items-center rounded-xl border border-dashed border-text/30 lg:grid">
                    <span className="grid justify-items-center gap-3 text-muted">
                      <Icon size={34} strokeWidth={1.5} />
                      <span data-trace={i} className="font-medium">{credoSample.traces[i] ?? "\u00a0"}</span>
                    </span>
                    {last && <span data-dock className="absolute inset-[-7px] rounded-2xl border-2 border-sand" />}
                  </div>
                  {/* The route: a dot for each step and a line that fills on the way to the next one. */}
                  <span aria-hidden="true" className="credo-dot absolute left-0 top-1.5 size-3.5 rounded-full border-2 border-sand lg:static lg:block" />
                  {!last && (
                    <span aria-hidden="true" className="absolute -bottom-1.5 left-1.5 top-5 w-0.5 bg-text/25 lg:-right-5 lg:bottom-auto lg:left-3.5 lg:top-[calc(var(--card-h)+1.8125rem)] lg:h-0.5 lg:w-auto">
                      <span data-fill={i} className="absolute inset-0 origin-top bg-sand lg:origin-left" />
                    </span>
                  )}
                  <div className="credo-step">
                    <h4 className="font-display text-xl font-semibold lg:mt-3 lg:text-2xl">{step.title}</h4>
                    <p className="mt-0.5 text-muted">{step.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <p className="mt-6 text-[0.95rem] text-muted lg:mt-4">{credoSample.note}</p>
      </div>
    </section>
  );
}
