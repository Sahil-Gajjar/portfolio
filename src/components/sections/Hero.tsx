import { Download } from "lucide-react";
import Image from "next/image";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { Reveal, RisingText } from "@/components/Reveal";
import { ButtonLink, TextLink } from "@/components/ui";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section className="wrap grid items-end gap-10 pt-28 md:grid-cols-[1.08fr_1fr] lg:min-h-[min(100svh,44rem)]">
      <div className="self-center md:pb-16">
        <h1 className="text-[clamp(1.8rem,9vw,3rem)] font-semibold md:text-[clamp(2.1rem,4vw,5rem)]">
          <span className="block"><RisingText text="Hi, I’m Sahil Gajjar" /></span>{" "}
          <span className="block"><RisingText text="Software Developer" /></span>
        </h1>
        <Reveal onLoad delay={0.35}>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted lg:text-xl">{site.intro}</p>
        </Reveal>
        <Reveal onLoad delay={0.5} className="mt-8 sm:w-fit">
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            <ButtonLink href="/contact/">Contact me</ButtonLink>
            <ButtonLink href={site.resume} variant="outline" download>
              <Download size={18} aria-hidden="true" /> Download resume
            </ButtonLink>
          </div>
          <div className="mt-4 flex justify-center gap-8">
            <TextLink href={site.github}><GitHubIcon aria-hidden="true" /> GitHub</TextLink>
            <TextLink href={site.linkedin}><LinkedInIcon aria-hidden="true" /> LinkedIn</TextLink>
          </div>
        </Reveal>
      </div>
      <div className="backlight mx-auto w-full max-w-[19rem] md:max-w-[clamp(20rem,31vw,33rem)]">
        <Image
          src="/images/sahil-hero.webp"
          alt="Sahil Gajjar in a plum shirt with arms folded, smiling"
          width={530}
          height={760}
          loading="eager"
          fetchPriority="high"
          className="photo-in relative h-auto w-full"
        />
      </div>
    </section>
  );
}
