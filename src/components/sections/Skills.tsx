import { Reveal } from "@/components/Reveal";
import { TagList } from "@/components/ui";
import { skills } from "@/data/site";

export function Skills() {
  return (
    <section id="skills" className="section border-t border-line">
      <div className="wrap">
        <Reveal><h2 className="heading">Technical skills</h2></Reveal>
        <div className="mt-10">
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.05} className="grid gap-4 border-t border-line py-6 md:grid-cols-[12rem_1fr]">
              <h3 className="self-center text-xl font-semibold text-accent">{group.title}</h3>
              <TagList items={group.items} label={`${group.title} skills`} large />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
