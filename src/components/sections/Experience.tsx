import { DrawnList } from "@/components/motion";
import { Reveal } from "@/components/Reveal";
import { experience } from "@/data/site";

export function Experience() {
  return (
    <section id="experience" className="section border-t border-line">
      <div className="wrap">
        <Reveal><h2 className="heading">Work experience</h2></Reveal>
        <div className="mt-10">
          <DrawnList>
            <ol className="grid gap-12">
              {experience.map((job) => (
                <li key={job.company}>
                  <Reveal className="grid gap-5 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
                    <div>
                      <p className="text-accent">{job.period}</p>
                      <h3 className="mt-1 text-2xl font-semibold">{job.company}</h3>
                      <p className="mt-1.5">{job.role}</p>
                      <p className="text-muted">{job.place}</p>
                    </div>
                    <ul className="grid list-disc content-start gap-3 pl-5 text-lg marker:text-accent">
                      {job.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </Reveal>
                </li>
              ))}
            </ol>
          </DrawnList>
        </div>
      </div>
    </section>
  );
}
