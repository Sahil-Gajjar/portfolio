import { education, learning } from "@/data/site";

/** Kept still on purpose: a quiet stop between Achievements and the closing section. */
export function Education() {
  return (
    <section id="education" className="bg-surface py-16 lg:py-20">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className="text-3xl font-semibold">Education</h2>
          <ol className="mt-6 grid gap-5">
            {education.map((item) => (
              <li key={item.title} className="grid gap-x-6 sm:grid-cols-[7.5rem_1fr]">
                <p className="text-accent">{item.period}</p>
                <div>
                  <h3 className="text-lg font-semibold leading-snug">{item.title}</h3>
                  <p className="text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="text-3xl font-semibold">Currently learning</h2>
          <dl className="mt-6 grid gap-5">
            {learning.map((item) => (
              <div key={item.title}>
                <dt className="font-display text-lg font-semibold leading-snug">{item.title}</dt>
                <dd className="text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
