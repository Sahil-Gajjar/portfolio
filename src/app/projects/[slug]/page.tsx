import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Architecture } from "@/components/Architecture";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Reveal, RisingText } from "@/components/Reveal";
import { TagList } from "@/components/ui";
import { projects } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMetadata({ title: `${project.name} case study`, description: project.summary, path: `/projects/${slug}/` });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <header className="wrap pb-16 pt-28 lg:pt-36">
        <Link href="/#projects" className="inline-flex items-center min-h-11 gap-2 text-muted transition-colors hover:text-text">
          <ArrowLeft size={18} aria-hidden="true" /> All projects
        </Link>
        <h1 className="mt-6 text-[clamp(2.5rem,7vw,5.5rem)] font-semibold"><RisingText text={project.name} /></h1>
        <Reveal onLoad delay={0.2}>
          <p className="mt-6 max-w-[42rem] text-[clamp(1.25rem,2.4vw,1.6rem)] leading-snug text-muted">{project.tagline}</p>
          <p className="mt-6 text-accent">{project.period}</p>
          <div className="mt-4"><TagList items={project.stack} label="Technologies used" /></div>
          <ProjectLinks project={project} className="mt-8" />
        </Reveal>
      </header>

      <section aria-label="Key facts" className="bg-brand">
        <dl className="wrap flex flex-wrap gap-x-20 gap-y-8 py-12">
          {project.facts.map((fact, i) => (
            <Reveal key={fact.label} delay={i * 0.1} className="flex flex-col-reverse justify-end">
              <dt className="mt-2">{fact.label}</dt>
              <dd className="font-display text-[clamp(2.75rem,5vw,4rem)] font-semibold leading-none">{fact.value}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="section wrap grid gap-12 md:grid-cols-2 lg:gap-24">
        <Reveal>
          <h2 className="text-3xl font-semibold">The problem</h2>
          <p className="mt-4 text-lg text-muted">{project.problem}</p>
        </Reveal>
        <Reveal delay={0.12}>
          <h2 className="text-3xl font-semibold">The solution</h2>
          <p className="mt-4 text-lg text-muted">{project.solution}</p>
        </Reveal>
      </section>

      {project.screenshots && (
        <section aria-label="Screenshots" className="wrap grid gap-6 pb-20 lg:grid-cols-2 lg:pb-28">
          {project.screenshots.map((shot, i) => (
            <Reveal key={shot.src} delay={i * 0.12}>
              <Image src={shot.src} alt={shot.alt} width={1600} height={1000} className="h-auto w-full rounded-xl border border-line" />
            </Reveal>
          ))}
        </section>
      )}

      <section className="section border-t border-line">
        <div className="wrap">
          <Reveal><h2 className="heading">{project.flowTitle ?? "How an application moves"}</h2></Reveal>
          <ol className="mt-12 flex flex-col gap-8 lg:flex-row">
            {project.flow.map((step, i) => (
              <li key={step.title} className="flex-1">
                <Reveal delay={i * 0.12} className="border-t-2 border-mark pt-5">
                  <h3 className="text-2xl font-semibold">{i + 1}. {step.title}</h3>
                  <p className="mt-2 text-muted">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="wrap">
          <Reveal><h2 className="heading">Architecture</h2></Reveal>
          <Reveal className="mt-12"><Architecture data={project.architecture} /></Reveal>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="wrap">
          <Reveal><h2 className="heading">What I worked on</h2></Reveal>
          <dl className="mt-12 grid gap-x-16 md:grid-cols-2">
            {project.contributions.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 0.1} className="border-t border-line py-7">
                <dt className="font-display text-2xl font-semibold">{item.title}</dt>
                <dd className="mt-2 text-lg text-muted">{item.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <Link href={`/projects/${next.slug}/`} className="group block border-t border-line transition-colors duration-500 hover:bg-surface">
        <span className="wrap flex items-center justify-between gap-6 py-14">
          <span>
            <span className="text-muted">Next project</span>
            <span className="mt-1 block font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-tight">{next.name}</span>
          </span>
          <ArrowRight size={40} aria-hidden="true" className="shrink-0 text-accent transition-transform duration-500 ease-smooth group-hover:translate-x-3" />
        </span>
      </Link>
    </article>
  );
}
