import { Figure } from "@/components/Figure";
import { Reveal } from "@/components/Reveal";
import { about } from "@/data/site";

export function About() {
  return (
    <section id="about" className="section-open wrap grid items-end gap-10 md:grid-cols-[1fr_1.4fr] lg:gap-20">
      <Reveal className="max-md:order-last">
        <Figure
          src="/images/sahil-about-pink.webp"
          alt="Sahil Gajjar in a light pink shirt with arms folded, smiling"
          width={640}
          height={720}
          className="max-w-[20rem] md:max-w-[34rem]"
        />
      </Reveal>
      <Reveal delay={0.1} className="md:self-center md:pb-14">
        <h2 className="heading">About me</h2>
        <div className="mt-6 grid max-w-[40rem] gap-5 text-lg leading-relaxed text-muted lg:text-xl">
          {about.map((text) => <p key={text}>{text}</p>)}
        </div>
      </Reveal>
    </section>
  );
}
