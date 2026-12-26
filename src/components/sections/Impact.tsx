import { RollNumber } from "@/components/RollNumber";
import { projects } from "@/data/site";

const credo = projects[0];

export function Impact() {
  return (
    <section aria-labelledby="impact-title" className="border-t border-line bg-surface">
      <div className="px-5 py-10 md:px-[4vw] lg:grid lg:grid-cols-[13rem_1fr] lg:items-center lg:gap-10 lg:py-8">
        <h2 id="impact-title" className="text-xl font-semibold text-accent lg:text-2xl">{credo.name} in numbers</h2>
        <dl className="mt-6 grid gap-7 sm:grid-cols-[1.5fr_1fr_1fr] sm:items-end sm:gap-6 lg:mt-0">
          {credo.stats?.map((stat, i) => (
            // Reversed, so the label comes first for screen readers and the number first on screen.
            <div key={stat.label} className="flex flex-col-reverse sm:border-l sm:border-line sm:pl-6">
              <dt className="mt-2 leading-snug text-muted">{stat.label}</dt>
              <dd className={`font-display font-bold leading-none tracking-[-0.03em] text-text ${i === 0 ? "text-[clamp(3.75rem,6vw,6.5rem)]" : "text-[clamp(2.75rem,4vw,4.25rem)]"}`}>
                <RollNumber value={stat.value} delay={0.3 + i * 0.1} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
