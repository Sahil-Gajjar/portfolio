import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { ContactForm } from "@/components/ContactForm";
import { Reveal, RisingText } from "@/components/Reveal";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `Contact ${site.name}, ${site.role} in ${site.location}, by form, email, phone or WhatsApp.`,
  path: "/contact/",
});

const details = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
  { icon: WhatsAppIcon, label: "WhatsApp", value: "Chat on WhatsApp", href: site.whatsapp },
  { icon: LinkedInIcon, label: "LinkedIn", value: "sahil-gajjar-a03150303", href: site.linkedin },
  { icon: GitHubIcon, label: "GitHub", value: "Sahil-Gajjar", href: site.github },
  { icon: MapPin, label: "Location", value: site.location },
];

export default function ContactPage() {
  return (
    <div className="wrap grid gap-14 pb-20 pt-28 md:grid-cols-2 lg:gap-24 lg:pt-40">
      <div>
        <h1 className="text-[clamp(2.25rem,5vw,4.25rem)] font-semibold"><RisingText text="Contact Sahil" /></h1>
        <Reveal onLoad delay={0.15}>
          <p className="mt-6 max-w-[32rem] text-lg text-muted">Send a message about a job or a project, or reach me directly.</p>
          <dl className="mt-10">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="relative border-t border-line py-4 pl-10">
                <dt className="text-[0.95rem] text-muted">
                  <Icon size={22} aria-hidden="true" className="absolute left-0 top-5 text-accent" />
                  {label}
                </dt>
                <dd className="break-words text-lg">{href ? <a href={href} className="inline-flex min-h-11 items-center break-all transition-colors hover:text-accent">{value}</a> : value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
      <Reveal onLoad delay={0.25}><ContactForm /></Reveal>
    </div>
  );
}
