import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/motion";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Reveal } from "@/components/Reveal";
import { TagList } from "@/components/ui";
import { projects, type Project } from "@/data/site";

function ProjectCard({ project }: { project: Project }) {
  const shot = project.screenshots?.[0];
  return (
    <article className={`group relative grid gap-9 rounded-3xl p-6 sm:p-10 lg:p-14 ${project.screenshots ? "lg:grid-cols-[1fr_1.15fr] lg:gap-12" : "md:grid-cols-[1.3fr_1fr] lg:gap-16"} ${project.card === "sand" ? "card-sand" : "card-brand"}`}>
      <div>
        <h3 className="text-[clamp(2rem,4.5vw,3.25rem)] font-semibold">
          {/* The link covers the whole card. */}
          <Link href={`/projects/${project.slug}/`} className="after:absolute after:inset-0 after:rounded-3xl">{project.name}</Link>
        </h3>
        <p className="mt-2 text-muted">{project.period}</p>
        <p className="mb-6 mt-5 max-w-[36rem] text-lg">{project.summary}</p>
        {project.stats && (
          <dl className="mb-8 grid max-w-[36rem] grid-cols-1 gap-5 min-[480px]:grid-cols-3">
            {project.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 leading-snug text-muted">{stat.label}</dt>
                <dd className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-semibold leading-none text-mark"><CountUp value={stat.value} /></dd>
              </div>
            ))}
          </dl>
        )}
        <TagList items={project.stack} label={`${project.name} technologies`} />
        {/* Above the card link, so these open their own pages. */}
        <ProjectLinks project={project} className="relative z-10 mt-8 w-fit" />
        <p aria-hidden="true" className="mt-8 inline-flex items-center gap-2 font-medium text-mark">
          Read case study
          <ArrowRight size={20} className="transition-transform duration-500 ease-smooth group-hover:translate-x-2" />
        </p>
      </div>
      {shot ? (
        <Image
          src={shot.src}
          alt={shot.alt}
          width={1600}
          height={1000}
          className="h-auto w-full self-center rounded-xl shadow-[0_24px_60px_-20px_rgb(0_0_0/0.7)] transition-transform duration-500 ease-smooth group-hover:-translate-y-1.5"
        />
      ) : (
        <ol className="self-center" aria-label={`How ${project.name} works`}>
          {project.flow.map((step, i) => (
            <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
              {i < project.flow.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[5.5px] top-3 w-px bg-text/50" />}
              <span
                aria-hidden="true"
                className="relative mt-2 size-3 shrink-0 rounded-full bg-mark transition-transform duration-500 ease-smooth group-hover:scale-125"
                style={{ transitionDelay: `${i * 80}ms` }}
              />
              <div>
                <p className="font-display text-xl font-semibold">{step.title}</p>
                <p className="text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section border-t border-line">
      <div className="wrap">
        <Reveal><h2 className="heading">Featured projects</h2></Reveal>
        <div className="mt-10 grid gap-6">
          {projects.map((project) => (
            <Reveal key={project.slug}><ProjectCard project={project} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
