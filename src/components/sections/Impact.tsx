import { CountUp } from "@/components/motion";
import { Reveal } from "@/components/Reveal";
import { impact } from "@/data/site";

export function Impact() {
  return (
    <section aria-label="My work in numbers" className="border-y border-line bg-surface">
      <dl className="wrap grid divide-y divide-line py-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-12">
        {impact.map((item, i) => (
          // Reversed, so the label comes first for screen readers and the number first on screen.
          <Reveal
            key={item.label}
            delay={i * 0.1}
            className="flex flex-row-reverse items-center justify-end gap-4 py-6 sm:flex-col-reverse sm:items-start sm:px-6 sm:py-0 sm:first:pl-0 sm:last:pr-0 xl:flex-row-reverse xl:items-center xl:px-7 2xl:gap-6 2xl:px-10"
          >
            <dt>
              <span className="block font-display text-xl font-semibold leading-tight tracking-tight 2xl:text-2xl">{item.label}</span>
              <span className="mt-1 block leading-snug text-muted">{item.detail}</span>
            </dt>
            {/* The fixed width keeps the label still while the number counts. */}
            <dd className="w-[1.15em] shrink-0 whitespace-nowrap font-display text-[clamp(3.5rem,5.5vw,5.5rem)] font-bold leading-none tracking-[-0.04em] text-mark">
              <CountUp value={item.value} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
