import Image from "next/image";
import type { Project, ScreenshotSlot } from "@/data/site";

/** Shows the screenshots for one place on a case study. Renders nothing until there are some. */
export function Screenshots({ project, slot }: { project: Project; slot: ScreenshotSlot }) {
  const shots = project.screenshots?.filter((shot) => (shot.slot ?? "overview") === slot) ?? [];
  if (shots.length === 0) return null;
  return (
    <div className={`grid gap-6 ${shots.length > 1 ? "lg:grid-cols-2" : ""}`}>
      {shots.map((shot) => (
        <Image key={shot.src} src={shot.src} alt={shot.alt} width={1600} height={1000} className="h-auto w-full rounded-xl border border-line" />
      ))}
    </div>
  );
}
