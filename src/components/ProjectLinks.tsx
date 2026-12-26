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
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#faf5ec] px-6 py-2.5 font-medium text-[#140e17] transition-[background-color,transform] duration-300 hover:bg-sand active:scale-[0.98]"
      >
        Try it live <ArrowUpRight size={18} aria-hidden="true" />
      </a>
      <a
        href={project.links.code}
        target="_blank"
        rel="noopener"
        className="inline-flex min-h-12 items-center gap-2 rounded-full border border-current/50 px-6 py-2.5 font-medium transition-[border-color,transform] duration-300 hover:border-current active:scale-[0.98]"
      >
        <GitHubIcon size={18} aria-hidden="true" /> View code
      </a>
    </div>
  );
}
