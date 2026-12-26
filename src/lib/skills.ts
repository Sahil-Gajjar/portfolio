import { projects, type Project } from "@/data/site";

// Skills whose name differs from the wording used in the project data.
const wording: Record<string, string> = {
  "JWT authentication": "JWT authentication",
  "REST APIs": "REST APIs",
  "Role-based access control": "role-based access",
};

/** Projects that use a skill, read only from what the project data says. */
export function projectsUsing(skill: string): Project[] {
  const phrase = wording[skill]?.toLowerCase();
  return projects.filter((project) => {
    if (project.stack.includes(skill)) return true;
    if (!phrase) return false;
    const text = [project.architecture.api.text, ...project.contributions.flatMap((item) => [item.title, item.text])];
    return text.some((line) => line.toLowerCase().includes(phrase));
  });
}
