"use client";

import Link from "next/link";
import { Fragment, useRef, useState } from "react";
import { projects, skills } from "@/data/site";
import { gsap } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { projectsUsing } from "@/lib/skills";
import { useScene } from "@/lib/useScene";

const uses = new Map(skills.flatMap((group) => group.items).map((skill) => [skill, projectsUsing(skill).map((p) => p.slug)]));
const layers = skills.slice(0, 4);
const tools = skills[4];

type Active = { skill?: string; project?: string };

function SkillMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Active>({});
  const litProjects = active.skill ? uses.get(active.skill)! : [];
  const clear = () => setActive({});

  useScene(ref, {
    desktop: (root) => {
      const q = gsap.utils.selector(root);
      // A request goes out through every layer and the answer comes back. Two trips, then it rests.
      const tl = gsap.timeline({
        repeat: 1,
        repeatDelay: 0.3,
        defaults: { ease: ease.move },
        scrollTrigger: { trigger: root, start: "top 60%", toggleActions: "play pause resume reset" },
      });
      const touch = (i: number) => tl.fromTo(q(`[data-layer="${i}"]`), { opacity: 0 }, { opacity: 1, duration: 0.18, yoyo: true, repeat: 1, immediateRender: false });
      const cross = (i: number, back: boolean) =>
        tl.set(q(`[data-pulse="${i}"]`), { opacity: 1 })
          .fromTo(q(`[data-pulse="${i}"]`), { xPercent: back ? 100 : 0 }, { xPercent: back ? 0 : 100, duration: back ? 0.26 : 0.38, immediateRender: false })
          .set(q(`[data-pulse="${i}"]`), { opacity: 0 });
      [0, 1, 2].forEach((i) => {
        touch(i);
        cross(i, false);
      });
      touch(3);
      [2, 1, 0].forEach((i) => cross(i, true));
    },
  });

  const renderSkill = (skill: string) => {
    const used = uses.get(skill)!;
    const lit = active.skill === skill || (active.project !== undefined && used.includes(active.project));
    const look = `rounded-md px-2.5 py-1 text-left transition-colors duration-200 ${lit ? "bg-mark text-white" : ""}`;
    // Only skills linked to a project need to be reachable by keyboard.
    return used.length > 0 ? (
      <button
        type="button"
        className={`${look} cursor-default hover:bg-mark hover:text-white`}
        onPointerEnter={() => setActive({ skill })}
        onPointerLeave={clear}
        onFocus={() => setActive({ skill })}
        onBlur={clear}
      >
        {skill}
        <span className="sr-only">, used in {projects.filter((p) => used.includes(p.slug)).map((p) => p.name).join(", ")}</span>
      </button>
    ) : (
      <span className={`${look} inline-block`}>{skill}</span>
    );
  };

  return (
    <div ref={ref} className="hidden lg:block">
      <div className="grid grid-cols-[1fr_3.5rem_1fr_3.5rem_1fr_3.5rem_1fr]">
        {layers.map((group, i) => (
          <Fragment key={group.title}>
            <div className="relative rounded-2xl border-2 border-text/20 bg-[#faf5ec]/55 p-4 xl:p-5">
              <span data-layer={i} aria-hidden="true" className="pointer-events-none absolute -inset-0.5 rounded-2xl border-2 border-mark opacity-0" />
              <h3 className="px-2.5 text-2xl font-semibold">{group.title}</h3>
              <ul className="mt-3 grid justify-items-start">
                {group.items.map((skill) => <li key={skill}>{renderSkill(skill)}</li>)}
              </ul>
            </div>
            {i < layers.length - 1 && (
              <div aria-hidden="true" className="relative mt-11 h-0.5 bg-text/25">
                <span data-pulse={i} className="absolute inset-0 opacity-0">
                  <span className="absolute -left-2 -top-[7px] size-4 rounded-full bg-mark" />
                </span>
              </div>
            )}
          </Fragment>
        ))}
      </div>
      <div aria-hidden="true" className="mx-auto h-7 w-0 border-l-2 border-dashed border-text/25" />
      <div className="flex items-center gap-6 rounded-2xl border-2 border-dashed border-text/25 px-6 py-3">
        <h3 className="text-2xl font-semibold">{tools.title}</h3>
        <ul className="flex gap-2">{tools.items.map((skill) => <li key={skill}>{renderSkill(skill)}</li>)}</ul>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
        <p className="mr-auto max-w-[24rem] leading-snug text-muted">Point at a skill or a project to see how they connect.</p>
        <ul aria-label="Projects" className="flex gap-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}/`}
                className={`inline-flex min-h-12 items-center rounded-full border-2 px-6 font-display text-lg font-semibold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97] ${litProjects.includes(project.slug) ? "border-mark bg-mark text-white" : "border-text/30 hover:border-mark"}`}
                onPointerEnter={() => setActive({ project: project.slug })}
                onPointerLeave={clear}
                onFocus={() => setActive({ project: project.slug })}
                onBlur={clear}
              >
                {project.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section card-sand">
      <div className="px-5 md:px-[4vw]">
        <h2 className="heading">Technical skills</h2>
        <div className="mt-10">
          <SkillMap />
          <dl className="grid gap-7 sm:grid-cols-2 lg:hidden">
            {skills.map((group) => (
              <div key={group.title} className="border-t-2 border-text/20 pt-4">
                <dt className="font-display text-2xl font-semibold">{group.title}</dt>
                <dd className="mt-2">
                  <ul className="flex flex-wrap gap-x-5 gap-y-1 text-lg">
                    {group.items.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
