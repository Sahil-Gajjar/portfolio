import { ViewTransition } from "react";
import type { Project } from "@/data/site";

/** The same name on a card and on its page lets the browser move the title from one to the other. */
export function ProjectTitle({ project }: { project: Project }) {
  return (
    <ViewTransition name={`title-${project.slug}`} share="title-morph" default="none">
      <span className="inline-block">{project.name}</span>
    </ViewTransition>
  );
}
