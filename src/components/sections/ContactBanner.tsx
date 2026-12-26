"use client";

import { Download, Mail, Phone, Send } from "lucide-react";
import { useRef } from "react";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { CopyEmail } from "@/components/CopyEmail";
import { Magnetic } from "@/components/Magnetic";
import { ButtonLink, TextLink } from "@/components/ui";
import { site } from "@/data/site";
import { gsap } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { useScene } from "@/lib/useScene";

export function ContactBanner() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, {
    motion: (root) => {
      // The two words slide together from opposite sides as the section arrives.
      const scrollTrigger = { trigger: root, start: "top bottom", end: "top 25%", scrub: true };
      gsap.fromTo("[data-left]", { xPercent: -45 }, { xPercent: 0, ease: ease.scroll, scrollTrigger });
      gsap.fromTo("[data-right]", { xPercent: 45 }, { xPercent: 0, ease: ease.scroll, scrollTrigger });
    },
  });

  return (
    <section ref={ref} id="contact" className="card-brand overflow-x-clip px-5 pb-16 pt-16 md:px-[4vw] lg:pb-20 lg:pt-24">
      <p className="max-w-[34rem] text-xl leading-snug lg:text-2xl">Looking for a full stack developer?</p>
      <h2 className="mt-4 flex gap-[0.22em] whitespace-nowrap text-[clamp(4.5rem,21.5vw,28rem)] font-bold leading-[0.85] tracking-[-0.055em]">
        <span data-left className="block">Let’s</span>{" "}
        <span data-right className="block">talk</span>
      </h2>
      <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <CopyEmail />
          <div className="mt-4 flex flex-wrap gap-x-8 text-lg">
            <TextLink href={`mailto:${site.email}`}><Mail size={20} aria-hidden="true" className="shrink-0" /> Write an email</TextLink>
            <TextLink href={site.phoneHref}><Phone size={20} aria-hidden="true" className="shrink-0" /> {site.phone}</TextLink>
          </div>
        </div>
        <div className="flex flex-col gap-6 lg:items-end">
          <Magnetic>
            <ButtonLink href="/contact/" variant="light" className="min-h-16 px-9 text-xl">
              <Send size={22} aria-hidden="true" /> Send a message
            </ButtonLink>
          </Magnetic>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={site.whatsapp} variant="ghost"><WhatsAppIcon size={18} aria-hidden="true" /> WhatsApp</ButtonLink>
            <ButtonLink href={site.resume} variant="ghost" download><Download size={18} aria-hidden="true" /> Download resume</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
