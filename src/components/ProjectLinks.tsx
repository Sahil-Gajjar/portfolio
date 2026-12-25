import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import type { Project } from "@/data/site";

export function ProjectLinks({ project, className = "" }: { project: Project; className?: string }) {
  if (!project.links) return null;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a
        href={project.links.live}
        target="_blank"
        rel="noopener"
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#faf5ec] px-5 py-2.5 font-medium text-[#140e17] transition-colors hover:bg-sand"
      >
        Try it live <ArrowUpRight size={18} aria-hidden="true" />
      </a>
      <a
        href={project.links.code}
        target="_blank"
        rel="noopener"
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-current/50 px-5 py-2.5 font-medium transition-colors hover:border-current"
      >
        <GitHubIcon size={18} aria-hidden="true" /> View code
      </a>
    </div>
  );
}
