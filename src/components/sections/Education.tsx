import { Reveal } from "@/components/Reveal";
import { education, learning } from "@/data/site";

export function Education() {
  return (
    <section id="education" className="section border-t border-line">
      <div className="wrap grid items-start gap-14 md:grid-cols-[1.3fr_1fr] lg:gap-24">
        <div>
          <Reveal><h2 className="heading">Education</h2></Reveal>
          <ol className="mt-8">
            {education.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={i * 0.08} className="border-t border-line py-5">
                  <p className="text-accent">{item.period}</p>
                  <h3 className="mt-1 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-1 text-muted">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <Reveal delay={0.1} className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="text-2xl font-semibold lg:text-3xl">Currently learning</h2>
          <dl className="mt-6 grid gap-5">
            {learning.map((item) => (
              <div key={item.title}>
                <dt className="font-display text-xl font-semibold text-accent">{item.title}</dt>
                <dd className="mt-1 text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
