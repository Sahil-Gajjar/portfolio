import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { ContactForm } from "@/components/ContactForm";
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
    <div className="px-5 pb-20 pt-28 md:px-[4vw] lg:pb-28 lg:pt-32">
      <h1 className="text-[clamp(3.25rem,13vw,13.5rem)] font-bold leading-[0.88] tracking-[-0.05em]">Contact Sahil</h1>
      <div className="hero-text mt-10 grid gap-14 [animation-delay:0.15s] md:grid-cols-2 lg:mt-16 lg:gap-24">
        <div>
          <p className="max-w-[32rem] text-xl leading-snug lg:text-2xl">Send a message about a job or a project, or reach me directly.</p>
          <dl className="mt-10">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="relative border-t border-line py-4 pl-10">
                <dt className="text-[0.95rem] text-muted">
                  <Icon size={22} aria-hidden="true" className="absolute left-0 top-5 text-accent" />
                  {label}
                </dt>
                <dd className="break-words text-lg">{href ? <a href={href} className="inline-flex min-h-11 items-center break-all underline decoration-transparent underline-offset-8 transition-colors duration-300 hover:text-accent hover:decoration-accent active:text-accent">{value}</a> : value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
