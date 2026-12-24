import { CountUp } from "@/components/motion";
import { Reveal } from "@/components/Reveal";
import { impact } from "@/data/site";

export function Impact() {
  return (
    <section aria-label="CredoVerify in numbers" className="border-y border-line bg-surface">
      <dl className="wrap grid gap-7 py-10 sm:grid-cols-3 sm:py-12">
        {impact.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.1} className="flex flex-col-reverse items-center justify-end text-center">
            <dt className="mt-2 max-w-[18rem] text-muted">{item.label}</dt>
            <dd className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-none text-mark">
              <CountUp value={item.value} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
