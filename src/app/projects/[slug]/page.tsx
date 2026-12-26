import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Architecture } from "@/components/Architecture";
import { FlowSteps } from "@/components/FlowSteps";
import { ProjectLinks } from "@/components/ProjectLinks";
import { ProjectTitle } from "@/components/ProjectTitle";
import { Screenshots } from "@/components/Screenshots";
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
      <header className="px-5 pb-14 pt-28 md:px-[4vw] lg:pb-20 lg:pt-32">
        <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-muted transition-colors duration-300 hover:text-text active:text-accent">
          <ArrowLeft size={18} aria-hidden="true" /> All projects
        </Link>
        <h1 className="mt-4 text-[clamp(3rem,11.5vw,12rem)] font-bold leading-[0.9] tracking-[-0.045em]"><ProjectTitle project={project} /></h1>
        <div className="hero-text mt-10 grid gap-8 [animation-delay:0.15s] lg:mt-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <p className="max-w-[42rem] text-[clamp(1.4rem,2.6vw,2.1rem)] leading-snug">{project.tagline}</p>
          <div>
            <p className="text-accent">{project.period}</p>
            <div className="mt-4"><TagList items={project.stack} label="Technologies used" /></div>
            <ProjectLinks project={project} className="mt-8" />
          </div>
        </div>
      </header>

      <section aria-label="Key facts" className="card-brand">
        <dl className="flex flex-wrap gap-x-20 gap-y-8 px-5 py-12 md:px-[4vw]">
          {project.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2">{fact.label}</dt>
              <dd className="font-display text-[clamp(2.75rem,5vw,4.5rem)] font-bold leading-none tracking-[-0.03em]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section wrap grid gap-12 md:grid-cols-[1fr_1.3fr] lg:gap-24">
        <div>
          <h2 className="text-2xl font-semibold text-muted">The problem</h2>
          <p className="mt-4 text-lg text-muted">{project.problem}</p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-accent">The solution</h2>
          <p className="mt-4 text-xl leading-relaxed lg:text-2xl lg:leading-relaxed">{project.solution}</p>
        </div>
      </section>
      <div className="wrap [&>*]:pb-20 lg:[&>*]:pb-28"><Screenshots project={project} slot="overview" /></div>

      <section className="section bg-surface">
        <div className="wrap">
          <h2 className="heading">{project.flowTitle ?? "How an application moves"}</h2>
          <FlowSteps steps={project.flow} />
          <div className="[&>*]:mt-16"><Screenshots project={project} slot="flow" /></div>
        </div>
      </section>

      <section className="section card-sand">
        <div className="px-5 md:px-[4vw]">
          <h2 className="heading">Architecture</h2>
          <div className="mt-12"><Architecture data={project.architecture} /></div>
          <div className="[&>*]:mt-16"><Screenshots project={project} slot="architecture" /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="heading">What I worked on</h2>
          <dl className="mt-10 grid gap-x-16 md:grid-cols-2">
            {project.contributions.map((item) => (
              <div key={item.title} className="border-t border-line py-7">
                <dt className="font-display text-2xl font-semibold">{item.title}</dt>
                <dd className="mt-2 text-lg text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Link href={`/projects/${next.slug}/`} className="group block bg-surface transition-colors duration-500 hover:bg-brand active:bg-brand">
        <span className="flex items-center justify-between gap-6 px-5 py-14 md:px-[4vw] lg:py-20">
          <span>
            <span className="text-muted transition-colors duration-500 group-hover:text-text">Next project</span>
            <span className="mt-2 block font-display text-[clamp(2.25rem,7vw,6.5rem)] font-bold leading-none tracking-[-0.035em]"><ProjectTitle project={next} /></span>
          </span>
          <ArrowRight size={56} aria-hidden="true" className="shrink-0 text-accent transition-transform duration-500 ease-smooth group-hover:translate-x-3" />
        </span>
      </Link>
    </article>
  );
}
