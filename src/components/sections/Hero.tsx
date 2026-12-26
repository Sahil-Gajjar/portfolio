"use client";

import { Download } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { ButtonLink, TextLink } from "@/components/ui";
import { site } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease, media } from "@/lib/motion";

const words = site.name.toUpperCase().split(" ");

/**
 * The intro is CSS (see .hero-* in globals.css), so it starts with the first paint
 * instead of waiting for JavaScript. GSAP adds the scroll and pointer movement.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const section = ref.current!;
    const mm = gsap.matchMedia(section);

    // The name leaves faster than the page and the portrait sinks behind the next section.
    const part = (name: number, portrait: number) => {
      const scrollTrigger = { trigger: section, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-name]", { y: name, ease: ease.scroll, scrollTrigger });
      gsap.to("[data-portrait]", { y: portrait, ease: ease.scroll, scrollTrigger });
    };
    mm.add(media.desktop, () => part(-160, 150));
    mm.add(media.mobile, () => part(-50, 50));

    mm.add(media.pointer, () => {
      const layers = ([["[data-name]", -14], ["[data-glow]", 26], ["[data-portrait]", 12]] as const).map(
        ([target, distance]) => ({ move: gsap.quickTo(target, "x", { duration: 0.9, ease: ease.out }), distance }),
      );
      const onMove = (event: PointerEvent) => {
        const offset = event.clientX / window.innerWidth - 0.5;
        layers.forEach(({ move, distance }) => move(offset * 2 * distance));
      };
      const onLeave = () => layers.forEach(({ move }) => move(0));
      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onLeave);
      return () => {
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onLeave);
      };
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="relative isolate overflow-clip pt-20 md:pt-24 lg:flex lg:h-[clamp(35rem,min(100svh-6rem,50.5vw+5rem),64rem)] lg:flex-col lg:pt-20">
      <h1 className="relative z-10 font-bold">
        <span className="sr-only">{site.name}</span>
        <span
          data-name
          aria-hidden="true"
          className="flex flex-col px-5 whitespace-nowrap text-[26.8vw] leading-[0.8] tracking-[-0.045em] md:flex-row md:justify-between md:px-[4vw] md:text-[14vw]"
        >
          {words.map((word, w) => (
            <span key={word} className="block -mr-[0.06em] overflow-hidden pr-[0.06em] pt-[0.04em]">
              {[...word].map((letter, i) => (
                <span key={i} className="hero-letter inline-block" style={{ animationDelay: `${(w * words[0].length + i) * 0.03}s` }}>{letter}</span>
              ))}
            </span>
          ))}
        </span>
      </h1>

      {/* On phones and tablets the portrait stands on a line under the name. On desktop it stands in the gap between the two words,
          and the section is never taller than the portrait can fill. */}
      <div className="relative z-20 -mt-[7vw] flex justify-center overflow-clip border-b border-line md:-mt-[8vw] lg:absolute lg:bottom-0 lg:left-[46%] lg:mt-0 lg:block lg:h-[min(87%,46vw)] lg:-translate-x-1/2 lg:overflow-visible lg:border-0">
        <div data-portrait className="h-[18rem] md:h-[27rem] lg:h-full">
          <Image
            src="/images/sahil-hero.webp"
            alt="Sahil Gajjar in a plum shirt with arms folded, smiling"
            width={530}
            height={760}
            loading="eager"
            fetchPriority="high"
            className="hero-portrait h-full w-auto max-w-none"
          />
        </div>
      </div>
      <div data-glow aria-hidden="true" className="hero-glow absolute left-1/2 top-24 -z-10 aspect-square w-[130vw] -translate-x-1/2 md:w-[90vw] lg:left-[46%] lg:top-auto lg:-bottom-[30%] lg:w-[68vw]" />

      <div className="relative z-30 grid gap-8 px-5 pb-12 pt-8 md:grid-cols-2 md:px-[4vw] lg:mt-auto lg:flex lg:items-end lg:justify-between lg:pb-14 lg:pt-0">
        <div className="hero-text lg:w-[24vw]">
          <p className="font-display text-[1.7rem] font-semibold leading-[1.12] tracking-[-0.02em] xl:text-[2.1rem]">{site.role}</p>
          <p className="mt-4 text-lg leading-relaxed text-muted">{site.intro}</p>
        </div>
        {/* Equal columns: both buttons are as wide as the longer one, and each link is centred in its own half. */}
        <div className="hero-text w-full whitespace-nowrap [animation-delay:0.85s] sm:w-fit">
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
            <ButtonLink href="/contact/">Contact me</ButtonLink>
            <ButtonLink href={site.resume} variant="outline" download>
              <Download size={18} aria-hidden="true" /> Download resume
            </ButtonLink>
          </div>
          <div className="mt-3 grid grid-cols-2 justify-items-center gap-3">
            <TextLink href={site.github}><GitHubIcon aria-hidden="true" /> GitHub</TextLink>
            <TextLink href={site.linkedin}><LinkedInIcon aria-hidden="true" /> LinkedIn</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
