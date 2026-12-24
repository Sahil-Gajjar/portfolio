import type { Project } from "@/data/site";

function Node({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <p className="font-display text-xl font-semibold">{title}</p>
      <p className="mt-1 text-[0.95rem] text-muted">{text}</p>
    </div>
  );
}

const Wire = () => <div aria-hidden="true" className="wire mx-auto h-12 w-px lg:h-px lg:w-full" />;

export function Architecture({ data }: { data: Project["architecture"] }) {
  return (
    <figure>
      <div className="grid items-center lg:grid-cols-[1fr_5rem_1.15fr_5rem_1.15fr]">
        <Node {...data.client} />
        <Wire />
        <Node {...data.api} />
        <Wire />
        <div className="grid gap-3">
          {data.services.map((service) => <Node key={service.title} {...service} />)}
        </div>
      </div>
      <figcaption className="mt-5 text-[0.95rem] text-muted">{data.note}</figcaption>
    </figure>
  );
}
