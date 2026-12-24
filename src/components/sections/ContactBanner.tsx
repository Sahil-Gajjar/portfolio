import { Download, Mail, Phone, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { Figure } from "@/components/Figure";
import { Reveal } from "@/components/Reveal";
import { ButtonLink, TextLink } from "@/components/ui";
import { site } from "@/data/site";

export function ContactBanner() {
  return (
    <section id="contact" className="section-open border-t border-line">
      <div className="wrap grid items-end gap-10 md:grid-cols-[1.4fr_1fr] lg:gap-20">
        <Reveal className="md:self-center md:pb-16">
          <h2 className="heading max-w-[46rem]">Looking for a full stack developer? Let’s talk.</h2>
          <div className="mt-6 flex flex-col items-start text-lg lg:text-xl">
            <TextLink href={`mailto:${site.email}`}><Mail size={20} aria-hidden="true" className="shrink-0" /> {site.email}</TextLink>
            <TextLink href={site.phoneHref}><Phone size={20} aria-hidden="true" className="shrink-0" /> {site.phone}</TextLink>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/contact/">
              <Send size={18} aria-hidden="true" /> Send a message
            </ButtonLink>
            <ButtonLink href={site.whatsapp} variant="outline">
              <WhatsAppIcon size={18} aria-hidden="true" /> WhatsApp
            </ButtonLink>
            <ButtonLink href={site.resume} variant="outline" download>
              <Download size={18} aria-hidden="true" /> Download resume
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Figure
            src="/images/sahil-hero.webp"
            alt=""
            width={530}
            height={760}
            className="max-w-[17rem] lg:max-w-[24rem]"
          />
        </Reveal>
      </div>
    </section>
  );
}
